
import React, { useState, useRef, useEffect } from "react";
import { BellRing } from "lucide-react";
import Notifications from "./Notifications";
import { useActivityLog } from "./Activitylogcontext";

const Notificationdropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { clearLogs } = useActivityLog(); 

  const toggleDropdown = () => setIsOpen(!isOpen);

  
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={toggleDropdown} className="ml-4">
        <BellRing />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-[400px] bg-violet-950 border border-violet-700 rounded-md shadow-lg z-50">
          <div className="flex justify-between items-center p-2 border-b border-violet-700 text-violet-100">
            <span className="font-semibold">Notifications</span>
            <button
              onClick={clearLogs}
              className="text-sm text-violet-300 hover:text-white"
            >
              Mark all as read
            </button>
          </div>
          <Notifications />
        </div>
      )}
    </div>
  );
};

export default Notificationdropdown;




// import React, { useState, useRef, useEffect } from "react";
// import { BellRing } from "lucide-react";
// import Notifications from "./Notifications";
// import { useActivityLog } from "./Activitylogcontext";

// const Notificationdropdown = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   const { clearLogs, notifications } = useActivityLog(); 

//   const [readStatus, setReadStatus] = useState(
//     notifications.map(() => false) // Initialize with 'false' for unread notifications
//   );

//   const toggleDropdown = () => setIsOpen(!isOpen);

//   const handleMarkAsRead = (index) => {
//     setReadStatus((prevStatus) =>
//       prevStatus.map((status, idx) => (idx === index ? true : status))
//     );
//   };

//   useEffect(() => {
//     function handleClickOutside(event) {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div className="relative" ref={dropdownRef}>
//       <button onClick={toggleDropdown} className="ml-4">
//         <BellRing />
//       </button>

//       {isOpen && (
//         <div className="absolute right-0 mt-2 w-[400px] bg-violet-950 border border-violet-700 rounded-md shadow-lg z-50">
//           <div className="flex justify-between items-center p-2 border-b border-violet-700 text-violet-100">
//             <span className="font-semibold">Notifications</span>
//             <button
//               onClick={clearLogs}
//               className="text-sm text-violet-300 hover:text-white"
//             >
//               Mark all as read
//             </button>
//           </div>
//           <Notifications
//             notifications={notifications}
//             readStatus={readStatus}
//             handleMarkAsRead={handleMarkAsRead}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Notificationdropdown;
