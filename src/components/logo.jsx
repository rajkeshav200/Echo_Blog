import React from "react";
import logotext from '../components/assests/logotext.png'
function Logo({width='10px'}){
    return(
        <div>
            <img src={logotext} alt="App Logo" className="inline-block w-full max-w-[100px]"/>
        </div>
    )
}
export default Logo