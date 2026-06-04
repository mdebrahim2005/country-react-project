import { useState ,useEffect, Suspense } from 'react'
import './App.css'
import Country from './country'






const countrypromass=fetch("https://openapi.programming-hero.com/api/all")
.then(res=>res.json())


  
function App() {




  return (
    <>
      <h1>My React Project</h1>
   
      <Suspense fallback={<div id='center-1'>Loading...</div>}>
      <Country  countrypromass={countrypromass}></Country>
      </Suspense>

      

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
