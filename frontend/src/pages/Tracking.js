import { useEffect, useState } from "react";

const statuses = ["Confirmed", "Preparing", "Picked", "Out for Delivery", "Delivered"];

function Tracking() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page">
      <h2>Live Tracking</h2>

      <div className="tracking-container">
        {statuses.map((status, i) => (
          <div key={i} className={`tracking-step ${i <= current ? "active" : ""}`}>
            <div className="circle">{i + 1}</div>
            <p>{status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tracking;
