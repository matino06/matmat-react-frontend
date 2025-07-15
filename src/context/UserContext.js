import React, { createContext, useState, useContext, useEffect } from 'react';

import { onAuthStateChanged } from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase-config';
import { signInWithPopup, signOut } from 'firebase/auth';
import apiClient from './apiClient';
import { useTurnstileToken } from "../context/TurnstileContext";

const UserContext = createContext(null);

export const useUser = () => {
    return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [popUp, setPopUp] = useState(false);
    const { token, setToken, isTurnstileOpen, setTurnstileOpen, firstLoad } = useTurnstileToken();

    useEffect(() => {
        if (!firstLoad) {
            setLoading(false);
        }
    }, [firstLoad]);

    useEffect(() => {
        const unlisten = onAuthStateChanged(auth, async (user) => {
            if (user) {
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
            if (!token) {
                setTurnstileOpen(true);
                return;
            }

            if (user) {
                await signOut(auth);
                setUser(null);
            } else {
                setLoading(true);

                await signInWithPopup(auth, googleProvider);

                // Check that Account already exists
                const accountExistsResponse = await apiClient
                    .get(`/account/exists`);

                // If Account does not exist create it
                if (accountExistsResponse.data == "Account does not exist") {
                    await apiClient.post("/account/create");
                }
            }
        } catch (error) {
            const action = user ? 'odjave' : 'prijave';

            await signOut(auth);
            setUser(null);

            setError(`Dogodila se greška tijekom ${action}. Molimo pokušajte ponovno.`);
            setPopUp(true);
        } finally {
            setLoading(false);
        }
    };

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
