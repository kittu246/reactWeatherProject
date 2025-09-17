import React from "react";
import { useState } from "react";
import winterImage from "./data/aaron-burden-5AiWn2U10cw-unsplash.jpg"
import summerImage from "./data/mateo-giraud-wtBex4wQw60-unsplash.jpg"

const App =() =>{

    const [lat,setLat] = useState(0);
    const [long,setLong] = useState(0);
    const [hemisphere,setHemisphere] = useState("");
    const [month,setMonth] = useState(new Date().getMonth()+1);
    


function getLocation(){
    if(navigator.geolocation) {
     navigator.geolocation.getCurrentPosition((position) =>{
       setLat(position.coords.latitude);
       setLong(position.coords.longitude);  


       if(position.coords.latitude>0){
        setHemisphere("Northen Hemisphere");
       }
       else if(position.coords.latitude<0)
       {
            setHemisphere("Southern Hemisphere");
       }
       else
          setHemisphere("Equator");
    })
   }
}


return (
    <div>
        <button onClick={getLocation}>Get Location</button>
        {/* <h1>{lat}</h1>
        <h1>{long}</h1>
        <h1>{month}</h1>
        <h1>{hemisphere}</h1> */}
        {
            hemisphere!= "" &&
            ((hemisphere == "Northen Hemisphere" &&( month>3 && month <11)) || 
            (hemisphere == "Southern Hemisphere" &&( month>=11 || month <=3)))   &&

            ( <div>
            <p>It's Summer</p>
            <img src={summerImage} height={400} width={600}/>
            </div>)
           

        }

        {
            hemisphere!= "" &&((hemisphere == "Southern Northen Hemisphere" &&( month>3 && month <11)) || 
            (hemisphere == "Northen Hemisphere" &&( month>=11 || month <=3)))   &&
            
           ( <div>
            <p>It's winterImage</p>
            <img src={winterImage} height={400}/>
            </div>)
        }

    </div>
)
  


   
   



}

export default App;
