import { useState, useEffect } from 'react'
import styled, { ThemeProvider, createGlobalStyle } from 'styled-components'
import './types/theme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Inter', sans-serif;
    line-height: 1.6;
    color: ${props => props.theme.textPrimary};
    background-color: ${props => props.theme.bgPrimary};
    overflow-x: hidden;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }
`

const bohoTheme = {
  bgPrimary: '#fefefe', // Pure white
  bgSecondary: '#f8f6f3', // Warm white
  bgTertiary: '#3c2415', // Chocolate brown
  textPrimary: '#2c1810', // Dark chocolate
  textSecondary: '#5d4037', // Medium chocolate
  textLight: '#fefefe', // White
  accentColor: '#8b4513', // Saddle brown
  accentSecondary: '#a0522d', // Sienna
  accentTertiary: '#6b4423', // Dark chocolate
  borderColor: 'rgba(139, 69, 19, 0.2)', // Saddle brown with opacity
  shadow: 'rgba(44, 24, 16, 0.15)', // Dark chocolate shadow
  cardBg: '#fefefe', // White
  navBg: 'rgba(254, 254, 254, 0.95)', // White with opacity
}

const AppContainer = styled.div`
  min-height: 100vh;
`

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <ThemeProvider theme={bohoTheme}>
        <GlobalStyle />
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          fontSize: '2rem',
          color: '#4a4a4a'
        }}>
          Loading...
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider theme={bohoTheme}>
      <GlobalStyle />
      <AppContainer>
        <Navbar />
        <Hero />
        <Gallery />
        <About />
        <Contact />
        <Footer />
      </AppContainer>
    </ThemeProvider>
  )
}

export default App
