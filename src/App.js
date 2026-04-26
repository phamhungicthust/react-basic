import { useState } from "react";

const orders = [100, 200, 300]

function App() {
  const [counter, setCounter] = useState(() => {
    const total = orders.reduce((total, cur) => total + cur)
    return total
  })

  const handleIncrease = () => {
    setCounter(counter + 1)
  }

  const [info, setInfo] = useState({
    name: 'Nguyen Van A',
    age: 18
  })

  const handleUpdate = () => {
    setInfo(prev => {
      //logic

      return {
        ...info,
        address: 'Nghe An'
      }
    })
  }

  return (
    <div className="App">
      <h1>{counter}</h1>
      <button onClick={handleIncrease}>Increase</button>
      <h1>{JSON.stringify(info)}</h1>
      <button onClick={handleUpdate}>Update</button>
    </div>
  );

}

export default App;
