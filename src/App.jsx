import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProductHero from './components/product'
import Navbar from './components/Nav'
import ReviewSection from './components/review1'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar></Navbar>
      <ProductHero></ProductHero>
    <ReviewSection></ReviewSection>
    </>
  )
}

export default App
