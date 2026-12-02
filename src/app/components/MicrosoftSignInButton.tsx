"use client";

import { useState } from "react";
import { getMicrosoftCredential } from "../auth/microsoftSignIn";

interface IProps{
    disabled?:boolean;
    onCredential:(credential:string)=>Promise<void>;
}

export function MicrosoftSignInButton({disabled=false,onCredential}:IProps){
    const [busy,setBusy]=useState(false);
    const [error,setError]=useState("");

    const signIn=async()=>{
        setBusy(true);
        setError("");
        try{
            const credential=await getMicrosoftCredential();
            await onCredential(credential);
        }
        catch(signInError){
            setError(signInError instanceof Error?signInError.message:"Microsoft sign-in failed.");
        }
        finally{
            setBusy(false);
        }
    };

    return <div className="microsoft-signin">
        <button className="microsoft-signin-button" type="button" disabled={disabled||busy} onClick={()=>{void signIn();}}>
            <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
                <path fill="#F25022" d="M1 1h10.5v10.5H1z" />
                <path fill="#7FBA00" d="M12.5 1H23v10.5H12.5z" />
                <path fill="#00A4EF" d="M1 12.5h10.5V23H1z" />
                <path fill="#FFB900" d="M12.5 12.5H23V23H12.5z" />
            </svg>
            <span>{busy?"Connecting to Microsoft...":"Continue with Microsoft"}</span>
        </button>
        {error&&<p className="google-signin-error" role="alert">{error}</p>}
    </div>;
}
