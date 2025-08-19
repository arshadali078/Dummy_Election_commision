import { useContext } from "react";
import { AuthContext } from "../../components/Loginpage/AuthContext";
import { useNavigate } from "react-router-dom";

const Admin2 = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    navigate("/login"); // redirect if not logged in
    return null;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Welcome Admin</h1>
      <p>You are logged in as: {user.email}</p>
      <button
        onClick={() => {
          logout();
          navigate("/");
        }}
        className="mt-4 bg-red-600 text-white py-2 px-4 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Admin2;
