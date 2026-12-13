import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    users: [

        {
            id: "101",
            name: "רבקה עמאר",
            email: "rivka.amar@example.com",
            password: "Password101!",
            favoriteList: ["1", "3", "4", "9", "10"],
            isManager: true
        },
        {
            id: "102",
            name: "דניאל לוי",
            email: "daniel.levi@example.com",
            password: "Password102!",
            favoriteList: ["3", "7"],
            isManager: false
        },
        {
            id: "103",
            name: "מיכל אברהם",
            email: "michal.avraham@example.com",
            password: "Password103!",
            favoriteList: ["4", "9"],
            isManager: false
        },
        {
            id: "104",
            name: "יונתן מזרחי",
            email: "yonatan.mizrahi@example.com",
            password: "Password104!",
            favoriteList: ["5", "8"],
            isManager: false
        },
        {
            id: "105",
            name: "אורי שפירא",
            email: "ori.shapira@example.com",
            password: "Password105!",
            favoriteList: ["6", "2", "7"],
            isManager: false
        },
        {
            id: "106",
            name: "תמר דוד",
            email: "tamar.david@example.com",
            password: "Password106!",
            favoriteList: ["1", "4", "10"],
            isManager: false
        },
        {
            id: "107",
            name: "איתי גולן",
            email: "itai.golan@example.com",
            password: "Password107!",
            favoriteList: ["3", "5"],
            isManager: false
        },
        {
            id: "108",
            name: "הילה רוזן",
            email: "hila.rozen@example.com",
            password: "Password108!",
            favoriteList: ["2", "6", "9"],
            isManager: false
        },
        {
            id: "109",
            name: "רון כץ",
            email: "ron.katz@example.com",
            password: "Password109!",
            favoriteList: ["7", "8"],
            isManager: false
        },
        {
            id: "110",
            name: "שירה ברק",
            email: "shira.barak@example.com",
            password: "Password110!",
            favoriteList: ["1", "3", "10"],
            isManager: false
        }
    ],
    currentUser: null,
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addUser: (state, action) => {
            state.users.push(action.payload)
        },
        setCurrentUser: (state, action) => {
            state.currentUser = action.payload
        },
        addRecipeToFavorites: (state, action) => {
            if (!state.currentUser.favoriteList.includes(action.payload)) {
                state.currentUser.favoriteList.push(action.payload)
            }

            const userInList = state.users.find((u) => u.email === state.currentUser.email)
            if (userInList && !userInList.favoriteList.includes(action.payload)) {
                userInList.favoriteList.push(action.payload)
            }
        },
        removeRecipeFromFavorites: (state, action) => {
            const recipeId = action.payload
            if (!state.currentUser) {
                return
            }
            state.currentUser.favoriteList = state.currentUser.favoriteList.filter((id) => id !== recipeId)
            const userInList = state.users.find((u) => u.email === state.currentUser.email)
            if (userInList) {
                userInList.favoriteList = userInList.favoriteList.filter((id) => id !== recipeId)
            }
        },
        deleteRecipeInUserFavoritesRecipes: (state, action) => {
            const recipeId = action.payload

            state.users = state.users.map((user) => ({
                ...user,
                favoriteList: user.favoriteList.filter((id) => id !== recipeId)
            }))
            if (state.currentUser) {
                state.currentUser.favoriteList = state.currentUser.favoriteList.filter((id) => id !== recipeId)
            }
        }
    }
})

export const {
    setCurrentUser,
    addUser,
    addRecipeToFavorites,
    removeRecipeFromFavorites,
    deleteRecipeInUserFavoritesRecipes
} = userSlice.actions
export default userSlice.reducer
