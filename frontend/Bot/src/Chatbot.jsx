
import { useState } from "react";


import "./Chatbot.css";

    function Chatbot() {


    const [chat, setChat] = useState([
        {
            sender: "bot",
            text: "Hey! 👋 Welcome to Gold Palace. How may I help you today?"
        }
    ]);

    const [message, setMessage] = useState("");
    const [question, setQuestion] = useState("");

    // FAQ answers
    const faq = [
        {
        keywords: ["24k", "24 karat", "purity of 24k", "pure gold"],
        answer: "24K gold is approximately 99.9% pure gold."
        },
        {
        keywords: ["kilogram", "1 kg", "1000 grams", "grams in kilogram"],
        answer: "1 kilogram = 1,000 grams."
        },
        {
        keywords: ["22k", "22 karat"],
        answer: "22K gold contains 91.6% pure gold and 8.4% other metals."
        },
        {
        keywords: ["10 grams", "10g", "gold calculation"],
        answer: "If 1 gram of gold costs €100, the price of 10 grams is €1,000."
        },
        {
        keywords: ["difference between 22k and 24k", "22k vs 24k"],
        answer: "24K gold is purer, while 22K gold is stronger and commonly used for jewellery."
        }
    ];

    // Get live metal price
    const getMetalPrice = async (symbol, metal) => {
        try {
        const response = await fetch(
            `https://api.gold-api.com/price/${symbol}/EUR`
        );

        if (!response.ok) {
            throw new Error("Price API unavailable");
        }

        const data = await response.json();

        if (!data.price || !data.updatedAt) {
            throw new Error("Invalid price data");
        }

        const pricePerGram = data.price / 31.1034768;

        return `${metal} price today:

    €${pricePerGram.toFixed(2)} per gram
    €${data.price.toFixed(2)} per troy ounce

    Last updated: ${data.updatedAtReadable || data.updatedAt}

    Note: This is an indicative market spot price. Jewellery prices may differ.`;

        } catch (error) {
        return `Sorry, I could not retrieve the current ${metal} price. Please try again later.`;
        }
    };

    // Generate chatbot response
    const getBotResponse = async (question) => {
        const q = question.toLowerCase().trim();

        // Gold price
        if (
        q.includes("gold") &&
        (q.includes("price") || q.includes("rate"))
        ) {
        return await getMetalPrice("XAU", "Gold");
        }

        // Silver price
        if (
        q.includes("silver") &&
        (q.includes("price") || q.includes("rate"))
        ) {
        return await getMetalPrice("XAG", "Silver");
        }

        // Match FAQ
        const matched = faq.find(item =>
        item.keywords.some(keyword => q.includes(keyword))
        );

        if (matched) {
        return matched.answer;
        }

        return "Thank you for your message. We will reply to you in some time.";
    };

    // Send message

    // const handleSend = async () => {
    // if (!message.trim()) return;

    // const userMessage = message;

    // // Display customer message
    // setChat((prev) => [
    //     ...prev,
    //     { text: userMessage, sender: "user" }
    // ]);

    // setMessage("");

    // try {
    //     // Send question to Python backend
    //     const response = await fetch("http://127.0.0.1:8000/chat", {
    //     method: "POST",
    //     headers: {
    //         "Content-Type": "application/json"
    //     },
    //     body: JSON.stringify({
    //         question: userMessage
    //     })
    //     });

    //     if (!response.ok) {
    //     throw new Error("Backend request failed");
    //     }

    //     const data = await response.json();

    //     // Display Python backend answer
    //     setChat((prev) => [
    //     ...prev,
    //     { text: data.answer, sender: "bot" }
    //     ]);

    // } catch (error) {
    //     console.error("Chatbot error:", error);

    //     setChat((prev) => [
    //     ...prev,
    //     {
    //         text: "Sorry, something went wrong. Please try again later.",
    //         sender: "bot"
    //     }
    //     ]);
    // }
    // };



    const handleSend = async () => {
        if (!message.trim()) return;

        const userMessage = message.trim();

        // Add customer message to existing chat history
        setChat((prev) => [
            ...prev,
            { text: userMessage, sender: "user" }
        ]);

        setMessage("");

        try {
            const response = await fetch("http://127.0.0.1:8000/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: userMessage
                })
            });

            if (!response.ok) {
                throw new Error("Backend request failed");
            }

            const data = await response.json();

            // Append bot reply without removing previous messages
            setChat((prev) => [
                ...prev,
                { text: data.answer, sender: "bot" }
            ]);

        } catch (error) {
            console.error("Chatbot error:", error);

            setChat((prev) => [
                ...prev,
                {
                    text: "Sorry, something went wrong. Please try again.",
                    sender: "bot"
                }
            ]);
        }
    };



    return (
        <div className="chatbot-container">

        <div className="chat-header">
            <h3>Gold Palace</h3>
            <p>Online | Ready to help</p>
        </div>

        <div className="chat-messages">
            {chat.map((msg, index) => (
            <div
                key={index}
                className={`message ${msg.sender === "bot" ? "bot-message" : "user-message"}`}
            >
                {msg.text}
            </div>
            ))}
        </div>

            
        <div className="chat-search">
            <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
            }}
            />

            <button onClick={handleSend}>
            ➤
            </button>
        </div>

        <div className="chat-footer">
            Gold Palace Assistant
        </div>

        </div>
    );
}

export default Chatbot;
