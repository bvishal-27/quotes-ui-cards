import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const getQuotes = async () => {
    try {
      const response = await axios.get(
        "https://api.freeapi.app/api/v1/public/quotes"
      );
      setQuotes(response.data.data.data.slice(0, 10));
    } catch (error) {
      console.error("Error while fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuotes();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Daily Quotes</h1>

      {loading ? (
        <div className="loader"></div>
      ) : (
        <div className="grid">
          {quotes.map((item) => (
            <div className="card" key={item._id}>
              <span className="quote-icon">“</span>
              <p className="quote">{item.content}</p>
              <h4 className="author">— {item.author || "Unknown"}</h4>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;