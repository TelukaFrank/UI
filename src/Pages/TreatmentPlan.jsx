import React from 'react';

const TreatmentPlan = () => {
	return (
		<>
			<div className='h-full w-full  bg-linear-to-br from-gray-50 to-gray-100 p-8 rounded-2xl'>
				<h1 className='text-3xl font-bold text-gray-700 mb-4'>DIAGNOSIS</h1>
				<div className='flex flex-wrap items-center gap-3 w-2/3 pt-10'>
					<select className='flex-1 border border-gray-300 rounded-lg p-3 bg-white text-gray-700 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all'>
						<option value=''>Select an option</option>
						<option value='1'>Test 1</option>
						<option value='2'>Test 2</option>
						<option value='3'>Test 3</option>
					</select>
				</div>

				{/* Centered button below */}
				<div className='flex justify-center  items-center mt-20 w-full '>
					<button className='bg-gray-500 text-white rounded-lg py-6 px-2 w-1/3 hover:bg-gray-600 transition'>
						View Details of Complaint(s)
					</button>
				</div>
			</div>
		</>
	);
};

export default TreatmentPlan;
