import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      getUserData();
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const getUserData = async () => {
    try {
      const decoded = JSON.parse(atob(token.split('.')[1]));
      const response = await axios.get(`http://localhost:5000/api/profile/${decoded.id}`);
      setUser(response.data.user);
    } catch (err) {
      logout();
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      setToken(response.data.token);
      setUser(response.data.user);
      navigate('/');
    } catch (err) {
      throw err.response.data.error;
    }
  };

  const register = async (name, email, password, bio) => {
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', { name, email, password, bio });
      localStorage.setItem('token', response.data.token);
      setToken(response.data.token);
      setUser(response.data.user);
      navigate('/');
    } catch (err) {
      throw err.response.data.error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);