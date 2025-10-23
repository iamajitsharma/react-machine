import type { ChangeEvent } from "react";
import type { FormValues, EventType } from "../MultiStepForm";

interface EducationProps {
  formState: FormValues;
  onChange: (e: ChangeEvent<EventType>) => void;
}

export default function EducationDetails({
  formState,
  onChange,
}: EducationProps) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
      <div className="form-group">
        <label className="form-label">Highest Qualification</label>
        <input
          className="form-input"
          name="qualification"
          value={formState.qualification}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Institution Name</label>
        <input
          className="form-input"
          name="institution"
          value={formState.institution}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Field of Study</label>
        <input
          className="form-input"
          name="field_study"
          value={formState.field_study}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Year of Graduation</label>
        <input
          className="form-input"
          name="year_graduation"
          value={formState.year_graduation}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
