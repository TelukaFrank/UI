import React from 'react';
import {
	Route,
	createBrowserRouter,
	RouterProvider,
	createRoutesFromElements,
} from 'react-router-dom';
import Home from './Pages/Home';
import Layout1 from './components/Layout1';
import Diagnotics from './Pages/Diagnotics';
import TreatmentPlan from './Pages/TreatmentPlan';
import Tools from './Pages/Tools';
import DifferentialDig from './Pages/DifferentialDig';
import SummariseCase from './Pages/SummariseCase';
import Notification from './Pages/Notification';
import Settings from './Pages/Settings';
import Specialty from './Pages/Specialty';

const router = createBrowserRouter(
	createRoutesFromElements(
		<>
			<Route path='/' element={<Layout1 />}>
				<Route index element={<Diagnotics />} />
				<Route path='home' element={<Home />} />
				<Route path='treatmentplan' element={<TreatmentPlan />} />
				<Route path='tools' element={<Tools />} />
				<Route path='differentialdig' element={<DifferentialDig />} />
				<Route path='summarisecase' element={<SummariseCase />} />

				{/* <Route path='notification' element={<Notification />} /> */}
				<Route path='settings' element={<Settings />} />
			</Route>

			<Route path='notification' element={<Notification />} />
			<Route path='/:specialty' element={<Specialty />} />

			<Route path='settings' element={<Settings />} />
		</>
	)
);

const App = () => {
	return (
		<>
			<RouterProvider router={router} />
		</>
	);
};

export default App;
