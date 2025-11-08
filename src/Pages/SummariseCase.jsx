import React from 'react';

const SummariseCase = () => {
	return (
		<>
			<div className='h-full w-full  bg-linear-to-br from-gray-50 to-gray-100 p-8 rounded-2xl'>
				<h1 className='text-3xl font-bold text-gray-700 mb-4'>
					Summarize case notes
				</h1>
				{/* <div className='flex items-center justify-center h-screen'> */}
				<div className='bg-gray-300 p-2 rounded-lg flex items-center justify-center'>
					<textarea
						className='w-full h-80  rounded-lg p-1 resize-none   focus:outline-none'
						placeholder='Paste your notes here...'></textarea>
					{/* </div> */}
				</div>

				{/* Centered button below */}
				<div className='flex justify-center  items-center mt-5 w-full '>
					<button className='bg-gray-500 text-white rounded-lg py-4 w-1/3 hover:bg-gray-700 transition text-xl font-medium'>
						Summarize case
					</button>
				</div>
			</div>
		</>
	);
};

export default SummariseCase;
