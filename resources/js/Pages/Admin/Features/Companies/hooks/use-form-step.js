import { useState } from "react";

export default function useFormStep({ steps, selectedModuleId, selectedModulePackageId, selectedModulePackagePlanId }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = steps[currentStepIndex]

  const isStepValid = () => {
    switch (currentStep) {
      case steps[0]:
        return selectedModuleId !== null;

      case steps[1]:
        return selectedModulePackageId !== null;

      case steps[2]:
        return selectedModulePackagePlanId !== null;

      default:
        return false;
    }
  };

  const handleNext = () => {
    if (!isStepValid()) {
      return;
    }
    setCurrentStepIndex((prev) =>
      Math.min(prev + 1, steps.length - 1)
    );
  }

  const handlePrev = () => {
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const resetStep = () => {
    setCurrentStepIndex(0)
  }

  return {
    currentStepIndex,
    currentStep,

    handleNext,
    handlePrev,
    resetStep,
    isStepValid,
  }
}