import React, { useEffect, useState } from 'react';
import { IoImageSharp } from 'react-icons/io5';
import { FadeLoader } from 'react-spinners';
import { FaEdit } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { profile_image_upload, messageClear, profile_info_add } from '../../store/Reducers/authReducer'
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from '../../utils/utils';

const Profile = () => {

    const [state, setState] = useState({
        division: '',
        district: '',
        shopName: '',
        sub_district: ''
    })

    const dispatch = useDispatch();
    const { userInfo, loader, successMessage } = useSelector(state => state.auth);

    const status = 'active'

    const add_image = (e) => {
        if (e.target.files.length > 0) {
            const formData = new FormData()
            formData.append('image', e.target.files[0])
            dispatch(profile_image_upload(formData))
        }
    }

    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }

    const add = (e) => {
        e.preventDefault()
        dispatch(profile_info_add(state))
    }

    useEffect(() => {
        if (successMessage) {
            toast.success(successMessage)
            messageClear()
        }
    }, [successMessage])

    return (
        <div className='px-4 lg:px-8 py-6'>
            <div className='w-full flex flex-col md:flex-row gap-6'>

                <div className='w-full md:w-1/2'>
                    <div className='w-full p-6 bg-white rounded-lg shadow-sm border border-gray-100'>
                        <h2 className='text-xl font-semibold text-gray-800 mb-6'>Profile Information</h2>

                        <div className='flex justify-center items-center py-3'>
                            {
                                userInfo?.image ? <label htmlFor='img' className='h-48 w-48 relative p-1 cursor-pointer group'>
                                    <img
                                        src={userInfo.image}
                                        className='rounded-xl object-cover w-full h-full border-4 border-indigo-100 group-hover:border-indigo-200 transition-colors'
                                    />
                                    {
                                        loader && <div className='absolute inset-0 bg-gray-200 bg-opacity-70 flex justify-center items-center z-20 rounded-xl'>
                                            <span>
                                                <FadeLoader />
                                            </span>
                                        </div>
                                    }
                                    <div className='absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-xl transition-all'>
                                        <FaEdit className='text-white opacity-0 group-hover:opacity-100 transition-opacity' />
                                    </div>
                                </label> : <label className='flex justify-center items-center flex-col h-36 w-36 cursor-pointer border-2 border-dashed border-gray-300 hover:border-indigo-300 rounded-xl transition-all relative' htmlFor='img'>
                                    <span> <IoImageSharp className="w-8 h-8 text-gray-400" /> </span>
                                    <span className="text-sm text-gray-500 mt-2">Select Image</span>
                                    {
                                        loader && <div className='absolute inset-0 bg-gray-200 bg-opacity-70 flex justify-center items-center z-20 rounded-xl'>
                                            <span>
                                                <FadeLoader />
                                            </span>
                                        </div>
                                    }
                                </label>
                            }
                            <input onChange={add_image} type="file" id="img" className='hidden' />
                        </div>

                        <div className='mt-6'>
                            <div className='p-5 bg-gray-50 rounded-lg relative group'>
                                <span className='p-2 bg-[#b1addf] rounded-xl hover:shadow-md hover:bg-[#a39fcd] absolute right-3 top-3 cursor-pointer transition-all'>
                                    <FaEdit className='text-sm text-white' />
                                </span>

                                <div className='space-y-3 text-gray-700'>
                                    <div className='flex justify-between mt-6'>
                                        <span className='font-medium text-gray-600'>Name:</span>
                                        <span>{userInfo.name}</span>
                                    </div>

                                    <div className='flex justify-between'>
                                        <span className='font-medium text-gray-600'>Email:</span>
                                        <span>{userInfo.email}</span>
                                    </div>

                                    <div className='flex justify-between'>
                                        <span className='font-medium text-gray-600'>Role:</span>
                                        <span>{userInfo.role}</span>
                                    </div>

                                    <div className='flex justify-between'>
                                        <span className='font-medium text-gray-600'>Status:</span>
                                        <span className='text-green-600'>{userInfo.status}</span>
                                    </div>

                                    <div className='flex justify-between items-center'>
                                        <span className='font-medium text-gray-600'>Payment Account:</span>
                                        <p>
                                            {
                                                status === 'active' ? (
                                                    <span className='bg-red-500 text-white text-xs font-medium px-2.5 py-0.5 rounded'>
                                                        {userInfo.payment}
                                                    </span>
                                                ) : (
                                                    <span className='bg-blue-500 text-white text-xs font-medium px-2.5 py-0.5 rounded cursor-pointer hover:bg-indigo-200 transition-colors'>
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
                                !userInfo?.shopInfo ? (
                                    <form onSubmit={add} className='space-y-4'>
                                        <div className='space-y-1 mt-6'>
                                            <label htmlFor="shop" className='block font-medium text-gray-700'>Shop Name</label>
                                            <input value={state.shopName} onChange={inputHandle}
                                                type="text"
                                                id='shopName'
                                                name='shopName'
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                                                placeholder='Shop Name...'
                                            />
                                        </div>

                                        <div className='space-y-1'>
                                            <label htmlFor="division" className='block font-medium text-gray-700'>Division Name</label>
                                            <input
                                                value={state.division} onChange={inputHandle}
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
                                                value={state.district} onChange={inputHandle}
                                                type="text"
                                                id='district'
                                                name='district'
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                                                placeholder='District Name...'
                                            />
                                        </div>

                                        <div className='space-y-1'>
                                            <label htmlFor="sub_district" className='block font-medium text-gray-700'>Sub District Name</label>
                                            <input
                                                value={state.sub_district} onChange={inputHandle}
                                                type="text"
                                                id='sub_district'
                                                name='sub_district'
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                                                placeholder='Sub District Name...'
                                            />
                                        </div>

                                        <button disabled={loader ? true : false} type="submit" className='bg-[#b1addf] w-[200px] hover:bg-[#b1addf] hover:shadow-lg text-white hover:rounded-sm px-7 py-2 my-2 rounded-md transition-all duration-300 mt-3' >
                                            {
                                                loader ? <PropagateLoader cssOverride={overrideStyle} color='#000' /> : 'Save Changes'
                                            }
                                        </button>
                                    </form>
                                ) : (
                                    <div className='p-5 bg-gray-50 rounded-lg relative group'>
                                        <span className='p-2 bg-[#b1addf] rounded-xl hover:shadow-md hover:bg-[#a39fcd] absolute right-3 top-3 cursor-pointer transition-all'>
                                            <FaEdit className='text-sm text-white' />
                                        </span>

                                        <div className='space-y-3 text-gray-700'>
                                            <div className='flex justify-between mt-6'>
                                                <span className='font-medium text-gray-600'>Shop Name:</span>
                                                <span>{userInfo.shopInfo?.shopName}</span>
                                            </div>

                                            <div className='flex justify-between'>
                                                <span className='font-medium text-gray-600'>Division:</span>
                                                <span>{userInfo.shopInfo?.division}</span>
                                            </div>

                                            <div className='flex justify-between'>
                                                <span className='font-medium text-gray-600'>District:</span>
                                                <span>{userInfo.shopInfo?.district}</span>
                                            </div>

                                            <div className='flex justify-between'>
                                                <span className='font-medium text-gray-600'>Sub District:</span>
                                                <span>{userInfo.shopInfo?.sub_district}</span>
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