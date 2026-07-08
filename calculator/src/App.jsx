import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import styles from './App.module.css'
import Container from './components/Container'
import DisplayOutput from './components/DisplayOutput'
import ButtonsContainer from './components/ButtonsContainer'

function App() {

  const [calVal, setCalVal] = useState("");

  const onButtonClick = (buttonText) => {

    if (buttonText === 'C') {

      setCalVal("");
      console.log(buttonText);

    }

    else if (buttonText === '=') {

      const result = eval(calVal);
      setCalVal(result);

    }
    else {
      const newVal = calVal + buttonText;
      setCalVal(newVal);
    }

  }

  return (

    <Container>

      <div className={styles.calculator}>

        <DisplayOutput displayVal={calVal} />

        <ButtonsContainer onButtonClick={onButtonClick} />


      </div>
    </Container>

  )
}

export default App
