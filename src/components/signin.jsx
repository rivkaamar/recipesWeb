import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addUser, setCurrentUser } from "../redux/Reducers/userReducer.js"
import { useNavigate } from "react-router-dom";

export const Signin = () => {
    const usersList = useSelector(state => state.myUsers.users)
    const navigate = useNavigate()
    const [newUser, setNewUser] = useState({ name: "", email: "", password: "" })
    const [errors, setErrors] = useState({ name: "", email: "", password: "" })
    const dispatch = useDispatch()

    const saveNewUser = () => {
        const newErrors = {}
        let isValid = true

  
        if (!newUser.name?.trim()) {
            newErrors.name = "לא הוכנס שם"
            isValid = false
        }
        if (!newUser.email?.trim()) {
            newErrors.email = "לא הוכנס מייל"
            isValid = false
        } else if (usersList.some((u) => u.email === newUser.email.trim())) {
            newErrors.email = "המייל כבר רשום במערכת"
            isValid = false
        }
        if (!newUser.password?.trim()) {
            newErrors.password = "לא הוכנסה סיסמא"
            isValid = false
        }
        setErrors(newErrors)

        if (isValid) {
            const lastId =
                usersList.length > 0
                    ? Math.max(...usersList.map((u) => Number(u.id) || 0))
                    : 0;
            const newUserEnd = {
                ...newUser,
                name: newUser.name.trim(),
                email: newUser.email.trim(),
                id: (lastId + 1).toString(),
                favoriteList: [],
                isManager: false,
            }
            dispatch(addUser(newUserEnd))
            dispatch(setCurrentUser(newUserEnd))
            setNewUser({ name: "", email: "", password: "" })
            navigate('/myhome')
        }
    }

    return (
        <div className="form-box">
            <h2>הרשמה</h2>
            {errors.name && <p className="error">{errors.name}</p>}
            <input type="text" placeholder="שם" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
            {errors.email && <p className="error">{errors.email}</p>}
            <input type="text" placeholder="מייל" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
            {errors.password && <p className="error">{errors.password}</p>}
            <input type="password" placeholder="סיסמא" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
            <button onClick={saveNewUser}>הרשמה</button>
        </div>
    )
}
