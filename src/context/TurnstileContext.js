import { createContext, useContext, useState, useEffect, useRef } from "react";
import apiClient, { setTurnstileTokenGetter } from './apiClient';
import TurnstileWidget from '../components/turnstileWidget/TurnstileWidget';
import { Backdrop } from "@mui/material"

const TurnstileContext = createContext();

export function TurnstileProvider({ children }) {
    const [token, setToken] = useState("");
    const [isTurnstileOpen, setTurnstileOpen] = useState(false);
    const [firstLoad, setFirstLoad] = useState(true);  // Dodajemo firstLoad state
    const tokenRef = useRef(token);

    useEffect(() => {
        if (firstLoad) {
            setToken('');
            setTurnstileOpen(true);
        }
    }, []);

    useEffect(() => {
        tokenRef.current = token;
    }, [token]);

    useEffect(() => {
        if (token) {
            const refreshTimeout = setTimeout(() => {
                setToken('');
                setTurnstileOpen(true);
            }, 4 * 60 * 1000);

            return () => clearTimeout(refreshTimeout);
        }
    }, [token]);

    useEffect(() => {
        setTurnstileTokenGetter(() => {
            const currentToken = tokenRef.current;
            tokenRef.current = '';
            setTurnstileOpen(true);
            return currentToken;
        });
    }, []);

    return (
        <TurnstileContext.Provider value={{ token, setToken, isTurnstileOpen, setTurnstileOpen, firstLoad, setFirstLoad }}>
            {children}
            {isTurnstileOpen && (
                <TurnstileWidget />
            )}
        </TurnstileContext.Provider>
    );
}

export function useTurnstileToken() {
    return useContext(TurnstileContext);
}
