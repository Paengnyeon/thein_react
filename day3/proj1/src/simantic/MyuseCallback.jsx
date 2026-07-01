import React from "react";

const Button = React.memo(({ onClick, text }) => {
  console.log(`${text} 버튼 렌더링 됨`);
  return <button onClick={onClick}>{text}</button>;
});
// useCallback 사용 안하면 : 렌더링마다 새로만든다.
function MyuseCallback(props) {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  const handleClick1 = useCallback(() => {
    setCount1(count1 + 1);
  }, [count1]);

  const handleClick2 = useCallback(() => {
    setCount2(count2 + 1);
  }, [count2]);

  console.log("부모가 렌더링 됨");
  return <div>
    <h2>With useCallback:</h2>
      <p>Count 1: {count1}</p>
      <p>Count 2: {count2}</p>
      <Button onClick={handleClick1} text="버튼 1" />
      <Button onClick={handleClick2} text="버튼 2" />
  </div>
}

export default MyuseCallback;
217;
