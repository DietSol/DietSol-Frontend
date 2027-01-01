import { useState } from "react";
import { useNavigate,Link  } from "react-router-dom";
import api from "../../api/axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);

      const response = await api.post(
        "/auth/login",
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      sessionStorage.setItem(
        "access_token",
        response.data.access_token
      );

      navigate("/admin/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.detail || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7F5] px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#0B3026]">
            DietSol
          </h1>
          <p className="text-gray-500 mt-2">
            Your complete diet management solution
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          Welcome Back
        </h2>

        <p className="text-gray-500 text-center mt-2 mb-7">
          Sign in to your admin account
        </p>

        <form onSubmit={handleLogin}>

          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@dietsol.com"
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full border rounded-lg px-4 py-3 pr-16 outline-none focus:ring-2 focus:ring-green-600"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-green-700"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
          <div className="text-right mb-5">
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-green-700 hover:text-green-800"
            >
              Forgot Password?
            </Link>
          </div>

          {error && (
            <p className="text-red-600 text-sm mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#117B55] hover:bg-[#0B6041] text-white font-semibold py-3 rounded-lg disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <p className="text-center text-gray-400 text-xs mt-7">
          Authorized administrators only
        </p>

      </div>
    </div>
  );
}

export default Login;