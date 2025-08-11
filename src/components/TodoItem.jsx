function TodoItem({ todo, deleteTodo, validateTodo, toggleTodo }) {
  return (
    <li className="mb-10 d-flex flex-row justify-content-center align-items-center p-10">
      <span className="flex-fill mr-15">
        {todo.content} {todo.done && "✅"}
      </span>
      <button
        onClick={(e) => {
          e.stopPropagation;
          validateTodo();
        }}
        className="btn btn-reverse-primary mr-15"
      >
        Valider
      </button>
      <button onClick={toggleTodo} className="btn btn-reverse-primary mr-15">
        Modifier
      </button>
      <button onClick={deleteTodo} className="btn btn-reverse-primary mr-15">
        Supprimer
      </button>
    </li>
  );
}

export default TodoItem;
