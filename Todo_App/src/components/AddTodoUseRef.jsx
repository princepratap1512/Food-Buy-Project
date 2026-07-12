import { useState, useRef } from "react";
import { IoBagAddOutline } from "react-icons/io5";

function AddTodoUseRef({ addNewItem }) {


    const todoName = useRef();
    const todoDate = useRef();

    const onAddClick = (event) => {

        event.preventDefault();

        const todoItemElement = todoName.current.value;
        const todoDateElement = todoDate.current.value;

        todoName.current.value = "";
        todoDate.current.value = "";

        //console.log(todoItemElement + todoDateElement);

        if (!todoItemElement.trim() || !todoDateElement) {
            alert("Please fill all fields");
            return;
        }

        addNewItem(todoItemElement, todoDateElement);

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
                        <input type="text" placeholder='Enter Todo here' ref={todoName} ></input>
                    </div>
                    <div className="col-4">
                        <input type="date" ref={todoDate} onKeyDown={handleKeyDown}></input>
                    </div>
                    <div className="col-2">
                        <button
                            className="btn btn-success kg-button">
                            <IoBagAddOutline />
                        </button>
                    </div>
                </form>
            </div >
        </>
    )

}

export default AddTodoUseRef;