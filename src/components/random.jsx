import React, { useEffect, useState } from "react";

function RandomQuote() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(true);

  // Function to fetch random quote
  const fetchQuote = async () => {
    setLoading(true);
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();
    setQuote(data.content);
    setAuthor(data.author);
    setLoading(false);
  };

  // Fetch quote every 5 seconds
  useEffect(() => {
    fetchQuote(); // fetch immediately on load

    const interval = setInterval(() => {
      fetchQuote();
    }, 5000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Random Quote Generator</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <p style={{ fontSize: "20px", fontStyle: "italic" }}>"{quote}"</p>
          <h4>- {author}</h4>
        </div>
      )}
    </div>
  );
}

export default RandomQuote;
