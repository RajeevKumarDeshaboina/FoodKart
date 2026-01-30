import { useEffect, useState } from "react";
import axios from "axios";

function AI() {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    fetchAI();
  }, []);

  const fetchAI = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/ai/recommend", {
        orders: ["Biryani"]
      });
      setRecommendations(res.data);
    } catch (err) {
      console.log("AI error");
    }
  };

  return (
    <div className="page">
      <h2>AI Recommendations 🤖</h2>

      <div className="card-container">
        {recommendations.map((item, i) => (
          <div className="card" key={i}>
            <h3>{item}</h3>
            <p>Recommended for you</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AI;
