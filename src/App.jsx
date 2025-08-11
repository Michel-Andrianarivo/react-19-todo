import AddTodo from "./components/AddTodo";
import TodoItem from "./components/TodoItem";
import TodoList from "./components/TodoList";
import EditTodo from "./components/EditTodo";
import { useState } from "react";
// import { createContext, useContext } from "react";

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(content) {
    const todo = {
      id: crypto.randomUUID(),
      done: false,
      editable: false,
      content,
    };
    setTodos([...todos, todo]);
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function validateTodo(id) {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            done: !todo.done,
          };
        }
        return todo;
      })
    );
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              editable: !todo.editable,
            }
          : todo
      )
    );
  }

  function editTodo(id, content) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              content,
              editable: false,
            }
          : todo
      )
    );
  }
  return (
    <div className="d-flex flex-row justify-content-center align-items-center p-20">
      <div className="card container p-20">
        <h1 className="mb-20">Todo List</h1>
        <AddTodo addTodo={addTodo} />
        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          validateTodo={validateTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />
      </div>
    </div>
  );
}

// export default App;

// const DataContext = createContext("Info par ici");
// function A({ data }) {
//   return (
//     <>
//       <h1>{data}</h1>
//       <B />
//     </>
//   );
// }

// function B() {
//   return (
//     <>
//       <h1>FROM B</h1>
//       <DataContext value="infos de B">
//         <C />
//       </DataContext>
//     </>
//   );
// }

// function C() {
//   const data = useContext(DataContext);
//   return (
//     <>
//       <p>{data}</p>
//     </>
//   );
// }
// function App() {
//   const data = "infos";
//   return <A data={data} />;
// }

// export default App;
