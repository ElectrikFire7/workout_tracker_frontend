import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './utils/ProtectedRoute';
import LoginRegisterPage from './pages/LoginRegisterPage';
import UserHomePage from './pages/UserHomePage';
import SessionPage from './pages/SessionPage';
import ExercisePage from './pages/ExercisePage';

function App() {
	return (
		<Router>
			<Routes>
				<Route path='/login' element={<LoginRegisterPage />} />
				<Route
					path='/'
					element={
						<ProtectedRoute>
							<UserHomePage />
						</ProtectedRoute>
					}
				/>
				<Route
					path='/session/:sessionId'
					element={
						<ProtectedRoute>
							<SessionPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path='/session/:sessionId/exercise/:exerciseId'
					element={
						<ProtectedRoute>
							<ExercisePage />
						</ProtectedRoute>
					}
				/>
				<Route path='*' element={<Navigate to='/' replace />} />
			</Routes>
		</Router>
	);
}

export default App;
