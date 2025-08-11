import { useState } from "react";

function AddTodo({ addTodo }) {
  const [value, setValue] = useState("");

  function handleClick() {
    if (value.length) {
      addTodo(value);
      setValue("");
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleClick();
    }
  }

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
      <button onClick={handleClick} className="btn btn-reverse-primary">
        Ajouter
      </button>
    </div>
  );
}

export default AddTodo;
