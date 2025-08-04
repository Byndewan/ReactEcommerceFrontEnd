import React, { useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { FaEdit, FaTrash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";

const Sellers = () => {

    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState("");
    const [parPage, setParPage] = useState(5);
    const [show, setShow] = useState(false);

    return (
        <div className='px-2 lg:px-7 pt-5'>

            <h1 className="text-[20px] font-bold mb-3">Sellers</h1>

            <div className="w-full p-4 bg-[#f0f0f0] rounded-md">

                <div className="flex justify-between items-center">
                    <select
                        onChange={(e) => setParPage(parseInt(e.target.value))}
                        className="px-4 py-2 hover:border-[#000] outline-none text-[#222] bg-[#fff] rounded-md">
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                    </select>
                    <input
                        className="px-4 py-2 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]"
                        type="search"
                        placeholder="Search . . ."
                    />
                </div>

                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left text-[#222]'>
                        <thead className='text-sm text-[#222] uppercase border-b border-gray-900'>
                            <tr>
                                <td scope='col' className='py-3 px-4 font-bold'>No</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Image</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Name</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Shop Name</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Payment Status</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Email</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Devision</td>
                                <td scope='col' className='py-3 px-4 font-bold'>District</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Action</td>
                            </tr>
                        </thead>
                        <tbody>

                            {
                                [1, 2, 3, 4, 5].map((d, i) =>
                                    <tr className="border-b border-gray-300">
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{d}</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>
                                            <img className='w-[45px] h-[45px] rounded-md' src={`http://localhost:3000/images/category/${d}.jpg`} />
                                        </td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>A Tarya Cahyadi</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>Easy Shop</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'><span>Pending</span></td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>asep@gmail.com</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>Bandung</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>Ciwidey</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>

                                            <div className="flex justify-start items-center gap-4">
                                                <Link className='hover:text-[#b1addf] transition-all duration-300 flex items-center font-bold'> <IoEyeSharp className='mr-1' /> View </Link>
                                            </div>

                                        </td>
                                    </tr>
                                )
                            }

                        </tbody>
                    </table>
                </div>

            </div>

            <div className="w-full flex justify-end mt-4 bottom-4 right-4">
                <Pagination
                    pageNumber={currentPage}
                    setPageNumber={setCurrentPage}
                    totalItem={50}
                    parPage={parPage}
                    showItem={3}
                />
            </div>

        </div>

    );
};

export default Sellers;