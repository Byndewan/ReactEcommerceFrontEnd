import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CgArrowDownR } from "react-icons/cg";
import { IoEyeSharp } from "react-icons/io5";
import Pagination from "../Pagination";

const Orders = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [parPage, setParPage] = useState(5);
  const [show, setShow] = useState(false)

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#f0f0f0] rounded-md">
        <div className="flex justify-between items-center">
          <select
            onChange={(e) => setParPage(parseInt(e.target.value))}
            className="px-4 py-2 hover:border-[#000] outline-none text-[#222] bg-[#fff] rounded-md"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <input
            className="px-4 py-2 focus:border-yellow-500 outline-none bg-[#fff] rounded-md text-[#222]"
            type="search"
            placeholder="Search . . ."
          />
        </div>

        <div className="relative mt-5 overflow-x-auto">
          <div className="w-full text-sm text-left [#f0f0f0]">
            <div className="text-sm text-[#000] uppercase border-b border-gray-950">
              <div className="flex justify-between items-center">
                <div className="py-3 w-[25%] font-bold">Order Id</div>
                <div className="py-3 w-[13%] font-bold">Price</div>
                <div className="py-3 w-[18%] font-bold">Payment Status</div>
                <div className="py-3 w-[18%] font-bold">Order Status</div>
                <div className="py-3 w-[18%] font-bold">Action</div>
                <div className="py-3 w-[8%] font-bold">
                  Detail
                </div>
              </div>
            </div>
          </div>

          <div className="w-full text-sm text-left [#f0f0f0]">

            <div className="text-[#000]">
              <div className="flex justify-between items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$978</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-bold">
                  <Link to='/admin/dashboard/order/details/1' className="hover:text-[#b1addf] transition-all duration-300 flex items-center font-bold">
                    <IoEyeSharp className="mr-1" /> View
                  </Link>
                </div>
                <div onClick={(e) => setShow(!show)} className="py-3 w-[8%] font-medium cursor-pointer transition-all duration-300 hover:text-[#b1addf]">
                  <CgArrowDownR />
                </div>
              </div>
            </div>

            <div
              className={
                show ? "block border-b border-gray-950 bg-[#ccc]" : "hidden"
              }
            >

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #2
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

            </div>

            <div className="text-[#000]">
              <div className="flex justify-between items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$978</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-bold">
                  <Link to='/admin/dashboard/order/details/1' className="hover:text-[#b1addf] transition-all duration-300 flex items-center font-bold">
                    <IoEyeSharp className="mr-1" /> View
                  </Link>
                </div>
                <div onClick={(e) => setShow(!show)} className="py-3 w-[8%] font-medium cursor-pointer transition-all duration-300 hover:text-[#b1addf]">
                  <CgArrowDownR />
                </div>
              </div>
            </div>

            <div
              className={
                show ? "block border-b border-gray-950 bg-[#ccc]" : "hidden"
              }
            >

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #2
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

            </div>

            <div className="text-[#000]">
              <div className="flex justify-between items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$978</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-bold">
                  <Link to='/admin/dashboard/order/details/1' className="hover:text-[#b1addf] transition-all duration-300 flex items-center font-bold">
                    <IoEyeSharp className="mr-1" /> View
                  </Link>
                </div>
                <div onClick={(e) => setShow(!show)} className="py-3 w-[8%] font-medium cursor-pointer transition-all duration-300 hover:text-[#b1addf]">
                  <CgArrowDownR />
                </div>
              </div>
            </div>

            <div
              className={
                show ? "block border-b border-gray-950 bg-[#ccc]" : "hidden"
              }
            >

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #2
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

            </div>

            <div className="text-[#000]">
              <div className="flex justify-between items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$978</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-bold">
                  <Link to='/admin/dashboard/order/details/1' className="hover:text-[#b1addf] transition-all duration-300 flex items-center font-bold">
                    <IoEyeSharp className="mr-1" /> View
                  </Link>
                </div>
                <div onClick={(e) => setShow(!show)} className="py-3 w-[8%] font-medium cursor-pointer transition-all duration-300 hover:text-[#b1addf]">
                  <CgArrowDownR />
                </div>
              </div>
            </div>

            <div
              className={
                show ? "block border-b border-gray-950 bg-[#ccc]" : "hidden"
              }
            >

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #1
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

              <div className="flex justify-start items-start border-b border-gray-950">
                <div className="py-3 w-[25%] font-medium whitespace-nowrap pl-3">
                  #2
                </div>
                <div className="py-3 w-[13%] font-medium">$245</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
              </div>

            </div>

          </div>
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
  );
};

export default Orders;
