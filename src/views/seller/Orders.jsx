import { useState } from 'react';
import Search from '../component/Search';
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { IoEyeSharp } from "react-icons/io5";

const Orders = () => {

    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState("");
    const [parPage, setParPage] = useState(5);

    return (
        <div className='px-2 lg:px-7 pt-5'>
            <h1 className="text-[#222] font-semibold text-lg mb-3">Discount Product</h1>
            <div className="w-full p-4 bg-[#f0f0f0] rounded-md">

                <Search setParPage={setParPage} setSearchValue={setSearchValue} searchValue={searchValue} />

                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left text-[#222]'>
                        <thead className='text-sm text-[#222] uppercase border-b border-gray-900'>
                            <tr>
                                <td scope='col' className='py-3 px-4 font-bold'>Order Id</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Price</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Payment Status</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Order Status</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Action</td>
                            </tr>
                        </thead>
                        <tbody>

                            {
                                [1, 2, 3, 4, 5].map((d, i) =>
                                    <tr className="border-b border-gray-300">
                                        <td scope='row' className='py-3 px-4 font-medium whitespace-nowrap'>{d}</td>
                                        <td scope='row' className='py-3 px-4 font-medium whitespace-nowrap'>$8273</td>
                                        <td scope='row' className='py-3 px-4 font-medium whitespace-nowrap'>Pending</td>
                                        <td scope='row' className='py-3 px-4 font-medium whitespace-nowrap'>Pending</td>
                                        <td scope='row' className='py-3 px-4 font-medium whitespace-nowrap'>

                                            <div className="flex justify-start items-center gap-4">
                                                <Link to={`/seller/dashboard/order/details/1`} className='hover:text-[#b1addf] transition-all duration-300 flex items-center font-bold'> <IoEyeSharp className='mr-1' /> View </Link>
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
                    pageNumber = {currentPage}
                    setPageNumber = {setCurrentPage}
                    totalItem = {50}
                    parPage = {parPage}
                    showItem = {3}
                />
            </div>

        </div>
    );
};

export default Orders;