export const getGifts = async (category) => {
    const url = `https://api.giphy.com/v1/gifs/search?api_key=X0LVLhtV4St2Vi0BO1YCqqktRoYLbTHu&q=${category}&limit=16`
    const resp = await fetch(url)
    const {data} = await resp.json()
    const gifts=data.map(img => ({
        id: img.id,
        title: img.title,
        url: img.images.downsized_medium.url
        }
    ))
    return gifts
    }