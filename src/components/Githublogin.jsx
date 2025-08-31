import React from 'react'

// import { toast } from 'react-toastify'
const Githublogin = () => {
    
    let clientid="Ov23liM9T3r3k7E2AF08";
    let redirecturl="http://localhost:5173/dashboard"
    let onsuccess=()=>{
        window.location.href=`http://github.com/login/oauth/authorize?client_id=${clientid}&redirecturl=${redirecturl}&scope=user`
    }
  return (
    <div>
        <button onClick={onsuccess} className='placeholder:p-2 cursor-pointer  w-auto p-2 rounded-xl  text-slate-800 bg-white'> <i class="fa-brands fa-github"></i>login via github</button>
    </div>
  )
}

export default Githublogin 