import { useEffect, useState } from 'react';
import Search from '../component/Search';
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { FaEdit, FaEye, FaTrash } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { get_products } from '../../store/Reducers/productReducer';

const Products = () => {

    const dispatch = useDispatch()
    const { products, totalProduct } = useSelector((state) => state.product)

    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState("");
    const [parPage, setParPage] = useState(5);

    useEffect(() => {
        const obj = {
            parPage: parseInt(parPage),
            page: parseInt(currentPage),
            searchValue
        }
        dispatch(get_products(obj))

    }, [searchValue, currentPage, parPage])

    return (
        <div className='px-2 lg:px-7 pt-5'>
            <h1 className="text-[#222] font-semibold text-lg mb-3">All Product</h1>
            <div className="w-full p-4 bg-[#f0f0f0] rounded-md">

                <Search setParPage={setParPage} setSearchValue={setSearchValue} searchValue={searchValue} />

                <div className='relative overflow-x-auto'>
                    <table className='w-full text-sm text-left text-[#222]'>
                        <thead className='text-sm text-[#222] uppercase border-b border-gray-900'>
                            <tr>
                                <td scope='col' className='py-3 px-4 font-bold'>No</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Image</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Name</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Category</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Brand</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Price</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Discount</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Stock</td>
                                <td scope='col' className='py-3 px-4 font-bold'>Action</td>
                            </tr>
                        </thead>
                        <tbody>

                            {
                                products.map((d, i) =>
                                    <tr className="border-b border-gray-300">
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{i + 1}</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>
                                            <img className='w-[45px] h-[45px] rounded-md' src={ d.images[0] } />
                                        </td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{ d?.name?.slice(0,15) }...</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{ d.category }</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{ d.brand }</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>${ d.price }</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>
                                            {
                                                d.discount === 0
                                                ?
                                                <span>No Discount</span>
                                                :
                                                <span>%{ d.discount }</span>
                                            }
                                        </td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{ d.stock }</td>
                                        <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>

                                            <div className="flex justify-start items-center gap-4">
                                                <Link className='p-[6px] text-white bg-green-600 rounded hover:shadow-lg hover:bg-hover-green-600'> <FaEye />
                                                </Link>
                                                <Link to={`/seller/dashboard/edit-product/${d._id}`} className='p-[6px] text-white bg-[#b1addf] rounded hover:shadow-lg hover:bg-hover-[#b1addf]'> <FaEdit />
                                                </Link>
                                                <Link className='p-[6px] text-white bg-red-500 rounded hover:shadow-lg hover:bg-hover-red-500/50'> <FaTrash />
                                                </Link>
                                            </div>

                                        </td>
                                    </tr>
                                )
                            }

                        </tbody>
                    </table>
                </div>

            </div>

            {
                totalProduct <= parPage ? "" :  <div className="w-full flex justify-end mt-4 bottom-4 right-4">
                <Pagination
                    pageNumber={currentPage}
                    setPageNumber={setCurrentPage}
                    totalItem={50}
                    parPage={parPage}
                    showItem={3}
                />
            </div>
            }

        </div>
    );
};

export default Products;