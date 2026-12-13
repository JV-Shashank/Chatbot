# Gold Palace – AI Jewellery Chatbot

Gold Palace is an AI-powered chatbot developed to help customers get information about jewellery collections, store locations, membership plans, and services.

The chatbot uses **Retrieval-Augmented Generation (RAG)** with Google Gemini API to retrieve relevant information from multiple PDF documents and generate answers to customer questions.

The project also includes a React-based website with different jewellery collections and membership sections.

## Features

- AI-powered customer chatbot.
- RAG-based document question answering.
- Multiple PDF document support.
- Gemini API integration.
- Information retrieval using TF-IDF and cosine similarity.
- Gold, Silver and Diamond collection details.
- Store locations and membership information.
- Interactive React frontend.

## Technologies Used

- **Frontend:** React.js, JavaScript, CSS
- **Backend:** Python, FastAPI
- **AI Model:** Google Gemini API
- **AI Architecture:** Retrieval-Augmented Generation (RAG)
- **Document Processing:** PyPDF
- **Search:** Scikit-learn, TF-IDF, Cosine Similarity
- **Tools:** Git, GitHub, VS Code

## How It Works

1. Customers enter questions through the chatbot.
2. The backend receives the question using FastAPI.
3. The RAG pipeline searches the available PDF documents.
4. Relevant information is retrieved from the documents.
5. Gemini generates an answer using the retrieved information.
6. The response is displayed on the React frontend.

## Installation

### Clone the repository

```bash
git clone https://github.com/JV-Shashank/Chatbot.git
cd Chatbot
```

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key
```

Start the backend:

```bash
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Example Questions

- What jewellery collections are available?
- Tell me about the diamond collection.
- Where are the Gold Palace branches located?
- What are the membership benefits?
- What types of gold jewellery are available?

## Future Improvements

- Better semantic search using embeddings.
- Conversation memory.
- Improved product recommendations.
- Cloud deployment.




