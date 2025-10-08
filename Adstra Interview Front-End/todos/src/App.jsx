import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";


function App() {
  const [todos, setTodos] = useState([]);
  const [formData, setFormData] = useState({
    task: "",
    date: "",
  });

  const navigate = useNavigate();

  const submitData = (e) => {
    e.preventDefault();
    axios.post("http://127.0.0.1:8000/api/todos/", formData).then((res) => {
      setTodos([...todos, res.data]);
      navigate("todolist");
    });
  };

  return (
    <>
      <div>
        <form action="" method="post" onSubmit={submitData}>
          <input
            type="text"
            placeholder="Eneter The Todo"
            value={formData.task}
            onChange={(e) => setFormData({ ...formData, task: e.target.value })}
          />
          <input
            type="date"
            name=""
            id=""
            placeholder="Eneter the Date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
          <button type="submit">Sudmit</button>
        </form>

        <Link to="todolist">View Todo List</Link>
      </div>
    </>
  );
}

export default App;
