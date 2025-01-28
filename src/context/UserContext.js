import React, { createContext, useState, useContext, useEffect } from 'react';

import { onAuthStateChanged } from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase-config';
import { signInWithPopup, signOut } from 'firebase/auth';
import apiClient from './apiClient';

const UserContext = createContext(null);

export const useUser = () => {
    return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [popUp, setPopUp] = useState(false);

    useEffect(() => {
        const unlisten = onAuthStateChanged(auth, (user) => {
            if (user) {
                console.log(user.getIdToken());
                setUser(user);
            } else {
                setUser(null);
            }
        });

        return () => unlisten();
    }, []);

    // Function to handle Google login
    const handleGoogleLogin = async () => {
        try {
            if (user) {
                await signOut(auth);
            } else {
                setLoading(true);

                const result = await signInWithPopup(auth, googleProvider);
                const user = result.user;

                // Check that Account already exists
                const accountExistsResponse = await apiClient
                    .get(`/account/exists?email=${user.email}`);

                // If Account does not exist create it
                if (accountExistsResponse.data == "Account does not exist") {
                    await apiClient.post("/account/create", {
                        email: user.email,
                        name: user.displayName,
                    });
                }
            }
        } catch (error) {
            const action = user ? 'odjave' : 'prijave';
            setError(`Dogodila se greška tijekom ${action}. Molimo pokušajte ponovno.`);
            setPopUp(true);
        } finally {
            setLoading(false);
        }
    };

    // Close the Error popUp
    const handleClose = (event, reason) => {
        if (reason === 'clickaway') return;
        setPopUp(false);
    };

    return (
        <UserContext.Provider value={{ user, handleGoogleLogin, loading, popUp, error, handleClose }}>
            {children}
        </UserContext.Provider>
    );
};
