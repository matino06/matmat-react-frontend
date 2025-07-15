import React, { useEffect } from "react";
import Turnstile from "react-turnstile";
import { useTurnstileToken } from "../../context/TurnstileContext";

function TurnstileWidget() {
    const { setToken, setTurnstileOpen, firstLoad, setFirstLoad } = useTurnstileToken();

    return (
        <Turnstile
            sitekey="0x4AAAAAABBBBZ3tdroBV8xr"
            size="invisible"
            onVerify={(token) => {
                setToken(token);
                setTurnstileOpen(false);
                setFirstLoad(false);
            }}
            onExpire={() => {
                setToken('');
                setTurnstileOpen(true);
            }}
        />
    );
}

export default TurnstileWidget;
