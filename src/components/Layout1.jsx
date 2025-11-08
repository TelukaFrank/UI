import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout1 = ({}) => {
	return (
		<>
			<div className='flex flex-col h-screen w-full overflow-hidden'>
				{/* Navbar */}
				<Navbar />

				{/* Sidebar + Main content */}
				<div className='flex flex-1 h-full'>
					{/* Sidebar */}
					<div className='w-52 h-full'>
						<Sidebar />
					</div>

					{/* Main content */}
					<main
						className='flex-1 bg-cover bg-center p-4 overflow-y-auto'
						style={{
							backgroundImage: "url('/src/assets/images/bg_light.png')",
						}}>
						<Outlet />
					</main>
				</div>
			</div>
		</>
	);
};

export default Layout1;
