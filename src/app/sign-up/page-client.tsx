"use client";

import { FormEvent, useEffect, useState } from "react";
import { Constants, Routes } from "../../lib";
import { GoogleSignInButton } from "../components/GoogleSignInButton";
import { MicrosoftSignInButton } from "../components/MicrosoftSignInButton";
import { createDesktopBrowserCallback, getDesktopBrowserAuth, signInWithGoogle } from "../auth/googleSignIn";
import { signInWithMicrosoft } from "../auth/microsoftSignIn";
import "../styles/pricing.scss";

interface IEnvelope<T> { isSuccess?: boolean; data?: T; message?: string; }
interface IAccount { emailAddress?: string; }
const apiUrl = process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/, "") || "";

export default function SignUpForm() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [sentTo, setSentTo] = useState("");
    const [returnTo, setReturnTo] = useState(Routes.Pricing);
    const [desktopHandoffUrl,setDesktopHandoffUrl]=useState("");

    const googleSignUp=async(credential:string)=>{
        setBusy(true);
        setError("");
        try{
            const account=await signInWithGoogle(credential);
            const desktopAuth=getDesktopBrowserAuth(returnTo);
            if(desktopAuth){
                const callbackUrl=await createDesktopBrowserCallback(account.token,desktopAuth);
                setDesktopHandoffUrl(callbackUrl);
                setBusy(false);
                window.location.assign(callbackUrl);
                return;
            }
            window.location.assign(returnTo);
        }
        catch(signUpError){
            setError(signUpError instanceof Error?signUpError.message:"Google sign-up failed.");
            setBusy(false);
        }
    };

    const microsoftSignUp=async(credential:string)=>{
        setBusy(true);
        setError("");
        try{
            const account=await signInWithMicrosoft(credential);
            const desktopAuth=getDesktopBrowserAuth(returnTo);
            if(desktopAuth){
                const callbackUrl=await createDesktopBrowserCallback(account.token,desktopAuth);
                setDesktopHandoffUrl(callbackUrl);
                setBusy(false);
                window.location.assign(callbackUrl);
                return;
            }
            window.location.assign(returnTo);
        }
        catch(signUpError){
            setError(signUpError instanceof Error?signUpError.message:"Microsoft sign-up failed.");
            setBusy(false);
        }
    };

    useEffect(() => {
        const requested = new URLSearchParams(window.location.search).get("returnTo");
        if (requested?.startsWith("/") && !requested.startsWith("//")) setReturnTo(requested);
    }, []);

    const signUp = async (event: FormEvent) => {
        event.preventDefault(); setError("");
        if (password !== confirmPassword) { setError("Passwords do not match."); return; }
        setBusy(true);
        try {
            if (!apiUrl) throw new Error("Account creation is not configured yet.");
            const response = await fetch(`${apiUrl}/Auth/register`, {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ fullName, email, password, returnTo }),
            });
            const envelope = await response.json() as IEnvelope<IAccount>;
            const account = envelope.data;
            if (!response.ok || !envelope.isSuccess)
                throw new Error(envelope.message || "Could not create your account.");
            setSentTo(account?.emailAddress || email);
            setBusy(false);
        } catch (signUpError) {
            setError(signUpError instanceof Error ? signUpError.message : "Could not create your account."); setBusy(false);
        }
    };

    const signInLink = returnTo.startsWith(`${Routes.SignIn}?desktop=1&`)
        ? returnTo
        : `${Routes.SignIn}?returnTo=${encodeURIComponent(returnTo)}`;

    if (sentTo) return <main className="pricing-page signin-page" style={{ minHeight: `calc(100vh - ${Constants.navHeight} - ${Constants.footerHeight})` }}>
        <section className="signin-card">
            <span className="pricing-eyebrow">LithiumGit account</span><h1>Check your email</h1>
            <p>We sent a confirmation link to <strong>{sentTo}</strong>. Confirm your email to sign in.</p>
            <a className="pricing-button pricing-button-primary" href={signInLink}>Go to sign in</a>
        </section>
    </main>;

    if(desktopHandoffUrl) return <main className="pricing-page signin-page" style={{ minHeight: `calc(100vh - ${Constants.navHeight} - ${Constants.footerHeight})` }}>
        <section className="signin-card">
            <span className="pricing-eyebrow">LithiumGit account</span><h1>Sign-in complete</h1>
            <p>Return to LithiumGit to continue. If the app didn’t open, use the button below.</p>
            <a className="pricing-button pricing-button-primary" href={desktopHandoffUrl}>Open LithiumGit</a>
        </section>
    </main>;

    return <main className="pricing-page signin-page" style={{ minHeight: `calc(100vh - ${Constants.navHeight} - ${Constants.footerHeight})` }}>
        <section className="signin-card">
            <span className="pricing-eyebrow">LithiumGit account</span><h1>Create your account</h1>
            <p>Create a free account to subscribe and access Premium features.</p>
            <form className="pricing-web-checkout" onSubmit={signUp}>
                <label htmlFor="signup-fullname">Full name</label><input id="signup-fullname" autoComplete="name" value={fullName} onChange={e => setFullName(e.target.value)} minLength={2} maxLength={100} required />
                <label htmlFor="signup-email">Email</label><input id="signup-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={256} required />
                <label htmlFor="signup-password">Password</label><input id="signup-password" type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} minLength={4} maxLength={100} required />
                <label htmlFor="signup-confirm-password">Confirm password</label><input id="signup-confirm-password" type="password" autoComplete="new-password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} minLength={4} maxLength={100} required />
                {error && <p className="text-danger" role="alert">{error}</p>}
                <button className="pricing-button pricing-button-primary" type="submit" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
            </form>
            <div className="google-signin-divider"><span>or</span></div>
            <GoogleSignInButton disabled={busy} onCredential={credential=>{void googleSignUp(credential);}} />
            <MicrosoftSignInButton disabled={busy} onCredential={microsoftSignUp} />
            <p className="signin-pricing-link">Already have an account? <a href={signInLink}>Sign in</a></p>
        </section>
    </main>;
}
