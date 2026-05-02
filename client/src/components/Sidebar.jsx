export default function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: "200px" }}>
      <h4>TaskFlow</h4>
      <hr />

      <p>Dashboard</p>

      <button
        className="btn btn-danger mt-4"
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}