import { useDispatch, useSelector } from "react-redux";
import { addRecipeToFavorites, removeRecipeFromFavorites, deleteRecipeInUserFavoritesRecipes } from "../redux/Reducers/userReducer.js"
import { deleteRecipeFromRecipes } from "../redux/Reducers/recipeReducer.js"
import { useNavigate } from "react-router-dom";

export const HomePage = () => {
    const currentUser = useSelector(state => state.myUsers.currentUser);
    const recipesList = useSelector(state => state.myRecipes.recipes);
    const isManager = Boolean(currentUser && currentUser.isManager)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const toggleFavorite = (recipeId) => {
        if (currentUser.favoriteList.includes(recipeId)) {
            dispatch(removeRecipeFromFavorites(recipeId))
        } else {
            dispatch(addRecipeToFavorites(recipeId))
        }
    }

    const deleteRecipe = (recipeId) => {
        dispatch(deleteRecipeFromRecipes(recipeId))
        dispatch(deleteRecipeInUserFavoritesRecipes(recipeId))
    }

    const moreInformation = (recipeId) => {
        navigate(`/more-information/${recipeId}`)
    }

    const editRecipe = (recipeId) => {
        navigate(`/add-recipe/${recipeId}`)
    }

    return (
        <div>
            
            <p className="hello">שלום {currentUser?.name || "אורח"}</p>
            <h2 className="page-title">המתכונים שלנו</h2>
            <div className="recipe-list">
                {recipesList.map((recipe) => {
                    const canDelete = Boolean(
                        currentUser && (recipe.userId === currentUser.id || isManager)
                    )
                    const canEdit = Boolean(currentUser && recipe.userId === currentUser.id)
                    const isFavorite = Boolean(currentUser && currentUser.favoriteList.includes(recipe.id))

                    return (
                        <div key={recipe.id} className="recipe-card">
                            <img src={`/recipesImages/${recipe.img}`} alt={recipe.name} />
                            <h3>{recipe.name}</h3>
                            <p>זמן הכנה: {recipe.prepTimeMinutes} דקות</p>
                            <p>דרגת קושי: {recipe.difficulty ? recipe.difficulty : "לא צוינה"}</p>
                            <div className="card-buttons">
                                {currentUser && (
                                    <button onClick={() => toggleFavorite(recipe.id)}>
                                        {isFavorite ? "הסרה ממועדפים" : "הוספה למועדפים"}
                                    </button>
                                )}
                                {canEdit && (
                                    <button onClick={() => editRecipe(recipe.id)}>עדכון מתכון</button>
                                )}
                                {canDelete && (
                                    <button onClick={() => deleteRecipe(recipe.id)}>מחיקת מתכון</button>
                                )}
                                <button onClick={() => moreInformation(recipe.id)}>פרטים נוספים</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};
