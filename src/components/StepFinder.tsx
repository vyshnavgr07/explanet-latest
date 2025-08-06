import React from "react";
import { motion } from "framer-motion";

const StepFinder = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="flex justify-between gap-2 bg-[#f2f8fc] px-4 py-3 rounded-xl shadow-inner">
      {steps.map((step, index) => {
        const isActive = index === currentStep;

        return (
          <motion.button
            key={index}
            onClick={() => onStepClick(index)}
            className={`relative flex-1 px-5 py-2 text-sm font-semibold text-center   transition-all duration-300 rounded-xl
              ${
                isActive
                  ? "bg-white text-blue-700 shadow-md"
                  : "text-blue-900 hover:text-blue-700 hover:bg-blue-100"
              }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            layout
          >
            <div className="flex items-center justify-center gap-2 z-10 relative">
              <span
                className={`w-5 h-5 text-[10px] flex items-center justify-center rounded-full font-bold
                  ${isActive ? "bg-blue-700 text-white" : "bg-blue-200 text-blue-800"}`}
              >
                {index + 1}
              </span>
              <span>{step}</span>
            </div>

            {isActive && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute inset-0 rounded-xl bg-gray-100 shadow-lg z-0"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
};

export default StepFinder;
