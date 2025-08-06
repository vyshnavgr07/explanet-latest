import React, { useState } from 'react';

import Finished from '../../components/addCourses/steps/Finshed';
import StepFinder from '../../components/StepFinder';
import Basics from '../../components/addLab/steps/Basics';
import Facilities from '../../components/addLab/steps/Facilities';
import Prices from '../../components/addLab/steps/Prices';
import Media from '../../components/addLab/steps/Media';



const AddLab = () => {
  const steps = [
    "Basics",
    "Facilities",
    "Pricing",
    "Media",
    "Finish"
  ];

  const [currentStep, setCurrentStep] = useState(0);

  const handleStepChange = (index: number) => {
    setCurrentStep(index);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Basics
            currentStep={currentStep}
            totalSteps={steps.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        );
      case 1:
        return (
          <Facilities
            currentStep={currentStep}
            totalSteps={steps.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <Prices
            currentStep={currentStep}
            totalSteps={steps.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        );
      case 3:
        return (
          <Media
            currentStep={currentStep}
            totalSteps={steps.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        );
      case 4:
        return (
          <Finished
            currentStep={currentStep}
            totalSteps={steps.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        );
      default:
        return <div className="text-red-500">Unknown step</div>;
    }
  };

  return (
    <div className="p-4">
      <StepFinder
        steps={steps}
        currentStep={currentStep}
        onStepClick={handleStepChange}
      />
      <div className="mt-6">{renderStepContent()}</div>
    </div>
  );
};

export default AddLab;
