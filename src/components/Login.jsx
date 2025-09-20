import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("isAuthenticated", "true");
    navigate("/account");
  };

  return (
    <div>
      <h2>Trang Login</h2>
      <p>Bạn cần đăng nhập để vào trang Account.</p>
      <button onClick={handleLogin}>Đăng nhập</button>
    </div>
  );
}

export default Login;
