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

    return <main style={{padding:"2rem",textAlign:"center"}}>Completing Microsoft sign-in...</main>;
}
