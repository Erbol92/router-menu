import { createBrowserRouter } from 'react-router'
import { MainTemplate } from './components/layout/MainTemplate'
import { HomeRoute } from './components/pages/Home'
import { DriftRoute } from './components/pages/Drift'
import { TimeAttackRoute } from './components/pages/TimeAttack'
import { ForzaRoute } from './components/pages/Forza'

import * as R from './routes'

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainTemplate/>,
        children: [
            {
                path:R.HOME_ROUTE,
                element: <HomeRoute/>
            },
            {
                path:R.DRIFT_ROUTE,
                element: <DriftRoute/>
            },
            {
                path:R.FORZA_ROUTE,
                element: <ForzaRoute/>
            },
            {
                path:R.TIME_ATTACK_ROUTE,
                element: <TimeAttackRoute/>
            },
            
        ]
    }
])