import { useEffect, useState } from "react";
import axios from "axios";

function Home({ cart, setCart }) {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/foods");
      setFoods(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch foods", err);
      setLoading(false);
    }
  };

  const addToCart = (food) => {
    const existing = cart.find((item) => item._id === food._id);

    if (existing) {
      const updatedCart = cart.map((item) =>
        item._id === food._id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...food, qty: 1 }]);
    }
  };

const filteredFoods = foods.filter((food) => {
  const name = food.name || "";
  const category = food.category || "";

  return (
    (filter === "All" || category === filter) &&
    name.toLowerCase().includes(search.toLowerCase())
  );
});



  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <h1>FoodKart</h1>
        <p>Premium food delivered to your doorstep</p>
        <button className="voice-btn">🎤 Voice Order (Coming Soon)</button>
      </div>

      <div className="page">
        <div className="search-filter">
          <input
            placeholder="Search food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Indian">Indian</option>
            <option value="Italian">Italian</option>
            <option value="Fast Food">Fast Food</option>
            <option value="Chinese">Chinese</option>
          </select>
        </div>

        {loading ? (
          <p>Loading foods...</p>
        ) : (
          <div className="card-container">
            {filteredFoods.map((food) => (
              <div className="card" key={food._id}>
                <img src={food.image || "https://via.placeholder.com/300"} alt={food.name || "Food"} />

                <h3>{food.name}</h3>
                <p>₹{food.price}</p>
                <button onClick={() => addToCart(food)}>Add to Cart</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
