import React from 'react';
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import white_logo from '../assets/images/white_logo.png';

const Navbar = () => {
	return (
		<>
			<nav className='bg-blue-200 font-bold text-gray-500 py-8 flex items-center  justify-around shadow-md'>
				<div className='flex items-center '>
					<img
						src='/src/assets/images/blue_logo.png'
						alt='CliniqHub Logo'
						className='w-auto h-12 object-contain'
					/>
					<h1 className='text-xl font-semibold'>TheCliniqHub</h1>
				</div>
				{/* <img src={white_logo} alt='' /> */}
				<ul className='flex gap-10 '>
					<li className='hover:text-gray-300 cursor-pointer'>
						<NavLink
							to=''
							className={({ isActive }) =>
								`block px-4 py-2 rounded ${
									isActive ? 'bg-grey-500 text-white' : 'hover:bg-blue-100'
								}`
							}>
							DIAGNOSTICS
						</NavLink>
					</li>
					<li className='hover:text-gray-300 cursor-pointer'>
						<NavLink
							to='/treatmentplan'
							className={({ isActive }) =>
								`block px-4 py-2 rounded ${
									isActive ? 'bg-grey-500 text-white' : 'hover:bg-blue-100'
								}`
							}>
							TREATMENT PLAN
						</NavLink>
					</li>
					<li className='hover:text-gray-300 cursor-pointer'>
						<NavLink
							to='/tools'
							className={({ isActive }) =>
								`block px-4 py-2 rounded ${
									isActive ? 'bg-grey-500 text-white' : 'hover:bg-blue-100'
								}`
							}>
							TOOLS
						</NavLink>
					</li>
					<li className='hover:text-gray-300 cursor-pointer'>
						<NavLink
							to='/differentialdig'
							className={({ isActive }) =>
								`block px-4 py-2 rounded ${
									isActive ? 'bg-grey-500 text-white' : 'hover:bg-blue-100'
								}`
							}>
							DIFFERENTIAL DIAGNOSIS
						</NavLink>
					</li>
					<li className='hover:text-gray-300 cursor-pointer'>
						<NavLink
							to='/summarisecase'
							className={({ isActive }) =>
								`block px-4 py-2 rounded ${
									isActive ? 'bg-grey-500 text-white' : 'hover:bg-blue-100'
								}`
							}>
							SUMMARISE CASE NOTE
						</NavLink>
					</li>
				</ul>
			</nav>
		</>
	);
};

export default Navbar;
