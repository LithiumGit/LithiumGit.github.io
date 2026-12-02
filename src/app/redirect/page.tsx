"use client";

import { useEffect, useRef } from "react";
import { broadcastResponseToMainFrame } from "@azure/msal-browser/redirect-bridge";

export default function MicrosoftRedirectBridgePage(){
    const started=useRef(false);

    useEffect(()=>{
        if(started.current)
            return;
        started.current=true;
        broadcastResponseToMainFrame().catch(error=>{
            console.error("Could not return the Microsoft sign-in response to LithiumGit.",error);
        });
    },[]);

    return <main style={{
        position:"fixed",
        inset:0,
        display:"grid",
        placeItems:"center",
        margin:0,
        background:"var(--bg-color, #fff)",
        color:"var(--font-color, #282828)",
        font:"500 1rem/1.5 system-ui, sans-serif",
    }}>Completing Microsoft sign-in...</main>;
}
