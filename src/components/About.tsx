import styled from 'styled-components'
import { motion } from 'framer-motion'

const AboutSection = styled.section`
  padding: 100px 0;
  background: ${props => props.theme.bgPrimary};
`

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`

const SectionTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  text-align: left;
  margin-bottom: 2rem;
  color: ${props => props.theme.textPrimary};
  position: relative;
  transition: color 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    width: 60px;
    height: 3px;
    background: ${props => props.theme.accentColor};
    bottom: -10px;
    left: 0;
  }

  @media (max-width: 768px) {
    text-align: center;

    &::after {
      left: 50%;
      transform: translateX(-50%);
    }
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`

const AboutDescription = styled.p`
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
  color: ${props => props.theme.textSecondary};
  line-height: 1.8;
  transition: color 0.3s ease;
`

const AboutStats = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    justify-content: center;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 1rem;
  }
`

const Stat = styled.div`
  text-align: center;

  h3 {
    font-size: 2.5rem;
    color: ${props => props.theme.accentColor};
    font-weight: 700;
    margin-bottom: 0.5rem;
  }

  p {
    color: ${props => props.theme.textSecondary};
    font-weight: 500;
    transition: color 0.3s ease;
  }
`

const AboutImage = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

const ImagePlaceholder = styled(motion.div)`
  width: 100%;
  height: 400px;
  background: linear-gradient(45deg, #f39c12, #e67e22);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: white;
`

const About: React.FC = () => {
  return (
    <AboutSection id="about">
      <div className="container">
        <AboutContent>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle>About Me</SectionTitle>
            <AboutDescription>
              I'm Faizan Elahi, a passionate photographer with over 8 years of experience capturing life's most precious moments. 
              My journey began with a simple point-and-shoot camera and has evolved into a deep love for storytelling through imagery.
            </AboutDescription>
            <AboutDescription>
              Specializing in portrait photography, event coverage, and artistic compositions, I believe every moment has a story worth telling. 
              My approach combines technical expertise with creative vision to produce images that resonate emotionally.
            </AboutDescription>
            <AboutStats>
              <Stat>
                <h3>500+</h3>
                <p>Happy Clients</p>
              </Stat>
              <Stat>
                <h3>8+</h3>
                <p>Years Experience</p>
              </Stat>
              <Stat>
                <h3>50+</h3>
                <p>Awards Won</p>
              </Stat>
            </AboutStats>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <AboutImage>
              <ImagePlaceholder
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <i className="fas fa-camera-retro"></i>
              </ImagePlaceholder>
            </AboutImage>
          </motion.div>
        </AboutContent>
      </div>
    </AboutSection>
  )
}

export default About
