import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchproducts = createAsyncThunk('products',async ()=>{
  const resp =await fetch('https://dummyjson.com/products')
  const jsonresp=await resp.json()
  return jsonresp.products
});

const initialState={
items:[],
status:undefined,
error:null

}


const productslice=createSlice({
  name:"Productsslice",
  initialState,
  extraReducers:(builder)=>{
    builder.addCase(fetchproducts.fulfilled,(state,action)=>{
      state.status='successed',
      state.items=action.payload
    })
  }  

})

export default productslice.reducer
