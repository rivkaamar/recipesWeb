export const AddIngredient = ({ name, amount, onNameChange, onAmountChange }) => {
    return (
        <>
            <input type="text" placeholder="שם רכיב" value={name} onChange={(e) => onNameChange(e.target.value)} />
            <input type="number" placeholder="כמות" value={amount} onChange={(e) => onAmountChange(e.target.value)} />
        </>
    )
}
