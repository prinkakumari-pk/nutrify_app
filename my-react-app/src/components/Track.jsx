/* eslint-disable no-unused-vars */
import { useContext,  useState } from "react";
import axios from "axios";
import { UserContext } from "../contexts/UserContext";
import Food from "./Food";
import Header from './Header'


export default function Track() {
   const loggedData = useContext(UserContext);

    const [foodItems,setFoodItems] = useState([]);

    const [food,setFood] = useState(null);


  async function searchFood(event) {
    const value = event.target.value;
    setQuery(value);

    if (!value.trim()) {
      setFoodItems([]);
      return;
    }

    const token = loggedData.loggedUser.token;

    try {
      const res = await axios.get(`http://localhost:8000/foods/${value}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.data.message) setFoodItems(res.data);
      else setFoodItems([]);
    } catch (error) {
      console.error("Error fetching food:", error);
      setFoodItems([]);
    }
  }

  return (
        <>

            <section className="container track-container">

                <Header/>

                <div className="search">

                    <input className="search-inp" onChange={searchFood}
                    type="search" placeholder="Search Food Item"/>

                    {
                        foodItems.length!==0?(
                            <div className="search-results">

                                {
                                    foodItems.map((item)=>{
                                        return (
                                            <p className="item" onClick={()=>{
                                                setFood(item);
                                            }} key={item._id}>{item.name}</p>
                                        )
                                    })
                                }

                            </div> 
                        ):null
                    }

                     

                </div>

                {
                    food!==null?(
                        <Food food = {food}/>
                    ):null
                }  
               



            </section>

        </>
    )
}