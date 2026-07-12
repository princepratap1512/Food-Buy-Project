import { useContext } from "react";
import css from "./WelcomeMessage.module.css"
import { TodoItemsContext } from '../store/TodoItemStore'

const WelcomeMessage = () => {

    const { todoItems } = useContext(TodoItemsContext);

    return todoItems.length === 0 && <h3 className={css.welcome}>Enjoy the Day!!</h3>
}

export default WelcomeMessage;