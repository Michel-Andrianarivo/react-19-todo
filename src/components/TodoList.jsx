import TodoItem from "./TodoItem";
import EditTodo from "./EditTodo";
function TodoList({ todos, deleteTodo, validateTodo, toggleTodo, editTodo }) {
  return todos.length ? (
    <ul>
      {todos.map((todo) =>
        todo.editable ? (
          <EditTodo
            key={todo.id}
            todo={todo}
            editTodo={(content) => editTodo(todo.id, content)}
          />
        ) : (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={() => toggleTodo(todo.id)}
            deleteTodo={() => deleteTodo(todo.id)}
            validateTodo={() => validateTodo(todo.id)}
          />
        )
      )}
    </ul>
  ) : (
    <p>Aucune tâche</p>
  );
}

export default TodoList;
