import PropTypes from 'prop-types'
import { GiftItem } from './GiftItem'
import { useFetchGifs } from '../hooks/useFetchGifs'



export const GifGrid = ({category}) => {
    const{images,isloading}=useFetchGifs(category);    
  return (
    <>
      <h3>{category}</h3>
      {
            isloading && <p>Loading...</p>
      }
      <div className='card-grid'>
        {images.map(img => (
            <GiftItem key={img.id} image={img}/>
        ))}
      </div>
    </>
  )
}


GifGrid.propTypes = {
    category: PropTypes.string.isRequired
    }
