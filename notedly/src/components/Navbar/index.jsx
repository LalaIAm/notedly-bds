import React from 'react'
import SearchButton from './SearchButton'
import SearchBox from './SearchBox'

function Navbar() {
  return (
    <header className='search-bar'>
        <SearchBox />
        <SearchButton />
    </header>
  )
}

export default Navbar