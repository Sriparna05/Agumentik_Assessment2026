import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">ProManage SaaS</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-600">
          Welcome, {user?.name}
        </span>
        <button
          onClick={() => dispatch(logout())}
          className="text-red-500 font-semibold hover:underline"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
