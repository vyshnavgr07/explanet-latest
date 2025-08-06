import React, { useState } from 'react';
import Button from '../../ui/button/Button';
import Input from '../../form/input/InputField';
import FileInputExample from '../../form/form-elements/FileInputExample';
import StepNavigation from '../../StepNavigation';

const Facilities = (
  { onNext,
    onPrevious,
    currentStep,
    totalSteps,
    defaultValues = {},
  }
) => {
  const [facilityList, setFacilityList] = useState([
    { id: Date.now(), name: '', description: '' },
  ]);

  const [fileMap, setFileMap] = useState<{ [key: number]: File | null }>({});

  const handleAdd = () => {
    const newId = Date.now();
    setFacilityList((prev) => [
      ...prev,
      { id: newId, name: '', description: '' },
    ]);
    setFileMap((prev) => ({
      ...prev,
      [newId]: null,
    }));
  };

  const handleRemove = (id: number) => {
    setFacilityList((prev) => prev.filter((item) => item.id !== id));
    setFileMap((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const handleChange = (id: number, field: string, value: any) => {
    setFacilityList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleFileChange = (id: number, file: File) => {
    setFileMap((prev) => ({
      ...prev,
      [id]: file,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalData = facilityList.map((facility) => ({
      ...facility,
      file: fileMap[facility.id] || null,
    }));

    console.log('Submitted Facility Data:', finalData);
onNext()
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Button type="button" onClick={handleAdd}>
        Add Facility
      </Button>

      {facilityList.map((facility, index) => (
        <div
          key={facility.id}
          className="border p-4 rounded-md relative space-y-2 bg-gray-50"
        >
          <button
            type="button"
            onClick={() => handleRemove(facility.id)}
            className="absolute top-2 right-2 text-red-500 font-bold text-xl"
            title="Remove"
          >
            &minus;
          </button>

          <Input
            label={`Facility Name ${index + 1}`}
            name={`facilityName_${index}`}
            value={facility.name}
            onChange={(e) =>
              handleChange(facility.id, 'name', e.target.value)
            }
          />

          <Input
            label={`Facility Description ${index + 1}`}
            name={`facilityDesc_${index}`}
            value={facility.description}
            onChange={(e) =>
              handleChange(facility.id, 'description', e.target.value)
            }
          />

          <FileInputExample
            onFileSelect={(file) => handleFileChange(facility.id, file)}
          />
        </div>
      ))}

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

export default Facilities;
