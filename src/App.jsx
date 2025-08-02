import { useState } from "react";
import ButtonsSection from "./components/btns";
import Education from "./components/edu";
import Experience from "./components/exp";
import PersonalInfo from "./components/personal-info";
import CVPreview from "./components/CVPreview";

function App() {
  const emptyFormData = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNum: "",
    address: "",
    school: "",
    major: "",
    startYear: "",
    gradYear: "",
    position: "",
    company: "",
    startDate: "",
    endDate: "",
    description: "",
  };

  const exampleData = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@email.com",
    phoneNum: "(555) 123-4567",
    address: "123 Main Street, New York, NY 10001",
    school: "University of Technology",
    major: "Computer Science",
    startYear: "2018",
    gradYear: "2022",
    position: "Software Developer",
    company: "Tech Solutions Inc.",
    startDate: "2022",
    endDate: "2025",
    description:
      "Developed and maintained web applications using React and Node.js. Collaborated with cross-functional teams to deliver high-quality software solutions. Implemented new features and optimized existing codebase for better performance.",
  };

  const [formData, setFormData] = useState(emptyFormData);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData(emptyFormData);
  };

  const loadExample = () => {
    setFormData(exampleData);
  };

  return (
    <>
      <div className="titleContainer">
        <h1 className="text-center p-2 text-5xl">CV Maker</h1>
      </div>
      <div className="w-dvw h-dvh m-0 md:text-2xl flex flex-row">
        <div className="leftSide w-[40%]">
          <div
            className="mainContainer flex flex-col self-start p-5"
            onChange={handleInputChange}
          >
            <div className="generalInfoContainer text-light border-2 border-darker rounded-[16px] p-2">
              <h1 className="text-lighter p-2">Personal Information:</h1>
              <PersonalInfo />
            </div>
            <div className="eduContainer text-light border-2 border-darker rounded-[16px] p-2 mt-2">
              <h1 className="text-lighter p-2">Education:</h1>
              <Education />
            </div>
            <div className="expContainer text-light border-2 border-darker rounded-[16px] p-2 mt-2">
              <h1 className="text-lighter p-2">Experience:</h1>
              <Experience />
            </div>
            <div className="btnsContainer text-light border-2 border-darker rounded-[16px] p-2 mt-2">
              <ButtonsSection
                onReset={handleReset}
                onLoadExample={loadExample}
              />
            </div>
          </div>
        </div>
        <div className="previewContainer h-[100%] flex justify-center items-start p-5 ">
          <CVPreview formData={formData} />
        </div>
      </div>
    </>
  );
}

export default App;
