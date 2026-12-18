import { createMemoryRouter, RouterProvider } from 'react-router'

import { RootLayout } from './layouts/root-layout'
import { Home } from './routes/home'
import { SDKFeatures } from './routes/sdk-features'
import { Settings } from './routes/settings'
import { SignInPage } from './routes/sign-in'
import { SignUpPage } from './routes/sign-up'

// Clear the step that Clerk's components store in the URL hash
const clearClerkStep = () => {
	window.history.replaceState(
		null,
		'',
		window.location.pathname + window.location.search,
	)
	return null
}

const router = createMemoryRouter([
	{
		// Wraps the entire app in the root layout
		element: <RootLayout />,
		// Mounted where the <Outlet /> component is inside the root layout
		children: [
			{ path: '/', element: <Home /> },
			{
				path: '/sign-in',
				element: <SignInPage />,
				loader: clearClerkStep,
				// Keep the current step when the link for the open page is selected
				shouldRevalidate: () => false,
			},
			{
				path: '/sign-up',
				element: <SignUpPage />,
				loader: clearClerkStep,
				shouldRevalidate: () => false,
			},
			{
				path: '/settings',
				element: <Settings />,
				loader: clearClerkStep,
				shouldRevalidate: () => false,
			},
			{ path: '/sdk-features', element: <SDKFeatures /> },
		],
	},
])

export default function App() {
	return <RouterProvider router={router} />
}
