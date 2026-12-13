import { useState } from "react"
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentUser } from "../redux/Reducers/userReducer.js"

export const Login = () => {
    const usersList = useSelector(state => state.myUsers.users)
    const [user, setUser] = useState({ email: "", password: "" })
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const funcValid = () => {
        const matchedUser = usersList.find(
            (u) => u.email === user.email && u.password === user.password
        )
        if (matchedUser) {
            dispatch(setCurrentUser(matchedUser))
            navigate('/myhome')
        }
        else {
            navigate('/signin')
        }
    }

    return (
        <div className="form-box">
            <h2>כניסה</h2>
            <input type="text" placeholder="הכנס מייל" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} />
            <input type="password" placeholder="הכנס סיסמא" value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} />
            <button onClick={() => funcValid()}>כניסה</button>
            <p className="form-link">
                <Link to="/signin">אין לך חשבון? צור אותו עכשיו</Link>
            </p>
        </div>
    )
}
