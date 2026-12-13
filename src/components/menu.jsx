import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentUser } from "../redux/Reducers/userReducer.js";

export const Menu = () => {
const currentUser = useSelector((state) => state.myUsers.currentUser)
const dispatch = useDispatch()
const navigate = useNavigate()

const logout = () => {
    dispatch(setCurrentUser(null))
    navigate("/myhome")
}

  return (
    <nav>
      <Link to="/myhome" className="brand-name">
        <img src="/logo.svg" alt="" />
        אתר מתכונים
      </Link>
      <ul>
        <li><Link to="/myhome">דף הבית</Link></li>
        {!currentUser && (
          <li><Link to="/login">התחברות</Link></li>
        )}

        {currentUser && (
          <li><Link to="/add-recipe">הוספת מתכון</Link></li>
        )}
        {currentUser && (
          <li><Link to="/my-favorites">המועדפים שלי</Link></li>
        )}
        {currentUser && (
          <li><button onClick={logout}>התנתקות</button></li>
        )}
      </ul>
    </nav>
  );
};
