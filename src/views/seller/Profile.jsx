import React from 'react';
import { IoImageSharp } from 'react-icons/io5';
import { FadeLoader } from 'react-spinners';
import { FaEdit } from 'react-icons/fa';

const Profile = () => {

    const image = true
    const loader = false
    const status = 'active'
    const userInfo = true

    return (
        <div className='px-4 lg:px-8 py-6'>
            <div className='w-full flex flex-col md:flex-row gap-6'>

                <div className='w-full md:w-1/2'>
                    <div className='w-full p-6 bg-white rounded-lg shadow-sm border border-gray-100'>
                        <h2 className='text-xl font-semibold text-gray-800 mb-6'>Profile Information</h2>

                        <div className='flex justify-center items-center py-3'>
                            {
                                image ? <label htmlFor='img' className='h-48 w-48 relative p-1 cursor-pointer group'>
                                    <img 
                                        src="http://localhost:3000/images/demo.jpg" 
                                        className='rounded-full object-cover w-full h-full border-4 border-indigo-100 group-hover:border-indigo-200 transition-colors' 
                                    />
                                    {
                                        loader && <div className='absolute inset-0 bg-gray-200 bg-opacity-70 flex justify-center items-center z-20 rounded-full'>
                                            <span>
                                                <FadeLoader />
                                            </span>
                                        </div>
                                    }
                                    <div className='absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-full transition-all'>
                                        <FaEdit className='text-white opacity-0 group-hover:opacity-100 transition-opacity' />
                                    </div>
                                </label> : <label className='flex justify-center items-center flex-col h-36 w-36 cursor-pointer border-2 border-dashed border-gray-300 hover:border-indigo-300 rounded-full transition-all relative' htmlFor='img'>
                                    <span> <IoImageSharp className="w-8 h-8 text-gray-400" /> </span>
                                    <span className="text-sm text-gray-500 mt-2">Select Image</span>
                                    {
                                        loader && <div className='absolute inset-0 bg-gray-200 bg-opacity-70 flex justify-center items-center z-20 rounded-full'>
                                            <span>
                                                <FadeLoader />
                                            </span>
                                        </div>
                                    }
                                </label>
                            }
                            <input type="file" id="img" className='hidden' />
                        </div>

                        <div className='mt-6'>
                            <div className='p-5 bg-gray-50 rounded-lg relative group'>
                                <span className='p-2 bg-[#b1addf] rounded-full hover:shadow-md hover:bg-[#a39fcd] absolute right-3 top-3 cursor-pointer transition-all'> 
                                    <FaEdit className='text-sm text-white' /> 
                                </span>

                                <div className='space-y-3 text-gray-700'>
                                    <div className='flex justify-between mt-6'>
                                        <span className='font-medium text-gray-600'>Name:</span>
                                        <span>M Abyan</span>
                                    </div>

                                    <div className='flex justify-between'>
                                        <span className='font-medium text-gray-600'>Email:</span>
                                        <span>abyan@gmail.com</span>
                                    </div>

                                    <div className='flex justify-between'>
                                        <span className='font-medium text-gray-600'>Role:</span>
                                        <span>Seller</span>
                                    </div>

                                    <div className='flex justify-between'>
                                        <span className='font-medium text-gray-600'>Status:</span>
                                        <span className='text-green-600'>Active</span>
                                    </div>

                                    <div className='flex justify-between items-center'>
                                        <span className='font-medium text-gray-600'>Payment Account:</span>
                                        <p>
                                            {
                                                status === 'active' ? (
                                                    <span className='bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded'>
                                                        Pending
                                                    </span>
                                                ) : (
                                                    <span className='bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded cursor-pointer hover:bg-indigo-200 transition-colors'>
                                                        Click Active
                                                    </span>
                                                )
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='mt-6'>
                            {
                                !userInfo ? (
                                    <form className='space-y-4'>
                                        <div className='space-y-1 mt-6'>
                                            <label htmlFor="shop" className='block font-medium text-gray-700'>Shop Name</label>
                                            <input 
                                                type="text" 
                                                id='shop' 
                                                name='shop' 
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all' 
                                                placeholder='Shop Name...' 
                                            />
                                        </div>

                                        <div className='space-y-1'>
                                            <label htmlFor="division" className='block font-medium text-gray-700'>Division Name</label>
                                            <input 
                                                type="text" 
                                                id='division' 
                                                name='division' 
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all' 
                                                placeholder='Division Name...' 
                                            />
                                        </div>

                                        <div className='space-y-1'>
                                            <label htmlFor="district" className='block font-medium text-gray-700'>District Name</label>
                                            <input 
                                                type="text" 
                                                id='district' 
                                                name='district' 
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all' 
                                                placeholder='District Name...' 
                                            />
                                        </div>

                                        <div className='space-y-1'>
                                            <label htmlFor="subdis" className='block font-medium text-gray-700'>Sub District Name</label>
                                            <input 
                                                type="text" 
                                                id='subdis' 
                                                name='subdis' 
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all' 
                                                placeholder='Sub District Name...' 
                                            />
                                        </div>

                                        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors shadow-sm hover:shadow-md mt-4">
                                            Save Changes
                                        </button>
                                    </form>
                                ) : (
                                    <div className='p-5 bg-gray-50 rounded-lg relative group'>
                                        <span className='p-2 bg-[#b1addf] rounded-full hover:shadow-md hover:bg-[#a39fcd] absolute right-3 top-3 cursor-pointer transition-all'> 
                                            <FaEdit className='text-sm text-white' /> 
                                        </span>

                                        <div className='space-y-3 text-gray-700'>
                                            <div className='flex justify-between mt-6'>
                                                <span className='font-medium text-gray-600'>Shop Name:</span>
                                                <span>Easy Shop</span>
                                            </div>

                                            <div className='flex justify-between'>
                                                <span className='font-medium text-gray-600'>Division:</span>
                                                <span>Bandung</span>
                                            </div>

                                            <div className='flex justify-between'>
                                                <span className='font-medium text-gray-600'>District:</span>
                                                <span>Cimahi</span>
                                            </div>

                                            <div className='flex justify-between'>
                                                <span className='font-medium text-gray-600'>Sub District:</span>
                                                <span>Cihanjuang</span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }
                        </div>
                    </div>
                </div>

                <div className='w-full md:w-1/2'>
                    <div className='w-full bg-white rounded-lg shadow-sm border border-gray-100 p-6'>
                        <h2 className='text-xl font-semibold text-gray-800 mb-6'>Change Password</h2>
                        <form className='space-y-4'>
                            <div className='space-y-1'>
                                <label htmlFor="email" className='block font-medium text-gray-700'>Email</label>
                                <input 
                                    type="text" 
                                    id='email' 
                                    name='email' 
                                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all' 
                                    placeholder='Email...' 
                                />
                            </div>

                            <div className='space-y-1'>
                                <label htmlFor="old_password" className='block font-medium text-gray-700'>Old Password</label>
                                <input 
                                    type="password" 
                                    id='old_password' 
                                    name='old_password' 
                                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all' 
                                    placeholder='Old Password...' 
                                />
                            </div>

                            <div className='space-y-1'>
                                <label htmlFor="new_password" className='block font-medium text-gray-700'>New Password</label>
                                <input 
                                    type="password" 
                                    id='new_password' 
                                    name='new_password' 
                                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all' 
                                    placeholder='New Password...' 
                                />
                            </div>

                            <button className="w-full bg-[#b1addf] hover:bg-[#a39fcd] text-white font-medium py-2 px-4 rounded-lg transition-colors shadow-sm hover:shadow-md mt-2">
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;