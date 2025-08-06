import React, { useState } from "react";
import StepNavigation from "../../StepNavigation";
import Input from "../../form/input/InputField";
import DropzoneComponent from "../../form/form-elements/DropZone";

const Media = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  const [formData, setFormData] = useState({
    courseOverview: defaultValues.courseOverview || "",
    courseOverviewUrl: defaultValues.courseOverviewUrl || "",
  });

  const [mediaFile, setMediaFile] = useState(null);
  const [courseBanner, setCourseBanner] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.courseOverview)
      newErrors.courseOverview = "Course overview provider is required";
    if (!formData.courseOverviewUrl)
      newErrors.courseOverviewUrl = "Course overview URL is required";
    if (!mediaFile)
      newErrors.mediaFile = "Please upload a course preview image";
    if (!courseBanner) newErrors.courseBanner = "Please upload a course banner";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log("Media Form Data:", {
        ...formData,
        mediaFile,
        courseBanner,
      });
      onNext({
        ...formData,
        mediaFile,
        courseBanner,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      id="media-form"
      className=" dark:bg-gray-950 p-6 md:p-10 rounded-2xl  space-y-10"
    >
      {/* Course Overview */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          🎓 Course Overview
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Specify the source and link for your course introduction video or
          page.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Course Overview Provider"
            name="courseOverview"
            value={formData.courseOverview}
            onChange={handleChange}
            placeholder="e.g., YouTube, Vimeo, etc."
            error={!!errors.courseOverview}
            hint={errors.courseOverview}
          />

          <Input
            label="Course Overview URL"
            name="courseOverviewUrl"
            value={formData.courseOverviewUrl}
            onChange={handleChange}
            placeholder="Paste the video URL here"
            error={!!errors.courseOverviewUrl}
            hint={errors.courseOverviewUrl}
          />
        </div>
      </div>

      {/* Course Media Uploads */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          🖼️ Course Media Uploads
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Upload the preview and banner images to represent your course
          visually.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 font-medium text-gray-800 dark:text-gray-200">
              Course Preview Image
            </label>
            <DropzoneComponent onFileSelect={(file) => setMediaFile(file)} />
            {errors.mediaFile && (
              <p className="text-red-500 text-sm mt-2">{errors.mediaFile}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-800 dark:text-gray-200">
              Course Banner Image
            </label>
            <DropzoneComponent onFileSelect={(file) => setCourseBanner(file)} />
            {errors.courseBanner && (
              <p className="text-red-500 text-sm mt-2">{errors.courseBanner}</p>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="pt-4">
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

export default Media;
