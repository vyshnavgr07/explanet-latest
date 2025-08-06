import React, { useState } from 'react';
import StepNavigation from '../../StepNavigation';
import Input from '../../form/input/InputField';

interface PricesProps {
  onNext: () => void;
  onPrevious: () => void;
  currentStep: number;
  totalSteps: number;
  defaultValues?: {
    pricing?: string;
  };
}

const Prices: React.FC<PricesProps> = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  const [pricing, setPricing] = useState(defaultValues.pricing || '');

  const handleSubmit = () => {


    console.log('Pricing submitted:', pricing);
    onNext();
  };

  return (
    <form  onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Pricing"
        name="pricing"
        value={pricing}
        onChange={(e) => setPricing(e.target.value)}
        placeholder="Enter price for the lab service"
        type="number"
        min="0"
      />

      <div className="mt-8">
        <StepNavigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          onPrevious={onPrevious}
       
        />
      </div>
    </form>
  );
};

export default Prices;
