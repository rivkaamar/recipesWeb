import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./Reducers/userReducer"
import recipeReducer from "./Reducers/recipeReducer"

export const mystore = configureStore(
    {
        reducer: { myRecipes: recipeReducer, myUsers: userReducer }
    }
)
