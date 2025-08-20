import React, { useState } from 'react';
import Basic from '../../../components/addCourses/steps/Basic';
import Links from '../../../components/addCourses/steps/Links';
import Requirements from '../../../components/addCourses/steps/Requirements';
import OutComes from '../../../components/addCourses/steps/OutComes';
import Pricing from '../../../components/addCourses/steps/Pricing';
import Media from '../../../components/addCourses/steps/Media';
import Seo from '../../../components/addCourses/steps/Seo';
import Finished from '../../../components/addCourses/steps/Finshed';
import StepFinder from '../../../components/StepFinder';



const AddCourses = () => {
  const steps = [
    "Basics",
    "Links",
    "Requirements",
    "Outcomes",
    "Pricing",
    "Media",
    "Seo",
    "Finish"
  ];

  const [currentStep, setCurrentStep] = useState(0);

  const handleStepChange = (index) => {
    setCurrentStep(index);
  };

  const handleNext = () => {
    console.log("nexttt")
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
        return <Basic
        currentStep={currentStep}
        totalSteps={steps.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
      case 1:
        return <Links
        currentStep={currentStep}
        totalSteps={steps.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
         />;
         case 2:
          return <Requirements 
          currentStep={currentStep}
          totalSteps={steps.length}
          onPrevious={handlePrevious}
          onNext={handleNext}
           />;
           case 3:
            return <OutComes 
            currentStep={currentStep}
            totalSteps={steps.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
             />;
             case 4:
              return <Pricing
              currentStep={currentStep}
              totalSteps={steps.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
               />;
               case 5:
                return <Media
                currentStep={currentStep}
                totalSteps={steps.length}
                onPrevious={handlePrevious}
                onNext={handleNext}
                 />;
                 case 6:
                  return <Seo
                  currentStep={currentStep}
                  totalSteps={steps.length}
                  onPrevious={handlePrevious}
                  onNext={handleNext}
                   />;
                   
                   case 7:
                    return <Finished
                    currentStep={currentStep}
                    totalSteps={steps.length}
                    onPrevious={handlePrevious}
                    onNext={handleNext}
                     />;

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

export default AddCourses;



