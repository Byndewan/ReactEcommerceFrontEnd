import React from 'react';

const OrderDetails = () => {
    return (
        <div className="px-4 lg:px-8 py-6">
            <div className="w-full p-6 bg-[#f0f0f0] rounded-lg shadow-md">

                <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-gray-200'>
                    <h2 className='text-2xl font-bold text-gray-800'>Order Details</h2>

                    <select 
                        className='px-4 py-2 border border-gray-300 rounded-lg bg-[#f9f9f9] text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                    >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Warehouse">Warehouse</option>
                        <option value="Placed">Placed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>

                <div className='pt-6'>
                    <div className='flex flex-wrap gap-2 items-center text-lg text-gray-700 mb-6'>
                        <h2 className='font-semibold bg-[#f9f9f9] px-3 py-1 rounded-md'>#123</h2>
                        <span className='text-gray-600'>17 Aug 1945</span> 
                    </div>

                    <div className='flex flex-col lg:flex-row gap-6'>

                        <div className='lg:w-[35%]'>
                            <div className='bg-gray-50 p-5 rounded-lg'>
                                <div className="flex flex-col gap-4">
                                    <div>
                                        <h3 className='text-sm font-medium text-gray-500 mb-1'>Deliver To</h3>
                                        <h2 className='text-lg font-semibold text-gray-800'>M Abyan</h2>
                                        <p className='text-gray-600 mt-1 text-sm'>Suite 544 Jl. Ahmad Yani No. 69, Langsa, KU 55866</p>
                                    </div>

                                    <div className='flex items-center gap-2'>
                                        <h3 className='text-sm font-medium text-gray-500'>Payment Status:</h3>
                                        <span className='px-2 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full'>Paid</span>
                                    </div>
                                    
                                    <div className='flex items-center gap-2'>
                                        <h3 className='text-sm font-medium text-gray-500'>Total Price:</h3>
                                        <span className='text-lg font-bold text-gray-800'>$234.00</span>
                                    </div>
                                </div>

                                <h3 className='text-md font-semibold text-gray-800 mt-6 mb-3'>Order Items</h3>
                                
                                <div className='space-y-4'>
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className='flex gap-3 p-3 bg-white rounded-lg'>
                                            <img 
                                                className='w-16 h-16 object-cover rounded-md border border-gray-200' 
                                                src="http://localhost:3000/images/category/1.jpg" 
                                                alt="Product" 
                                            />
                                            <div className='flex-1'>
                                                <h2 className='font-medium text-gray-800'>Product Name Here</h2>
                                                <div className='flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-1'>
                                                    <p><span className='font-medium'>Brand:</span> Easy</p>
                                                    <p><span className='font-medium'>Qty:</span> 2134</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className='lg:w-[65%]'>
                            <div className='bg-gray-50 p-5 rounded-lg h-full'>
                                <h3 className='text-md font-semibold text-gray-800 mb-4'>Seller Orders</h3>
                                
                                <div className='space-y-5'>
                                    {[1, 2, 3].map((seller) => (
                                        <div key={seller} className='bg-white p-4 rounded-lg'>
                                            <div className='flex items-center gap-3 mb-3'>
                                                <h3 className='font-medium text-gray-800'>Seller {seller} Order:</h3>
                                                <span className='px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full'>Pending</span>
                                            </div>
                                            
                                            <div className='flex gap-3 p-3 bg-gray-50 rounded-md'>
                                                <img 
                                                    className='w-16 h-16 object-cover rounded-md border border-gray-200' 
                                                    src="http://localhost:3000/images/category/1.jpg" 
                                                    alt="Product" 
                                                />
                                                <div className='flex-1'>
                                                    <h2 className='font-medium text-gray-800'>Product Name Here</h2>
                                                    <div className='flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-1'>
                                                        <p><span className='font-medium'>Brand:</span> Easy</p>
                                                        <p><span className='font-medium'>Qty:</span> 2134</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;