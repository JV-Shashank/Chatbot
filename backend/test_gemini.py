
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("ERROR: Gemini API key not found in .env")
    exit()

client = genai.Client(api_key=api_key)

try:
    # Test embedding
    result = client.models.embed_content(
        model="gemini-embedding-001",
        contents="What silver types are available?",
        config={
            "task_type": "RETRIEVAL_QUERY"
        }
    )

    print("EMBEDDING SUCCESS!")
    print("Vector dimensions:", len(result.embeddings[0].values))

    # Test Gemini response generation
    response = client.models.generate_content(
        model=os.getenv("GEMINI_MODEL"),
        contents="Say hello to Gold Palace customers."
    )

    print("GEMINI SUCCESS!")
    print("Response:", response.text)

except Exception as e:
    print("GEMINI ERROR:")
    print(type(e).__name__)
    print(str(e))
