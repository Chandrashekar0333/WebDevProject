

import React from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Excel from "./Excel";

const featureData = [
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

const FeatureReport = () => {
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    
    doc.text("Application Feature Report", 14, 20);

    const columns = [
      "Component",
      "Feature",
      "Description",
      "User Interaction",
      "PDF Export",
    ];

    const rows = featureData.map((f) => [
      f.component,
      f.feature,
      f.description,
      f.interaction,
      f.pdf,
    ]);

    autoTable(doc, {
      startY: 30,
      head: [columns],
      body: rows,
      styles: {
        fontSize: 10,
        halign: "left",
        valign: "middle",
      },
      headStyles: {
        fillColor: [76, 29, 149],
        textColor: [255, 255, 255],
      },
    });

    doc.save("feature-report.pdf");
    toast.success("Feature report downloaded!");
  };

  return (
    <div className="p-6  rounded-xl shadow-lg max-w-7xl mx-auto  ">
    <div className="flex justify-between">
       <h1 className="text-2xl font-bold mb-4 text-purple-700">
        📋 Application  Report
      </h1>

       <button
        onClick={handleDownloadPDF}
        className="bg-purple-700 text-white px-6 py-2 rounded-lg hover:bg-purple-900 transition"
      >
        ⬇️ Download Report (PDF)
      </button>
      <Excel></Excel>
    </div>

     
      <table className="w-full table-auto border border-gray-300 rounded-xl overflow-hidden mb-4">
        <thead className="bg-purple-700 text-white">
          <tr>
            <th className="p-2 text-left">Component</th>
            <th className="p-2 text-left">Feature</th>
            <th className="p-2 text-left">Description</th>
            <th className="p-2 text-left">User Interaction</th>
            <th className="p-2 text-left">PDF Export</th>
          </tr>
        </thead>
        <tbody>
          {featureData.map((feature, index) => (
            <tr
              key={index}
              className="hover:bg-purple-100 even:bg-gray-100 text-gray-800"
            >
              <td className="p-2">{feature.component}</td>
              <td className="p-2">{feature.feature}</td>
              <td className="p-2">{feature.description}</td>
              <td className="p-2">{feature.interaction}</td>
              <td className="p-2">{feature.pdf}</td>
            </tr>
          ))}
        </tbody>
      </table>

     

      <ToastContainer />
    </div>
  );
};

export default FeatureReport;

