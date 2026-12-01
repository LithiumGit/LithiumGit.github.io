"use client";

import { useEffect, useRef, useState } from "react";
import { Routes } from "../../lib";

interface IEnvelope<T>{
    isSuccess?:boolean;
    data?:T;
    message?:string;
}

interface IAccountSession{
    token?:string;
    emailAddress?:string;
    fullName?:string;
}

const apiUrl=process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/,"") || "";

export default function DesktopSession(){
    const started=useRef(false);
    const [error,setError]=useState("");

    useEffect(()=>{
        if(started.current)
            return;
        started.current=true;

        const code=new URLSearchParams(window.location.hash.slice(1)).get("code") || "";
        window.history.replaceState(null,"",Routes.DesktopSession);
        if(!/^[A-Za-z0-9_-]{43}$/.test(code)){
            setError("This app sign-in link is invalid or expired. Return to LithiumGit and try again.");
            return;
        }

        void (async()=>{
            try{
                if(!apiUrl)
                    throw new Error("Sign in is not configured yet.");

                const response=await fetch(`${apiUrl}/Auth/browser-session-exchange`,{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({code}),
                    cache:"no-store",
                });
                const envelope=await response.json() as IEnvelope<IAccountSession>;
                const account=envelope.data;
                const token=account?.token;
                if(!response.ok || !envelope.isSuccess || !token)
                    throw new Error(envelope.message||"Could not sign in to the website.");

                window.sessionStorage.setItem("lithiumgit.accessToken",token);
                const email=account?.emailAddress;
                const fullName=account?.fullName;
                if(email) window.sessionStorage.setItem("lithiumgit.accountEmail",email);
                if(fullName) window.sessionStorage.setItem("lithiumgit.accountName",fullName);
                window.location.replace(Routes.Pricing);
            }
            catch(signInError){
                setError(signInError instanceof Error ? signInError.message : "Could not sign in to the website.");
            }
        })();
    },[]);

    if(error)
        return <p className="text-danger" role="alert">{error} <a href={Routes.SignIn}>Sign in</a></p>;
    return <p>Connecting your LithiumGit account to this browser...</p>;
}
