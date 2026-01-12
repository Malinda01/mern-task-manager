import { useState, useEffect } from "react";
import axios from "axios";
import { BsFillTrashFill, BsCheckCircleFill, BsCircle } from "react-icons/bs";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // 1. READ: Fetch tasks on load
  useEffect(() => {
    axios
      .get("http://localhost:5000/get")
      .then((result) => setTodos(result.data))
      .catch((err) => console.log(err));
  }, []);

  // 2. CREATE: Add a task
  const handleAdd = () => {
    if (task.trim().length === 0) return;
    axios
      .post("http://localhost:5000/add", { task: task })
      .then((result) => {
        // Optimistic update (add to list immediately) or fetch again
        // Here we just reload the data or append to state
        location.reload();
      })
      .catch((err) => console.log(err));
  };

  // 3. UPDATE: Toggle Complete
  const handleEdit = (id) => {
    axios
      .put("http://localhost:5000/update/" + id)
      .then((result) => {
        location.reload();
      })
      .catch((err) => console.log(err));
  };

  // 4. DELETE: Remove task
  const handleDelete = (id) => {
    axios
      .delete("http://localhost:5000/delete/" + id)
      .then((result) => {
        location.reload();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="home">
      <h2>Task Manager</h2>

      {/* Input Field */}
      <div className="create_form">
        <input
          type="text"
          placeholder="Enter Task"
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="button" onClick={handleAdd}>
          Add
        </button>
      </div>

      {/* Task List */}
      {todos.length === 0 ? (
        <div>
          <h2>No Record</h2>
        </div>
      ) : (
        todos.map((todo) => (
          <div className="task_container" key={todo._id}>
            <div className="checkbox" onClick={() => handleEdit(todo._id)}>
              {todo.isComplete ? (
                <BsCheckCircleFill className="icon"></BsCheckCircleFill>
              ) : (
                <BsCircle className="icon"></BsCircle>
              )}
              <p className={todo.isComplete ? "line_through" : ""}>
                {todo.todo}
              </p>
            </div>

            <div onClick={() => handleDelete(todo._id)}>
              <BsFillTrashFill className="icon trash-icon" />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
