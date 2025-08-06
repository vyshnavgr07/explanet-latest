import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, User, Phone } from "lucide-react";
import { useRegister } from "../hooks/auth";
import Loader from "../components/Loader";
import OtpModal from "../components/OtpModal";

const Register = () => {
  const { register, loading, error, success } = useRegister();
  const [isOtpModal,setOtpModal]=useState(false)
  const [otpdata,setOtpData]=useState({ email:"",strOTPToken:""})
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    const updatedFormData={
      strFirstName:formData.firstName,
      strLastName:formData.lastName,
      strEmail:formData.email,
      strMobileNo:formData.mobile,
    }
   const response=await register(updatedFormData)
   if(response.statusCode===200){
    setOtpData({email:formData.email,strOTPToken:response?.strOTPToken})
    setOtpModal(true)

   }
   console.log(response,"resss")
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-white to-green-100 flex items-center justify-center px-4 py-2">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-6xl xl:max-w-[1600px] bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl flex flex-col lg:flex-row overflow-hidden border border-green-200"
      >
        {/* Form Section */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <img src="/logo.png" alt="Logo" className="w-12 h-12 mx-auto" />
          </motion.div>

          <motion.h2
            className="text-3xl font-extrabold text-center mt-6 text-green-700"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Create an Account
          </motion.h2>

          <motion.form
            onSubmit={handleSubmit}
            className="mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {/* Google Sign Up */}
            <button
              type="button"
              className="w-full font-medium shadow-md rounded-lg py-3 bg-white text-gray-700 flex items-center justify-center border hover:shadow-lg transition hover:scale-[1.02]"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5 mr-3"
              />
              Sign Up with Google
            </button>

            {/* Divider */}
            <div className="my-8 border-b text-center">
              <div className="inline-block bg-white px-4 text-gray-600 text-sm font-medium">
                or sign up with email
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  type="text"
                  placeholder="First Name"
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 placeholder-gray-500 text-sm focus:outline-none focus:border-green-500 focus:bg-white"
                />
              </div>

              <div className="relative">
                <User className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Last Name"
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 placeholder-gray-500 text-sm focus:outline-none focus:border-green-500 focus:bg-white"
                />
              </div>

              <div className="relative sm:col-span-2">
                <Mail className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email"
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 placeholder-gray-500 text-sm focus:outline-none focus:border-green-500 focus:bg-white"
                />
              </div>

              <div className="relative sm:col-span-2">
                <Phone className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  type="tel"
                  placeholder="Mobile Number"
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-100 border border-gray-300 placeholder-gray-500 text-sm focus:outline-none focus:border-green-500 focus:bg-white"
                />
              </div>

  
          </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center transition"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <path d="M20 8v6M23 11h-6" />
              </svg>
              Sign Up
            </motion.button>

            <p className="text-xs text-gray-600 text-center mt-3">
              By signing up, you agree to our{" "}
              <a href="#" className="underline text-gray-800">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="underline text-gray-800">
                Privacy Policy
              </a>
            </p>
          </motion.form>
        </div>

        {/* Image Section */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="hidden lg:block lg:w-1/2"
        >
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: "url('/dd1.png')" }}
          />
        </motion.div>
      </motion.div>
      <Loader isOpen={loading}  />
      <OtpModal isOpen={isOtpModal} otpdata={otpdata} onClose={()=>setOtpModal(false)} />
    </div>
  );
};

export default Register;
