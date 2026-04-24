import React, { useState } from 'react';
import { use } from 'react';
import Country from '../Country/Country';
import './countries.css'

const Countries = ({countriesPromise}) => {

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    const [visitedCountries , setVisitedCountries] = useState([]);

    const [visitedFlag, setVisitedFlag] = useState([]);

const handleVisitedFlags = (flag) =>{
    console.log("Flags need to be added", flag);
    const newVisitedFlag = [...visitedFlag, flag];
    setVisitedFlag(newVisitedFlag);
    
}

    const handleVisitedCountries = (country) =>{
            // console.log("handleVisitedCountries clicked", country);
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries);
    }
    
    return (
        <>
        <h1>Total Countries: {countries.length}</h1>
        <h3>Visited Countries: {visitedCountries.length} </h3>
        <h3>Visited Flags are Here: </h3>
        <h2>Totall visited Flags count: {visitedFlag.length} </h2>

       <ol >
         {
        visitedCountries.map(country => (
            <li key={country.ccn3.ccn3}>{country.name.common}</li>
        )
        )} 
       </ol>

       <div className='flags-container'>
        {
            visitedFlag.map((flag, index)  => 
            <img key={index} src={flag} /> )
        }
       </div>
      
        <div className='countries'>
    {
        countries.map(country => <Country key={country.ccn3.ccn3}  
            country = {country} 
            handleVisitedCountries={handleVisitedCountries} 
            handleVisitedFlags = {handleVisitedFlags}   />)

    } 
{
  
}

        </div>
        </>
    );
};

export default Countries;