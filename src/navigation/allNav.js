import { AiFillDashboard, AiFillPlusSquare, AiTwotonePlusCircle } from "react-icons/ai";
import { FaShoppingCart, FaUserEdit } from "react-icons/fa";
import { BiChat, BiListCheck, BiListMinus, BiListOl, BiListUl, BiPlusCircle, BiSolidCategoryAlt, BiSolidCoupon } from "react-icons/bi";
import { FaUsers } from "react-icons/fa";
import { MdPayment } from "react-icons/md";
import { FaUserTimes } from "react-icons/fa";
import { FaCodePullRequest } from "react-icons/fa6";
import { BsChatDotsFill, BsChatFill, BsChatLeftDots, BsFillChatDotsFill } from "react-icons/bs";

export const allNav = [
    // Admin Navs
    {
        id : 1,
        title : 'Dashboard',
        icon : <AiFillDashboard />,
        role : 'admin',
        path : '/admin/dashboard'
    },
    {
        id : 2,
        title : 'Orders',
        icon : <FaShoppingCart />,
        role : 'admin',
        path : '/admin/dashboard/orders'
    },
    {
        id : 3,
        title : 'Category',
        icon : <BiSolidCategoryAlt />,
        role : 'admin',
        path : '/admin/dashboard/category'
    },
    {
        id : 4,
        title : 'Sellers',
        icon : <FaUsers />,
        role : 'admin',
        path : '/admin/dashboard/sellers'
    },
    {
        id : 5,
        title : 'Payment Request',
        icon : <MdPayment />,
        role : 'admin',
        path : '/admin/dashboard/payment-request'
    },
    {
        id : 6,
        title : 'Deactive Sellers',
        icon : <FaUserTimes />,
        role : 'admin',
        path : '/admin/dashboard/deactive-sellers'
    },
    {
        id : 7,
        title : 'Seller Request',
        icon : <FaCodePullRequest />,
        role : 'admin',
        path : '/admin/dashboard/seller-request'
    },
    {
        id : 8,
        title : 'Live Chats',
        icon : <BsChatDotsFill />,
        role : 'admin',
        path : '/admin/dashboard/live-chats'
    },

    // Seller Navs
    {
        id : 9,
        title : 'Dashboard',
        icon : <AiFillDashboard />,
        role : 'seller',
        path : '/seller/dashboard'
    },
    {
        id : 10,
        title : 'Add Product',
        icon : <BiPlusCircle />,
        role : 'seller',
        path : '/seller/dashboard/add-product'
    },
    {
        id : 11,
        title : 'All Products',
        icon : <BiListUl />,
        role : 'seller',
        path : '/seller/dashboard/products'
    },
    {
        id : 12,
        title : 'Discount Product',
        icon : <BiSolidCoupon />,
        role : 'seller',
        path : '/seller/dashboard/discount-product'
    },
    {
        id : 13,
        title : 'Orders',
        icon : <FaShoppingCart />,
        role : 'seller',
        path : '/seller/dashboard/orders'
    },
    {
        id : 14,
        title : 'Payments',
        icon : <MdPayment />,
        role : 'seller',
        path : '/seller/dashboard/payments'
    },
    {
        id : 15,
        title : 'Chat Customers',
        icon : <BsFillChatDotsFill />,
        role : 'seller',
        path : '/seller/dashboard/chat-customer'
    },
    {
        id : 16,
        title : 'Chat Support',
        icon : <BsChatLeftDots />,
        role : 'seller',
        path : '/seller/dashboard/chat-support'
    },
    {
        id : 17,
        title : 'Profile',
        icon : <FaUserEdit />,
        role : 'seller',
        path : '/seller/dashboard/profile'
    }
]