import styled from 'styled-components'

const FooterSection = styled.footer`
  background: #1a252f;
  color: ${props => props.theme.textLight};
  text-align: center;
  padding: 2rem 0;
`

const Footer: React.FC = () => {
  return (
    <FooterSection>
      <div className="container">
        <p>&copy; 2024 Faizan Elahi Photography. All rights reserved.</p>
      </div>
    </FooterSection>
  )
}

export default Footer
