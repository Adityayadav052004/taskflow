export default function Navbar() {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between">
      <h1 className="font-bold text-lg">TaskFlow</h1>

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}