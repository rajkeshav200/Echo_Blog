import React from "react";
import { useDispatch } from 'react-redux'
import authservice from "../../setappwrite/authUser";
import { logout } from "../../store/authslice";

function Logoutbtn(){
    const dispatch= useDispatch()
    const logouthandler=()=>{
        authservice.logout().then(()=>{
            dispatch(logout())
        })
    }
    return(
        <button className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
        onClick={logouthandler}>logout</button>
    )

}

export default Logoutbtn;