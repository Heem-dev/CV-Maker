// import { useState } from "react";

import ButtonsSection from "./components/btns";
import Education from "./components/edu";
import Experience from "./components/exp";
import PersonalInfo from "./components/personal-info";

function App() {
  return (
    <div className=" w-dvw h-dvh m-0 sm:text-2xl md:text-3xl">
      <div className="titleContainer">
        <h1 className=" text-center p-2 text-5xl">CV Maker</h1>
      </div>
      <div className="mainContainer flex flex-col  self-start w-[40%] p-5">
        <div className="generalInfoContainer text-light border-2 border-darker rounded-[16px] p-2">
          <h1 className="text-lighter p-2 ">Personal Information:</h1>
          <PersonalInfo></PersonalInfo>
        </div>
        <div className="eduContainer text-light border-2 border-darker rounded-[16px] p-2 mt-2">
          <h1 className="text-lighter p-2 ">Education:</h1>
          <Education></Education>
        </div>
        <div className="expContainer text-light border-2 border-darker rounded-[16px] p-2 mt-2">
          <h1 className="text-lighter p-2 ">Experience:</h1>
          <Experience></Experience>
        </div>
        <div className="btnsContainer text-light border-2 border-darker rounded-[16px] p-2 mt-2">
          <ButtonsSection></ButtonsSection>
        </div>
      </div>
      <div className="previewContainer"></div>
    </div>
  );
}

export default App;
