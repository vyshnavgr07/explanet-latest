import React from 'react';
import DropzoneComponent from '../../form/form-elements/DropZone';
import FileInputExample from '../../form/form-elements/FileInputExample';
import Label from '../../form/Label';
import StepNavigation from '../../StepNavigation';

interface MediaProps {
  onNext: () => void;
  onPrevious: () => void;
  currentStep: number;
  totalSteps: number;
  defaultValues?: Record<string, any>;
}

const Media: React.FC<MediaProps> = ({
  onNext,
  onPrevious,
  currentStep,
  totalSteps,
  defaultValues = {},
}) => {
  const handleImageUpload = (file: File) => {
    console.log('Image uploaded:', file);
  };

  const handleVideoUpload = (file: File) => {
    console.log('Video uploaded:', file);
  };

  const handleSubmit = () => {
    console.log('Proceeding from Media step');
    onNext();
  };

  return (
    <form  onSubmit={handleSubmit}  className="space-y-6">
      {/* Image Upload */}
      <div>
        <Label>Lab Image</Label>
        <DropzoneComponent onFileSelect={handleImageUpload} />
      </div>

      {/* Video Upload */}
      <div>
        <Label>Introductory Video</Label>
        <FileInputExample onFileSelect={handleVideoUpload} />
      </div>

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

export default Media;
