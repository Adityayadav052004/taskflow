import API from "../api/api";

export default function TaskCard({ task, refresh }) {

  const update = async (status) => {
    await API.put(`/tasks/${task._id}`, { status });
    refresh();
  };

  return (
    <div className="card p-3 shadow-sm">
      <h5>{task.title}</h5>
      <p>Status: {task.status}</p>

      <button className="btn btn-warning me-2"
        onClick={()=>update("In Progress")}>
        Start
      </button>

      <button className="btn btn-success"
        onClick={()=>update("Done")}>
        Done
      </button>
    </div>
  );
}