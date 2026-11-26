import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: localStorage.getItem('cart')?JSON.parse(localStorage.getItem('cart')):[]
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state,actions) => {
      state.items.push(actions.payload)
      localStorage.setItem('cart',JSON.stringify(state.items))
    },
    removeItem: (state,actions) => {
      //console.log(actions.payload)
      const cartData=state.items.filter(item=>item.id != actions.payload)
      //console.log(cartData)
      state.items=cartData
      localStorage.setItem('cart',JSON.stringify(cartData))
      //state.value > 0 ? state.value -= 1:state.value;
    },
    clearItem: (state) => {
      state ? state.value = "":state.value
      localStorage.removeItem('cart');
      
    },
  },
});

export const { addItem, removeItem, clearItem } = cartSlice.actions;
export default cartSlice.reducer;