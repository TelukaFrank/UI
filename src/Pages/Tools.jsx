import React from 'react';

const Tools = () => {
	return (
		<>
			{' '}
			<div className='h-full w-full  bg-linear-to-br from-gray-50 to-gray-100 p-8 rounded-2xl'>
				<h1 className='text-3xl font-bold text-gray-700 mb-4'>TOOLS</h1>
				{/* test procedure */}
				<div className='flex flex-col gap-4 w-full pt-10'>
					{/* First line (Tests/Procedures) */}
					<div className='flex flex-wrap items-center gap-3 w-2/3 pb-8'>
						<label className='text-gray-700 text-xl font-semibold'>
							Tests/Procedures
						</label>
						<select className='flex-1 border border-gray-300 rounded-lg p-3 bg-white text-gray-700 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all'>
							<option value=''>Select a test/procedure</option>
							<option value='1'>Test 1</option>
							<option value='2'>Test 2</option>
							<option value='3'>Test 3</option>
						</select>
					</div>

					{/* Next line (Calculator/Management System) */}
					<div className='flex flex-wrap items-center gap-3 w-2/3'>
						<label className='text-gray-700 text-xl font-semibold'>
							Calculators/Management Systems
						</label>
						<select className='flex-1 border border-gray-300 rounded-lg p-3 bg-white text-gray-700 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all'>
							<option value=''>Select an option</option>
							<option value='1'>Option 1</option>
							<option value='2'>Option 2</option>
							<option value='3'>Option 3</option>
						</select>
					</div>
				</div>
			</div>
		</>
	);
};

export default Tools;
