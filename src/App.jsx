import { useState } from 'react'

export function App() {
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [result, setResult] = useState(0)

  function somar(e) {
    e.preventDefault() 
    setResult(num1 + num2)
  }

  return (
    <div>
      <h1>Calculadora de Soma</h1>
      <form action="">
        <input type="number" placeholder='Número 1' onChange={(e) => setNum1(e.target.valueAsNumber)} />
        <input type="number" placeholder='Número 2' onChange={(e) => setNum2(e.target.valueAsNumber)} />
        <button onClick={somar}>Somar</button>
      </form>

      <p>Resultado: {result}</p>
    </div>
  )
}
