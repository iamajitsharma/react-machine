import type { ChangeEvent } from "react";
import type { FormValues, EventType } from "../MultiStepForm";

interface WorkDetailsProps {
  formState: FormValues;
  onChange: (e: ChangeEvent<EventType>) => void;
}

export default function WorkDetails({ formState, onChange }: WorkDetailsProps) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
      <div className="form-group">
        <label className="form-label">Company Name</label>
        <input
          className="form-input"
          name="company_name"
          value={formState.company_name}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Position</label>
        <input
          className="form-input"
          name="position"
          value={formState.position}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Years of Experience</label>
        <select
          className="form-input"
          name="experience"
          value={formState.experience}
          onChange={onChange}
        >
          <option>Fresher</option>
          <option value="1">1 Year</option>
          <option value="2">2 Year</option>
          <option value="3">3 Year</option>
          <option value="4">4 Year</option>
          <option value="5">5 Year</option>
          <option value="6">6 Year</option>
          <option value="7">7 Year</option>
          <option value="8">8 Year</option>
          <option value="9">9 Year</option>
          <option value="10+">10+ Year</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Current CTC</label>
        <input
          className="form-input"
          name="current_ctc"
          value={formState.current_ctc}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Expected CTC</label>
        <input
          className="form-input"
          name="expected_ctc"
          value={formState.expected_ctc}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
