import React, { useState } from "react";
import { MinusCircle } from "lucide-react";
import StepNavigation from "../../StepNavigation";
import Button from "../../ui/button/Button";

const OutComes = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  const [outcomes, setOutcomes] = useState(
    defaultValues.outcomes?.length ? defaultValues.outcomes : [""]
  );
  const [errors, setErrors] = useState({});

  const handleAdd = () => {
    setOutcomes([...outcomes, ""]);
  };

  const handleChange = (index, value) => {
    const updated = [...outcomes];
    updated[index] = value;
    setOutcomes(updated);
  };

  const handleRemove = (index) => {
    setOutcomes(outcomes.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};
    if (outcomes.length === 0 || outcomes.some((o) => o.trim() === "")) {
      newErrors.outcomes = "Please fill out all outcome fields.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log(outcomes, "out");
      onNext({ outcomes });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
        Specify details about what student will learn in this course
      </h2>

      <div className="w-full flex justify-center mb-6">
        <Button onClick={handleAdd} variant="primary">
          Add Outcome
        </Button>
      </div>

      {outcomes.map((outcome, index) => (
        <div key={index} className="flex items-center gap-2 mb-3">
          <input
            type="text"
            value={outcome}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder={`Outcome ${index + 1}`}
            className={`flex-1 px-4 py-2 border ${
              errors.outcomes && outcome.trim() === ""
                ? "border-red-500"
                : "border-gray-300"
            } rounded-lg shadow-sm focus:outline-none focus:ring-2 ${
              errors.outcomes && outcome.trim() === ""
                ? "focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
          />
          {outcomes.length > 1 && (
            <button
              type="button"
              onClick={() => handleRemove(index)}
              className="text-red-600 hover:text-red-800"
              title="Remove outcome"
            >
              <MinusCircle size={20} />
            </button>
          )}
        </div>
      ))}

      {errors.outcomes && (
        <p className="text-sm text-red-500 mt-2">{errors.outcomes}</p>
      )}

      <StepNavigation
        currentStep={currentStep}
        totalSteps={totalSteps}
        onPrevious={onPrevious}
        onSubmit={handleSubmit}
      />
    </form>
  );
};

export default OutComes;
