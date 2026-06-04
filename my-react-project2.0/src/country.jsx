import React, { use } from 'react';
import Countrys from './countrys.jsx';
import { useState } from 'react';






const Country = ({ countrypromass }) => {
    const countryData =use( countrypromass);
    const countrys = countryData?.countries;
    console.log(countryData?.countries);

    
   const [visitedCountries, setVisitedCountries] = useState([]);
    const handleVisited = (country) => {
     const isAlreadyVisited = visitedCountries.find(c => c?.cca3?.cca3 === country?.cca3?.cca3);

     if (isAlreadyVisited) {
    const remainingCountries = visitedCountries.filter(c => c?.cca3?.cca3 !== country?.cca3?.cca3);
    setVisitedCountries(remainingCountries);
} else {
      
        setVisitedCountries([...visitedCountries, country]);
    }
}


    return (
        <div>
            <h1 id="center">Country Component</h1>
            <p  id="center">countrys:{countrys?.length}</p>
            <h3  id="center">total visited: {visitedCountries.length}</h3>
            <ol id='center-2'>
                {
                    visitedCountries?.map((country) => <li key={country?.cca3?.cca3}>{country?.name?.common}</li>)
                }
            </ol>
            <ul id='colams' className='border'>
                {
                    countrys?.map((country) => <Countrys key={country?.cca3?.cca3} country={country} handleVisited={handleVisited}></Countrys>)
                }
            </ul>
          
        </div>
    );
};

export default Country;