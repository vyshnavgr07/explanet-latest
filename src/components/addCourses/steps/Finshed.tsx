import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import StepNavigation from "../../StepNavigation";

const Finished = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[60vh] text-center bg-whit  p-6 rounded-xl "
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <CheckCircle className="text-green-500 w-20 h-20 mb-4" />
      </motion.div>

      <motion.h2
        className="text-3xl font-bold text-gray-800 mb-2"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Thank you!
      </motion.h2>

      <motion.p
        className="text-gray-600 text-lg"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Your course has been successfully submitted.
      </motion.p>

      <div className="w-full">
        <StepNavigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          onPrevious={onPrevious}
        />
      </div>
    </motion.div>
  );
};

export default Finished;
