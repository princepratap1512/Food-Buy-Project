import css from "./FoodInput.module.css"

const FoodInput = ({ handleOnChange }) => {

    return (
        <input type='text' placeholder='Enter Food Item here'
            className={css.foodInput}
            onKeyDown={(event) => handleOnChange(event)} />
    )
}

export default FoodInput;