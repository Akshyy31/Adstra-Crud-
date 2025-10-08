import React, { use, useEffect, useState } from "react";
import axios from "axios";

function TodoList() {
  const [TodoList, setTodoList] = useState([]);

  console.log(TodoList);

  console.log(TodoList);
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/todos/")
      .then((res) => setTodoList(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th>Todos</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {TodoList.length >= 0 ? (
            TodoList.map((task) => (
              <tr>
                <td>{task.task}</td>

                <td>{task.date}</td>
              </tr>
            ))
          ) : (
            <p>No Todo List</p>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TodoList;
