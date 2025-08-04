import React, { forwardRef } from 'react';
import { FixedSizeList as List } from 'react-window';

function handleOnWheel({ deltaY }) {
    console.log('handleOnWheel',deltaY);
}

const outerElementType = forwardRef((props, ref) => (
    <div ref={ref} onWheel={handleOnWheel} {...props} />
))

const PaymentRequest = () => {

    const array = [1,2,3,4,5,6,7,8,9,10]

    const Row = ({ index, style }) => {
        return (
            <div style={style} className='flex text-sm border-b border-gray-300 '>
                <div className='w-[15%] p-2 whitespace-nowrap'>{index +1}</div>
                <div className='w-[25%] p-2 whitespace-nowrap'>$ 8762</div>
                <div className='w-[25%] p-2 whitespace-nowrap'><span className='py-[3px] px-[6px] bg-green-600 rounded-full text-white'>Pending</span></div>
                <div className='w-[25%] p-2 whitespace-nowrap'> 17 Aug 1945 </div>
                <div className='w-[25%] p-2 whitespace-nowrap'>
                    <button className='bg-[#b1addf] shadow-lg hover:shadow-[#b1addf]/50 px-3 py-[2px] cursor-pointer hover:bg-[#b1addf]/50 transition-all duration-300 text-white rounded-md text-sm'>Confirm</button>
                </div>
            </div>
        )
    }

    return (
        <div className='px-2 lg:px-7 pt-5'>
            <div className='w-full p-4 bg-[#f0f0f0] rounded-md'>
                <h2 className='text-xl font-semibold pb-5 text-[#222]'>Withdrawal Requests</h2>

                <div className='w-full'>
                    <div className='w-full overflow-x-auto overflow-y-'>
                        <div className='flex bg-[#f9f9f9] uppercase text-xs min-w-[340px] font-bold'>
                            <div className='w-[15%] p-2'>No</div>
                            <div className='w-[25%] p-2'>Amount</div>
                            <div className='w-[25%] p-2'>Status</div>
                            <div className='w-[25%] p-2'>Date</div>
                            <div className='w-[25%] p-2'>Action</div>
                        </div>
                        {
                            <List 
                            style={{minWidth : '340px'}}
                            className={List}
                            height={400}
                            itemCount={1000}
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
    );
};

export default PaymentRequest;