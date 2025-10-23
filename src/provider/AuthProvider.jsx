import React, { createContext, useEffect, useState } from 'react';
import { app } from '../firebase/firebase.config';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";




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
        const updateUser = (updateData)=>{
            return updateProfile(auth.currentUser, updateData);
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
            updateUser,
        }
    return <AuthContext value={authData}>{children}</AuthContext> ;

};

export default AuthProvider;