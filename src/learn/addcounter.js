import { createSlice } from '@reduxjs/toolkit';

const Addcounter = createSlice({
    name:'addcart',
    initialState:{value : 0,cartitem : []},
    reducers:{
        addtocart : (state,action) => {
            state.value = state.value + action.payload.value;
            state.cartitem.push(action.payload)
        },
        removetocart : (state,action) => {
            if(state.value == 0){
                return;
            }else{
                state.value = state.value - action.payload.value;
            }

            const index = state.cartitem.findIndex(
                item => item.title === action.payload.title
            );
            if (index !== -1) {
                state.cartitem.splice(index, 1);
            }
        }
    }
})

export const { addtocart,removetocart } = Addcounter.actions;
export default Addcounter.reducer;