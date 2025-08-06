import React, { useState } from "react";

import StepNavigation from "../../StepNavigation";
import Input from "../../form/input/InputField";

const Seo = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  const [formData, setFormData] = useState({
    metaKeywords: defaultValues.metaKeywords || "",
    metaDescription: defaultValues.metaDescription || "",
    tags: defaultValues.tags || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.metaKeywords)
      newErrors.metaKeywords = "Meta keywords are required";
    if (!formData.metaDescription)
      newErrors.metaDescription = "Meta description is required";
    if (!formData.tags) newErrors.tags = "Tags are required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log("SEO Form Data:", formData);
      onNext(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 rounded-xl ">
      <Input
        label="Meta Keywords"
        name="metaKeywords"
        value={formData.metaKeywords}
        onChange={handleChange}
        placeholder="Enter meta keywords"
        error={errors.metaKeywords}
      />
      <p className="text-sm text-blue-600 -mt-4 mb-4">
        Note: To separate meta keywords, don't add commas — just press enter
        instead.
      </p>

      <Input
        label="Meta Description"
        name="metaDescription"
        value={formData.metaDescription}
        onChange={handleChange}
        placeholder="Enter meta description"
        error={errors.metaDescription}
      />

      <Input
        label="Tags"
        name="tags"
        value={formData.tags}
        onChange={handleChange}
        placeholder="Enter tags"
        error={errors.tags}
      />
      <p className="text-sm text-blue-600 -mt-4 mb-4">
        Note: To separate tags, don't add commas — just press enter instead.
      </p>

      <StepNavigation
        currentStep={currentStep}
        totalSteps={totalSteps}
        onPrevious={onPrevious}
        onNext={handleSubmit}
      />
    </form>
  );
};

export default Seo;
