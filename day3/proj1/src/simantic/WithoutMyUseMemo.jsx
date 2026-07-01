import { useMemo, useState } from "react";

function WithoutMyUseMemo(props) {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);
  const calculation = useMemo(() => expensiveCalculation(count), [count]);

  const increment = () => {
    setCount((c) => c + 1);
  };

  const addTodo = () => {
    setTodos((t) => [...t, "New Todo"]);
  };
  

  return (
    <div>
      <div>
        <h2>나의 할일</h2>
        {todos.map((todo, index) => (
          <p key={index}>{todo}</p>
        ))}
        <button onClick={addTodo}>할일 추가</button>
      </div>
      <hr />
      <div>
        Count: {count}
        <button onClick={increment}>+</button>
        <h2>오래걸리는 계산</h2>
        {calculation}
        <p>
          참고로 이 예제는 '할 일 추가' 버튼을 클릭할 때도 비용이 많이 드는
          함수를 실행합니다.
        </p>
      </div>
    </div>
  );
}
const expensiveCalculation = (num) => {
  console.log("Calculating...");
  for (let i = 0; i < 1000000000; i++) {
    num += 1;
  }
  return num;
};

export default WithoutMyUseMemo;
