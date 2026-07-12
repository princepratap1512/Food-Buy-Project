import { useContext } from "react";
import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css"
import { TodoItemsContext } from '../store/TodoItemStore'
import TodoItemUseContext from "./TodoItemUseContext";

const TodoItemsUseContext = () => {

    const { todoItems, deleteItem } = useContext(TodoItemsContext);

    return (
        <div className={styles.itemsContainer}>
            {todoItems.map(item => (
                <TodoItemUseContext key={item.name}
                    todoName={item.name}
                    todoDate={item.dueDate} />)
            )}
        </div>
    )
}

export default TodoItemsUseContext;