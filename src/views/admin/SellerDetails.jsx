import React from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SellerDetails = () => {
    return (
        <div className='px-4 lg:px-8 py-6 w-full mx-auto'>
            <div className="flex items-center gap-4 mb-6">
                <Link
                    to="/admin/dashboard/seller-request"
                    className="flex items-center text-gray-950 hover:text-gray-600 transition-colors font-bold"
                >
                    <FiArrowLeft className="mr-2" size={25} />
                </Link>
                <h1 className="text-xl font-bold text-gray-800">Seller Details</h1>
            </div>

            <div className="w-full p-6 bg-[#f0f0f0] rounded-lg">
                <div className='w-full flex flex-col md:flex-row gap-6'>
                    {/* Seller Image */}
                    <div className='w-full md:w-3/12 flex justify-center'>
                        <div className='w-full'>
                            <img 
                                className='rounded-lg w-full h-auto max-h-[300px] object-cover shadow-sm border border-gray-200' 
                                src="http://localhost:3000/images/admin.jpg" 
                                alt="Seller profile" 
                            />
                        </div>
                    </div>

                    {/* Seller Info Sections */}
                    <div className='w-full md:w-9/12 grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        {/* Basic Info */}
                        <div className='bg-gray-50 rounded-lg p-5 border border-gray-200'>
                            <h2 className='text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200'>
                                Basic Info
                            </h2>
                            <div className='space-y-3'>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>Name:</span>
                                    <span className='text-gray-800 font-semibold'>M Abyan</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>Email:</span>
                                    <span className='text-gray-800 font-semibold'>abyan@gmail.com</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>Role:</span>
                                    <span className='text-gray-800 font-semibold'>Seller</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>Status:</span>
                                    <span className='text-green-600 font-semibold'>Active</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>Payment Status:</span>
                                    <span className='text-green-600 font-semibold'>Active</span>
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div className='bg-gray-50 rounded-lg p-5 border border-gray-200'>
                            <h2 className='text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200'>
                                Address
                            </h2>
                            <div className='space-y-3'>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>Shop Name:</span>
                                    <span className='text-gray-800 font-semibold'>Easy Shop</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>Division:</span>
                                    <span className='text-gray-800 font-semibold'>Bandung</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>District:</span>
                                    <span className='text-gray-800 font-semibold'>Ciwidey</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className='text-gray-600 font-medium'>State:</span>
                                    <span className='text-gray-800 font-semibold'>Indonesia</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Form */}
                <div className='mt-8 pt-5 border-t border-gray-200'>
                    <form>
                        <div className='flex flex-col sm:flex-row gap-4 items-center'>
                            <select className="px-4 py-2.5 w-full sm:w-64 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#b1addf]focus:border-[#b1addf] outline-none transition">
                                <option value="">-- Select Status --</option>
                                <option value="Active">Active</option>
                                <option value="Deactive">Deactive</option>
                            </select>
                            <button 
                                type="button"
                                className="w-full sm:w-auto bg-[#b1addf] hover:bg-[#b1addf] text-white font-medium py-2.5 px-6 rounded-md transition duration-300 ease-in-out transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#b1addf]focus:ring-opacity-50 shadow-sm hover:shadow-md"
                            >
                                Update Status
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SellerDetails;