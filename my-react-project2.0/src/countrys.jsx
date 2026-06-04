import React from 'react';
import { useState } from 'react';


const Countrys = ({ country, handleVisited }) => {
    console.log(country);
      const [visited, setVisited] = useState(false);
const handleDetails = () => {

  
  
    setVisited(!visited);
    handleVisited(country);
  

}
    return (
        
        <div className={`'border' ${visited ? 'v-card' : ''}`}> 
        <div className='border-1'>
        <img src={country?.flags.flags.png} alt="" />
            <h2>name : {country?.name?.common}</h2>
            <p>region: {country?.region?.region}</p>
            <p>area: {country?.area?.area} km²
                {
                    country?.area?.area > 300000 ? <span> Big country</span> : <span> Small country</span>
                }
            </p>
            <button  onClick={handleDetails}>
                {
                    visited ? 'visited' : 'not visited'
                }
            </button></div>
        </div>
    );
};

export default Countrys;