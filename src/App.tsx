import { useState } from 'react'
import './App.css'

export default function App() {
  const [contador, setContador] = useState(0)

  return (
    <>
    <div className='contador-container'>
      <h1>Dúvido você conseguir chegar em 19</h1>
      <div className='button-container'>
        <button onClick = {() => setContador(contador + 3)}> Adicionar <span>+3</span> </button>
        <button onClick = {() => setContador(contador - 2)}> Diminuir <span>-2</span></button>
        </div>
        <h2>Contador: <span>{contador}</span></h2>
        <div className='congrats-container'>
          <span className='congrats'>{contador == 19 ? "Parabéns você conseguiu" : ""}</span>
        </div>
      </div>
    </>
  );
}

