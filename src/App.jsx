import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/Header'
import './App.css'
import Entry from './components/Entry'
import appData from './data.js';

function App() {

  const entryDataElement = appData.map(entry => {
    return (
      <Entry 
        key={entry.id}
        title={entry.title}
        img={entry.img}
        date={entry.dates}
        country={entry.country}
        googleMap={entry.googleMapsLink}
        description={entry.text}
      />
    )
  })
  
  return (
    <>
      <Header logo={reactLogo} />
      <main className='container'>
        {entryDataElement}
      </main>
    </>
  )
}

export default App
