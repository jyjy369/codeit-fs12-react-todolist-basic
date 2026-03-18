import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([
    {
      id: 1, // 고유 식별자 (숫자)
      title: "할일", // 할일 제목 (문자열)
      completed: false, // 완료 여부 (불리언)
      createdAt: new Date(), // 생성 시간
    },
    {
      id: 2, // 고유 식별자 (숫자)
      title: "할일2", // 할일 제목 (문자열)
      completed: true, // 완료 여부 (불리언)
      createdAt: new Date(), // 생성 시간
    },
  ]);

  return (
    <>
      <h1>Todo List</h1>
      <form
        onSubmit={function (e) {
          e.preventDefault();

          if (title === "") {
            alert("할일을 입력해주세요!");
            return;
          }
          const newTodos = [
            ...todos,
            {
              id: Date.now(), // 고유 식별자 (숫자)
              title, // 할일 제목 (문자열)
              completed: false, // 완료 여부 (불리언)
              createdAt: new Date(), // 생성 시간
            },
          ];

          //  새로운 투두 추가
          setTodos(newTodos);

          // 새로운 투두 추가가 완료되면, title을 비워준다.
          setTitle("");
        }}
      >
        <input
          type="text"
          value={title}
          onChange={function (e) {
            setTitle(e.target.value);
          }}
        />
        <button type="submit">추가</button>
      </form>
      <ul>
        {todos.map(function (t) {
          return (
            <li key={t.id}>
              <p>{t.title}</p>
              <p>{t.createdAt.toLocaleString()}</p>
              <div>
                <button
                  onClick={function () {
                    const newTodos = todos.map(function (t1) {
                      if (t.id === t1.id) {
                        // 클릭이 된 그놈이다
                        return { ...t1, completed: !t1.completed };
                      } else {
                        return t1;
                      }
                    });

                    setTodos(newTodos);
                  }}
                >
                  {t.completed === true ? "취소" : "완료"}
                </button>
                <button
                  onClick={function () {
                    const newTodos = todos.filter(function (t2) {
                      if (t2.id === t.id) {
                        // 클릭된 그놈
                        return false;
                      } else {
                        return true;
                      }
                    });

                    setTodos(newTodos);
                  }}
                >
                  삭제
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default App;
