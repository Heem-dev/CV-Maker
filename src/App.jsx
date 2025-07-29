// import { useState } from "react";

import PersonalInfo from "./components/personal-info";

function App() {
  return (
    <div className=" w-dvw h-dvh m-0 text-3xl">
      <div className="mainContainer flex flex-col  self-start w-[40%] p-5">
        <div className="generalInfoContainer text-light border-2 border-darker rounded-[16px] p-2">
          <h1 className="text-lighter p-2 text-4xl">Personal Information:</h1>
          <PersonalInfo></PersonalInfo>
        </div>
        <div className="eduContainer"></div>
        <div className="expContainer"></div>
      </div>
      <div className="previewContainer"></div>
    </div>
  );
}

export default App;
