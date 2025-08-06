import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axiosInstance';
import { useAuthContext } from '../context/AuthContext';

export const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const register = async (data) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await api.post('/register_user', data);
      const resData = response.data;
      return resData

    } catch (err) {
      const message = err?.response?.data?.strMessage || 'Registration failed';
      toast.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    loading,
    error,
    success,
  };
};



export const useVerifyOtp=()=>{
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { setUser, setRole } = useAuthContext();
  const verifyOtp = async (data) => {
    console.log(data,"dataaa")
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await api.post('/verify_otp', data);
      const resData = response.data;
    const userData = {
  firstName:resData?.strFirstName,
  lastName: resData?.strLastName,
  email:resData?.strEmail,
};

setUser(userData);
setRole(resData.strType);
      localStorage.setItem('role', resData.strType);
      localStorage.setItem('token', resData.strToken);
        toast.success(resData?.message || 'Registration successful');
        navigate('/')
      return resData
    } catch (err) {
      const message = err?.response?.data?.strMessage || 'Registration failed';
      toast.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    verifyOtp,
    loading,
    error,
    success,
  };
};



export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { setUser, setRole } = useAuthContext();
  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await api.post('/login_user', credentials);
      const resData = response.data;
      setSuccess(true);
      toast.success('Login successful');
      const userData = {
        firstName:resData?.strFirstName,
        lastName: resData?.strLastName,
        email:resData?.strEmail,
      };
      console.log(resData,"resssssdataa")
      setUser(userData);
      setRole(resData.strType);
            localStorage.setItem('role', resData.strType);
            localStorage.setItem('token', resData.strToken);
              toast.success(resData?.message || 'Registration successful');
              if(resData.strType==='SUPER-ADMIN'){
                navigate('/dashboard')
             
              }
              
      return resData;
    } catch (err) {
      const message = err?.response?.data?.strMessage || 'Login failed';
      toast.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    loading,
    error,
    success,
  };
};