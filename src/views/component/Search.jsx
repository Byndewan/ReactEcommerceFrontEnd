import React from 'react';

const Search = ({setParPage,setSearchValue,searchValue}) => {
    return (
        <div className="flex justify-between items-center">
          <select
            onChange={(e) => setParPage(parseInt(e.target.value))}
            className="px-4 py-2 hover:border-[#000] outline-none text-[#222] bg-[#fff] rounded-md"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <input
          onChange={(e)=> setSearchValue(e.target.value)} value={searchValue}
            className="px-4 py-2 focus:border-yellow-500 outline-none bg-[#fff] rounded-md text-[#222]"
            type="search"
            placeholder="Search . . ."
          />
        </div>
    );
};

export default Search;