import React from 'react';

const OrderDetails = () => {
    return (
        <div className="px-4 lg:px-8 py-6 w-full mx-auto">
            <div className="w-full p-6 bg-white rounded-xl shadow-sm border border-gray-100">

                <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-gray-100'>
                    <div>
                        <h2 className='text-2xl font-bold text-gray-900'>Order Details</h2>
                        <div className='flex items-center gap-3 mt-2'>
                            <span className='text-gray-600 text-sm'>Order #123</span>
                            <span className='text-gray-400'>•</span>
                            <span className='text-gray-600 text-sm'>17 Aug 1945</span>
                        </div>
                    </div>

                    <select 
                        className='px-4 py-2 border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-xs text-sm font-medium'
                    >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Warehouse">Warehouse</option>
                        <option value="Placed">Placed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>

                <div className='pt-6'>
                    <div className='flex flex-col lg:flex-row gap-6'>

                        <div className='lg:w-[40%]'>
                            <div className='bg-gray-50 p-5 rounded-xl border border-gray-100'>
                                <h3 className='text-lg font-semibold text-gray-900 mb-4'>Summary</h3>
                                
                                <div className="space-y-4">
                                    <div className='p-4 bg-white rounded-lg border border-gray-100'>
                                        <h3 className='text-xs font-medium text-gray-500 uppercase tracking-wider mb-1'>Deliver To</h3>
                                        <h2 className='text-base font-semibold text-gray-800'>Warehouse</h2>
                                    </div>

                                    <div className='p-4 bg-white rounded-lg border border-gray-100'>
                                        <h3 className='text-xs font-medium text-gray-500 uppercase tracking-wider mb-1'>Payment Status</h3>
                                        <span className='inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800'>Paid</span>
                                    </div>
                                    
                                    <div className='p-4 bg-white rounded-lg border border-gray-100'>
                                        <h3 className='text-xs font-medium text-gray-500 uppercase tracking-wider mb-1'>Total Price</h3>
                                        <span className='text-xl font-bold text-gray-900'>$234.00</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='lg:w-[60%]'>
                            <div className='bg-white rounded-xl'>
                                <h3 className='text-lg font-semibold text-gray-900 mb-4'>Order Items (3)</h3>
                                
                                <div className='space-y-3'>
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className='flex gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors'>
                                            <img 
                                                className='w-20 h-20 object-contain rounded-md border border-gray-200' 
                                                src="http://localhost:3000/images/category/1.jpg" 
                                                alt="Product" 
                                            />
                                            <div className='flex-1'>
                                                <h2 className='font-medium text-gray-900'>Product Name Here</h2>
                                                <div className='flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-1'>
                                                    <p><span className='font-medium'>Brand:</span> Easy</p>
                                                    <p><span className='font-medium'>Qty:</span> 2134</p>
                                                </div>
                                                <div className='mt-2'>
                                                    <span className='text-base font-semibold text-gray-900'>$78.00</span>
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