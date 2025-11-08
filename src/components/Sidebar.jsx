import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
	return (
		<>
			<div className='bg-blue-900 h-full w-52 flex flex-col items-center justify-between  p-4 shadow-md '>
				<ul className='flex-1 space-y-6 text-center py-2 font-bold text-blue-200 '>
					<li className='hover:bg-blue-200 rounded-md p-2 cursor-pointer'>
						HOME
					</li>
					<li className='hover:bg-blue-200 rounded-md p-2 cursor-pointer'>
						NOTIFICATION
					</li>
					<li className='hover:bg-blue-200 rounded-md p-2 cursor-pointer'>
						SETTINGS
					</li>
					<li className='hover:bg-blue-200 rounded-md p-2 cursor-pointer'>
						SUBSCRIBE
					</li>
					<li className='hover:bg-blue-200 rounded-md p-2 cursor-pointer'>
						FEEDBACK
					</li>
				</ul>
				<div className='space-y-2 '>
					<button className='w-full bg-blue-600 text-white py-2 rounded-md'>
						Dark Mode
					</button>
					<button className='w-full bg-gray-400 text-white py-2 rounded-md'>
						Sign Out
					</button>
				</div>
			</div>
		</>
	);
};

export default Sidebar;
