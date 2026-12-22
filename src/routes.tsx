import { createBrowserRouter } from 'react-router'
import App from './App.tsx'
import { Homepage } from './features/home/pages/Homepage.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [{ index: true, element: <Homepage /> }],
  },
])
