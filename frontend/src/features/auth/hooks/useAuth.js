import { useContext } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, register, getMe, logout } from "../services/auth.api.js";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, loading, setUser, setLoading } = context;
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  const handleLogin = async (email, password) => {
    setLoading(true);
    try {
      const userData = await login(email, password);

      setUser(userData);
    } catch (error) {
      console.error("Login failed:", error);
      throw error; // Rethrow the error to be handled by the caller
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (username, email, password) => {
    setLoading(true);
    try {
      const userData = await register(username, email, password);
      setUser(userData);
    } catch (error) {
      console.error("Register failed:", error);
      throw error; // Rethrow the error to be handled by the caller
    } finally {
      setLoading(false);
    }
  };
  const handleLogout = async () => {
    setLoading(true);
    const data = await logout();
    setUser(null);
    setLoading(false);
  };
  const handleGetMe = async () => {
    setLoading(true);
    try {
      const userData = await getMe();
      setUser(userData);
    } catch (error) {
      console.error("GetMe failed:", error);
      throw error; // Rethrow the error to be handled by the caller
    } finally {
      setLoading(false);
    }
  };
  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
    handleGetMe,
  };
};
