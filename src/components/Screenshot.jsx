import React from "react";

import { ToastContainer, toast } from "react-toastify";
import html2canvas from "html2canvas-pro";


const Screenshot = ({ captureRef }) => {
 

  const handleScreenshot = async () => {
    if (!captureRef?.current) {
      toast.error("No element to capture!");
      return;
    }

    try {
      const canvas = await html2canvas(captureRef.current, {
        useCORS: true,   
        scale: 2,        
        logging: false, 
      });

      const image = canvas.toDataURL("image/png");
      // setImg(image);

        
      const link = document.createElement("a");
      link.href = image;
      link.download = "dashboard-screenshot.png";
      link.click();

      toast.success("Screenshot captured!");
    } catch (err) {
      toast.error("Failed to capture screenshot!");
      console.error(err);
    }
  };

  return (
    <>
      <button
        onClick={handleScreenshot}
       className="mt-12  px-4 py-2 h-[50px] bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Capture Dashboard
      </button>

      <hr />
      
      <ToastContainer />
    </>
  );
};

export default Screenshot;
