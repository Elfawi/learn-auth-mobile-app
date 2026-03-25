import { createContext, useContext, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
const AuthContext = createContext({
  token: "",
  isAuthenticated: false,
  authenticate: () => {},
  logout: () => {}, // this will be used to delete the token
});

const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  const authenticate = async (token) => {
    setToken(token);
    await AsyncStorage.setItem("token", token);
  };
  const logout = async () => {
    setToken(null);
    await AsyncStorage.removeItem("token");
  };
  const value = {
    token,
    isAuthenticated: !!token,
    authenticate,
    logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthContextProvider");
  }
  return context;
};

export { AuthContextProvider, useAuth };
