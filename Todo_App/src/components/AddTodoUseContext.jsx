import { useState, useRef } from "react";
import { IoBagAddOutline } from "react-icons/io5";
import { useContext } from "react";
import { TodoItemsContext } from '../store/TodoItemStore'

function AddTodoUseContext() {

    const { addNewItem } = useContext(TodoItemsContext);

    const [todoItem, setTodoItem] = useState("");

    const [todoDate, setTodoDate] = useState("");


    const fetchtodoItem = (event) => {

        setTodoItem(event.target.value);

    }

    const fetchtodoDate = (event) => {
        setTodoDate(event.target.value);
    }

    const onAddClick = (event) => {

        event.preventDefault();

        if (!todoItem.trim() || !todoDate) {
            alert("Please fill all fields");
            return;
        }

        addNewItem(todoItem, todoDate);
        setTodoDate("");
        setTodoItem("");
    }

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            onAddClick();
        }
    }

    return (
        <>

            {/* <div className="container text-center">
            <div className="row kg-row">
                <div className="col-6">
                    <input type="text" placeholder='Enter Todo here' value={todoItem} onChange={fetchtodoItem} ></input>
                </div>
                <div className="col-4">
                    <input type="date" value={todoDate} onChange={fetchtodoDate} onKeyDown={handleKeyDown}></input>
                </div>
                <div className="col-2">
                    <button type="button"
                        className="btn btn-success kg-button"
                        onClick={onAddClick}>
                        <IoBagAddOutline />
                    </button>
                </div>
            </div>
        </div> */}

            <div className="container text-center">
                <form className="row kg-row" onSubmit={onAddClick}>
                    <div className="col-6">
                        <input type="text" placeholder='Enter Todo here' value={todoItem} onChange={fetchtodoItem} ></input>
                    </div>
                    <div className="col-4">
                        <input type="date" value={todoDate} onChange={fetchtodoDate} onKeyDown={handleKeyDown}></input>
                    </div>
                    <div className="col-2">
                        <button
                            className="btn btn-success kg-button">
                            <IoBagAddOutline />
                        </button>
                    </div>
                </form>
            </div>
        </>
    )

}

export default AddTodoUseContext;