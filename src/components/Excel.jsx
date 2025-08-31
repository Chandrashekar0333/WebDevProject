import React from 'react';
import * as XLSX from 'xlsx';

const Excel = () => {
  const data = [
     {
    component: "Dashboard",
    feature: "RND Windows",
    description: "Draggable, resizable UI components",
    interaction: "Interact with floating panels",
    pdf: "No",
  },
  {
    component: "Dashboard",
    feature: "Screenshot",
    description: "Captures dashboard UI as an image",
    interaction: "Triggered via button",
    pdf: "No",
  },
  {
    component: "Location",
    feature: "Location Form",
    description: "Form to input and save location data",
    interaction: "Manual form input",
    pdf: "Yes",
  },
  {
    component: "Location",
    feature: "Map Integration",
    description: "Click to select coordinates",
    interaction: "Click on map",
    pdf: "Yes",
  },
  {
    component: "Location",
    feature: "PDF Export",
    description: "Download saved locations",
    interaction: "Click on 'Download PDF'",
    pdf: "Yes",
  },
  {
    component: "Reports",
    feature: "Activity Logs PDF",
    description: "Download activity logs",
    interaction: "Click on 'Generate Report'",
    pdf: "Yes",
  },
  ];

  const exportToExcel = () => {
   
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    XLSX.writeFile(wb, 'data.xlsx');
  };

  return (
    <div>
      <button onClick={exportToExcel} className='w-auto h-auto bg-violet-500 p-4 rounded-2xl'>Download Excel</button>
    </div>
  );
};

export default Excel;
