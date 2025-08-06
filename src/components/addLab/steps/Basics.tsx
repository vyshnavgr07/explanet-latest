import React, { useState } from 'react';
import Input from '../../form/input/InputField';
import TextArea from '../../form/input/TextArea';
import MultiSelect from '../../form/MultiSelect'; 
import Select from '../../form/Select';
import StepNavigation from '../../StepNavigation';

const Basics = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}
) => {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    shortDescription: '',
    fullDescription: '',
    category: [], 
    type: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCategoryChange = (selected: string[]) => {
    setFormData((prev) => ({
      ...prev,
      category: selected,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    onNext()
  };

  const categoryOptions = [
    { value: 'diagnostic', label: 'Diagnostic' },
    { value: 'pathology', label: 'Pathology' },
    { value: 'radiology', label: 'Radiology' },
  ];

  const labTypes = [
    { value: 'private', label: 'Private' },
    { value: 'government', label: 'Government' },
  ];

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input
        name="name"
        label="Lab Name"
        value={formData.name}
        onChange={handleChange}
      />

      <Input
        name="title"
        label="Lab Title"
        value={formData.title}
        onChange={handleChange}
      />

      <TextArea
        name="shortDescription"
        label="Short Description"
        value={formData.shortDescription}
        onChange={handleChange}
        rows={3}
        placeholder="Write a brief summary about the lab..."
      />

      <TextArea
        name="fullDescription"
        label="Full Description"
        value={formData.fullDescription}
        onChange={handleChange}
        rows={6}
        placeholder="Write a detailed description..."
      />

   
      <MultiSelect
        label="Category"
        options={categoryOptions.map(({ value, label }) => ({
          value,
          text: label,
        }))}
        defaultSelected={formData.category}
        onChange={handleCategoryChange}
      />


      <Select
        name="type"
        label="Lab Type"
        options={labTypes}
        value={formData.type}
        onChange={handleChange}
        placeholder="Select lab type"
      />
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

export default Basics;
