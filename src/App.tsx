import { useState, type JSX } from 'react'
import Counter from './components/counter'
import './App.css'


type MyBtnProps = {
  count: number;
  onClick: () => void;
  title: string;
}

function MyBtn({count, onClick, title}: MyBtnProps) :JSX.Element {
  return (
    <>
      <button onClick={onClick}>{title}</button>
      <h5>{count}</h5>
    </>
  )
}


function App() {

  const [count, setCount] = useState<number>(0);

  function addOne() {
    setCount(count + 1);
  }

  function substruction() {
    setCount(count - 1);
  }
  
  return (
    <>
      <MyBtn count={count} onClick={addOne} title='+' />
      <MyBtn count={count} onClick={substruction} title='-' />
    </>
  )
}


export default App
