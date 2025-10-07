import logo from './logo.svg';
import { useState , useRef } from 'react';
import './App.css';

function App() {

  let randomNumber = useRef(Math.floor(Math.random()*90 + 10))

  const [numberGuess , setNumberGuess] = useState(10)
  const [gues , setGuess] = useState(0)
  const [high , setHigh] = useState(false)
  const [low , setLow] = useState(false)
  const [lost, setLost] = useState(false)

  function submitGuess(){

    if(numberGuess<=0){
      setLost(true)
      return
    }
    let guess = Number(gues)
    setNumberGuess(numberGuess-1)
      if(guess > randomNumber.current){
        setLow(false)
        setHigh(true)
      }
        else if(guess < randomNumber.current){
        setLow(true)
        setHigh(false)
      }

      if(guess === randomNumber.current){
        setLow(true)
        setHigh(true)
      }
  }
  function newGame(){
     randomNumber.current = Math.floor(Math.random() * 90 + 10);
  setGuess(0);
  setLow(false);
  setHigh(false);
  setLost(false)
  setNumberGuess(10);
  }

  function writingGuess(event){
    setGuess(event.target.value)
  }
  
  return (
    <div className="App">
    <div className='game-block'>
      <h1>Guess the Number</h1>

      <p>I am thinking of a number between 1 to 100 , can you Guess it within 10 guess ,
         I will let you know when your guess will be lower or higher than my number</p>

         <h3>you have {numberGuess} guessses remaining</h3>
       <input placeholder={gues} className='game-input' onChange={writingGuess} />
       <div>


      {lost ? (<p>you Lost Dude</p>) : low&& high ? <p>You won dude</p>
          :
      low ? <p>your guess is too low</p> :
      high && <p>your guess is too high</p>}

      

        <div className='buttons-container'>
          <button className='guess-submit-btn' onClick={submitGuess}> Submit Guess </button>
       <button className='new-game-btn '  onClick={newGame} > New Game </button>
        </div>
        
       </div>
       

    </div>

      </div>
  );
}

export default App;
