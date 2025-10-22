import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import AllApps from '../pages/AllApps/AllApps';
import AppDetails from '../pages/AppDetails/AppDetails';
import InstalledApps from '../pages/InstalledApps/InstalledApps';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import PrivateRoute from '../provider/PrivateRoute';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch('/appsData.json'),
        Component: Home,
      },
      {
        path: '/apps',
        loader: () => fetch("/appsData.json"),
        Component: AllApps
      },
      {
        path: '/installed',
        element: <PrivateRoute> <InstalledApps></InstalledApps> </PrivateRoute>,
        loader: () => fetch('/appsData.json'),
        // Component: InstalledApps
      },
      {
        path: '/appDetails/:id',
        element: <PrivateRoute> <AppDetails></AppDetails> </PrivateRoute>,
        // Component: AppDetails,
        loader: () => fetch('/appsData.json')
        
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      }
  
    ]
  },
]);