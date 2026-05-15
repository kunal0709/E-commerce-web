
import React, { useContext, useState } from 'react';
import { assets } from "../assets/assets";
import { Link, NavLink } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {

    const [visible, setVisible] = useState(false);

    const { setShowSearch } = useContext(ShopContext);

    return (

        <div className='flex items-center justify-between py-5 font-medium'>

            {/* Logo */}
            <Link to='/'>
                <img
                    src={assets.logo}
                    alt="Logo"
                    className='w-28'
                />
            </Link>

            {/* Desktop Menu */}
            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>

                <NavLink to="/" className="flex flex-col items-center gap-1">
                    <p>HOME</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>

                <NavLink to="/collection" className="flex flex-col items-center gap-1">
                    <p>COLLECTION</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>

                <NavLink to="/about" className="flex flex-col items-center gap-1">
                    <p>ABOUT</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>

                <NavLink to="/contact" className="flex flex-col items-center gap-1">
                    <p>CONTACT</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>

            </ul>

            {/* Right Icons */}
            <div className='flex items-center gap-6'>

                {/* Search Icon */}
                <img
                    onClick={() => setShowSearch(true)}
                    src={assets.search_icon}
                    className='w-5 cursor-pointer'
                    alt="search"
                />

                {/* Profile Dropdown */}
                <div className='group relative'>

                    <img
                        src={assets.profile_icon}
                        className='w-5 cursor-pointer'
                        alt="profile"
                    />

                    <div className='group-hover:block hidden absolute right-0 pt-4'>

                        <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>

                            <p className='cursor-pointer hover:text-black'>
                                My Profile
                            </p>

                            <p className='cursor-pointer hover:text-black'>
                                Orders
                            </p>

                            <p className='cursor-pointer hover:text-black'>
                                Logout
                            </p>

                        </div>

                    </div>

                </div>

                {/* Cart */}
                <Link to='/cart' className='relative'>

                    <img
                        src={assets.cart_icon}
                        className='w-5 cursor-pointer'
                        alt="cart"
                    />

                    <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>
                        210
                    </p>

                </Link>

                {/* Hamburger */}
                <img
                    onClick={() => setVisible(true)}
                    src={assets.menu_icon}
                    className='w-5 cursor-pointer sm:hidden'
                    alt="menu"
                />

            </div>

            {/* Sidebar Menu */}
            <div
                className={`fixed top-0 right-0 h-full bg-white transition-all duration-300 ${visible ? 'w-full' : 'w-0 overflow-hidden'
                    }`}
            >

                <div className='flex flex-col text-gray-600'>

                    {/* Back Button */}
                    <div
                        onClick={() => setVisible(false)}
                        className='flex items-center gap-2 p-4 cursor-pointer border-b'
                    >

                        <img
                            className='h-4 rotate-180'
                            src={assets.dropdown_icon}
                            alt="back"
                        />

                        <p>Back</p>

                    </div>

                    {/* Links */}
                    <NavLink
                        onClick={() => setVisible(false)}
                        className='py-3 pl-6 border-b'
                        to='/'
                    >
                        HOME
                    </NavLink>

                    <NavLink
                        onClick={() => setVisible(false)}
                        className='py-3 pl-6 border-b'
                        to='/collection'
                    >
                        COLLECTION
                    </NavLink>

                    <NavLink
                        onClick={() => setVisible(false)}
                        className='py-3 pl-6 border-b'
                        to='/about'
                    >
                        ABOUT
                    </NavLink>

                    <NavLink
                        onClick={() => setVisible(false)}
                        className='py-3 pl-6 border-b'
                        to='/contact'
                    >
                        CONTACT
                    </NavLink>

                </div>

            </div>

        </div>
    );
};

export default Navbar;