
import axios from 'axios';
import toast from 'react-hot-toast';

const baseUrl = import.meta.env.VITE_BASE_URL;
console.log(baseUrl,"baderer")
const api = axios.create({
  baseURL:baseUrl,
    headers: {
    'Content-Type': 'application/json',
  },
});





api.interceptors.request.use(
  (request) => {
    const token=localStorage.getItem("token")
    if (token) {
      request.headers["authorization"] = `${token}`;
    }
    return request;
  },

  (error) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
        if (error.response) {
      if (error.response.status === 401) {
        console.warn('Unauthorized - Redirecting to login or refreshing token');
        localStorage.removeItem("token");
        window.location.href = "/login"; 
      } else if(error.response.status === 400) {
       toast.error(error.response.data.strMessage)
      }
 
    } else if (error.request) {
     
      console.error("Network error:", error.message);
    } else {
    
      console.error("Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;









