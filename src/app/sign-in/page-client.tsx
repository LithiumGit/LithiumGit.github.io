"use client";

import { FormEvent, useEffect, useState } from "react";
import { Constants, Routes } from "../../lib";
import { GoogleSignInButton } from "../components/GoogleSignInButton";
import { MicrosoftSignInButton } from "../components/MicrosoftSignInButton";
import { createDesktopBrowserCallback, signInWithGoogle } from "../auth/googleSignIn";
import { signInWithMicrosoft } from "../auth/microsoftSignIn";
import "../styles/pricing.scss";

interface IEnvelope<T> { isSuccess?: boolean; data?: T; message?: string; }
interface ILogin { token?: string; emailAddress?: string; fullName?:string; }
const apiUrl = process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/, "") || "";

export default function SignInForm() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [desktopHandoffUrl, setDesktopHandoffUrl] = useState("");
    const [returnTo, setReturnTo] = useState(Routes.Pricing);
    const [desktopParams, setDesktopParams] = useState<{state:string;challenge:string;callbackScheme:"lithiumgit"|"lithiumgit-dev"}|null>(null);

    const googleSignIn = async(credential:string)=>{
        setBusy(true);
        setError("");
        try{
            const account=await signInWithGoogle(credential);
            if(desktopParams){
                const callbackUrl=await createDesktopBrowserCallback(account.token,desktopParams);
                setDesktopHandoffUrl(callbackUrl);
                setBusy(false);
                window.location.assign(callbackUrl);
                return;
            }
            window.location.assign(returnTo);
        }
        catch(signInError){
            setError(signInError instanceof Error?signInError.message:"Google sign-in failed.");
            setBusy(false);
        }
    };

    const microsoftSignIn=async(credential:string)=>{
        setBusy(true);
        setError("");
        try{
            const account=await signInWithMicrosoft(credential);
            if(desktopParams){
                const callbackUrl=await createDesktopBrowserCallback(account.token,desktopParams);
                setDesktopHandoffUrl(callbackUrl);
                setBusy(false);
                window.location.assign(callbackUrl);
                return;
            }
            window.location.assign(returnTo);
        }
        catch(signInError){
            setError(signInError instanceof Error?signInError.message:"Microsoft sign-in failed.");
            setBusy(false);
        }
    };

    useEffect(() => {
        const params=new URLSearchParams(window.location.search);
        const requested = params.get("returnTo");
        if (requested?.startsWith("/") && !requested.startsWith("//")) setReturnTo(requested);
        if(params.get("desktop")==="1"){
            const state=params.get("state")||"";
            const challenge=params.get("code_challenge")||"";
            const callbackScheme=params.get("callback_scheme")||"lithiumgit";
            if(/^[A-Za-z0-9_-]{43}$/.test(state) && /^[A-Za-z0-9_-]{43}$/.test(challenge)
                && (callbackScheme === "lithiumgit" || callbackScheme === "lithiumgit-dev"))
                setDesktopParams({state,challenge,callbackScheme});
            else setError("The desktop sign-in request is invalid. Return to LithiumGit and try again.");
        }
    }, []);

    const signIn = async (event: FormEvent) => {
        event.preventDefault(); setBusy(true); setError("");
        try {
            if (!apiUrl) throw new Error("Sign in is not configured yet.");
            const resumePath=desktopParams
                ? `${Routes.SignIn}?desktop=1&state=${encodeURIComponent(desktopParams.state)}&code_challenge=${encodeURIComponent(desktopParams.challenge)}&callback_scheme=${encodeURIComponent(desktopParams.callbackScheme)}`
                : returnTo;
            const response = await fetch(`${apiUrl}/Auth`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userName, password, returnTo:resumePath }) });
            const envelope = await response.json() as IEnvelope<ILogin>;
            const account = envelope.data;
            const token = account?.token;
            if (!response.ok || !envelope.isSuccess || !token) throw new Error(envelope.message || "Sign in failed.");
            sessionStorage.setItem("lithiumgit.accessToken", token);
            const email = account?.emailAddress;
            if (email) sessionStorage.setItem("lithiumgit.accountEmail", email);
            const fullName=account?.fullName;
            if(fullName) sessionStorage.setItem("lithiumgit.accountName",fullName);
            if(desktopParams){
                const codeResponse=await fetch(`${apiUrl}/Auth/desktop-code`,{
                    method:"POST",
                    headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                    body:JSON.stringify({codeChallenge:desktopParams.challenge}),
                });
                const codeEnvelope=await codeResponse.json() as IEnvelope<{code?:string}>;
                const codeData=codeEnvelope.data;
                const code=codeData?.code;
                if(!codeResponse.ok || !codeEnvelope.isSuccess || !code)
                    throw new Error(codeEnvelope.message||"Could not complete desktop sign-in.");
                const callbackUrl=`${desktopParams.callbackScheme}://auth/callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(desktopParams.state)}`;
                setDesktopHandoffUrl(callbackUrl);
                setBusy(false);
                window.location.assign(callbackUrl);
                return;
            }
            window.location.assign(returnTo);
        } catch (signInError) {
            setError(signInError instanceof Error ? signInError.message : "Sign in failed."); setBusy(false);
        }
    };

    if(desktopHandoffUrl){
        return <main className="pricing-page signin-page" style={{ minHeight: `calc(100vh - ${Constants.navHeight} - ${Constants.footerHeight})` }}>
            <section className="signin-card">
                <span className="pricing-eyebrow">LithiumGit account</span>
                <h1>Sign-in complete</h1>
                <p>Return to LithiumGit to continue. If the app didn’t open, use the button below.</p>
                <a className="pricing-button pricing-button-primary" href={desktopHandoffUrl}>Open LithiumGit</a>
            </section>
        </main>;
    }

    return <main className="pricing-page signin-page" style={{ minHeight: `calc(100vh - ${Constants.navHeight} - ${Constants.footerHeight})` }}>
        <section className="signin-card">
            <span className="pricing-eyebrow">LithiumGit account</span><h1>Sign in</h1>
            <p>Sign in to manage your subscription and use Premium features.</p>
            <form className="pricing-web-checkout" onSubmit={signIn}>
                <label htmlFor="signin-email">Email</label><input id="signin-email" type="email" autoComplete="email" value={userName} onChange={e => setUserName(e.target.value)} required />
                <label htmlFor="signin-password">Password</label><input id="signin-password" type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />
                {error && <p className="text-danger" role="alert">{error}</p>}
                <button className="pricing-button pricing-button-primary" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
            </form>
            <div className="google-signin-divider"><span>or</span></div>
            <GoogleSignInButton disabled={busy} onCredential={credential=>{void googleSignIn(credential);}} />
            <MicrosoftSignInButton disabled={busy} onCredential={microsoftSignIn} />
            <p className="signin-pricing-link"><a href={Routes.ForgotPassword}>Forgot your password?</a></p>
            <p className="signin-pricing-link">New to LithiumGit? <a href={`${Routes.SignUp}?returnTo=${encodeURIComponent(desktopParams ? `${Routes.SignIn}?desktop=1&state=${desktopParams.state}&code_challenge=${desktopParams.challenge}&callback_scheme=${desktopParams.callbackScheme}` : returnTo)}`}>Create an account</a></p>
        </section>
    </main>;
}


