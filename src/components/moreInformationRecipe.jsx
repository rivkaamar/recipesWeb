import { useSelector } from "react-redux"
import { Link, useParams } from "react-router-dom"

export const MoreInformationRecipe = () => {
    const { id } = useParams()
    const recipe = useSelector((state) =>
        state.myRecipes.recipes.find((r) => r.id === id)
    )

    if (!recipe) {
        return (
            <div className="form-box">
                <p>המתכון לא נמצא</p>
                <Link to="/myhome">חזרה לדף הבית</Link>
            </div>
        )
    }

    return (
        <div className="details-page">
            <Link to="/myhome">חזרה לדף הבית</Link>
            <div className="details-card">
                <img src={`/recipesImages/${recipe.img}`} alt={recipe.name} />
                <div className="details-body">
                    <h2>{recipe.name}</h2>
                    <p className="details-description">{recipe.description ? recipe.description : "אין תיאור"}</p>
                    <div className="details-facts">
                        <p>זמן הכנה: {recipe.prepTimeMinutes} דקות</p>
                        <p>כמות מנות: {recipe.servingsAmount}</p>
                        <p>סיווג: {recipe.category}</p>
                        <p>דרגת קושי: {recipe.difficulty ? recipe.difficulty : "לא צוינה"}</p>
                    </div>
                    <h3>רכיבים</h3>
                    <ul className="details-ingredients">
                        {recipe.ingredients.map((ingr, index) => (
                            <li key={index}>
                                <span>{ingr.name}</span>
                                <span>{ingr.amount}</span>
                            </li>
                        ))}
                    </ul>
                    <h3>הוראות הכנה</h3>
                    <p className="instructions">{recipe.instructions}</p>
                </div>
            </div>
        </div>
    )
}
