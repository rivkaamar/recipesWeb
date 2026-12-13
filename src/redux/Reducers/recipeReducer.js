import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    recipes: [
        {
            id: "1",
            name: "חביתת ירק ועשבי תיבול",
            description: "חביתה אוורירית עם עשבי תיבול טריים לארוחת בוקר מהירה או ארוחה קלה.",
            img: "1image.jpeg",
            servingsAmount: "2 מנות",
            prepTimeMinutes: 10,
            category: "חלבי",
            difficulty: 2,
            ingredients: [
                { name: "ביצים", amount: 3 },
                { name: "חמאה (כפות)", amount: 1 },
                { name: "פטרוזיליה קצוצה (גרם)", amount: 10 },
                { name: "שמיר קצוץ (גרם)", amount: 10 },
                { name: "מלח (קורט)", amount: 1 }
            ],
            instructions: "1. טורפים בקערה את הביצים עם מלח, פלפל, פטרוזיליה ושמיר.\n2. ממיסים חמאה במחבת מונעת הידבקות על להבה בינונית.\n3. יוצקים את בלילת הביצים ומבשלים עד שהשוליים מתייצבים.\n4. מקפלים את החביתה לחצי, מבשלים דקה נוספת ומגישים חם.",
            userId: "101"
        },
        {
            id: "2",
            name: "סלט קינואה, בטטה ופקאן",
            description: "סלט משביע המשלב קינואה, קוביות בטטה צלויות ואגוזי פקאן קלויים.",
            img: "2image.jpeg",
            servingsAmount: "4 מנות",
            prepTimeMinutes: 20,
            category: "פרווה",
            difficulty: 4,
            ingredients: [
                { name: "קינואה מבושלת (כוסות)", amount: 1 },
                { name: "בטטה", amount: 1 },
                { name: "אגוזי פקאן (גרם)", amount: 50 },
                { name: "עלי בייבי רוקט (גרם)", amount: 40 },
                { name: "שמן זית (כפות)", amount: 2 }
            ],
            instructions: "1. מערבבים קוביות בטטה עם שמן זית, מלח ופלפל, ואופים ב-200 מעלות כ-20 דקות.\n2. מניחים בקערה את הקינואה המבושלת ואת עלי הרוקט.\n3. מוסיפים את הבטטה הצלויה ואת אגוזי הפקאן.\n4. מוסיפים את שארית שמן הזית ומיץ לימון, מערבבים בעדינות ומגישים.",
            userId: "101"
        },
        {
            id: "3",
            name: "שקשוקה קלאסית במחבת",
            description: "ביצים שלוקות ברוטב עגבניות ופלפל אדום מתובל במחבת.",
            img: "3image.jpeg",
            servingsAmount: "4 מנות",
            prepTimeMinutes: 15,
            category: "פרווה",
            difficulty: 5,
            ingredients: [
                { name: "ביצים", amount: 4 },
                { name: "עגבניות מרוסקות (גרם)", amount: 400 },
                { name: "שום (שיניים)", amount: 4 },
                { name: "פלפל אדום", amount: 1 },
                { name: "שמן זית (כפות)", amount: 2 }
            ],
            instructions: "1. מחממים שמן זית במחבת ומטגנים את הפלפל האדום כ-5 דקות.\n2. מוסיפים שום, פפריקה, כמון, מלח ופלפל ומערבבים כחצי דקה.\n3. יוצקים את העגבניות ומבשלים על אש נמוכה כ-8 דקות.\n4. יוצרים גומות ברוטב, שוברים ביצה לכל גומה ומבשלים עד שהחלבון מתייצב.",
            userId: "102"
        },
        {
            id: "4",
            name: "פסטה אלפרדו פטריות",
            description: "פסטה ברוטב שמנת עשיר עם פטריות מוקפצות, שום, חמאה ופרמזן.",
            img: "4image.jpeg",
            servingsAmount: "4 מנות",
            prepTimeMinutes: 20,
            category: "חלבי",
            difficulty: 7,
            ingredients: [
                { name: "פסטה פנה (גרם)", amount: 250 },
                { name: "פטריות שמפיניון (גרם)", amount: 250 },
                { name: "שמנת לבישול (מ״ל)", amount: 250 },
                { name: "חמאה (גרם)", amount: 30 },
                { name: "פרמזן מגורר (גרם)", amount: 50 }
            ],
            instructions: "1. מבשלים את הפסטה במים מומלחים עד שהיא מוכנה, ושומרים מעט ממי הבישול.\n2. ממיסים חמאה ומטגנים את הפטריות והשום.\n3. יוצקים שמנת ומבשלים בעדינות כ-4 דקות.\n4. מערבבים פנימה את הפרמזן והפסטה, מתבלים ומגישים.",
            userId: "103"
        },
        {
            id: "5",
            name: "עוף צלוי בתנור עם תפוחי אדמה ורוזמרין",
            description: "נתחי עוף ופלחי תפוחי אדמה אפויים בתנור עם רוזמרין טרי ושום.",
            img: "5image.jpeg",
            servingsAmount: "תבנית בינונית",
            prepTimeMinutes: 20,
            category: "בשרי",
            difficulty: 6,
            ingredients: [
                { name: "כרעי עוף", amount: 6 },
                { name: "תפוחי אדמה", amount: 4 },
                { name: "ענפי רוזמרין", amount: 4 },
                { name: "שמן זית (כפות)", amount: 4 },
                { name: "פפריקה (כפיות)", amount: 1 }
            ],
            instructions: "1. מחממים תנור ל-200 מעלות.\n2. מסדרים בתבנית את העוף, תפוחי האדמה והרוזמרין.\n3. מזלפים שמן זית ומתבלים בפפריקה, שום, מלח ופלפל.\n4. אופים 40 עד 45 דקות עד שהעוף מוכן ותפוחי האדמה שחומים.",
            userId: "104"
        },
        {
            id: "6",
            name: "מוקפץ טופו וירקות בסויה וג'ינג'ר",
            description: "קוביות טופו צרובות וירקות צבעוניים מוקפצים ברוטב סויה, שום וג'ינג'ר.",
            img: "6image.jpeg",
            servingsAmount: "3 מנות",
            prepTimeMinutes: 15,
            category: "פרווה",
            difficulty: 5,
            ingredients: [
                { name: "טופו קשה (גרם)", amount: 300 },
                { name: "גזר", amount: 1 },
                { name: "פלפל צהוב", amount: 1 },
                { name: "ברוקולי (כוסות)", amount: 1 },
                { name: "רוטב סויה (כפות)", amount: 3 }
            ],
            instructions: "1. צורבים את קוביות הטופו עד להזהבה ומניחים בצד.\n2. מקפיצים את הגזר, הפלפל והברוקולי 4 עד 5 דקות.\n3. מוסיפים שום, ג'ינג'ר ורוטב סויה ומחזירים את הטופו.\n4. מערבבים כ-2 דקות ומגישים.",
            userId: "105"
        },
        {
            id: "7",
            name: "מרק עדשים כתומות מחמם",
            description: "מרק עדשים כתומות עשיר עם כמון, כורכום וירקות.",
            img: "7image.jpeg",
            servingsAmount: "6 כוסות",
            prepTimeMinutes: 15,
            category: "פרווה",
            difficulty: 4,
            ingredients: [
                { name: "עדשים כתומות (כוסות)", amount: 1.5 },
                { name: "בצל", amount: 1 },
                { name: "גזר", amount: 2 },
                { name: "ציר ירקות (כוסות)", amount: 6 },
                { name: "כמון (כפיות)", amount: 1 }
            ],
            instructions: "1. מאדים בסיר את הבצל והגזר כ-5 דקות.\n2. מוסיפים כמון וכורכום ומערבבים.\n3. מוסיפים את העדשים ואת הציר ומביאים לרתיחה.\n4. מבשלים על אש נמוכה כ-20 דקות, מתבלים ומגישים.",
            userId: "102"
        },
        {
            id: "8",
            name: "קציצות בקר ברוטב עגבניות וחומוס",
            description: "קציצות בשר בקר ברוטב עגבניות עם גרגירי חומוס.",
            img: "8image.jpeg",
            servingsAmount: "4 מנות",
            prepTimeMinutes: 25,
            category: "בשרי",
            difficulty: 8,
            ingredients: [
                { name: "בשר בקר טחון (גרם)", amount: 500 },
                { name: "חומוס מבושל (כוסות)", amount: 1 },
                { name: "בצל", amount: 1 },
                { name: "עגבניות מרוסקות (גרם)", amount: 400 },
                { name: "שום (שיניים)", amount: 3 }
            ],
            instructions: "1. מערבבים בשר, בצל, פטרוזיליה ותבלינים ויוצרים קציצות.\n2. צורבים את הקציצות במחבת ומוציאים לצלחת.\n3. מטגנים שום, מוסיפים עגבניות וחומוס ומבשלים 5 דקות.\n4. מחזירים את הקציצות לרוטב ומבשלים מכוסה כ-15 דקות.",
            userId: "104"
        },
        {
            id: "9",
            name: "ריזוטו פטריות ויין לבן",
            description: "אורז ארבוריו עם פטריות, יין לבן, חמאה ופרמזן.",
            img: "9image.jpeg",
            servingsAmount: "4 מנות",
            prepTimeMinutes: 20,
            category: "חלבי",
            difficulty: 9,
            ingredients: [
                { name: "אורז ארבוריו (כוסות)", amount: 1.5 },
                { name: "ציר ירקות (כוסות)", amount: 4 },
                { name: "פטריות (גרם)", amount: 250 },
                { name: "יין לבן (מ״ל)", amount: 120 },
                { name: "פרמזן מגורר (גרם)", amount: 60 }
            ],
            instructions: "1. מטגנים שאלוט ופטריות בחמאה עד להשחמה.\n2. מוסיפים את האורז, מערבבים, יוצקים יין לבן ומבשלים עד שהוא נספג.\n3. מוסיפים מצקת ציר בכל פעם ומערבבים עד שהאורז קרמי.\n4. מערבבים חמאה ופרמזן, מתבלים ומגישים מיד.",
            userId: "103"
        },
        {
            id: "10",
            name: "עוגת שוקולד חמה (פונדנט)",
            description: "עוגות שוקולד מריר אישיות עם מרכז שוקולד נוזלי וחם.",
            img: "10image.jpeg",
            servingsAmount: "4 כוסיות",
            prepTimeMinutes: 20,
            category: "חלבי",
            difficulty: 8,
            ingredients: [
                { name: "שוקולד מריר (גרם)", amount: 200 },
                { name: "חמאה (גרם)", amount: 200 },
                { name: "ביצים", amount: 4 },
                { name: "סוכר (כוסות)", amount: 0.5 },
                { name: "קמח (כוסות)", amount: 0.5 }
            ],
            instructions: "1. מחממים תנור ל-220 מעלות ומשמנים 4 כוסיות.\n2. ממיסים שוקולד וחמאה לתערובת חלקה.\n3. מערבבים ביצים וסוכר, ומקפלים פנימה את השוקולד והקמח.\n4. יוצקים לכוסיות ואופים 10 עד 12 דקות, עד שהשוליים יציבים והמרכז נשאר רך.",
            userId: "101"
        }
    ]
};

export const recipeSlice = createSlice({
    name: 'recipe',
    initialState,
    reducers: {
        deleteRecipeFromRecipes: (state, action) => {
            const recipeId = action.payload
            state.recipes = state.recipes.filter((recipe) => recipe.id !== recipeId)
        },
        addRecipe: (state, action) => {
            state.recipes.push(action.payload)
        },
        updateRecipe: (state, action) => {
            const updatedRecipe = action.payload
            const index = state.recipes.findIndex((recipe) => recipe.id === updatedRecipe.id)
            if (index !== -1) {
                state.recipes[index] = updatedRecipe
            }
        }
    }
})

export const { deleteRecipeFromRecipes, addRecipe, updateRecipe } = recipeSlice.actions
export default recipeSlice.reducer
