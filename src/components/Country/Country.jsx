import React, { useState } from 'react';
import './country.css'

const Country = ({country , handleVisitedCountries, handleVisitedFlags }) => {
    //    console.log(country.region.region)

const [ visited , setVisited ] = useState(false)


const handleVisited = () => {
// 1st wat to handle event:

// if(visited){
//     setVisited(false)
// } else {
//     setVisited(true)
// }
// 2nd way to handle event:
//   {setVisited(visited ? false : true)}

// 3rd way to handle event:
    setVisited(!visited);
    handleVisitedCountries(country);
   
 }

    return (
        // <div className={`country  ${ visited ? 'visited-country' : 'not-visited-country' } `} >
     <div className={`country  ${ visited &&  "visited-country" } `} >

        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <h3> Name: {country.name.common} </h3>
        <p>Population: {country.population.population} </p>
        <p>Region: {country.region.region}</p>
        <p> Area: {country.area.area} </p>
        <p> It's a {country.area.area > 300000 ? "Big Country" : "Small Country"} </p>  
<button onClick={ handleVisited }>
            {visited ? "Visited" : "Not Visited" }
       </button>

       <button onClick={() => handleVisitedFlags(country.flags.flags.png)}> Add Visited Flag </button>
        
        
        </div>
    );
};

export default Country;