import React, { useState } from "react";

import StepNavigation from "../../StepNavigation";
import Input from "../../form/input/InputField";

const Links = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  const [formData, setFormData] = useState({
    userType: defaultValues.userType || "",
    user: defaultValues.user || "",
    instructor: defaultValues.instructor || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.userType) newErrors.userType = "User type is required";
    if (!formData.user) newErrors.user = "User is required";
    if (!formData.instructor) newErrors.instructor = "Instructor is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log("Links Form Data:", formData);
      onNext(formData);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      id="step-form"
      className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto  p-8 rounded-xl "
    >
      <Input
        label="User Type"
        name="userType"
        value={formData.userType}
        onChange={handleChange}
        placeholder="Enter user type"
        error={!!errors.userType}
        hint={errors.userType}
      />

      <Input
        label="User"
        name="user"
        value={formData.user}
        onChange={handleChange}
        placeholder="Enter username"
        error={!!errors.user}
        hint={errors.user}
      />

      <div className="md:col-span-2">
        <Input
          label="Instructor"
          name="instructor"
          value={formData.instructor}
          onChange={handleChange}
          placeholder="Enter instructor name"
          error={!!errors.instructor}
          hint={errors.instructor}
          type="textarea"
        />
      </div>

      <div className="md:col-span-2 mt-4">
        <StepNavigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          onPrevious={onPrevious}
        />
      </div>
    </form>
  );
};

export default Links;
