"use client"

import {useEffect, useState} from "react"
import {Header} from "../components/sections/Header"
import {Hero} from "../components/sections/Hero"
import {About} from "../components/sections/About"
import {Contact} from "../components/sections/Contact"
import {Footer} from "../components/sections/Footer"

export default function App() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark)
  }, [dark])

  return (
    <main>
      <Header dark={dark} onToggleTheme={() => setDark((prev) => !prev)} />
      <Hero />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}