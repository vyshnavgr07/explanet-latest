  import React, { useState } from 'react';
  import { MinusCircle } from 'lucide-react';
 import StepNavigation from '../StepNavigation';
import Button from '../../ui/button/Button';

  const Requirements = ({
    onNext,
    onPrevious,
    currentStep,
    totalSteps,
    defaultValues = {},
  }) => {
 
    const [requirements, setRequirements] = useState(
      defaultValues.requirements?.length ? defaultValues.requirements : ['']
    );
    const [errors, setErrors] = useState({});

    const handleAdd = () => {
      setRequirements([...requirements, '']);
    };

    const handleChange = (index, value) => {
      const updated = [...requirements];
      updated[index] = value;
      setRequirements(updated);
    };

    const handleRemove = (index) => {
      setRequirements(requirements.filter((_, i) => i !== index));
    };

    const validate = () => {
      const newErrors = {};
      if (requirements.length === 0 || requirements.some((r) => r.trim() === '')) {
        newErrors.requirements = 'Please fill out all requirement fields.';
      }
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log("first")
      const validationErrors = validate();
      setErrors(validationErrors);
    console.log("requirement submitted")
      if (Object.keys(validationErrors).length === 0) {
        console.log("Submitted Requirements:", requirements);
        onNext(requirements );
      }
    };
    

    return (
      <form onSubmit={handleSubmit} className="p-4">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
          Specify requirement details to start this course
        </h2>

        <div className="w-full flex justify-center mb-6">
          <Button onClick={handleAdd} variant="primary">
            Add Requirement
          </Button>
        </div>

        {requirements.map((req, index) => (
          <div key={index} className="flex items-center gap-2 mb-3">
            <input
              type="text"
              value={req}
              onChange={(e) => handleChange(index, e.target.value)}
              placeholder={`Requirement ${index + 1}`}
              className={`flex-1 px-4 py-2 border ${
                errors.requirements && req.trim() === '' ? 'border-red-500' : 'border-gray-300'
              } rounded-lg shadow-sm focus:outline-none focus:ring-2 ${
                errors.requirements && req.trim() === ''
                  ? 'focus:ring-red-500'
                  : 'focus:ring-blue-500'
              }`}
            />
            {requirements.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="text-red-600 hover:text-red-800"
                title="Remove requirement"
              >
                <MinusCircle size={20} />
              </button>
            )}
          </div>
        ))}

        {errors.requirements && (
          <p className="text-sm text-red-500 mt-2">{errors.requirements}</p>
        )}

        <StepNavigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          onPrevious={onPrevious}
        />
      </form>
    );
  };

  export default Requirements;
