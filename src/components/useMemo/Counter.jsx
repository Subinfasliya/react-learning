import { useMemo, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const expensiveCalculation = (num) => {
    console.log("Calculating...");

    let result = 0;

    for (let i = 0; i < 1000000000; i++) {
      result += i;
    }

    return result + num;
  };

  const total = useMemo(() => {
    return expensiveCalculation(count);
  }, [count]);

  return (
    <>
      <h2>Total : {total}</h2>

      <h2>Count : {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <input type="text" onChange={(e) => setText(e.target.value)} />
    </>
  );
};
export default Counter;
