import {configureStore} from "@reduxjs/toolkit"
import cartReducer from "./slice"
import counterReducer from "./counter"
import productsreducer from "./products"
const store= configureStore({
  reducer:{
    cart:cartReducer,
    products:productsreducer
  }
})

export default store