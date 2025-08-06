const StepNavigation = ({
  currentStep,
  totalSteps,
  onPrevious,
 }) => {
  const isFirst = currentStep === 0;
  const isLast = currentStep === totalSteps - 1;

  return (
    <div className="flex justify-between mt-8">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isFirst}
        className={`px-6 py-2 rounded-xl font-medium transition-all ${
          isFirst
            ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
            : 'bg-blue-500 hover:bg-blue-600 text-white'
        }`}
      >
        Previous
      </button>

      {isLast ? (
        <button
          type="submit"
          className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-all"
        >
          Submit
        </button>
      ) : (
        <button
          type="submit"
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
        >
          Next
        </button>
      )}
    </div>
  );
};


export default StepNavigation