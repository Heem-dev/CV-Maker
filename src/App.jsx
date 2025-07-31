import { useState } from "react";
import ButtonsSection from "./components/btns";
import Education from "./components/edu";
import Experience from "./components/exp";
import PersonalInfo from "./components/personal-info";
import CVPreview from "./components/CVPreview";

function App() {
  const [formData, setFormData] = useState({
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
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
              <ButtonsSection />
            </div>
          </div>
        </div>
        <div className="previewContainer h-[100%] flex justify-center items-start p-5 flex-grow">
          <CVPreview formData={formData} />
        </div>
      </div>
    </>
  );
}

export default App;
