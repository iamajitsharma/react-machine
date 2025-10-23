import { useState, type ChangeEvent, type FormEvent } from "react";
import Card from "./ui/Card";
import { TabContent, TabHeader } from "./ui/Tabs";
import PersonalDetails from "./form/PersonalDetails";
import EducationDetails from "./form/EducationDetails";
import WorkDetails from "./form/WorkDetails";

export interface FormValues {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  country: string;
  qualification: string;
  institution: string;
  field_study: string;
  year_graduation: string;
  company_name: string;
  position: string;
  experience: string;
  current_ctc: string;
  expected_ctc: string;
}

export type EventType = HTMLInputElement | HTMLSelectElement;

export default function MultiStepForm() {
  const [formData, setFormData] = useState<FormValues>({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    address: "",
    city: "",
    company_name: "",
    country: "",
    current_ctc: "",
    dob: "",
    expected_ctc: "",
    experience: "",
    field_study: "",
    gender: "",
    institution: "",
    position: "",
    qualification: "",
    state: "",
    year_graduation: "",
  });
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);

  const tabs = [
    {
      id: "1",
      title: "Personal Details",
      component: PersonalDetails,
    },
    {
      id: "2",
      title: "Education Details",
      component: EducationDetails,
    },
    {
      id: "3",
      title: "Work Details",
      component: WorkDetails,
    },
  ];

  const handleTabChange = (index: number) => setActiveTabIdx(index);

  const handleNext = () => {
    setActiveTabIdx((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (activeTabIdx > 0) {
      setActiveTabIdx((prev) => prev - 1);
    }
  };

  const handleChange = (e: ChangeEvent<EventType>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  console.log(formData, "Form Data");

  const ActiveTabContent = tabs[activeTabIdx].component;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(formData, "Form Data");
  };

  return (
    <div className="flex items-center justify-center h-screen w-screen bg-blue-50">
      <Card>
        <form className="w-full mx-auto" onSubmit={handleSubmit}>
          <TabHeader
            headers={tabs}
            isActive={activeTabIdx}
            onTabChange={handleTabChange}
          />
          <TabContent>
            <ActiveTabContent formState={formData} onChange={handleChange} />
          </TabContent>

          {/* Footer */}
          <div>
            <div className="flex items-center justify-end gap-3">
              {activeTabIdx === 0 || (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handlePrev}
                >
                  Prev
                </button>
              )}

              {activeTabIdx === tabs.length - 1 ? (
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={handleNext}
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
