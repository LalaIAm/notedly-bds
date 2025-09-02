import React, { useState } from 'react'

function SearchBox() {
	const [search, setSearch] = useState('')
	return (
		<div className='search-box'>
			<input
				value={search}
				className='search-box-inner'
				placeholder='Search task'
				type='text'
				onChange={e => setSearch(e.target.value)}
			/>
		</div>
	)
}

export default SearchBox
