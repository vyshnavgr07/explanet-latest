import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVerifyOtp } from '../hooks/auth';
import Loader from './Loader';

const OtpModal = ({ isOpen, onClose, otpdata }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputsRef = useRef([]);
  const {verifyOtp,error,loading,success}=useVerifyOtp()
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return; 

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    const data={strOtp:enteredOtp,strOTPToken:otpdata.strOTPToken}
    verifyOtp(data)
    console.log("Submitted OTP:",data);
   
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-700/60 bg-opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative bg-white px-6 pt-10 pb-9 shadow-xl w-full max-w-lg rounded-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col items-center justify-center space-y-4">
              <h2 className="font-semibold text-3xl text-center">Email Verification</h2>
              <p className="text-sm font-medium text-gray-400 text-center">
                We have sent a code to your email {otpdata.email}
              </p>

              <form onSubmit={handleSubmit} className="w-full mt-6">
                <div className="flex justify-center gap-4">
                  {[...Array(4)].map((_, index) => (
                    <input
                    key={`otp-input-${index}`}
                      type="text"
                      maxLength={1}
                      ref={(el) => (inputsRef.current[index] = el)}
                      value={otp[index]}
                      onChange={(e) => handleChange(e.target.value, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="w-16 h-16 text-center text-lg border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  ))}
                </div>

                <div className="mt-8 space-y-4">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-700 text-white font-medium shadow hover:bg-blue-800 transition"
                  >
                    Verify Account
                  </button>

                  <div className="text-sm text-gray-500 text-center">
                    Didn't receive the code?{' '}
                    <button
                      type="button"
                      onClick={() => alert('Resend clicked')}
                      className="text-blue-600 hover:underline"
                    >
                      Resend
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
            >
              &times;
            </button>
          </motion.div>
        </motion.div>
      )}
      <Loader isOpen={loading}/>
    </AnimatePresence>
  );
};

export default OtpModal;
