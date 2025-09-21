import { useState, useEffect } from 'react'
import styled from 'styled-components'

const NavbarContainer = styled.nav<{ isScrolled: boolean }>`
  position: fixed;
  top: 0;
  width: 100%;
  background: ${props => props.isScrolled ? props.theme.navBg : 'rgba(255, 255, 255, 0.95)'};
  backdrop-filter: blur(10px);
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid ${props => props.theme.borderColor};
  box-shadow: ${props => props.isScrolled ? '0 2px 20px rgba(0, 0, 0, 0.1)' : 'none'};
`

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
`

const Logo = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 1.8rem;
  color: ${props => props.theme.textPrimary};
  font-weight: 700;
  transition: color 0.3s ease;
`

const NavMenu = styled.ul<{ isOpen: boolean }>`
  display: flex;
  list-style: none;
  gap: 2rem;

  @media (max-width: 768px) {
    position: fixed;
    left: ${props => props.isOpen ? '0' : '-100%'};
    top: 70px;
    flex-direction: column;
    background-color: ${props => props.theme.bgPrimary};
    width: 100%;
    text-align: center;
    transition: 0.3s;
    box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
    padding: 2rem 0;
  }
`

const NavLink = styled.a`
  text-decoration: none;
  color: ${props => props.theme.textPrimary};
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;
  cursor: pointer;

  &:hover {
    color: ${props => props.theme.accentColor};
  }

  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -5px;
    left: 0;
    background-color: ${props => props.theme.accentColor};
    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }
`

const NavControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const Hamburger = styled.div<{ isOpen: boolean }>`
  display: none;
  flex-direction: column;
  cursor: pointer;

  @media (max-width: 768px) {
    display: flex;
  }

  .bar {
    width: 25px;
    height: 3px;
    background-color: ${props => props.theme.textPrimary};
    margin: 3px 0;
    transition: 0.3s;
    transform: ${props => props.isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'};

    &:nth-child(2) {
      opacity: ${props => props.isOpen ? '0' : '1'};
    }

    &:nth-child(3) {
      transform: ${props => props.isOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'};
    }
  }
`

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <NavbarContainer isScrolled={isScrolled}>
      <NavContainer>
        <Logo>Faizan Elahi</Logo>
        <NavMenu isOpen={isMobileMenuOpen}>
          <li><NavLink onClick={() => scrollToSection('home')}>Home</NavLink></li>
          <li><NavLink onClick={() => scrollToSection('gallery')}>Gallery</NavLink></li>
          <li><NavLink onClick={() => scrollToSection('about')}>About</NavLink></li>
          <li><NavLink onClick={() => scrollToSection('contact')}>Contact</NavLink></li>
        </NavMenu>
        <NavControls>
          <Hamburger 
            isOpen={isMobileMenuOpen} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </Hamburger>
        </NavControls>
      </NavContainer>
    </NavbarContainer>
  )
}

export default Navbar
