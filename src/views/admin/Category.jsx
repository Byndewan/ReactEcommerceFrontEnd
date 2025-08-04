import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { FaEdit, FaTrash } from "react-icons/fa";
import { IoImageSharp } from "react-icons/io5";
import { IoMdCloseCircle } from "react-icons/io";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from '../../utils/utils';
import { categoryAdd, messageClear, get_category } from "../../store/Reducers/categoryReducer";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Search from "../component/Search";

const Category = () => {

    const dispatch = useDispatch()
    const { loader,successMessage,errorMessage,categories } = useSelector((state) => state.category)

    useEffect(() => {
            
        if (successMessage) {
            toast.success(successMessage)
            dispatch(messageClear())
            setState({
                name: '',
                image: ''
            })
            setImageShow('')
        }
        if (errorMessage) {
            toast.error(errorMessage)
            dispatch(messageClear())
        }

    },[successMessage,errorMessage])

    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState("");
    const [parPage, setParPage] = useState(5);
    const [show, setShow] = useState(false);
    const [imageShow, setImageShow] = useState(false);

    const [state,setState] = useState({

        name: '',
        image: ''

    })

    const imageHandle = (e) => {
        let files = e.target.files
        if (files.length > 0) {
            setImageShow(URL.createObjectURL(files[0]))
            setState({
                ...state,
                image: files[0]
            })
        }
    };

    const add_category = (e) => {
        e.preventDefault()
        dispatch(categoryAdd(state))
    }

    useEffect(()=>{
        const obj ={
            parPage: parseInt(parPage),
            page: parseInt(currentPage),
            searchValue
        }
        dispatch(get_category(obj))

    },[searchValue, currentPage, parPage])

    return (
        <div className='px-2 lg:px-7 pt-5'>

            <div className="flex lg:hidden justify-between items-center mb-5 p-4 bg-[#f0f0f0] rounded-md">
                <h1 className="text-[#222] font-semibold text-lg">Category</h1>
                <button onClick={()=> setShow(true)} className="bg-blue-500 shadow-lg hover:shadow-blue-500/50 px-4 py-2 cursor-pointer text-white rounded-sm text-sm font-semibold">Add</button>

            </div>

            <div className='flex flex-wrap w-full'>

                <div className='w-full lg:w-7/12'>
                    <div className="w-full p-4 bg-[#f0f0f0] rounded-md">

                        <Search setParPage={setParPage} setSearchValue={setSearchValue} searchValue={searchValue} />

                        <div className='relative overflow-x-auto'>
                            <table className='w-full text-sm text-left text-[#222]'>
                                <thead className='text-sm text-[#222] uppercase border-b border-gray-900'>
                                    <tr>
                                        <td scope='col' className='py-3 px-4 font-bold'>No</td>
                                        <td scope='col' className='py-3 px-4 font-bold'>Image</td>
                                        <td scope='col' className='py-3 px-4 font-bold'>Name</td>
                                        <td scope='col' className='py-3 px-4 font-bold'>Action</td>
                                    </tr>
                                </thead>
                                <tbody>

                                    {
                                        categories.map((d, i) =>
                                            <tr className="border-b border-gray-300">
                                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{i+1}</td>
                                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>
                                                    <img className='w-[45px] h-[45px] rounded-md' src={d.image} />
                                                </td>
                                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>{d.name}</td>
                                                <td scope='row' className='py-1 px-4 font-medium whitespace-nowrap'>

                                                    <div className="flex justify-start items-center gap-4">
                                                        <Link className='p-[6px] text-white bg-[#b1addf] rounded hover:shadow-lg hover:bg-hover-[#b1addf]'> <FaEdit/>
                                                        </Link>
                                                        <Link className='p-[6px] text-white bg-red-500 rounded hover:shadow-lg hover:bg-hover-red-500/50'> <FaTrash/>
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

                <div className={`W-[320PX] lg:w-5/12 translate-x-100 lg:relative lg:right-0 fixed ${show ? "right-0" : "-right-[500px]"} z-[9999] top-0 transition-all duration-500`}>
                    <div className="w-full pl-5">
                        <div className="bg-[#f0f0f0] h-screen lg:h-auto px-3 py-2 lg:rounded-md text-[#222]">

                            <div className="flex justify-between items-center mb-4">  
                                <div onClick={()=> setShow(false)} className="block lg:hidden cursor-pointer">
                                    <IoMdCloseCircle className="mb-4 text-2xl text-red-600" />
                                </div>
                                <h2 className="text-[#222] font-semibold text-xl mb-4 w-full text-center">Add Category</h2>
                            </div>

                            <form onSubmit={add_category}>
                                
                                <div className="flex flex-col w-full gap-1 mb-4">
                                    <label htmlFor="name" className="font-semibold" >Category Name</label>
                                    <input onChange={(e) => setState({...state, name: e.target.value})} value={state.name} className="px-4 py-2 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]" type="text" id="name" name="category" placeholder="Example: T-shirt, Shoes, etc." />
                                </div>

                                <div>
                                    <label className="flex justify-center items-center flex-col h-auto cursor-pointer border border-dashed hover:border-black w-auto border-gray-400" htmlFor="image">
                                        {
                                            imageShow ? <img src={imageShow} className="w-fit h-fit"/> : <>
                                                <span> <IoImageSharp className="w-10 h-10 text-black mt-5" /> </span>
                                                <span className="text-center text-gray-500 font-semibold mb-5">Select Image</span>
                                            </>
                                        }
                                    </label>
                                    <input type="file" name="image" id="image" className="hidden" onChange={imageHandle} />

                                    <button disabled={loader ? true : false} type="submit" className='bg-[#b1addf] w-full hover:bg-[#b1addf] hover:shadow-lg text-white hover:rounded-sm px-7 py-2 my-2 rounded-md transition-all duration-300 mt-3' >
                                        {
                                            loader ? <PropagateLoader cssOverride={overrideStyle} color='#000' /> : 'Add Category'
                                        }
                                    </button>

                                </div>

                            </form>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Category;