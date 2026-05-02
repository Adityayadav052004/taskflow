import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";
import TaskCard from "../components/TaskCard";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const role = localStorage.getItem("role");

  const loadTasks = () => {
    API.get("/tasks").then(res => setTasks(res.data));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async () => {
    await API.post("/tasks", { title });
    setTitle("");
    loadTasks();
  };

  return (
    <Layout>
      <h2>Dashboard</h2>

      {role === "Admin" && (
        <div className="mb-3">
          <input
            className="form-control w-50 d-inline"
            placeholder="New Task"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />
          <button className="btn btn-primary ms-2"
            onClick={createTask}>
            Add
          </button>
        </div>
      )}

      <div className="row">
        {tasks.map(task => (
          <div className="col-md-4 mb-3" key={task._id}>
            <TaskCard task={task} refresh={loadTasks}/>
          </div>
        ))}
      </div>
    </Layout>
  );
}