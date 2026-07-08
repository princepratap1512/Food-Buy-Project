import css from "./Item.module.css"

const Item = ({ foodItem, bought, handleBuybuttonClicked }) => {

    return (
        <li className={`${css["kg-button"]} list-group-item ${bought && 'active'}`}>
            <span className={css["kg-span"]}>
                {foodItem}</span>
            <button className={`${css.button} btn btn-info`}
                onClick={(event) => {
                    handleBuybuttonClicked(event)
                }} >
                Buy Now </button>
        </li >
    )
}

export default Item;