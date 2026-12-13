import { Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "./homePage";
import { Login } from "./login";
import { Signin } from "./signin";
import { AddRecipe } from "./addRecipe";
import { MoreInformationRecipe } from "./moreInformationRecipe";
import { MyFavorites } from "./myFavorites";

export const Routing = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/myhome" replace />} />
            <Route path="/myhome" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/add-recipe" element={<AddRecipe />} />
            <Route path="/add-recipe/:id" element={<AddRecipe />} />
            <Route path="/more-information/:id" element={<MoreInformationRecipe />} />
            <Route path="/my-favorites" element={<MyFavorites />} />
        </Routes>
    )
}
