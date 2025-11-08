import React from 'react';
import { Link } from 'react-router-dom';
import paediatricsImg from '../assets/images/paediatri.png';
import entImg from '../assets/images/ENT.png';
import urologyImg from '../assets/images/Urology.png';
import dermatologyImg from '../assets/images/dermatology.png';
import neonatologyImg from '../assets/images/neonatology.png';
import gynImg from '../assets/images/O_and_G.png';
import psychiatryImg from '../assets/images/psychiatry.png';
import emergencyImg from '../assets/images/Urology.jpg';
import internalImg from '../assets/images/Internal_medicine.png';

const specialties = [
	{
		name: 'Internal Medicine/Surgery',
		// color: 'bg-amber-100',
		image: internalImg,
		link: 'internal',
	},
	{
		name: 'Paediatrics',
		// color: 'bg-purple-100',
		image: paediatricsImg,
		link: 'paediatrics',
	},
	{
		name: 'Obstetrics and Gynaecology',
		// color: 'bg-teal-100',
		image: gynImg,
		link: 'gynaecology',
	},
	{
		name: 'Ear, Nose and Throat',
		// color: 'bg-orange-100',
		image: entImg,
		link: 'ent',
	},
	{
		name: 'Neonatology',
		// color: 'bg-pink-100',
		image: neonatologyImg,
		link: 'neonatology',
	},
	{
		name: 'Urology',
		// color: 'bg-blue-100',
		image: urologyImg,
		link: 'urology',
	},
	{
		name: 'Psychiatry',
		// color: 'bg-gray-100',
		image: psychiatryImg,
		link: 'psychiatry',
	},
	{
		name: 'Emergency Medicine',
		// color: 'bg-red-100',
		image: emergencyImg,
		link: 'emergency',
	},
	{
		name: 'Dermatology',
		// color: 'bg-yellow-100',
		image: dermatologyImg,
		link: 'dermatology',
	},
];

const Specialties = () => {
	return (
		<>
			{' '}
			<div className='grid grid-cols-3 gap-6 p-6'>
				{specialties.map((spec, index) => (
					<Link
						to={`/${spec.link}`}
						key={index}
						className={`bg-white ${spec.color}  rounded-2xl shadow-md flex flex-col items-center justify-center py-4  hover:shadow-xl hover:scale-105 transition-all duration-300 w-65`}>
						<img
							src={spec.image}
							alt={spec.name}
							className='w-20 h-16 object-contain '
						/>
						<p className='font-semibold text-gray-700 text-center'>
							{spec.name}
						</p>
					</Link>
				))}
			</div>
		</>
	);
};

export default Specialties;
