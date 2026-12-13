import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { removeRecipeFromFavorites } from "../redux/Reducers/userReducer.js";

export const MyFavorites = () => {
    const currentUser = useSelector((state) => state.myUsers.currentUser)
    const allRecipes = useSelector((state) => state.myRecipes.recipes)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    if (!currentUser) {
        return <Navigate to="/login" />
    }

    const favoriteRecipes = allRecipes.filter((recipe) =>
        currentUser.favoriteList.includes(recipe.id)
    )

    const moreInformation = (recipeId) => {
        navigate(`/more-information/${recipeId}`)
    }

    const removeFavorite = (recipeId) => {
        dispatch(removeRecipeFromFavorites(recipeId))
    }

    return (
        <div>
            <h2 className="page-title">המועדפים שלי</h2>
            {favoriteRecipes.length === 0 && (
                <p className="hello">עדיין אין מתכונים במועדפים</p>
            )}
            <div className="recipe-list">
                {favoriteRecipes.map((recipe) => (
                    <div key={recipe.id} className="recipe-card">
                        <img src={`/recipesImages/${recipe.img}`} alt={recipe.name} />
                        <h3>{recipe.name}</h3>
                        <p>זמן הכנה: {recipe.prepTimeMinutes} דקות</p>
                        <p>דרגת קושי: {recipe.difficulty ? recipe.difficulty : "לא צוינה"}</p>
                        <div className="card-buttons">
                            <button onClick={() => removeFavorite(recipe.id)}>הסרה ממועדפים</button>
                            <button onClick={() => moreInformation(recipe.id)}>פרטים נוספים</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
