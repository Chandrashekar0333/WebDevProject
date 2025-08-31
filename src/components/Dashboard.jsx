

import React, { useEffect, useRef, useState } from "react";
import { Rnd } from "react-rnd";
import Producttour from "./Producttour";
import Screenshot from "./Screenshot";
import Map from "./Map";
import Timelinechart from "./Timelinechart";
import Notifications from "./Notifications";
import { useActivityLog } from "./Activitylogcontext";
import Piechart from "./Piechart";
import FeatureReport from "./Activitylog";
import Notificationdropdown from "./Notificationdropdown";
import Userprofile from "./Userprofile";
import { useLocationContext } from "./Locationcontext";

export default function Dashboard() {
  const { addLog } = useActivityLog();
  const dashboardref = useRef(null);
  const [isFreeMove, setIsFreeMove] = useState(false);

  const { savedLocations } = useLocationContext();
  const lastLocation =
    savedLocations.length > 0
      ? savedLocations[savedLocations.length - 1]
      : null;
  const markerPosition = lastLocation
    ? lastLocation.coordinates.split(",").map(Number)
    : null;

  useEffect(() => {
    addLog("user visited dashboard page");
  }, [addLog]);

  return (
    <div ref={dashboardref} className="w-full bg-gray-100 p-2 md:p-4">
     
      <div className="flex justify-end items-center gap-3 mb-4">
        <Notificationdropdown />
        <Userprofile />
      </div>

      
      <div className="bg-gray-200 w-full min-h-screen rounded-lg p-3 md:p-4">
        {isFreeMove ? (
          <>
            <Rnd
              default={{ x: 100, y: 100, width: 400, height: 300 }}
              bounds="window"
              minWidth={150}
              minHeight={100}
              className="bg-white border border-gray-300 rounded-lg shadow-sm p-3"
            >
              <div className="text-center">
                <p className="font-semibold text-gray-800 mb-2">Notifications Panel</p>
                <Notifications />
              </div>
            </Rnd>

            <Rnd
              default={{ x: 150, y: 350, width: 300, height: 400 }}
              bounds="window"
              minWidth={150}
              minHeight={100}
              className="bg-white border border-gray-300 rounded-lg shadow-sm p-3"
            >
              <div className="text-center">
                <p className="font-semibold text-gray-800 mb-2">Map Preview</p>
                <Map markerPosition={markerPosition} />
              </div>
            </Rnd>

            <Rnd
              default={{ x: 500, y: 150, width: 300, height: 500 }}
              bounds="window"
              minWidth={150}
              minHeight={100}
              className="bg-white border border-gray-300 rounded-lg shadow-sm p-3"
            >
              <h2 className="text-center font-semibold text-gray-800 mb-2">
                Activity Timeline
              </h2>
              <Piechart />
            </Rnd>

            <Rnd
              default={{ x: 500, y: 400, width: 500, height: 250 }}
              bounds="window"
              minWidth={150}
              minHeight={100}
              className="bg-white border border-gray-300 rounded-lg shadow-sm p-3"
            >
              <div className="text-center">
                <p className="font-semibold text-gray-800 mb-2">Chart</p>
                <Timelinechart />
              </div>
            </Rnd>

            <Rnd
              default={{ x: 850, y: 250, width: 700, height: 500 }}
              bounds="window"
              minWidth={200}
              minHeight={150}
              className="bg-white border border-gray-300 rounded-lg shadow-sm p-3"
            >
              <p className="text-center font-bold text-gray-800 mb-2">Quick Reports</p>
              <div className="w-full h-96 overflow-auto">
                <FeatureReport />
              </div>
            </Rnd>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-4">
              <p className="font-semibold text-gray-800 mb-3">Notifications Panel</p>
              <Notifications />
            </div>

            <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-4">
              <p className="font-semibold text-gray-800 mb-3">Map Preview</p>
              <Map markerPosition={markerPosition} />
            </div>

            <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-4">
              <h2 className="text-center font-semibold text-gray-800 mb-3">
                Activity Timeline
              </h2>
              <Piechart />
            </div>

            <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-4 w-[500px]">
              <p className="font-semibold text-gray-800 mb-3 text-center">Chart</p>
              <Timelinechart />
            </div>

            <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-4 md:col-span-2 lg:col-span-3">
              <p className="font-semibold text-gray-800 mb-3 text-center">Quick Reports</p>
              <div className="w-full h-96 overflow-auto">
                <FeatureReport />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-6">
        <Producttour />
        <Screenshot captureRef={dashboardref} />
        <button
          onClick={() => setIsFreeMove(!isFreeMove)}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          {isFreeMove ? "Back to Normal" : "Free Move"}
        </button>
      </div>
    </div>
  );
}

