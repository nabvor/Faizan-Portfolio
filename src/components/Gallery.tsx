import { useState } from 'react'
import styled from 'styled-components'
import { motion, AnimatePresence } from 'framer-motion'

const GallerySection = styled.section`
  padding: 100px 0;
  background: ${props => props.theme.bgSecondary};
`

const SectionTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  text-align: center;
  margin-bottom: 3rem;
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
    left: 50%;
    transform: translateX(-50%);
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`

const GalleryFilters = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`

const FilterButton = styled.button<{ active: boolean }>`
  padding: 10px 25px;
  border: 2px solid ${props => props.theme.accentColor};
  background: ${props => props.active ? props.theme.accentColor : 'transparent'};
  color: ${props => props.active ? props.theme.textLight : props.theme.accentColor};
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;

  &:hover {
    background: ${props => props.theme.accentColor};
    color: ${props => props.theme.textLight};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: 8px 20px;
    font-size: 0.9rem;
  }
`

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const GalleryItem = styled(motion.div)`
  position: relative;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px ${props => props.theme.shadow};
  transition: all 0.3s ease;
  background: ${props => props.theme.cardBg};
  cursor: pointer;

  &:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px ${props => props.theme.shadow};
  }
`

const GalleryImage = styled.div`
  position: relative;
  height: 300px;
  overflow: hidden;
`

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, ${props => props.theme.accentSecondary}, ${props => props.theme.accentTertiary});
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
  transition: transform 0.3s ease;

  ${GalleryItem}:hover & {
    transform: scale(1.1);
  }
`

const GalleryOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(231, 76, 60, 0.9), rgba(52, 152, 219, 0.9));
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
  color: white;
  text-align: center;

  ${GalleryItem}:hover & {
    opacity: 1;
  }

  h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    font-family: 'Playfair Display', serif;
  }

  p {
    font-size: 1rem;
    opacity: 0.9;
  }
`

const Modal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000;
  cursor: pointer;
`

const ModalContent = styled.div`
  background: ${props => props.theme.bgPrimary};
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  max-width: 500px;
  margin: 20px;

  h3 {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    margin-bottom: 1rem;
    color: ${props => props.theme.textPrimary};
  }

  p {
    color: ${props => props.theme.textSecondary};
    margin-bottom: 2rem;
    font-size: 1.1rem;
  }

  .modal-image {
    width: 100%;
    height: 300px;
    background: linear-gradient(45deg, ${props => props.theme.accentSecondary}, ${props => props.theme.accentTertiary});
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    color: white;
    margin-bottom: 1rem;
  }

  .close-text {
    color: ${props => props.theme.textSecondary};
    font-size: 0.9rem;
  }
`

interface GalleryItemData {
  id: number
  category: string
  title: string
  description: string
  icon: string
}

const galleryItems: GalleryItemData[] = [
  { id: 1, category: 'portraits', title: 'Portrait Series', description: 'Professional headshots', icon: 'fas fa-user' },
  { id: 2, category: 'events', title: 'Wedding Day', description: 'Beautiful moments captured', icon: 'fas fa-calendar-alt' },
  { id: 3, category: 'nature', title: 'Mountain Views', description: 'Landscape photography', icon: 'fas fa-leaf' },
  { id: 4, category: 'street', title: 'Urban Life', description: 'Street photography', icon: 'fas fa-city' },
  { id: 5, category: 'portraits', title: 'Family Portraits', description: 'Memories to cherish', icon: 'fas fa-user-friends' },
  { id: 6, category: 'events', title: 'Birthday Party', description: 'Celebration moments', icon: 'fas fa-birthday-cake' },
  { id: 7, category: 'nature', title: 'Golden Hour', description: 'Natural lighting magic', icon: 'fas fa-sun' },
  { id: 8, category: 'street', title: 'City Stories', description: 'Urban narratives', icon: 'fas fa-walking' },
]

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedItem, setSelectedItem] = useState<GalleryItemData | null>(null)

  const filteredItems = galleryItems.filter(item => 
    activeFilter === 'all' || item.category === activeFilter
  )

  const handleItemClick = (item: GalleryItemData) => {
    setSelectedItem(item)
  }

  const closeModal = () => {
    setSelectedItem(null)
  }

  return (
    <GallerySection id="gallery">
      <div className="container">
        <SectionTitle>My Work</SectionTitle>
        <GalleryFilters>
          {['all', 'portraits', 'events', 'nature', 'street'].map(filter => (
            <FilterButton
              key={filter}
              active={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </FilterButton>
          ))}
        </GalleryFilters>
        <GalleryGrid>
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <GalleryItem
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => handleItemClick(item)}
              >
                <GalleryImage>
                  <ImagePlaceholder>
                    <i className={item.icon}></i>
                  </ImagePlaceholder>
                  <GalleryOverlay>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </GalleryOverlay>
                </GalleryImage>
              </GalleryItem>
            ))}
          </AnimatePresence>
        </GalleryGrid>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <Modal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <h3>{selectedItem.title}</h3>
              <p>{selectedItem.description}</p>
              <div className="modal-image">
                <i className="fas fa-image"></i>
              </div>
              <p className="close-text">Click anywhere to close</p>
            </ModalContent>
          </Modal>
        )}
      </AnimatePresence>
    </GallerySection>
  )
}

export default Gallery
