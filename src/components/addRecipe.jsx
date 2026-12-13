import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import { addRecipe, updateRecipe } from "../redux/Reducers/recipeReducer.js"
import { AddIngredient } from "./addIngredient.jsx"

export const AddRecipe = () => {
    const { id } = useParams()
    const currentUser = useSelector((state) => state.myUsers.currentUser)
    const recipesList = useSelector((state) => state.myRecipes.recipes)
    const recipeToEdit = recipesList.find((recipe) => recipe.id === id)
    const dispatch = useDispatch()
    const navigate = useNavigate()


    const [newRecipe, setNewRecipe] = useState(
        recipeToEdit
            ? {
                name: recipeToEdit.name,
                description: recipeToEdit.description,
                img: recipeToEdit.img,
                servingsAmount: recipeToEdit.servingsAmount,
                prepTimeMinutes:recipeToEdit.prepTimeMinutes,
                category: recipeToEdit.category,
                difficulty: recipeToEdit.difficulty ?(recipeToEdit.difficulty) : "",
                ingredients: recipeToEdit.ingredients,
                instructions: recipeToEdit.instructions
            }
            : {
                name: "",
                description: "",
                img: "",
                servingsAmount: "",
                prepTimeMinutes: "",
                category: "",
                difficulty: "",
                ingredients: [{ name: "", amount: "" }],
                instructions: ""
            }
    )
    const [errors, setErrors] = useState({})

    const changeIngredientName = (index, value) => {
        const ingredientsCopy = [...newRecipe.ingredients]
        ingredientsCopy[index] = { ...ingredientsCopy[index], name: value }
        setNewRecipe({ ...newRecipe, ingredients: ingredientsCopy })
    }

    const changeIngredientAmount = (index, value) => {
        const ingredientsCopy = [...newRecipe.ingredients]
        ingredientsCopy[index] = { ...ingredientsCopy[index], amount: value }
        setNewRecipe({ ...newRecipe, ingredients: ingredientsCopy })
    }

    const addEmptyIngredient = () => {
        setNewRecipe({
            ...newRecipe,
            ingredients: [...newRecipe.ingredients, { name: "", amount: "" }]
        })
    }

    const removeIngredient = (indexToRemove) => {
        const updatedIngredients = newRecipe.ingredients.filter((_, index) => index !== indexToRemove)
        setNewRecipe({ ...newRecipe, ingredients: updatedIngredients })
    }

    const saveNewRecipe = () => {
        const newErrors = {}
        let isValid = true

        if (!newRecipe.name?.trim()) {
            newErrors.name = "לא הוכנס שם מתכון"
            isValid = false
        }
        if (!newRecipe.img?.trim()) {
            newErrors.img = "לא הוכנסה תמונה"
            isValid = false
        }
        if (!newRecipe.servingsAmount?.trim()) {
            newErrors.servingsAmount = "לא הוכנסה כמות מנות"
            isValid = false
        }

        if (newRecipe.prepTimeMinutes === "" || isNaN(Number(newRecipe.prepTimeMinutes)) || Number(newRecipe.prepTimeMinutes) <= 0) {
            newErrors.prepTimeMinutes = "לא הוכנס זמן הכנה"
            isValid = false
        }
        if (!newRecipe.category?.trim()) {
            newErrors.category = "לא נבחרה קטגוריה"
            isValid = false
        }
        if (newRecipe.difficulty !== "" && (isNaN(Number(newRecipe.difficulty)) || Number(newRecipe.difficulty) < 1 || Number(newRecipe.difficulty) > 10)) {
            newErrors.difficulty = "דרגת קושי צריכה להיות מספר בין 1 ל-10"
            isValid = false
        }
        if (!newRecipe.instructions?.trim()) {
            newErrors.instructions = "לא הוכנסו הוראות הכנה"
            isValid = false
        }

        const filledIngredients = newRecipe.ingredients.filter(
            (ing) => ing.name.trim() !== "" || ing.amount !== ""
        )
        if (filledIngredients.length === 0) {
            newErrors.ingredients = "לא הוכנסו רכיבים"
            isValid = false
        } else if (filledIngredients.some((ing) => ing.name.trim() === "" || ing.amount === "" || isNaN(Number(ing.amount)) || Number(ing.amount) <= 0)) {
            newErrors.ingredients = "בכל רכיב צריך שם וכמות מספרית"
            isValid = false
        }

        setErrors(newErrors)
        if (!isValid) {
            return
        }

        const lastId = recipesList.length > 0
            ? Math.max(...recipesList.map((r) => Number(r.id) || 0))
            : 0

        const recipeToSave = {
            id: id ? id : (lastId + 1).toString(),
            name: newRecipe.name.trim(),
            description: newRecipe.description.trim(),
            img: newRecipe.img.trim(),
            servingsAmount: newRecipe.servingsAmount.trim(),
            prepTimeMinutes: Number(newRecipe.prepTimeMinutes),
            category: newRecipe.category,
            difficulty: newRecipe.difficulty === "" ? null : Number(newRecipe.difficulty),
            ingredients: filledIngredients.map((ing) => ({
                name: ing.name.trim(),
                amount: Number(ing.amount)
            })),
            instructions: newRecipe.instructions.trim(),
            userId: id ? recipeToEdit.userId : currentUser.id
        }

        if (id) {
            dispatch(updateRecipe(recipeToSave))
        } else {
            dispatch(addRecipe(recipeToSave))
        }
        navigate("/myhome")
    }

    if (!currentUser) {
        return <Navigate to="/login" />
    }

    if (id && !recipeToEdit) {
        return (
            <div className="form-box">
                <p>המתכון לא נמצא</p>
                <Link to="/myhome">חזרה לדף הבית</Link>
            </div>
        )
    }

    if (id && recipeToEdit.userId !== currentUser.id) {
        return (
            <div className="form-box">
                <p>אפשר לעדכן רק מתכון שלך</p>
                <Link to="/myhome">חזרה לדף הבית</Link>
            </div>
        )
    }

    return (
        <div className="form-box">
            <h2>{id ? "עדכון מתכון" : "הוספת מתכון"}</h2>

            {errors.name && <p className="error">{errors.name}</p>}
            <input type="text" placeholder="שם מתכון" value={newRecipe.name} onChange={(e) => setNewRecipe({ ...newRecipe, name: e.target.value })} />

            <input type="text" placeholder="תיאור (לא חובה)" value={newRecipe.description} onChange={(e) => setNewRecipe({ ...newRecipe, description: e.target.value })} />

            {errors.img && <p className="error">{errors.img}</p>}
            <input type="text" placeholder="שם תמונה" value={newRecipe.img} onChange={(e) => setNewRecipe({ ...newRecipe, img: e.target.value })} />

            {errors.servingsAmount && <p className="error">{errors.servingsAmount}</p>}
            <input type="text" placeholder="כמות מנות" value={newRecipe.servingsAmount} onChange={(e) => setNewRecipe({ ...newRecipe, servingsAmount: e.target.value })} />

            {errors.prepTimeMinutes && <p className="error">{errors.prepTimeMinutes}</p>}
            <input type="number" placeholder="זמן הכנה בדקות" value={newRecipe.prepTimeMinutes} onChange={(e) => setNewRecipe({ ...newRecipe, prepTimeMinutes: e.target.value })} />

            {errors.category && <p className="error">{errors.category}</p>}
            <select
                value={newRecipe.category}
                onChange={(e) => setNewRecipe({ ...newRecipe, category: e.target.value })}
            >
                <option value="">בחר קטגוריה</option>
                <option value="חלבי">חלבי</option>
                <option value="פרווה">פרווה</option>
                <option value="בשרי">בשרי</option>
            </select>

            {errors.difficulty && <p className="error">{errors.difficulty}</p>}
            <input type="number" placeholder="דרגת קושי 1-10 (לא חובה)" value={newRecipe.difficulty} onChange={(e) => setNewRecipe({ ...newRecipe, difficulty: e.target.value })} />

            <p>רכיבים</p>
            {errors.ingredients && <p className="error">{errors.ingredients}</p>}
            {newRecipe.ingredients.map((ing, index) => (
                <div className="ingredient-row" key={index}>
                    <AddIngredient
                        name={ing.name}
                        amount={ing.amount}
                        onNameChange={(value) => changeIngredientName(index, value)}
                        onAmountChange={(value) => changeIngredientAmount(index, value)}
                    />
                    <button type="button" onClick={() => removeIngredient(index)}>מחק</button>
                </div>
            ))}
            <button type="button" className="add-more" onClick={addEmptyIngredient}>+ רכיב נוסף</button>

            {errors.instructions && <p className="error">{errors.instructions}</p>}
            <textarea
                placeholder="הוראות הכנה"
                value={newRecipe.instructions}
                onChange={(e) => setNewRecipe({ ...newRecipe, instructions: e.target.value })}
            />

            <button type="button" onClick={saveNewRecipe}>
                {id ? "שמירת עדכון" : "הוספת המתכון"}
            </button>
        </div>
    )
}
