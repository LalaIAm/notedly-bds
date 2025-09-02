import React from 'react'
import AddIcon from '@mui/icons-material/Add';

const SearchButton = ({onClick}) => {
  return (
    <button className='search-btn' onClick={onClick}>
        <AddIcon className='search-icon' />
        <div className='search-text'>Add</div>
    </button>
  )
}

export default SearchButton