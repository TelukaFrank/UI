import React from 'react';
import { useState, useEffect } from 'react';
import blue_logo from '../assets/images/blue_logo.png';
import bg_dark from '../assets/images/bg_dark.png';
import bg_light from '../assets/images/bg_light.png';
import { Link } from 'react-router-dom';

const Paediatrics = () => {
	return <></>;
};

export default Paediatrics;

// const Paediatrics = () => {
// 	const [diagnosis, setDiagnosis] = useState('');
// 	const [loading, setLoading] = useState(true);
// 	const [diagnosisOptions, setDiagnosisOptions] = useState([]);
// 	const [error, setError] = useState(null);

// 	useEffect(() => {
// 		const fetchDiagnosisOptions = async () => {
// 			try {
// 				setLoading(true);
// 				const response = await fetch(
// 					'https://jsonplaceholder.typicode.com/posts'
// 				);
// 				if (!response.ok) throw new Error('Failed to fetch diagnosis options');
// 				const data = await response.json();
// 				setDiagnosisOptions(data);
// 			} catch (err) {
// 				setError(err.message);
// 			} finally {
// 				setLoading(false);
// 			}
// 		};
// 		fetchDiagnosisOptions();
// 	}, []);

// 	return (
// 		<>
// 			<div
// 				className='relative min-h-screen bg-cover bg-center bg-no'
// 				style={{ backgroundImage: `url(${bg_light})` }}>
// 				{/* Overlay */}
// 				<div className='absolute inset-0 bg-linear-to-b from-white/20 to-white/20'></div>

// 				{/* Header */}
// 				<header className='relative z-10 flex items-center justify-between p-8 bg-white/20 backdrop-blur-sm shadow-sm'>
// 					<div className='flex items-center gap-3'>
// 						<img
// 							src={blue_logo}
// 							alt='TheCliniqHub Logo'
// 							className='h-10 w-auto'
// 						/>
// 						<h1 className='text-2xl font-md text-gray-700 tracking-tight'>
// 							TheCliniqHub
// 						</h1>
// 					</div>
// 					<Link
// 						to='/'
// 						className='text-lg font-medium text-gray-700 hover:text-blue-500 transition-colors'>
// 						← Back to Home
// 					</Link>
// 				</header>

// 				{/* Main */}
// 				<main className='relative z-10 container mx-auto px-4 py-10 flex flex-col items-center'>
// 					{/* Title Card */}
// 					<section className='bg-white/95 backdrop-blur-md rounded-2xl shadow-lg p-6 w-full max-w-2xl '>
// 						<h2 className='text-3xl font-semibold text-gray-700 mb-2'>
// 							Paediatrics
// 						</h2>
// 						<p className='text-gray-600'>
// 							Select a major complaint below to view more details
// 						</p>
// 					</section>

// 					{/* Diagnosis Selector */}
// 					<section className='mt-8 bg-white/95 rounded-2xl shadow-lg p-6 w-full max-w-2xl'>
// 						<h3 className='text-xl font-semibold text-gray-800 mb-4 text-center'>
// 							Patient's Major Complaints
// 						</h3>

// 						{/* {error && <p className='text-red-500 text-center'>{error}</p>} */}

// 						{loading ? (
// 							<p className='text-center text-gray-500'>
// 								Loading diagnosis options...
// 							</p>
// 						) : (
// 							<select
// 								value={diagnosis}
// 								onChange={(e) => setDiagnosis(e.target.value)}
// 								className='w-full border border-gray-300 rounded-lg p-3 bg-white text-gray-700 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all'>
// 								<option value='' className='text-black'>
// 									Select a major complaint
// 								</option>
// 								{diagnosisOptions.map((option) => (
// 									<option
// 										key={option.id}
// 										value={option.value}
// 										className='text-black'>
// 										{option.label}
// 									</option>
// 								))}
// 							</select>
// 						)}

// 						{/* Button */}
// 						<button
// 							className={`mt-6 w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
// 								loading || !diagnosis
// 									? 'bg-gray-300 cursor-not-allowed'
// 									: 'bg-blue-700 hover:bg-blue-800 text-white'
// 							}`}
// 							disabled={loading || !diagnosis}>
// 							View Details of Complaint(s)
// 						</button>
// 					</section>
// 				</main>
// 			</div>
// 		</>
// 	);
// };

// export default Paediatrics;
