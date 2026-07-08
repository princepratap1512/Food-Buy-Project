import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import FoodItems from './components/FoodItems'
import ErrorMessage from './components/ErrorMessage'
import Container from './components/Container'
import FoodInput from './components/FoodInput'

function App() {

  //let foodItems = [];

  let [foodItems, setFoodItems] = useState(["Dal", "Chawal", "Roti", "Milk"]);

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      console.log(event.target.value)
      let newFoodItem = event.target.value.trim();

      if (newFoodItem === "") return;

      let newItems = [...foodItems, newFoodItem]

      setFoodItems(newItems);

      event.target.value = "";
    }
  }

  return (
    <>
      <Container>
        <h1>Healthy Food</h1>

        <FoodInput handleOnChange={onKeyDown}></FoodInput>
        <ErrorMessage items={foodItems}></ErrorMessage>
        <p>{foodItems}</p>

        <FoodItems items={foodItems}></FoodItems>
      </Container >

      <Container>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam quidem ipsa dolores.
          Rem fugit, nam exercitationem quo iusto laudantium atque at iure porro libero minus odit, voluptatum itaque autem. Reiciendis.</p>
      </Container>
    </>
  )
}

export default App
