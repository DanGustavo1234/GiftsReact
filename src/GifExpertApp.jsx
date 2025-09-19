import { useState } from "react"
import { AddCategory,GifGrid } from "./components"
import  './styles/GifExpertAppStyles.css'



export const GifExpertApp = () => {

  const [categories, setCategories] = useState(['One Punch'])


  const onAddCategory = (newCategory) => {
    if (categories.includes(newCategory)) return;
    setCategories([newCategory,...categories])
  }

  return (
    <>
      <div className='header'>
      <h1>Encuentra tu Gif</h1>
      <img src="../public/react.png"/>
      
      </div>

      <AddCategory onNewCategory={event=> onAddCategory(event)} />
        {
          categories.map((category) =>(
            <GifGrid key={category} category={category}/>
          ))
        }
     
    </>
  )
}


