import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext)
    const location = useLocation();
    console.log(location);
    
    // console.log(user, user);
    if (loading) {
        return <div className="flex items-center justify-center min-h-screen w-full">
            <span className="loading loading-infinity loading-xl"></span>
        </div>
    }

    //if-> user return children
    if (user && user?.email) {
        return children;
    }
    // else navigate login
    return <Navigate state={location.pathname} to='/login'></Navigate>

    
};

export default PrivateRoute;