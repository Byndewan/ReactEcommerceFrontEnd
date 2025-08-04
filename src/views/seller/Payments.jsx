import React, { forwardRef } from 'react';
import { FixedSizeList as List } from 'react-window';
import { MdCurrencyExchange } from "react-icons/md";

function handleOnWheel({ deltaY }) {
    console.log('handleOnWheel', deltaY);
}

const outerElementType = forwardRef((props, ref) => (
    <div ref={ref} onWheel={handleOnWheel} {...props} />
))

const Payments = () => {

    const Row = ({ index, style }) => {
        return (
            <div style={style} className='flex text-sm border-b border-gray-300 '>
                <div className='w-[25%] p-2 whitespace-nowrap'>{index + 1}</div>
                <div className='w-[25%] p-2 whitespace-nowrap'>$ 8762</div>
                <div className='w-[25%] p-2 whitespace-nowrap'><span className='py-[3px] px-[6px] bg-green-600 rounded-full text-white'>Pending</span></div>
                <div className='w-[25%] p-2 whitespace-nowrap'> 17 Aug 1945 </div>
            </div>
        )
    }

    return (
        <div className='px-2 md:px-7 py-5'>

            <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-7 mb-5'>

                <div className='flex justify-between items-center p-5 bg-[#f0f0f0] rounded-md gap-3'>
                    <div className='flex flex-col justify-start items-start text-[#222]'>
                        <h2 className='text-3xl font-semibold'>$3434</h2>
                        <span className='text-md font-medium'>Total Salse</span>
                    </div>

                    <div className='w-[40px] h-[47px] rounded-full bg-[#fa0305] flex justify-center items-center text-xl'>
                        <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' />
                    </div>
                </div>


                <div className='flex justify-between items-center p-5 bg-[#f0f0f0] rounded-md gap-3'>
                    <div className='flex flex-col justify-start items-start text-[#222]'>
                        <h2 className='text-3xl font-semibold'>$9999</h2>
                        <span className='text-md font-medium'>Available Amount</span>
                    </div>

                    <div className='w-[40px] h-[47px] rounded-full bg-[#760077] flex justify-center items-center text-xl'>
                        <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' />
                    </div>
                </div>


                <div className='flex justify-between items-center p-5 bg-[#f0f0f0] rounded-md gap-3'>
                    <div className='flex flex-col justify-start items-start text-[#222]'>
                        <h2 className='text-3xl font-semibold'>$0</h2>
                        <span className='text-md font-medium'>Withdrawal Amount</span>
                    </div>

                    <div className='w-[40px] h-[47px] rounded-full bg-[#038000] flex justify-center items-center text-xl'>
                        <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' />
                    </div>
                </div>


                <div className='flex justify-between items-center p-5 bg-[#f0f0f0] rounded-md gap-3'>
                    <div className='flex flex-col justify-start items-start text-[#222]'>
                        <h2 className='text-3xl font-semibold'>$0</h2>
                        <span className='text-md font-medium'>Pending Amount</span>
                    </div>

                    <div className='w-[40px] h-[47px] rounded-full bg-[#0200f8] flex justify-center items-center text-xl'>
                        <MdCurrencyExchange className='text-[#fae8e8] shadow-lg' />
                    </div>
                </div>

            </div>

            <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-2 pb-4'>

                <div className='bg-[#f0f0f0] text-[#222] rounded-md p-5'>
                    <h2 className='text-xl font-semibold'>Send Request</h2>
                    <div className='pt-5 mb-5'>
                        <form>
                            <div className='flex gap-3 flex-wrap'>
                                <input min='0' placeholder='0' type="number" className='px-4 py-2 focus:border-yellow-500 outline-none bg-[#fff] rounded-md text-[#222] md:w-[79%]' name='amount' />
                                <button className="bg-[#b1addf] hover:bg-[#b1addf] hover:shadow-lg text-white hover:rounded-sm px-7 py-2 rounded-md transition-all duration-300">Submit</button>
                            </div>
                        </form>
                    </div>

                    <div className=''>
                        <h2 className='text-lg font-semibold pb-4'>Pending Request</h2>

                        <div className='w-full overflow-x-auto overflow-y-'>
                            <div className='flex bg-[#f9f9f9] uppercase text-xs min-w-[340px] font-bold'>
                                <div className='w-[25%] p-2'>No</div>
                                <div className='w-[25%] p-2'>Amount</div>
                                <div className='w-[25%] p-2'>Status</div>
                                <div className='w-[25%] p-2'>Date</div>
                            </div>
                            {
                                <List
                                    style={{ minWidth: '340px' }}
                                    className={List}
                                    height={400}
                                    itemCount={10}
                                    itemSize={40}
                                    outerElementType={outerElementType}
                                >

                                    {Row}

                                </List>
                            }
                        </div>

                    </div>

                </div>

                <div className='bg-[#f0f0f0] text-[#222] rounded-md p-5'>

                    <div className=''>
                        <h2 className='text-lg font-semibold pb-4'>Success Withdrawal</h2>

                        <div className='w-full overflow-x-auto overflow-y-'>
                            <div className='flex bg-[#f9f9f9] uppercase text-xs min-w-[340px] font-bold'>
                                <div className='w-[25%] p-2'>No</div>
                                <div className='w-[25%] p-2'>Amount</div>
                                <div className='w-[25%] p-2'>Status</div>
                                <div className='w-[25%] p-2'>Date</div>
                            </div>
                            {
                                <List
                                    style={{ minWidth: '340px' }}
                                    className={List}
                                    height={400}
                                    itemCount={10}
                                    itemSize={40}
                                    outerElementType={outerElementType}
                                >

                                    {Row}

                                </List>
                            }
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Payments;