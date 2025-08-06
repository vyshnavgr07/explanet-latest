import React, { useState } from 'react';
import StepNavigation from '../StepNavigation';
import Input from '../../form/input/InputField';
import Select from '../../form/Select';

const Pricing = ({ onNext, onPrevious, currentStep, totalSteps, defaultValues = {} }) => {
  const [formData, setFormData] = useState({
    courseType: defaultValues.courseType || '',
    price: defaultValues.price || '',
    discountValue: defaultValues.discountValue || '',
    discountType: defaultValues.discountType || '',
  });

  const [errors, setErrors] = useState({});

  const options = [
    { label: 'Paid', value: 'paid' },
    { label: 'Free', value: 'free' },
  ];

  const discount = [
    { label: 'Percentage', value: 'percentage' },
    { label: 'Amount', value: 'amount' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.courseType) newErrors.courseType = 'Course type is required';
    if (formData.courseType === 'paid' && !formData.price) {
      newErrors.price = 'Price is required for paid courses';
    }
    if (formData.discountValue && !formData.discountType) {
      newErrors.discountType = 'Please select a discount type';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log(formData,"form")
      onNext(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Course Type"
        name="courseType"
        value={formData.courseType}
        onChange={handleChange}
        options={options}
        placeholder="Select course type"
        error={errors.courseType}
        mandatory
      />
   <div>
          <Input
           label="course Target"
            type="text"
            name="courseTarget"
            placeholder="Who is this course for?"
            value={formData.courseTarget}
            onChange={handleChange}
            error={!!errors.courseTarget}
            hint={errors.courseTarget}
          />
        </div>
      {formData.courseType === 'paid' && (
        <Input
          label="Price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter course price"
          error={errors.price}
          required
          mandatory
        />
      )}

      <div className="flex gap-4">
        <Input
          label="Discount"
          name="discountValue"
          value={formData.discountValue}
          onChange={handleChange}
          placeholder="Enter discount value"
        />

        <Select
          label="Discount Type"
          name="discountType"
          value={formData.discountType}
          onChange={handleChange}
          options={discount}
          placeholder="Select discount type"
          error={errors.discountType}
        />
      </div>

      <StepNavigation
        currentStep={currentStep}
        totalSteps={totalSteps}
        onPrevious={onPrevious}
        onSubmit={handleSubmit}
      />
    </form>
  );
};

export default Pricing;
