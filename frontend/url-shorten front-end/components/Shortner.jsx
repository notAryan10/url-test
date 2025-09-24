import { useState } from "react";
import axios from "axios";

export default function Shortener() {
  const [inputURL, setInputURL] = useState("")
  const [shortURL, setShortURL] = useState("")

  const handleShorten = async () => {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
      const res = await axios.post(`${API_BASE_URL}/api/url/shorten`, {
        originalUrl: inputURL,
      });
      setShortURL(res.data.shortUrl)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>URL Shortener</h1>
      <input type="text" placeholder="Enter URL" value={inputURL} onChange={(e) => setInputURL(e.target.value)} style={{ padding: "0.5rem", width: "300px" }}/>
      <button onClick={handleShorten} style={{ marginLeft: "1rem" }}>
        Shorten
      </button>
      {shortURL && (
        <div style={{ marginTop: "1rem" }}>
          Short URL: <a href={shortURL}>{shortURL}</a>
        </div>
      )}
    </div>
  )
}
