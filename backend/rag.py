import os
import re
from pathlib import Path

import numpy as np
from dotenv import load_dotenv
from pypdf import PdfReader

from google import genai
from google.genai import types

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
EMBEDDING_MODEL = os.getenv(
    "GEMINI_EMBEDDING_MODEL",
    "gemini-embedding-001"
)


class PDFRAG:

    def __init__(self, pdf_path):

        if not GEMINI_API_KEY:
            raise ValueError("GEMINI_API_KEY is missing in .env")

        self.client = genai.Client(api_key=GEMINI_API_KEY)

        self.pdf_path = Path(pdf_path)

        self.chunks = []
        self.tfidf_vectorizer = None
        self.tfidf_vectors = None
        self.embedding_vectors = None

        self.load_document()

    # --------------------------------------------------
    # 1. Read PDF and prepare Gold Palace knowledge
    # --------------------------------------------------

    def load_document(self):

        if not self.pdf_path.exists():
            raise FileNotFoundError(
                f"PDF not found: {self.pdf_path}"
            )

        reader = PdfReader(str(self.pdf_path))

        pdf_text = ""

        for page in reader.pages:
            pdf_text += (page.extract_text() or "") + "\n"

        if not pdf_text.strip():
            raise ValueError(
                "No readable text found in the PDF. "
                "If it is scanned, OCR is required."
            )

        pdf_text = re.sub(r"\s+", " ", pdf_text).strip()

        pdf_sentences = re.split(
            r"(?<=[.!?])\s+",
            pdf_text
        )

        self.chunks = [
            sentence.strip()
            for sentence in pdf_sentences
            if len(sentence.strip()) > 10
        ]

        # --------------------------------------------------
        # Gold Palace membership knowledge
        # These details are added manually.
        # No website extraction is used.
        # --------------------------------------------------

        membership_information = [

            # Monthly Membership

            "Monthly Membership starts at 10 euros per month.",

            "Monthly Membership provides 50 percent off eligible making charges.",

            "Monthly Membership includes birthday special offers.",

            "Monthly Membership includes reward points.",

            "Monthly Membership includes free jewellery cleaning.",

            "Monthly Membership provides exclusive member offers.",

            "Monthly Membership has monthly renewal.",

            "Monthly Membership is billed monthly.",

            "Monthly Membership benefits apply only to eligible purchases.",

            "Monthly Membership must be active at checkout.",

            "Monthly Membership cancellation is available subject to subscription terms.",

            # Premium Membership

            "Premium Membership starts at 50 euros per month.",

            "Premium Membership provides no making charges on eligible jewellery purchases.",

            "Premium Membership includes birthday special offers.",

            "Premium Membership includes enhanced reward points.",

            "Premium Membership includes free jewellery cleaning.",

            "Premium Membership provides exclusive premium member offers.",

            "Premium Membership has monthly renewal.",

            "Premium Membership is billed monthly.",

            "Premium Membership benefits apply only to eligible purchases.",

            "Premium Membership must be active at checkout.",

            "Premium Membership cancellation is available subject to subscription terms."
        ]

        self.chunks.extend(membership_information)

        # Add other Gold Palace information here
        # Only add facts that you can verify.

        # --------------------------------------------------
        # 2. Create TF-IDF vectors
        # --------------------------------------------------

        self.tfidf_vectorizer = TfidfVectorizer(
            lowercase=True,
            stop_words="english",
            ngram_range=(1, 2),
            sublinear_tf=True
        )

        self.tfidf_vectors = self.tfidf_vectorizer.fit_transform(
            self.chunks
        )

        # --------------------------------------------------
        # 3. Create Gemini embeddings
        # --------------------------------------------------

        self.embedding_vectors = self.create_embeddings(
            self.chunks,
            task_type="RETRIEVAL_DOCUMENT"
        )

        print("Gold Palace RAG loaded successfully!")
        print("Total chunks:", len(self.chunks))

    # --------------------------------------------------
    # 4. Generate embeddings using Gemini
    # --------------------------------------------------

    def create_embeddings(self, texts, task_type):

        all_embeddings = []

        batch_size = 50

        for start in range(0, len(texts), batch_size):

            batch = texts[start:start + batch_size]

            result = self.client.models.embed_content(
                model=EMBEDDING_MODEL,
                contents=batch,
                config=types.EmbedContentConfig(
                    task_type=task_type
                )
            )

            for embedding in result.embeddings:
                all_embeddings.append(embedding.values)

        return np.asarray(
            all_embeddings,
            dtype=np.float32
        )

    # --------------------------------------------------
    # 5. Hybrid search: Gemini embeddings + TF-IDF
    # --------------------------------------------------

    def search_document(self, question, top_k=3):

        question_embedding = self.create_embeddings(
            [question],
            task_type="RETRIEVAL_QUERY"
        )

        semantic_scores = cosine_similarity(
            question_embedding,
            self.embedding_vectors
        ).flatten()

        question_tfidf = self.tfidf_vectorizer.transform(
            [question]
        )

        tfidf_scores = cosine_similarity(
            question_tfidf,
            self.tfidf_vectors
        ).flatten()

        # Combined ranking
        hybrid_scores = (
            0.75 * semantic_scores +
            0.25 * tfidf_scores
        )

        ranked_indices = np.argsort(hybrid_scores)[::-1]

        results = []

        for index in ranked_indices[:top_k]:

            results.append({
                "text": self.chunks[index],
                "score": round(
                    float(hybrid_scores[index]), 4
                )
            })

        return results

    # --------------------------------------------------
    # 6. Generate answer using Gemini
    # --------------------------------------------------

    def generate_answer(self, question, retrieved_context):

        context = "\n".join(
            f"- {item['text']}"
            for item in retrieved_context
        )

        prompt = f"""
You are the official Gold Palace customer support chatbot.

Answer the customer's question using ONLY the information
provided in the CONTEXT below.

RULES:
1. Do not invent prices, offers, services or policies.
2. Do not use outside knowledge.
3. Do not assume information that is not in the context.
4. If the context does not contain the answer, say:
   "I could not find this information in the available
   Gold Palace information. Please contact Gold Palace
   for further assistance."
5. Give direct and clear answers.
6. If the customer asks about membership benefits,
   explain the relevant membership benefits.
7. Do not return unrelated information.
8. Keep the answer concise and customer-friendly.

CONTEXT:
{context}

CUSTOMER QUESTION:
{question}

ANSWER:
"""

        response = self.client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt
        )

        if not response.text:
            return (
                "Sorry, I could not generate an answer. "
                "Please try again."
            )

        return response.text.strip()

    # --------------------------------------------------
    # 7. Main question-answer function
    # --------------------------------------------------

    def ask_question(self, question):

        if not question or not question.strip():

            return {
                "answer": "Please enter a question.",
                "sources": []
            }

        retrieved_context = self.search_document(
            question,
            top_k=3
        )

        if not retrieved_context or retrieved_context[0]["score"] < 0.25:

            return {
                "answer": (
                    "I could not find this information in the "
                    "available Gold Palace information. "
                    "Please contact Gold Palace for assistance."
                ),
                "sources": []
            }

        answer = self.generate_answer(
            question,
            retrieved_context
        )

        return {
            "answer": answer,
            "sources": retrieved_context
        }