import React, { useState } from 'react'
import Googlelogout from "./Googlelogout";
const Userprofile = () => {
  let [isopen,setisopen]=useState(false)
  let toggle=()=>setisopen(!isopen)
  return (
    <div>
        <button onClick={toggle}>
            <i class="fa-solid fa-user ml-4 text-3xl" ></i>
        </button>

        {isopen && (
          <div className="absolute right-0 mt-2 w-[400px] bg-violet-950 border border-violet-700 rounded-md shadow-lg z-50">
          <div className="flex justify-between items-center p-2 border-b border-violet-700 text-violet-100">
            <span className="font-semibold">User</span>
             <Googlelogout />
          </div>
        
        </div>
        )} 
    </div>
  )
}

export default Userprofile