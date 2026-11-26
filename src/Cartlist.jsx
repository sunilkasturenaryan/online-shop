import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import {addItem,removeItem,clearItem} from "./redux/slice"
function Cartlist(){
const cartCount = useSelector((state) => state.cart.items);
const [cartItem,setCartitem]=useState(cartCount)
const dispatch=useDispatch()
const manageQuantity=(id,q)=>{
      
  let quantity= parseInt(q) > 1 ? parseInt(q) : 1
  //console.log("sssssssssss",tquantity)  
  const cartTempItem=cartItem.map((item)=>{
        return item.id==id ? {...item,quantity} : item
     })
     //localStorage.clear(); 
     //console.log(cartTempItem)
     setCartitem(cartTempItem)
  }
return <div className="cart-container">
    <div className="cart-header">
      <h2>Your Cart Items</h2>
      <span>{cartItem.length} Items</span>
    </div>
   <div>
  
  {
    cartItem.length > 0 ? cartItem.map(
      (ele)=>(
        <div key={ele.id} className="cart-item">
        <div className="item-info">
           <img src={ ele.thumbnail} />
           <div className="item-details">
            <h4>{ele.title}</h4>
            <p>{ele.brand}</p>
           </div>
          </div>
          <div className="items-actions">
            <div style={{display:'flex'}}>
           <input type="number" style={{margin:'15px'}} onChange={(e)=>manageQuantity(ele.id,e.target.value) } value={ele.quantity?ele.quantity:1} placeholder="Enter the value" />
              <div >
                
               <span className="price">{(ele.quantity ? ele.price*ele.quantity : ele.price).toFixed(2)}</span>
               <button onClick={() => dispatch(removeItem(ele.id))} className="btn">Remove</button>
             </div>
           </div>
          </div>
        </div>
      )
    ):<div>No Items</div>

  }

   </div>  
   <div className="cart-footer">
    Total:{cartItem.reduce((sum,item)=> item.quantity? sum + item.price * item.quantity : sum + item.price,0).toFixed(2)}
   </div>
   <button className="btn">Place Order</button>
  </div>
} 

export default Cartlist