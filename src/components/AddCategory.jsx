import { useState } from "react"
import PropTypes from 'prop-types';
import '../styles/AddCategoryStyles.css'

export const AddCategory = ({onNewCategory}) => {
    const [inputValue,setinputValue]=useState('')

    const handleInputChange = (event) => {
        setinputValue(event.target.value)
    }

    const onSubmit = (event) => {
        event.preventDefault();
        const inputValuesinEspacios = inputValue.trim();
        if(inputValuesinEspacios.length<=1) return;
        onNewCategory(inputValuesinEspacios);
        setinputValue('');
    }

  return (
    <form onSubmit={(event)=>onSubmit(event)}>
        <input className="entrada" type="text" placeholder="Buscar Gifts" value={inputValue} onChange={handleInputChange}/>
    </form>
  )
}

AddCategory.propTypes = {
    onNewCategory: PropTypes.func.isRequired,
};