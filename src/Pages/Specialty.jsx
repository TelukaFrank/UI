import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import blue_logo from '../assets/images/blue_logo.png';
import bg_dark from '../assets/images/bg_dark.png';
import bg_light from '../assets/images/bg_light.png';

const specialtyMap = {
	paediatrics: {
		title: 'Paediatrics',
		api: 'https://jsonplaceholder.typicode.com/users',
	},
	ent: {
		title: 'Ear, Nose and Throat',
		api: 'https://jsonplaceholder.typicode.com/comments',
	},
	urology: {
		title: 'Urology',
		api: 'https://jsonplaceholder.typicode.com/posts',
	},
	dermatology: {
		title: 'Dermatology',
		api: 'https://jsonplaceholder.typicode.com/users',
	},
	neonatology: {
		title: 'Neonatology',
		api: 'https://jsonplaceholder.typicode.com/users',
	},
	psychiatry: {
		title: 'Psychiatry',
		api: 'https://jsonplaceholder.typicode.com/comments',
	},
	emergency: {
		title: 'Emergency Medicine',
		api: 'https://jsonplaceholder.typicode.com/posts',
	},
	gynaecology: {
		title: 'Obstetrics & Gynaecology',
		api: 'https://jsonplaceholder.typicode.com/comments',
	},
	internal: {
		title: 'Internal Medicine/Surgery',
		api: 'https://jsonplaceholder.typicode.com/posts',
	},
};

const Specialty = () => {
	const { specialty } = useParams();
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);

	const current = specialtyMap[specialty];

	useEffect(() => {
		if (!current) return;

		setLoading(true);

		// Simulate API call with dummy data
		setTimeout(() => {
			const mockData = [
				{ id: 1, name: 'Headache' },
				{ id: 2, name: 'Fever' },
				{ id: 3, name: 'Abdominal Pain' },
			];
			setData(mockData);
			setLoading(false);
		}, 1000);
	}, [specialty]);

	if (!current)
		return (
			<div className='p-10 text-center text-red-500'>Specialty not found</div>
		);

	if (loading)
		return (
			<div className='p-10 text-center text-gray-600'>Loading data...</div>
		);

	return (
		<div
			className=' relative flex flex-col items-center justify-center min-h-screen p-6 g-cover bg-center'
			style={{ backgroundImage: `url(${bg_light})` }}>
			<div className='absolute inset-0 bg-white/30 backdrop-blur-sm'></div>

			{/* Header */}
			<header className='fixed top-0 left-0 w-full flex items-center justify-between p-8 bg-white/20 backdrop-blur-sm shadow-sm'>
				<div className='flex items-center gap-3'>
					<img
						src={blue_logo}
						alt='TheCliniqHub Logo'
						className='h-10 w-auto'
					/>
					<h1 className='text-2xl font-md text-gray-700 tracking-tight'>
						TheCliniqHub
					</h1>
				</div>
				<Link
					to='/'
					className='text-lg font-medium text-gray-700 hover:text-blue-500 transition-colors'>
					← Back to Home
				</Link>
			</header>
			{/* the card component */}
			<div className='w-full max-w-3xl bg-white rounded-2xl shadow-lg backdrop-blur-md p-8 mt-10 '>
				<h1 className='text-3xl font-bold text-gray-800 mb-2'>
					{current.title}
				</h1>
				<p className='text-gray-600 mb-8'>
					Select a major complaint below to view more details
				</p>

				<div className='space-y-4'>
					<label className='block text-gray-700 font-semibold'>
						Patient's Major Complaints
					</label>
					<select className='w-full border border-gray-100 rounded-lg px-4 py-2'>
						<option>Select a major complaint</option>
						{data.map((item) => (
							<option key={item.id}>{item.name}</option>
						))}
					</select>

					<button className='bg-gray-500 text-white rounded-lg py-2 px-4 w-full hover:bg-gray-600 transition pt-4'>
						View Details of Complaint(s)
					</button>
				</div>

				<div className='mt-6'></div>
			</div>
		</div>
	);
};

export default Specialty;
