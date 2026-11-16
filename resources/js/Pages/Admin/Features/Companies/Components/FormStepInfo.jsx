import { BiCheck } from "react-icons/bi";
import { FORM_STEP_INFO } from "../constants";

export default function FormStepInfo({ currentStepIndex }) {

  return (
    <div className="grid grid-cols-3 gap-2 p-4">
      {FORM_STEP_INFO.map((step, index) => {
        const Icon = step.icon;
        const completed = index < currentStepIndex;
        const active = index === currentStepIndex;

        return (
          <div
            key={step.title}
            className="relative flex flex-col items-center text-center"
          >
            {/* Connector */}
            {index !== FORM_STEP_INFO.length - 1 && (
              <div
                className={`absolute left-1/2 top-[18px] h-px w-full ${completed ? "bg-primary" : "bg-border"
                  }`}
              />
            )}

            {/* Step Icon */}
            <div
              className={`relative z-10 mb-3 flex size-9 items-center justify-center rounded-full transition-colors ${completed || active
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
                }`}
            >
              {completed ? (
                <BiCheck className="size-4" />
              ) : (
                <Icon className="size-4" />
              )}
            </div>

            <p
              className={`text-xs font-medium ${active ? "text-primary" : "text-foreground"
                }`}
            >
              {step.title}
            </p>

            <p className="mt-0.5 hidden text-[10px] text-muted-foreground sm:block">
              {step.description}
            </p>
          </div>
        );
      })}
    </div>
  )
}