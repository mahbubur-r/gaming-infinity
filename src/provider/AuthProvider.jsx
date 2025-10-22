import React, { createContext, useEffect, useState } from 'react';
import { app } from '../firebase/firebase.config';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

export const AuthContext = createContext();

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

const AuthProvider = ({children}) => {
        const [user, setUser]= useState(null);
        const[loading, setLoading] = useState(true);
        // console.log(user, loading);
        

        const createUser = (email, password)=>{
            setLoading(true);
            return createUserWithEmailAndPassword(auth, email, password)
        }
        const loginUser = (email, password)=>{
            setLoading(true)
            return signInWithEmailAndPassword(auth, email, password)
        }

        const logout = ()=>{
            return signOut(auth);
        }
        useEffect(()=>{
            const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
                setUser(currentUser);
                setLoading(false)

            })
            return ()=>{
                unsubscribe();

            }
        },[])
        const authData = {
            user,
            setUser,
            createUser,
            logout, 
            loginUser,
            loading,
            setLoading,
        }
    return <AuthContext value={authData}>{children}</AuthContext> ;

};

export default AuthProvider;