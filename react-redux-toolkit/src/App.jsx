
import { useSelector,useDispatch } from 'react-redux'
import './App.css'
import { decrement, increment,incrementByAmount,reset } from './slices/counterSlice'
import { useState } from 'react'
function App() {
  
  let count = useSelector((state) => state.counter.value)
  
  let [incrementWithAmount, setIncrementWithAmount] = useState(2)

  let dispatch = useDispatch()

  function incrementCount() {
    dispatch(increment())
  } 
  function decrementCount() {
    dispatch(decrement())
  }

  function handleIncrementByAmount() {
    dispatch(incrementByAmount(Number(incrementWithAmount)))
  }     

  function handleReset() {
      dispatch(reset())
  }
  return (
    <>

      <div>
        <h1>Redux Toolkit Practise</h1>
        <button onClick={incrementCount}>+</button>
        <p>Count {count} </p>
        <button onClick={decrementCount}>-</button>
        <br />
        <div>
          <input type="text" value={incrementWithAmount} onChange={(e)=>setIncrementWithAmount(e.target.value)} />
          <button onClick={handleIncrementByAmount}>Add Amount</button>
        </div>
        <div>
          <button onClick={handleReset}>Reset</button>
        </div>
      </div>
    </>
  )
}

export default App
