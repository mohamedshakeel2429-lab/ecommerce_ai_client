import React, { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../firebase";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = authService.onAuthChange((authData) => {
      if (authData) {
        setUser(authData.user);
        // Check if user has admin claim from auth service
        const isUserAdmin = authData.user?.isAdmin === true;
        setIsAdmin(isUserAdmin);
        localStorage.setItem("token", authData.token);
        localStorage.setItem("user", JSON.stringify(authData.user));
        localStorage.setItem("isAdmin", JSON.stringify(isUserAdmin));
      } else {
        setUser(null);
        setIsAdmin(false);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("isAdmin");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (credentials) => {
    try {
      const { user, token } = await authService.login(credentials.email, credentials.password);
      
      setUser(user);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      
      return { success: true, user };
    } catch (error) {
      console.error("Login failed:", error);
      return { 
        success: false, 
        error: error.message || "Login failed" 
      };
    }
  };

  const register = async (userData) => {
    try {
      const { user, token } = await authService.register(
        userData.email, 
        userData.password, 
        userData.name
      );
      
      setUser(user);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      
      return { success: true, user };
    } catch (error) {
      console.error("Registration failed:", error);
      return { 
        success: false, 
        error: error.message || "Registration failed" 
      };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const { user, token } = await authService.loginWithGoogle();
      
      setUser(user);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      
      return { success: true, user };
    } catch (error) {
      console.error("Google login failed:", error);
      return { 
        success: false, 
        error: error.message || "Google login failed" 
      };
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
      setIsAdmin(false);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("isAdmin");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      register,
      loginWithGoogle,
      loading,
      isAuthenticated: !!user,
      isAdmin
    }}>
      {children}
    </AuthContext.Provider>
  );
};