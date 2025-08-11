import { useState } from "react";

function EditTodo({ todo, editTodo, cancelEditTodo }) {
  const [value, setValue] = useState(todo.content);

  function handleClick() {
    if (value.length) {
      editTodo(value);
      setValue("");
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleClick();
    }
  }

  function cancelEditTodo() {}

  return (
    <div className="d-flex flex-row justify-content-center align-items-center mb-20">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add todo"
        className="mr-5 flex-fill"
      />

      <button onClick={handleClick} className="btn btn-reverse-primary mr-15">
        Sauvegarder
      </button>
      <button onClick={cancelEditTodo} className="btn">
        Annuler
      </button>
    </div>
  );
}

export default EditTodo;
