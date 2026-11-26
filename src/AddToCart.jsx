import { useEffect, useState } from "react";
import { useSelector } from "react-redux"
import { Link } from "react-router-dom";

const AddToCart =()=>{
//const selector=useSelector((state)=>state.cart.value)
const cartCount = useSelector((state) => state.cart.items);
const [cartitems,setcartitems]=useState(cartCount)
useEffect(()=>{setcartitems(cartCount)},[cartCount])
//console.log("dddddd",cartCount)
return (
         
    <div className="cart">
      <Link to="/Cartlist">
      <img src="https://img.icons8.com/material/24/ffffff/shopping-cart.png" className="cart-icon" alt="Cart" />
      <span className="cart-icon">🛒</span>
      <span className="cart-count">{cartCount.length?cartCount.length:0}</span>
      </Link>
    </div>

)

}

export default AddToCart