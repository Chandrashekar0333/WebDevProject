
import React from "react";
import { jsPDF } from "jspdf";
import { ToastContainer, toast } from "react-toastify";
import Notifications from "./Notifications";
import { useActivityLog } from "./Activitylogcontext";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";

const Reports = () => {
  const { logs = [] } = useActivityLog();

  let handlepdfdownload = () => {
    const doc = new jsPDF();

    const columns = ["Time", "Report description"];

    const rows = logs.map((log) => [log.time, log.message]);

    doc.setFontSize(16);
    doc.text("Activity report", 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [columns],
      body: rows,
      styles: {
        halign: "left",
        valign: "middle",
        cellPadding: 3,
        
      },
      headStyles: {
        fillColor: [76, 29, 149],
        textColor: [255, 255, 255],
      },
    });

    doc.save("savedlocations.pdf");
    toast.success("PDF downloaded successfully");
    // addLog("user clicked on generate pdf button");
  };

  return (
    <div className="w-full h-screen bg-black">
     
      <button
        onClick={handlepdfdownload}
        className="font-bold placeholder:p-2 w-auto p-2 rounded-2xl  bg-violet-500 border"
      >
        Generate report
      </button>

      <div>
        <Notifications />
      </div>

      <ToastContainer />
    </div>
  );
};

export default Reports;



