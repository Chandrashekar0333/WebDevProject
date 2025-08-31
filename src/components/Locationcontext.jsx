import { createContext, useContext, useEffect, useState } from "react";

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [savedLocations, setSavedLocations] = useState(()=>{
    const saved=localStorage.getItem("savedlocations")
    return saved? JSON.parse(saved):[]
  });


  useEffect(()=>{
    localStorage.setItem("savedlocations",JSON.stringify(savedLocations))
  },[savedLocations])
  return (
    <LocationContext.Provider value={{ savedLocations, setSavedLocations }}>
      {children}
    </LocationContext.Provider>
  )
}

export const useLocationContext = () => useContext(LocationContext);
