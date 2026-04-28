import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const handleLogout = () => { localStorage.clear(); navigate("/login"); };
  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold">TaskFlow</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm opacity-80">Hello, {user.name}</span>
        <button onClick={handleLogout} className="bg-white text-indigo-600 text-sm font-semibold px-4 py-1.5 rounded-lg">Logout</button>
      </div>
    </nav>
  );
};
export default Navbar;