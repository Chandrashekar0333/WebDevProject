
import React, { useEffect, useState } from "react";
import Map from "./Map";
import { ToastContainer, toast } from "react-toastify";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";
import { useLocationContext } from "./Locationcontext";


const Location = () => {
  const { savedLocations, setSavedLocations } = useLocationContext();
  const [coordinates, setCoordinates] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [address, setAddress] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleMapClick = async (lat, lng) => {
    setCoordinates(`${lat}, ${lng}`);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
        {
          headers: { "User-Agent": "LocationApp/1.0" }
        }
      );
      const data = await response.json();
      setAddress(data.display_name || "Address not found");
    } catch (error) {
      console.error("Reverse geocoding error:", error);
      setAddress("Error fetching address");
    }
  };

  const handleSaveLocation = (e) => {
    e.preventDefault();
    const newLocation = { name, type, address, coordinates,timestamp:new Date().toISOString() };

    if (editIndex !== null) {
      const updated = [...savedLocations];
      updated[editIndex] = newLocation;
      setSavedLocations(updated);
      setEditIndex(null);
      toast.success("Location updated successfully!");
    } else {
      setSavedLocations([...savedLocations, newLocation]);
      toast.success("Location saved successfully!");
    }

    setName(""); setType(""); setAddress(""); setCoordinates("");
    setShowForm(false);
  };

  const handleEdit = (index) => {
    const loc = savedLocations[index];
    setName(loc.name);
    setType(loc.type);
    setAddress(loc.address);
    setCoordinates(loc.coordinates);
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this location?")) {
      const updated = [...savedLocations];
      updated.splice(index, 1);
      setSavedLocations(updated);
    }
  };

  const handlePdfDownload = () => {
    const doc = new jsPDF();
    const columns = ["Name", "Type", "Address", "Coordinates"];
    const rows = savedLocations.map(loc => [loc.name, loc.type, loc.address, loc.coordinates]);

    doc.setFontSize(16);
    doc.text("Saved Locations", 14, 20);
    autoTable(doc, {
      startY: 30,
      head: [columns],
      body: rows,
      styles: { halign: "left", valign: "middle", cellPadding: 3 },
      headStyles: { fillColor: [76, 29, 149], textColor: [255, 255, 255] }
    });

    doc.save("savedlocations.pdf");
    toast.success("PDF downloaded successfully");
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-white p-6">
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-[500px] bg-violet-900 border-2 border-violet-500 rounded-2xl shadow-xl shadow-violet-500/30 p-6 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-4 text-white text-2xl font-bold"
            >&times;</button>
            <h1 className="text-2xl font-bold text-white mb-4">📍 Location Manager</h1>
            <form className="flex flex-col w-full space-y-4">
              <label>Name:</label>
              <input placeholder="Location Name" value={name} onChange={e => setName(e.target.value)} className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"/>
              <label>Type:</label>
              <input  placeholder="Location type eg:office,home etc" value={type} onChange={e => setType(e.target.value)} className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"/>
              <label>Address:</label>
              <input  placeholder="Location Address" value={address} onChange={e => setAddress(e.target.value)} className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"/>
              <label>Coordinates:</label>
              <input  placeholder="Location coordinates" value={coordinates} readOnly className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"/>
              <div className="flex justify-between mt-4">
                <button type="submit" onClick={handleSaveLocation} className="bg-violet-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-violet-800 transition">Save Location</button>
                <button type="button" onClick={() => setShowForm(false)} className="bg-black border border-violet-500 text-white px-4 py-2 rounded-xl font-semibold hover:bg-violet-700 transition">Cancel</button>
              </div>
              <div className="mt-4 border-2 border-violet-500 rounded-xl overflow-hidden">
                <Map onMapClick={handleMapClick} />
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-end w-full gap-3">
        <button onClick={() => setShowForm(true)} className="bg-violet-700 text-white px-4 py-2 rounded-xl font-semibold hover:bg-violet-800 transition mb-4  mt-4">➕ Add Location</button>
        <button onClick={handlePdfDownload} className="bg-violet-700 text-white px-4 py-2 rounded-xl font-semibold hover:bg-violet-800 transition mb-4  mt-4">⬇️ Download PDF</button>
      </div>

      <div className="mt-6 w-[1100px] bg-black border-2 border-violet-600 rounded-2xl shadow-md p-4">
        <h2 className="text-lg font-bold text-violet-300 mb-2 ">📌 Saved Locations</h2>
        {savedLocations.length === 0 ? (
          <p className="text-gray-400">No locations saved yet.</p>
        ) : (
          <table className="min-w-full divide-y divide-violet-600  bg-violet-950 shadow-md rounded-xl overflow-hidden ">
            <thead className="bg-violet-900 text-violet-100">
              <tr>
                <th>Name</th><th>Type</th><th>Address</th><th>Coordinates</th><th>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-violet-600  text-violet-100 ">
              {savedLocations.map((loc, index) => (
                <tr key={index} className="hover:bg-violet-800">
                  <td>{loc.name}</td>
                  <td>{loc.type}</td>
                  <td>{loc.address}</td>
                  <td>{loc.coordinates}</td>
                  <td className="flex gap-3">
                    <button onClick={() => handleEdit(index)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">Edit</button>
                    <button onClick={() => handleDelete(index)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ToastContainer />
    </div>
  )
}

export default Location;
