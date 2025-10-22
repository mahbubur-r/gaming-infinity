import React from 'react';

const PrivateRoute = ({children}) => {
    const {user} = use()
    //if-> user return children
    return children;
    // else navigate login
};

export default PrivateRoute;