import type { RouteObject } from 'react-router-dom'
import { Layout } from '../components/navigation/Layout'
import About from '../pages/About'
import ApplyHub from '../modules/apply/ApplyHub'
import AreaPage from '../modules/apply/AreaPage'
import AssessHome from '../modules/assess/AssessHome'
import QuizPlayer from '../modules/assess/QuizPlayer'
import Evidence from '../pages/Evidence'
import Home from '../pages/Home'
import LectureList from '../modules/learn/LectureList'
import LecturePlayer from '../modules/learn/LecturePlayer'
import NotFound from '../pages/NotFound'
import Settings from '../pages/Settings'

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'learn', element: <LectureList /> },
      { path: 'learn/:moduleId', element: <LecturePlayer /> },
      { path: 'learn/:moduleId/:screenId', element: <LecturePlayer /> },
      { path: 'assess', element: <AssessHome /> },
      { path: 'assess/quiz/:quizId', element: <QuizPlayer /> },
      { path: 'apply', element: <ApplyHub /> },
      { path: 'apply/:areaId', element: <AreaPage /> },
      { path: 'apply/:areaId/:toolId', element: <AreaPage /> },
      { path: 'evidence', element: <Evidence /> },
      { path: 'about', element: <About /> },
      { path: 'settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
