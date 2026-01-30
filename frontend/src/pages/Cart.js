function Cart({ cart, setCart }) {
  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>{item.name} × {item.qty}</span>
              <button onClick={() => removeItem(index)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button onClick={() => window.location.href = "/payment"}>
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
