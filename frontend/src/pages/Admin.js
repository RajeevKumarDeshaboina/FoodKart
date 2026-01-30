import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [foods, setFoods] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    const res = await axios.get("http://localhost:5000/api/foods");
    setFoods(res.data);
  };

  const addFood = async () => {
    await axios.post("http://localhost:5000/api/foods/add", {
      name, price, category, image
    });
    fetchFoods();
  };

  const deleteFood = async (id) => {
    await axios.delete(`http://localhost:5000/api/foods/${id}`);
    fetchFoods();
  };

  return (
    <div className="page">
      <h2>Admin Panel</h2>

      <div className="card">
        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
        <input placeholder="Category" onChange={(e) => setCategory(e.target.value)} />
        <input placeholder="Image URL" onChange={(e) => setImage(e.target.value)} />
        <button onClick={addFood}>Add Food</button>
      </div>

      <div className="card-container">
        {foods.map((food) => (
          <div className="card" key={food._id}>
            <img src={food.image} alt={food.name} />
            <h4>{food.name}</h4>
            <p>₹{food.price}</p>
            <button onClick={() => deleteFood(food._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
