import "./App.css";
import { useState, useEffect } from "react";

// ✅ Base URL with fallback
const BASE_URL = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 1,
    comment: "",
  });
  const [message, setMessage] = useState("");
  const [average, setAverage] = useState({
    average_rating: 0,
    total_feedbacks: 0,
  });

  // Fetch feedbacks
  const fetchFeedbacks = () => {
    fetch(`${BASE_URL}/feedback`)
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch((err) => console.error(err));

    fetch(`${BASE_URL}/feedback/average`)
      .then((res) => res.json())
      .then((data) => setAverage(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch(`${BASE_URL}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          rating: parseInt(formData.rating),
        }),
      });

      if (res.status === 201) {
        setMessage("Feedback submitted successfully!");
        setFormData({ name: "", email: "", rating: 1, comment: "" });
        fetchFeedbacks();
      } else {
        const data = await res.json();
        setMessage("Error: " + JSON.stringify(data));
      }
    } catch (err) {
      console.error(err);
      setMessage("Error submitting feedback");
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Feedback App</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br />

        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={formData.rating}
          onChange={handleChange}
          required
        />
        <br />

        <textarea
          name="comment"
          placeholder="Comment"
          value={formData.comment}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Submit Feedback</button>
      </form>

      {message && <p>{message}</p>}

      <h2>
        Average Rating: {average.average_rating} ⭐ ({average.total_feedbacks}{" "}
        feedbacks)
      </h2>

      <h2>All Feedbacks:</h2>
      <ul>
        {feedbacks.map((f) => (
          <li key={f._id}>
            <b>{f.name}</b> ({f.email}) — Rating: {f.rating}
            <br />
            {f.comment}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
