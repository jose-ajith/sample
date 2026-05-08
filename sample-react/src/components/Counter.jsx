import React from 'react'

const Counter = () => {
    const [Count, setCount] = React.useState(0);

    const increment = () => {
        if(Count < 10){
            setCount(Count + 1);
        }
    }

    const decrement = () => {
        if(Count > 0){
            setCount(Count - 1);
        }
    }

  return (
    <>
    <h1>{Count}</h1>
    <button onClick={increment}>increment</button>
    <button onClick={decrement}>decrement</button>
    <button onClick={() => setCount(0)}>reset</button>
    </>
    )
    }

export default Counter