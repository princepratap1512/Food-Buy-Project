import './App.css'
import AppName from './components/AppName'
import AddTodo from './components/AddTodo'
import TodoItemsUseContext from './components/TodoItemsUseContext'
import { useState } from 'react'
import WelcomeMessage from './components/WelcomeMessage'
import { TodoItemsContext } from './store/TodoItemStore'
import AddTodoUseContext from './components/AddTodoUseContext'

function App() {

  const initialtodoItems = [
    {
      name: "Buy Milk",
      dueDate: "04/06/2026"
    },
    {
      name: "Go to College",
      dueDate: "04/06/2026"
    },
    {
      name: "Shopping",
      dueDate: "04/06/2026"
    }
  ]

  const [todoItems, settodoItems] = useState(initialtodoItems);

  /*const handleNewItem = (itemName, itemdueDate) => {

    settodoItems((currentValue) => [
      ...currentValue,
      { name: itemName, dueDate: itemdueDate }
    ]
    );
  }

  const handleDeleteItem = (todoItemName) => {
    const deleteItem = todoItems.filter((item) => item.name !== todoItemName);
    settodoItems(deleteItem);
  }*/

  const addNewItem = (itemName, itemdueDate) => {

    settodoItems((currentValue) => [
      ...currentValue,
      { name: itemName, dueDate: itemdueDate }
    ]
    );
  }

  const deleteItem = (todoItemName) => {
    const deleteItem = todoItems.filter((item) => item.name !== todoItemName);
    settodoItems(deleteItem);
  }



  //const defaultValue = [{ name: "go to gym", dueDate: "Today" }];


  return (

    <TodoItemsContext.Provider value={
      {
        todoItems,
        addNewItem,
        deleteItem
      }

    }>

      <center className='todo-container'>

        <AppName />

        {/* <Addtodo onNewItem={handleNewItem} /> */}

        <AddTodoUseContext />

        {/* todoItems.length === 0 && <WelcomeMessage></WelcomeMessage> */}

        {/* <WelcomeMessage todoItems={todoItems}></WelcomeMessage> */}

        <WelcomeMessage></WelcomeMessage>

        <TodoItemsUseContext></TodoItemsUseContext>


      </center>
    </TodoItemsContext.Provider>
  );
}

export default App;