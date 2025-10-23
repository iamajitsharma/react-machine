import type { ChangeEvent } from "react";
import type { FormValues, EventType } from "../MultiStepForm";

interface PersonalDetailsProps {
  formState: FormValues;
  onChange: (e: ChangeEvent<EventType>) => void;
}

export default function PersonalDetails({
  formState,
  onChange,
}: PersonalDetailsProps) {
  console.log(formState, "From Personal Details");
  console.log(formState.first_name, "From Personal Details");
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
      <div className="form-group">
        <label className="form-label">First Name</label>
        <input
          className="form-input"
          name="first_name"
          value={formState.first_name}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Last Name</label>
        <input
          className="form-input"
          name="last_name"
          onChange={onChange}
          value={formState.last_name}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Email Id</label>
        <input
          className="form-input"
          name="email"
          value={formState.email}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Phone Number</label>
        <input
          className="form-input"
          name="phone_number"
          value={formState.phone_number}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">DOB</label>
        <input
          className="form-input"
          type="date"
          name="dob"
          value={formState.dob}
          onChange={onChange}
        />
      </div>
      <div>
        <label className="form-label">Gender</label>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <label className="form-label" htmlFor="male">
              Male
            </label>
            <input
              id="male"
              type="radio"
              name="gender"
              value={"male"}
              checked={formState.gender === "male"}
              onChange={onChange}
              className="form-radio"
            />
          </div>
          <div className="flex items-center gap-1">
            <label className="form-label" htmlFor="female">
              Female
            </label>
            <input
              id="female"
              className="form-radio"
              type="radio"
              name="gender"
              value={"female"}
              checked={formState.gender === "female"}
              onChange={onChange}
            />
          </div>
          <div className="flex items-center gap-1">
            <label className="form-label" htmlFor="other">
              Other
            </label>
            <input
              id="other"
              className="form-radio"
              type="radio"
              name="gender"
              value={"other"}
              checked={formState.gender === "other"}
              onChange={onChange}
            />
          </div>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Address</label>
        <input
          className="form-input"
          type="text"
          name="address"
          value={formState.address}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">City</label>
        <input
          className="form-input"
          type="text"
          name="city"
          value={formState.city}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">State</label>
        <input
          className="form-input"
          type="text"
          name="state"
          value={formState.state}
          onChange={onChange}
        />
      </div>
      <div className="form-group">
        <label className="form-label">Country</label>
        <input
          className="form-input"
          type="text"
          name="country"
          value={formState.country}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
