import type { RouteObject } from 'react-router-dom'
import { Layout } from '../components/navigation/Layout'
import About from '../pages/About'
import Apply from '../pages/Apply'
import Assess from '../pages/Assess'
import Evidence from '../pages/Evidence'
import Home from '../pages/Home'
import Learn from '../pages/Learn'
import NotFound from '../pages/NotFound'
import Settings from '../pages/Settings'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'learn', element: <Learn /> },
      { path: 'assess', element: <Assess /> },
      { path: 'apply', element: <Apply /> },
      { path: 'evidence', element: <Evidence /> },
      { path: 'about', element: <About /> },
      { path: 'settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
