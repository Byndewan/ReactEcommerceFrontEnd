import React, { useEffect, useState } from 'react';
import { IoMdClose} from 'react-icons/io';
import { IoImageSharp } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const EditProduct = () => {

    const categories = [
        {
            id: 1,
            name: 'Sport'
        },
        {
            id: 2,
            name: 'T-shirt'
        },
        {
            id: 3,
            name: 'Mobile'
        },
        {
            id: 4,
            name: 'Computer'
        },
        {
            id: 5,
            name: 'Watch'
        },
        {
            id: 6,
            name: 'Pant'
        },
    ]

    const [state, setState] = useState({

        name: '',
        description: '',
        discount: '',
        price: '',
        brand: '',
        stock: ''

    })

    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }

    const [cateShow, setCateShow] = useState(false)
    const [category, setCategory] = useState('')
    const [allCategory, setAllCategory] = useState(categories)
    const [searchValue, setSearchValue] = useState('')

    const categorySearch = (e) => {
        const value = e.target.value
        setSearchValue(value)
        if (value) {
            let srcValue = allCategory.filter(c => c.name.toLowerCase().indexOf(value.toLowerCase()) > -1)
            setAllCategory(srcValue)
        } else {
            setAllCategory(categories)
        }
    }

    const [images, setImages] = useState([])
    const [imageShow, setImageShow] = useState([])

    const changeImage = (img, files) => {
        if (files.length > 0) {
            console.log(img)
            console.log(files[0])
        }
    }

    useEffect(()=> {
        setState({
            name: 'Mens T-Shirt',
            description: 'Utilities for controlling how. . .',
            discount: '5',
            price: '255',
            brand: 'Easy',
            stock: '100'
        })
        setCategory('T-Shirt')
        setImageShow([
            'http://localhost:3000/images/admin.jpg',
            'http://localhost:3000/images/demo.jpg',
            'http://localhost:3000/images/seller.png'
        ])
    },[])

    return (
        <div className='px-2 lg:px-7 pt-5 mb-10'>
            <div className='w-full p-4 bg-[#f0f0f0] rounded-md'>

                <div className='flex justify-between items-center pb-4'>
                    <h1 className='text-[#222] font-bold text-xl'>Edit Product</h1>
                    <Link to='/seller/dashboard/products' className='bg-[#b1addf] hover:bg-[#a39fcd] hover:shadow-lg transition-all duration-300 text-white rounded-sm px-7 py-2 my-2'>All Product</Link>
                </div>

                <div>
                    <form>
                        <div className='flex flex-col mb-3 md:flex-row gap-4 w-full text-[#222]'>

                            <div className='flex flex-col w-full gap-1'>
                                <label htmlFor="name" className='font-semibold'>Product Name</label>
                                <input onChange={inputHandle} value={state.name} type="text" id='name' name='name' className='px-4 py-2 pl-3 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]' placeholder='Product Name . . .' />
                            </div>

                            <div className='flex flex-col w-full gap-1'>
                                <label htmlFor="brand" className='font-semibold'>Product Brand</label>
                                <input onChange={inputHandle} value={state.brand} type="text" id='brand' name='brand' className='px-4 py-2 pl-3 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]' placeholder='Brand Name . . .' />
                            </div>

                        </div>

                        <div className='flex flex-col mb-3 md:flex-row gap-4 w-full text-[#222]'>

                            <div className='flex flex-col w-full gap-1 relative'>
                                <label htmlFor="category" className='font-semibold'>Category</label>
                                <input readOnly onClick={() => setCateShow(!cateShow)} onChange={inputHandle} value={category} type="text" id='category' name='category' className='px-4 py-2 pl-3 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]' placeholder='-- Select Category --' />
                                <div className={`absolute top-[101%] bg-[#B1ADDF] w-full rounded-md transition-all duration-300 ease-in-out shadow-md ${cateShow
                                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                                    : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                                    <div className='w-full px-4 py-2 fixed'>
                                        <input value={searchValue} onChange={categorySearch} className='px-3 py-1 w-full focus:border-[#b1addf] outline-none border border-[#b1addf] rounded-md text-[#222] overflow-hidden' type="search" placeholder='Search Category . . .' />
                                    </div>
                                    <div className='pt-14'></div>
                                    <div className='flex justify-start items-start flex-col h-[300px] overflow-auto'>
                                        {
                                            allCategory.map((c, i) => <span
                                                className={`px-4 py-2 hover:bg-[#a39fcd] hover:text-white hover:font-semibold hover:shadow-lg w-full cursor-pointer ${category === c.name && 'bg-[#a39fcd] rounded-sm'} `}
                                                onClick={() => {
                                                    setCateShow(false)
                                                    setCategory(c.name)
                                                    setSearchValue('')
                                                    setAllCategory(categories)
                                                }}> {c.name} </span>)
                                        }
                                    </div>
                                </div>
                            </div>

                            <div className='flex flex-col w-full gap-1'>
                                <label htmlFor="stock" className='font-semibold'>Product Stock</label>
                                <input onChange={inputHandle} value={state.stock} type="text" id='stock' name='stock' className='px-4 py-2 pl-3 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]' placeholder='Stock . . .' />
                            </div>

                        </div>

                        <div className='flex flex-col mb-3 md:flex-row gap-4 w-full text-[#222]'>

                            <div className='flex flex-col w-full gap-1'>
                                <label htmlFor="price" className='font-semibold'>Price</label>
                                <input onChange={inputHandle} value={state.price} type="text" id='price' name='price' className='px-4 py-2 pl-3 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]' placeholder='Price . . .' />
                            </div>

                            <div className='flex flex-col w-full gap-1'>
                                <label htmlFor="discount" className='font-semibold'>Discount</label>
                                <input onChange={inputHandle} value={state.discount} type="number" id='discount' name='discount' className='px-4 py-2 pl-3 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]' placeholder='Discount by % . . .' />
                            </div>

                        </div>

                        <div className='flex flex-col w-full gap-1 mb-5'>
                            <label htmlFor="description" className='font-semibold text-[#222]'>Description</label>
                            <textarea onChange={inputHandle} value={state.description} id='description' name='description' className='px-4 py-2 pl-3 focus:border-gray-950 outline-none bg-[#fff] rounded-md text-[#222]' placeholder='Description . . .' cols='10' rows='5'></textarea>
                        </div>

                        <div className='grid lg:grid-cols-4 grid-cols-1 md:grid-cols-3 sm:grid-cols-2 sm:gap-4 md:gap-4 gap-3 w-full text-[#222] mb-4'>
                            
                            {
                                imageShow.map((img,i)=> <div>
                                    <label htmlFor={i}>
                                        <img src={img} />
                                    </label>
                                    <input onChange={(e)=> changeImage(img, e.target.files)} type="file" id={i} className='hidden'/>
                                </div>)
                            }

                        </div>

                        <div className='flex'>
                            <button className="bg-[#b1addf] hover:bg-[#b1addf] hover:shadow-lg text-white hover:rounded-sm px-7 py-2 my-2 rounded-md transition-all duration-300 mt-3">Update Product</button>
                        </div>

                    </form>
                </div>

            </div>
        </div>
    );
};

export default EditProduct;