import React, { useState } from "react";
import Input from "../../form/input/InputField";
import StepNavigation from "../../StepNavigation";
import Select from "../../form/Select";

const Basic = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  const [formData, setFormData] = useState({
    courseType: defaultValues.courseType || "",
    courseTitle: defaultValues.courseTitle || "",
    shortDescription: defaultValues.shortDescription || "",
    description: defaultValues.description || "",
    courseTarget: defaultValues.courseTarget || "",
    category: defaultValues.category || "",
    language: defaultValues.language || "",
  });

  const [errors, setErrors] = useState({});

  const options = [
    { label: "Option One", value: "one" },
    { label: "Option Two", value: "two" },
    { label: "Option Three", value: "three" },
  ];

  // Common change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // For custom Select: simulate event
  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.courseType) newErrors.courseType = "Course type is required";
    if (!formData.courseTitle)
      newErrors.courseTitle = "Course title is required";
    if (!formData.shortDescription)
      newErrors.shortDescription = "Short description is required";
    if (!formData.description)
      newErrors.description = "Description is required";
    if (!formData.courseTarget)
      newErrors.courseTarget = "Target audience is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.language) newErrors.language = "Language is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("✅ Form Submitted Data:", formData);
      onNext(formData);
    } else {
      console.warn("❌ Validation Errors:", validationErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto rounded-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Course Type */}
        <div>
          <Select
            label="Course Type"
            name="courseType"
            value={formData.courseType}
            onChange={(value) => handleSelectChange("courseType", value)}
            options={options}
            placeholder="Select course type"
            className={errors.courseType ? "border-red-500" : ""}
          />
          {errors.courseType && (
            <p className="text-red-500 text-sm mt-1">{errors.courseType}</p>
          )}
        </div>

        {/* Course Title */}
        <Input
          label="Course Title"
          type="text"
          name="courseTitle"
          placeholder="Enter course title"
          value={formData.courseTitle}
          onChange={handleChange}
          error={!!errors.courseTitle}
          hint={errors.courseTitle}
        />

        {/* Short Description */}
        <Input
          label="Short Description"
          type="text"
          name="shortDescription"
          placeholder="Enter a short description"
          value={formData.shortDescription}
          onChange={handleChange}
          error={!!errors.shortDescription}
          hint={errors.shortDescription}
        />

        {/* Full Description */}
        <Input
          label="Full Description"
          type="text"
          name="description"
          placeholder="Enter detailed course description"
          value={formData.description}
          onChange={handleChange}
          error={!!errors.description}
          hint={errors.description}
        />

        {/* Course Target */}
        <Input
          label="Course Target"
          type="text"
          name="courseTarget"
          placeholder="Who is this course for?"
          value={formData.courseTarget}
          onChange={handleChange}
          error={!!errors.courseTarget}
          hint={errors.courseTarget}
        />

        {/* Category */}
        <div>
          <Select
            label="Category"
            name="category"
            value={formData.category}
            onChange={(value) => handleSelectChange("category", value)}
            options={options}
            placeholder="Select category"
            className={errors.category ? "border-red-500" : ""}
          />
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">{errors.category}</p>
          )}
        </div>

        {/* Language */}
        <div>
          <Select
            label="Language"
            name="language"
            value={formData.language}
            onChange={(value) => handleSelectChange("language", value)}
            options={options}
            placeholder="Select language"
            className={errors.language ? "border-red-500" : ""}
          />
          {errors.language && (
            <p className="text-red-500 text-sm mt-1">{errors.language}</p>
          )}
        </div>
      </div>

      {/* Step Navigation */}
      <div className="mt-8">
        <StepNavigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          onPrevious={onPrevious}
          onNext={handleSubmit}
        />
      </div>
    </form>
  );
};

export default Basic;
