import useFetch from "./useFetch.jsx";

function WithoutMyCustomHook(props) {
  const [data] = useFetch("https://jsonplaceholder.typicode.com/todos");

  return (
    <div>
      <h2>Todo 목록</h2>
      {data &&
        data.map((item) => {
          return <p key={item.id}>{item.title}</p>;
        })}
    </div>
  );
}

export default WithoutMyCustomHook;
