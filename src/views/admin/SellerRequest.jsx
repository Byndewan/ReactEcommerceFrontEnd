import React, { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { FaEdit, FaTrash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { get_seller_request } from "../../store/Reducers/sellerReducer";
import Search from "../component/Search";

const SellerRequest = () => {

    const dispatch = useDispatch();
    const { sellers,totalSeller } = useSelector((state) => state.seller)

    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState("");
    const [parPage, setParPage] = useState(5);
    const [show, setShow] = useState(false);

    useEffect(() => {
        dispatch(get_seller_request({
             parPage,
             searchValue,
             page: currentPage
        }))
    }, [parPage, searchValue, currentPage])

    return (
        <div className='px-2 lg:px-7 pt-5'>

                <h1 className="text-[20px] font-bold mb-3">Seller Request</h1>

            <div className="w-full p-4 bg-[#f0f0f0] rounded-md">

                <Search setParPage={setParPage} setSearchValue={setSearchValue} searchValue={searchValue} />

                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left text-[#222]'>
                        <thead className='text-sm text-[#222] uppercase border-b border-gray-900'>
                            <tr>
                                <td scope='col' className='py-3 px-4 font-bold'>No</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Name</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Email</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Payment Status</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Status</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Action</td>
                            </tr>
                        </thead>
                        <tbody>

                            {
                                sellers.map((d, i) =>
                                    <tr className="border-b border-gray-300">
                                        <td scope='row' className='py-2.5 px-4 font-medium whitespace-nowrap'>{i+1}</td>
                                        <td scope='row' className='py-2.5 px-4 font-medium whitespace-nowrap'>{d.name}</td>
                                        <td scope='row' className='py-2.5 px-4 font-medium whitespace-nowrap'>{d.email}</td>
                                        <td scope='row' className='py-2.5 px-4 font-medium whitespace-nowrap'>{d.payment}</td>
                                        <td scope='row' className='py-2.5 px-4 font-medium whitespace-nowrap'>{d.status}</td>
                                        <td scope='row' className='py-2.5 px-4 font-medium whitespace-nowrap'>

                                            <div className="flex justify-start items-center gap-4">
                                                <Link to={`/admin/dashboard/seller/details/${d._id}`} className='hover:text-[#b1addf] transition-all duration-300 flex items-center font-bold'> <IoEyeSharp className='mr-1' /> View </Link>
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

export default SellerRequest;