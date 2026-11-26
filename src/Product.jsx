import { useDispatch,useSelector } from "react-redux"
//import { TypedUseSelectorHook } from "react-redux"
import AddToCart from "./AddToCart"
import {addItem,removeItem,clearItem} from "./redux/slice"
import { useEffect } from "react"
import {fetchproducts} from "./redux/products"
const Product =()=>{
const dispatch=useDispatch()
useEffect(()=>{dispatch(fetchproducts())},[])
const ProductItems = useSelector((state) => state.products.items);
const cartCount = useSelector((state) => state.cart.items);
return (
  <div className="grid">
    {ProductItems &&
      ProductItems.map((item) => {
        return (
          <div className="card" key={item.id}>
            <img src={item.thumbnail} alt={item.title} />
            <div className="content">
              <div className="title">{item.title}</div>
              <div className="brand">{item.brand}</div>
              <div className="price">{item.price}</div>
              <div className="rating">{item.rating}</div>
              {
                cartCount.find((ele)=>ele.id===item.id)?
                <button onClick={() => dispatch(removeItem(item.id))} className="add-cart">Remove cart</button>:            
                <button onClick={()=> dispatch(addItem(item))} className="add-cart">Add to cart</button>
              }
              </div>
          </div>
        );
      })}
  </div>
);
}


export default Product