import React, { useState } from "react";
import Joyride from "react-joyride";

export default function Producttour() {
  const [runTour, setRunTour] = useState(true);

  const steps = [
    {
      target: ".step1",
      content: "This where you can see all your notifications",
    },
     {
      target: ".step2",
      content: "This where you can navigate",
    },
     {
      target: ".step5",
      content: "click on this button to restart your tour again",
    },
     {
      target: ".step3",
      content: "This is where you can add and save your locations",
    },
     {
      target: ".step4",
      content: "This is where you can see your activity logs",
    },
  ];

    const restartTour = () => {
    setRunTour(false);
    setTimeout(() => {
      setRunTour(true);
    }, 0);
  };
  return (
    <div className="p-8 space-y-6">
       <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={restartTour}
      >
        Restart Tour
      </button>
      <Joyride
        steps={steps}
        run={runTour}
        continuous={true}   
        showSkipButton={true}
        showProgress={true}
      />

    
     

     
    </div>
  );
}
