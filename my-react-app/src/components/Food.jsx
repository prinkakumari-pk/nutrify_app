/* eslint-disable no-unused-vars */
import { useState, useEffect, useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import axios from "axios";

export default function Food(props) {
  const [eatenQuantity, setEatenQuantity] = useState(100);
  const [food, setFood] = useState({});
  const [foodInitial, setFoodInitial] = useState({});

  const loggedData = useContext(UserContext);
  const token = loggedData.loggedUser.token;
  const userId= loggedData.loggedUser.id;

  useEffect(() => {
    setFood(props.food);
    setFoodInitial(props.food);
  }, [props.food]);

  function calculateMacros(event) {
    const quantity = Number(event.target.value);
    setEatenQuantity(quantity);

    const copyFood = { ...food };
    copyFood.protein = (foodInitial.protein * quantity) / 100;
    copyFood.carbohydrates = (foodInitial.carbohydrates * quantity) / 100;
    copyFood.fat = (foodInitial.fat * quantity) / 100;
    copyFood.fiber = (foodInitial.fiber * quantity) / 100;
    copyFood.calories = (foodInitial.calories * quantity) / 100;

    setFood(copyFood);
  }

  async function trackFoodItem() {
    const trackedItem = {
      userId: userId,
      foodId: food,
      details: {
        protein: food.protein,
        carbohydrates: food.carbohydrates,
        fat: food.fat,
        fiber: food.fiber,
        calories: food.calories,
      },
      quantity: eatenQuantity,
    };

    try {
      const response = await axios.post("http://localhost:8000/track", trackedItem, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      console.log("Item tracked successfully:", response.data);
    } catch (error) {
      console.error("Error tracking item:", error);
    }
  }

  return (
    <>
      {food && (
        <div className="food-card">
          <div
            className="food-img"
            style={{
              backgroundImage: `url(${food.imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "10px",
            }}
          ></div>

          <div className="food-header">
            <h2>{food.name}</h2>
            <p>
              ({food.calories} Kcal for {eatenQuantity}g)
            </p>
          </div>

          <div className="nutrients-container">
            <div className="nutrient protein">
              <p className="n-title">Protein</p>
              <p className="n-value">{food.protein} g</p>
            </div>
            <div className="nutrient carbs">
              <p className="n-title">Carbs</p>
              <p className="n-value">{food.carbohydrates} g</p>
            </div>
            <div className="nutrient fat">
              <p className="n-title">Fat</p>
              <p className="n-value">{food.fat} g</p>
            </div>
            <div className="nutrient fiber">
              <p className="n-title">Fibre</p>
              <p className="n-value">{food.fiber || 0} g</p>
            </div>
          </div>

          <input
            className="quantity"
            type="number"
            placeholder="Quantity in grams"
            onChange={calculateMacros}
          />
          <button className="btn" onClick={trackFoodItem}>
            Track
          </button>
        </div>
      )}
    </>
  );
}
