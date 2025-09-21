import styled from 'styled-components'
import { motion } from 'framer-motion'

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, ${props => props.theme.accentSecondary} 0%, ${props => props.theme.accentTertiary} 100%);
  color: ${props => props.theme.textLight};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs><radialGradient id="a" cx="50%" cy="50%"><stop offset="0%" stop-color="%23ffffff" stop-opacity="0.1"/><stop offset="100%" stop-color="%23ffffff" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="100" fill="url(%23a)"/><circle cx="800" cy="300" r="150" fill="url(%23a)"/><circle cx="400" cy="700" r="120" fill="url(%23a)"/></svg>');
    opacity: 0.3;
  }
`

const HeroContent = styled.div`
  flex: 1;
  max-width: 600px;
  z-index: 2;
  position: relative;
`

const HeroTitle = styled(motion.h1)`
  font-family: 'Playfair Display', serif;
  font-size: 4rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`

const TitleLine = styled(motion.span)`
  display: block;
  opacity: 0;
  transform: translateY(50px);
`

const HeroSubtitle = styled(motion.p)`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0;
`

const HeroButtons = styled(motion.div)`
  display: flex;
  gap: 1rem;
  opacity: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`

const Button = styled.a<{ variant: 'primary' | 'secondary' }>`
  padding: 12px 30px;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
  display: inline-block;
  text-align: center;

  ${props => props.variant === 'primary' ? `
    background: ${props.theme.accentColor};
    color: ${props.theme.textLight};

    &:hover {
      background: ${props.theme.accentColor};
      filter: brightness(0.8);
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(255, 107, 107, 0.3);
    }
  ` : `
    background: transparent;
    color: ${props.theme.textLight};
    border: 2px solid ${props.theme.textLight};

    &:hover {
      background: ${props.theme.textLight};
      color: ${props.theme.accentSecondary};
      transform: translateY(-2px);
    }
  `}
`

const HeroImage = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
  position: relative;

  @media (max-width: 768px) {
    margin-top: 2rem;
  }
`

const ImagePlaceholder = styled(motion.div)`
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);

  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
  }

  @media (max-width: 480px) {
    width: 250px;
    height: 250px;
  }
`

const Hero: React.FC = () => {

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <HeroSection id="home">
      <div className="container" style={{ display: 'flex', alignItems: 'center', minHeight: '100vh' }}>
        <HeroContent>
          <HeroTitle
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <TitleLine
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0 }}
            >
              Capturing
            </TitleLine>
            <TitleLine
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Moments
            </TitleLine>
            <TitleLine
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              That Matter
            </TitleLine>
          </HeroTitle>
          <HeroSubtitle
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Professional photographer specializing in portraits, events, and artistic photography
          </HeroSubtitle>
          <HeroButtons
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button variant="primary" onClick={() => scrollToSection('gallery')}>
              View My Work
            </Button>
            <Button variant="secondary" onClick={() => scrollToSection('contact')}>
              Get In Touch
            </Button>
          </HeroButtons>
        </HeroContent>
        <HeroImage>
          <ImagePlaceholder
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <i className="fas fa-camera"></i>
          </ImagePlaceholder>
        </HeroImage>
      </div>
    </HeroSection>
  )
}

export default Hero
