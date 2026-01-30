import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import AI from "./pages/AI";
import GroupOrder from "./pages/GroupOrder";
import Payment from "./pages/Payment";
import Tracking from "./pages/Tracking";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import VoiceAssistant from "./components/VoiceAssistant";

function App() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <Router>
      <VoiceAssistant foods={[]} setCart={setCart} />



      <Navbar cartCount={cart.length} />
      
      <Routes>
        
        <Route path="/" element={<Home cart={cart} setCart={setCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/group" element={<GroupOrder />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
      
      <Footer />
    </Router>
  );
}

export default App;
