import {createSlice} from "@reduxjs/toolkit"

const counterSlice= createSlice({
    name:"counter",
    initialState:{
        count:10,
        theme:"light"
    },
    reducers :{
        increment:(state)=>{
            state.count += 1
        },

        decrement:(state)=>{
            state.count -= 1
        },
         
        toggleTheme: (state)=>{
            state.theme ='dark'
        },

        changeLight :(state)=>{
            state.theme ='light'
        }
    }
})

export const {increment, decrement,changeLight,toggleTheme}=  counterSlice.actions
export default counterSlice.reducer