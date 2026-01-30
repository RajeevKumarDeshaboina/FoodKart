from flask import Flask, request, jsonify
import pandas as pd

app = Flask(__name__)

# Sample food dataset
food_data = pd.DataFrame({
    "name": ["Biryani", "Pizza", "Burger", "Momos", "Pasta", "Sandwich"],
    "category": ["Indian", "Italian", "FastFood", "Chinese", "Italian", "FastFood"]
})

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    user_orders = data.get("orders", [])

    # If no order history, return popular items
    if not user_orders:
        return jsonify(["Biryani", "Pizza"])

    # Find categories of ordered items
    user_categories = food_data[food_data["name"].isin(user_orders)]["category"]

    # Recommend foods from same categories, excluding already ordered
    recommendations = food_data[
        (food_data["category"].isin(user_categories)) &
        (~food_data["name"].isin(user_orders))
    ]["name"].tolist()

    # Fallback if nothing found
    if not recommendations:
        recommendations = ["Pizza", "Burger"]

    return jsonify(recommendations)

if __name__ == "__main__":
    app.run(port=8000, debug=True)
