import React from 'react';

const SellerToAdmin = () => {

    return (
        <div className='px-2 lg:px-7 pt-5'>
            <div className='w-full bg-[#f0f0f0] px-4 py-4 rounded-md h-[calc(100vh-140px)] '>
                <div className='flex w-full h-full relative gap-6'>

                    <div className='w-full md:pl-4 pl-5'>
                        <div className='flex justify-between items-center'>
                                <div className='flex justify-center items-center gap-3 ml-8'>
                                    <div className='relative'>
                                        <img className='w-[45px] h-[45px] border-[#b1addf] border-2 max-w-[45px] p-[2px] rounded-full' src="http://localhost:3000/images/demo.jpg" alt="" />
                                        <div className='w-[10px] h-[10px] bg-green-500 rounded-full absolute bottom-0 right-0'></div>
                                    </div>
                                    <div className='flex justify-center items-start flex-col min-w-full'>
                                        <div className='flex justify-between items-center w-full'>
                                            <h2 className='text-base font-semibold'>Support</h2>
                                        </div>
                                    </div>
                                </div>
                        </div>

                        <div className='py-4'>
                            <div className='bg-[#fff] h-[calc(100vh-290px)] rounded-md p-3 overflow-hidden'>

                                <div className='w-full flex justify-start items-center'>
                                    <div className='flex justify-start items-end gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]'>

                                        <div>

                                            <img className='w-[35px] h-[35px] border-[#b1addf] border-2 max-w-[38px] p-[3px] rounded-full' src="http://localhost:3000/images/demo.jpg" alt="" />

                                        </div>

                                        <div className='flex  justify-center items-start flex-col w-full bg-blue-500 shadow-sm shadow-blue-500 text-white  py-2 px-3 rounded-md font-semibold'>
                                            <span> How Are You? </span>
                                        </div>
                                        
                                    </div>
                                </div>

                                <div className='w-full flex justify-end items-center'>
                                    <div className='flex justify-start items-end gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]'>


                                        <div className='flex  justify-center items-start flex-col w-full bg-red-500 shadow-sm shadow-red-500 text-white  py-2 px-3 rounded-md font-semibold'>
                                            <span> I'm Fine, Why you chat me? are you gay? </span>
                                        </div>

                                        <div>

                                            <img className='w-[35px] h-[35px] border-[#b1addf] border-2 max-w-[38px] p-[3px] rounded-full' src="http://localhost:3000/images/admin.jpg" alt="" />

                                        </div>
                                        
                                    </div>
                                </div>

                                <div className='w-full flex justify-start items-center'>
                                    <div className='flex justify-start items-end gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]'>

                                        <div>

                                            <img className='w-[35px] h-[35px] border-[#b1addf] border-2 max-w-[38px] p-[3px] rounded-full' src="http://localhost:3000/images/demo.jpg" alt="" />

                                        </div>

                                        <div className='flex  justify-center items-start flex-col w-full bg-blue-500 shadow-sm shadow-blue-500 text-white  py-2 px-3 rounded-md font-semibold'>
                                            <span> Yes, I need your help and your love </span>
                                        </div>
                                        
                                    </div>
                                </div>

                            </div>
                        </div>

                        <form className='flex gap-3'>
                            <input className='w-full flex justify-center px-2 border border-gray-950 items-center py-[5px] focus:border-[#b1addf] rounded-md outline-none text-[#222]' type="text" placeholder='Type your message here...' />
                            <button className='bg-[#b1addf] shadow-lg hover:shadow-[#b1addf] font-semibold w-[75px] h-[35px] rounded-md text-white flex justify-center items-center'>Send</button>
                        </form>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellerToAdmin;