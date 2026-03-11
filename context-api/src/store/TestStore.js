import {create} from 'zustand'

//create store
export const useTest=create((set)=>({    //it returns a hook
    //state
    x:10,
    y:20,
    user:{
        name:"vikas",
        age:10
    },
    //functions to modify state
    incrementx:()=>set((state)=>({x:state.x+1})),
    decrementx:()=>set((state)=>({x:state.x-1})),
     incrementy:()=>set((state)=>({y:state.y+1})),
     incrementxByValue:(v)=>set((state)=>({x:state.x+v})),
     updateUser:()=>set((state)=>({user:{...state.user,age:20}}))
})) 