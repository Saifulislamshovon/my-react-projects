import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import countries from './components/Countries/Countries.jsx'
import { Suspense } from 'react'
import Countries from './components/Countries/Countries.jsx'

function App() {
  
const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json());

  return (
    <>  

  <Suspense fallback="Bhai Load Hoite ektu time de..">
      <Countries countriesPromise = {countriesPromise}></Countries>
  </Suspense>
  


    </>
  )
}

export default App
