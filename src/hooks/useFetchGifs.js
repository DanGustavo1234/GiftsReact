import { useEffect, useState } from 'react'
import { getGifts } from '../helpers/getGifts'
import PropTypes from 'prop-types'



export const useFetchGifs = (category) => {
    
    const [images, setimages] = useState([])
    const [isloading, setisloading] = useState(true)
    
        const getImages = async () => {
            const newImages = await getGifts(category)
            setimages(newImages)
            setisloading(false)
        }
        useEffect(()=>{getImages()},[])
    
  return {
    images: images,
    isloading: isloading
  }
}


useFetchGifs.propTypes = {
    images:PropTypes.array.isRequired,
    isloading:PropTypes.bool.isRequired
}


