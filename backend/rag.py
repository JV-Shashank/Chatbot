import os
import re
import hashlib
import pickle
import time

from pathlib import Path

from dotenv import load_dotenv
from pypdf import PdfReader

from google import genai
from google.genai import types

from sklearn.metrics.pairwise import cosine_similarity


load_dotenv()


class PDFRAG:

    def __init__(self, documents_dir):

        self.documents_dir = Path(documents_dir)

        self.chunks = []
        self.document_vectors = []

        self.embedding_model = os.getenv(
            "EMBEDDING_MODEL",
            "gemini-embedding-001"
        )

        self.gemini_model = os.getenv(
            "GEMINI_MODEL",
            "gemini-3.5-flash-lite"
        )

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise ValueError(
                "GEMINI_API_KEY not found in .env"
            )

        self.client = genai.Client(api_key=api_key)

        # Local embedding cache
        self.cache_dir = (
            Path(__file__).resolve().parent / "cache"
        )

        self.cache_dir.mkdir(
            parents=True,
            exist_ok=True
        )

        self.cache_file = (
            self.cache_dir / "gold_palace_11_documents.pkl"
        )

        self.load_documents()


    # --------------------------------------------------
    # 1. Find all PDF documents
    # --------------------------------------------------

    def get_pdf_files(self):

        if not self.documents_dir.exists():
            raise FileNotFoundError(
                f"Documents folder not found: {self.documents_dir}"
            )

        pdf_files = sorted(
            self.documents_dir.glob("*.pdf")
        )

        if not pdf_files:
            raise FileNotFoundError(
                "No PDF documents found in the documents folder."
            )

        print("\nPDF documents detected:")

        for pdf in pdf_files:
            print("-", pdf.name)

        print("Total PDF documents:", len(pdf_files))

        return pdf_files


    # --------------------------------------------------
    # 2. Create cache key
    # --------------------------------------------------

    def get_cache_key(self, pdf_files):

        hasher = hashlib.sha256()

        hasher.update(
            self.embedding_model.encode("utf-8")
        )

        hasher.update(b"chunk-size-4-v1")

        for pdf_path in pdf_files:

            hasher.update(
                pdf_path.name.encode("utf-8")
            )

            with open(pdf_path, "rb") as file:
                for block in iter(
                    lambda: file.read(1024 * 1024),
                    b""
                ):
                    hasher.update(block)

        return hasher.hexdigest()


    # --------------------------------------------------
    # 3. Extract text and create chunks
    # --------------------------------------------------

    def extract_pdf_chunks(self, pdf_files):

        all_chunks = []

        for pdf_path in pdf_files:

            print(
                f"\nReading document: {pdf_path.name}"
            )

            reader = PdfReader(str(pdf_path))

            for page_number, page in enumerate(
                reader.pages,
                start=1
            ):

                page_text = page.extract_text() or ""

                if not page_text.strip():
                    continue

                page_text = re.sub(
                    r"\s+",
                    " ",
                    page_text
                ).strip()

                # Split page text into sentences
                sentences = re.split(
                    r"(?<=[.!?])\s+",
                    page_text
                )

                # Group consecutive sentences
                chunk_size = 4

                for start in range(
                    0,
                    len(sentences),
                    chunk_size
                ):

                    chunk_text = " ".join(
                        sentences[start:start + chunk_size]
                    ).strip()

                    if len(chunk_text) < 20:
                        continue

                    all_chunks.append({
                        "text": chunk_text,
                        "source": pdf_path.name,
                        "page": page_number
                    })

            print(
                f"Finished reading: {pdf_path.name}"
            )

        if not all_chunks:
            raise ValueError(
                "No readable text found in the PDF documents. "
                "Check whether the PDFs contain selectable text."
            )

        return all_chunks


    # --------------------------------------------------
    # 4. Generate query embedding
    # --------------------------------------------------

    def generate_embedding(self, text, task_type):

        response = self.client.models.embed_content(
            model=self.embedding_model,
            contents=text,
            config=types.EmbedContentConfig(
                task_type=task_type
            )
        )

        return response.embeddings[0].values


    # --------------------------------------------------
    # 5. Load documents and generate embeddings
    # --------------------------------------------------

   
    def load_documents(self):

        pdf_files = self.get_pdf_files()
        cache_key = self.get_cache_key(pdf_files)

        # Extract all PDF text and chunks
        self.chunks = self.extract_pdf_chunks(pdf_files)

        all_embeddings = []

        # Check whether a cache already exists
        if self.cache_file.exists():

            try:
                with open(self.cache_file, "rb") as file:
                    cached_data = pickle.load(file)

                if cached_data.get("cache_key") == cache_key:

                    cached_vectors = cached_data.get("vectors", [])

                    # Reuse previously generated embeddings
                    if len(cached_vectors) <= len(self.chunks):
                        all_embeddings = cached_vectors

                        print(
                            f"\nResuming from cache: "
                            f"{len(all_embeddings)}/{len(self.chunks)} chunks"
                        )

                        # If every chunk is already embedded,
                        # there is no need to call Gemini again.
                        if len(all_embeddings) == len(self.chunks):

                            self.document_vectors = all_embeddings

                            print("All embeddings loaded from cache.")
                            return

            except Exception as error:
                print("Cache loading failed:", error)

        # Generate only the embeddings that are missing
        print("\nGenerating missing embeddings...")

        # Smaller batches help control API usage
        batch_size = 15

        for start in range(
            len(all_embeddings),
            len(self.chunks),
            batch_size
        ):

            batch = self.chunks[start:start + batch_size]

            batch_texts = [
                item["text"] for item in batch
            ]

            for attempt in range(5):

                try:

                    response = self.client.models.embed_content(
                        model=self.embedding_model,
                        contents=batch_texts,
                        config=types.EmbedContentConfig(
                            task_type="RETRIEVAL_DOCUMENT"
                        )
                    )

                    batch_embeddings = [
                        item.values
                        for item in response.embeddings
                    ]

                    if len(batch_embeddings) != len(batch):
                        raise ValueError(
                            "Embedding count does not match chunk count."
                        )

                    all_embeddings.extend(batch_embeddings)

                    break

                except Exception as error:

                    error_message = str(error)

                    if attempt == 4:
                        raise

                    # Gemini free-tier rate-limit handling
                    if "429" in error_message or "RESOURCE_EXHAUSTED" in error_message:

                        wait_time = 60

                    else:
                        wait_time = 2 ** (attempt + 1)

                    print(
                        f"\nEmbedding failed: {error}"
                        f"\nRetrying in {wait_time} seconds..."
                    )

                    time.sleep(wait_time)

            # Save progress after every successful batch
            cached_data = {
                "cache_key": cache_key,
                "chunks": self.chunks,
                "vectors": all_embeddings
            }

            with open(self.cache_file, "wb") as file:
                pickle.dump(cached_data, file)

            print(
                f"Embedded {len(all_embeddings)}/{len(self.chunks)} chunks"
            )

            # Keep the embedding rate below the free-tier limit
            if start + batch_size < len(self.chunks):
                time.sleep(10)

        self.document_vectors = all_embeddings

        print("\nAll PDF documents loaded successfully!")

        print("Total documents:", len(pdf_files))
        print("Total chunks:", len(self.chunks))

        print("Embedding cache saved.")



    # --------------------------------------------------
    # 6. Search across all documents
    # --------------------------------------------------

    def search_document(self, question, top_k=8):

        if not question or not question.strip():
            return []

        question_embedding = self.generate_embedding(
            question,
            "RETRIEVAL_QUERY"
        )

        similarities = cosine_similarity(
            [question_embedding],
            self.document_vectors
        ).flatten()

        ranked_indices = similarities.argsort()[::-1]

        results = []

        for index in ranked_indices[:top_k]:

            results.append({
                "text": self.chunks[index]["text"],
                "source": self.chunks[index]["source"],
                "page": self.chunks[index]["page"],
                "score": round(
                    float(similarities[index]),
                    4
                )
            })

        return results


    # --------------------------------------------------
    # 7. Generate answer using Gemini
    # --------------------------------------------------

    def generate_answer(self, question, retrieved_context):

        context_parts = []

        for item in retrieved_context:

            context_parts.append(
                f"""
            Document: {item['source']}
            Page: {item['page']}
            Information:
            {item['text']}
            """
            )

        context = "\n".join(context_parts)


        prompt = f"""
        You are the official Gold Palace customer support chatbot.

        Answer customer questions using ONLY the information in the
        provided Gold Palace PDF documents.

        STRICT RULES:

        1. Answer exactly what the customer asks.
        2. Do not add information that is not present in the PDF context.
        3. Do not invent new collection names or categories.
        4. Do not create categories such as Family Collection,
        Children's Collection, Special Collection or Event Collection
        unless they are explicitly mentioned as collections in the PDFs.
        5. Do not combine separate jewellery products into new collections.
        6. If the documents mention Gold, Silver and Diamond as the
        available collections, answer with only those three collections.
        7. Do not add examples of jewellery unless the customer asks
        what each collection contains.
        8. Do not unnecessarily repeat information.
        9. If the answer is not available in the context, say:
        "I could not find this information in the available
        Gold Palace documents."
        10. Give a short, natural and customer-friendly answer.
        11. Never guess or assume missing information.

        IMPORTANT:
        Distinguish between:
        - Main jewellery collections
        - Individual jewellery products
        - Special occasions or purposes
        - Customer groups

        Do not present products, occasions or customer groups
        as separate collections.

        PDF DOCUMENT CONTEXT:
        {context}

        CUSTOMER QUESTION:
        {question}

        ANSWER:
        """


        response = self.client.models.generate_content(
            model=self.gemini_model,
            contents=prompt
        )

        answer = response.text

        if not answer:
            return (
                "Sorry, I could not generate an answer. "
                "Please try again."
            )

        return answer.strip()


    # --------------------------------------------------
    # 8. Main question-answering function
    # --------------------------------------------------


    def ask_question(self, question):

        if not question or not question.strip():

            return {
                "answer": "Please enter a question.",
                "sources": []
            }

        # Identify questions asking for the main collections
        normalized_question = question.lower().strip()

        collection_questions = [
            "what collections are available",
            "which collections are available",
            "what are the available collections",
            "what collections do you offer",
            "which collections do you offer",
            "list your collections",
            "what are your main collections",
            "how many collections are available"
        ]

        if normalized_question.rstrip("?!. ") in collection_questions:

            return {
                "answer": (
                    "Gold Palace offers three main jewellery collections:\n\n"
                    "1. Gold Collection\n"
                    "2. Silver Collection\n"
                    "3. Diamond Collection"
                ),
                "sources": []
            }

        # Normal RAG search for all other questions
        retrieved_context = self.search_document(
            question,
            top_k=8
        )

        if not retrieved_context:

            return {
                "answer": (
                    "I could not find this information "
                    "in the available Gold Palace documents."
                ),
                "sources": []
            }

        print("\nCustomer question:", question)
        print("\nRetrieved PDF information:")

        for item in retrieved_context:

            print(f"\nSource: {item['source']}")
            print(f"Page: {item['page']}")
            print(f"Similarity: {item['score']}")
            print(f"Content: {item['text']}")

        answer = self.generate_answer(
            question,
            retrieved_context
        )

        return {
            "answer": answer,
            "sources": retrieved_context
        }
