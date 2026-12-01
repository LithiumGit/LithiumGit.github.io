"use client";

import { useEffect, useRef, useState } from "react";

interface IGoogleCredentialResponse{
    credential?:string;
}

interface IGoogleIdentityApi{
    initialize(options:{client_id:string;callback:(response:IGoogleCredentialResponse)=>void}):void;
    renderButton(parent:HTMLElement,options:{theme:"outline"|"filled_black";size:"medium";shape:"rectangular";text:"continue_with";width:number}):void;
}

declare global{
    interface Window{
        google?:{accounts:{id:IGoogleIdentityApi}};
    }
}

const googleClientId=process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim()||"";
const googleScriptUrl="https://accounts.google.com/gsi/client";
let googleScriptPromise:Promise<void>|undefined;

function loadGoogleIdentity():Promise<void>{
    if(window.google?.accounts.id)
        return Promise.resolve();
    if(googleScriptPromise)
        return googleScriptPromise;

    googleScriptPromise=new Promise<void>((resolve,reject)=>{
        let script=document.querySelector<HTMLScriptElement>(`script[src="${googleScriptUrl}"]`);
        if(!script){
            script=document.createElement("script");
            script.src=googleScriptUrl;
            script.async=true;
            script.defer=true;
            document.head.appendChild(script);
        }
        script.addEventListener("load",()=>resolve(),{once:true});
        script.addEventListener("error",()=>reject(new Error("Google sign-in could not be loaded.")),{once:true});
    }).catch(error=>{
        googleScriptPromise=undefined;
        throw error;
    });

    return googleScriptPromise;
}

function getButtonTheme():"outline"|"filled_black"{
    return document.documentElement.getAttribute("data-theme")==="dark" ? "filled_black" : "outline";
}

interface IProps{
    disabled?:boolean;
    onCredential:(credential:string)=>void;
}

export function GoogleSignInButton({disabled=false,onCredential}:IProps){
    const containerRef=useRef<HTMLDivElement>(null);
    const onCredentialRef=useRef(onCredential);
    const [loadError,setLoadError]=useState("");
    onCredentialRef.current=onCredential;

    useEffect(()=>{
        let cancelled=false;
        let themeObserver:MutationObserver|undefined;
        if(!googleClientId){
            setLoadError("Google sign-in is not configured.");
            return ()=>{cancelled=true};
        }

        loadGoogleIdentity().then(()=>{
            if(cancelled||!containerRef.current||!window.google)
                return;
            window.google.accounts.id.initialize({
                client_id:googleClientId,
                callback:response=>{
                    if(response.credential)
                        onCredentialRef.current(response.credential);
                },
            });
            const renderGoogleButton=()=>{
                if(!containerRef.current||!window.google)
                    return;
                containerRef.current.replaceChildren();
                window.google.accounts.id.renderButton(containerRef.current,{
                    theme:getButtonTheme(),
                    size:"medium",
                    shape:"rectangular",
                    text:"continue_with",
                    width:320,
                });
            };
            renderGoogleButton();
            themeObserver=new MutationObserver(renderGoogleButton);
            themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
        }).catch(error=>{
            if(!cancelled)
                setLoadError(error instanceof Error?error.message:"Google sign-in could not be loaded.");
        });

        return ()=>{
            cancelled=true;
            themeObserver?.disconnect();
        };
    },[]);

    return <div className={`google-signin${disabled?" is-disabled":""}`}>
        <div ref={containerRef} aria-label="Continue with Google" />
        {loadError&&<p className="google-signin-error" role="status">{loadError}</p>}
        {disabled&&<div className="google-signin-disabled-overlay" aria-hidden="true" />}
    </div>;
}
