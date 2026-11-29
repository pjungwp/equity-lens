import { Navigate, type RouteObject } from 'react-router-dom'
import { Layout } from '../components/navigation/Layout'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

/**
 * Home and the app shell load immediately. Every other section is a separate
 * chunk fetched on first visit, which keeps the first load small on phones.
 */
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default })

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    HydrateFallback: () => null,
    children: [
      { index: true, element: <Home /> },
      { path: 'learn', lazy: page(() => import('../modules/learn/LectureList')) },
      { path: 'learn/:moduleId', lazy: page(() => import('../modules/learn/LecturePlayer')) },
      { path: 'learn/:moduleId/:screenId', lazy: page(() => import('../modules/learn/LecturePlayer')) },
      { path: 'assess', lazy: page(() => import('../modules/assess/AssessHome')) },
      { path: 'assess/quiz/:quizId', lazy: page(() => import('../modules/assess/QuizPlayer')) },
      // Apply is the four-pillar section on Home; the old toolkit page redirects there.
      { path: 'apply', element: <Navigate to={{ pathname: '/', hash: '#apply' }} replace /> },
      { path: 'apply/:areaId', lazy: page(() => import('../modules/apply/AreaPage')) },
      { path: 'apply/:areaId/:toolId', lazy: page(() => import('../modules/apply/AreaPage')) },
      { path: 'evidence', lazy: page(() => import('../pages/Evidence')) },
      { path: 'article', lazy: page(() => import('../pages/Article')) },
      { path: 'about', lazy: page(() => import('../pages/About')) },
      { path: 'settings', lazy: page(() => import('../pages/Settings')) },
      { path: '*', element: <NotFound /> },
    ],
  },
]
