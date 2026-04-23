import React, { useState } from 'react';
import { use } from 'react';
import Country from '../Country/Country';
import './countries.css'

const Countries = ({countriesPromise}) => {

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    const [visitedCountries , setVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) =>{
            // console.log("handleVisitedCountries clicked", country);
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries);
    }
    
    return (
        <>
        <h1>Total Countries: {countries.length}</h1>
        <h3>Visited Countries: {visitedCountries.length} </h3>
       <ol >
         {
        visitedCountries.map(country => (
            <li key={country.cca3.cca3}>{country.name.common}</li>
        )
        )} 
       </ol>
      
        <div className='countries'>
    {
        countries.map(country => <Country key={country.ccn3.ccn3}  country = {country} handleVisitedCountries={handleVisitedCountries}  />)

    }        
        </div>
        </>
    );
};

export default Countries;