from pathlib import Path
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from rag import PDFRAG


BASE_DIR = Path(__file__).resolve().parent

# Change the PDF filename or location here
PDF_PATH = BASE_DIR.parent /"About Gold Palace.pdf"


@asynccontextmanager
async def lifespan(app: FastAPI):

    try:
        app.state.rag = PDFRAG(PDF_PATH)
        app.state.rag_error = None

        print("Gold Palace chatbot is ready!")

    except Exception as error:
        app.state.rag = None
        app.state.rag_error = str(error)

        print("RAG initialization failed:", error)

    yield


app = FastAPI(
    title="Gold Palace Gemini RAG Chatbot",
    lifespan=lifespan
)


# React frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


class ChatRequest(BaseModel):
    question: str


@app.get("/")
def home():

    return {
        "message": "Gold Palace Gemini Chatbot is running!"
    }


@app.get("/health")
def health():

    return {
        "status": "healthy",
        "rag_loaded": app.state.rag is not None
    }


@app.post("/chat")
def chat(request: ChatRequest):

    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    if app.state.rag is None:
        raise HTTPException(
            status_code=503,
            detail=f"RAG is not ready: {app.state.rag_error}"
        )

    try:

        result = app.state.rag.ask_question(question)

        return {
            "question": question,
            "answer": result["answer"],
            "sources": result["sources"]
        }

    except Exception as error:

        print("Chat error:", error)

        raise HTTPException(
            status_code=500,
            detail="Unable to process your question. Please try again."
        )