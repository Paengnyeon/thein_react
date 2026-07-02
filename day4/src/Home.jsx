import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrease, increase } from "./counterSlice.js";
import { addTodo, deleteTodo } from "./todoSlice.js";

function Home() {
  const count = useSelector((state) => state.counter.value);
  const todos = useSelector((state) => state.todo.list);
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;

    dispatch(addTodo(text));
    setText("");
  };

  return (
    <section className="page">
      <h1>Home</h1>

      <div className="counter">
        <h2>{count}</h2>
        <div className="button-group">
          <button type="button" onClick={() => dispatch(increase())}>
            더하기
          </button>
          <button type="button" onClick={() => dispatch(decrease())}>
            빼기
          </button>
        </div>
      </div>

      <hr />

      <div className="todo">
        <h2>할 일 목록</h2>
        <p>
          목록입력:
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            autoFocus
          />
        </p>
        <button type="button" onClick={handleAdd}>
          추가
        </button>

        <div className="todo-list">
          {todos.map((todo) => (
            <div className="todo-item" key={todo.id}>
              <span>{todo.text}</span>
              <button type="button" onClick={() => dispatch(deleteTodo(todo.id))}>
                삭제
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
