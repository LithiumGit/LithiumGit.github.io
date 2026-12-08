"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Distributions, Routes } from "../../lib";
import { FiCheck, FiChevronDown } from "react-icons/fi";

interface IApiEnvelope<T> { isSuccess?: boolean; data?: T; message?: string; }
interface ICheckoutResult { checkoutUrl?: string; }
const apiUrl = process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/, "") || "";
const tokenKey = "lithiumgit.accessToken";
const emailKey = "lithiumgit.accountEmail";
const paddleClientToken = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || "";
const paddleEnvironment = process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT || "sandbox";

function PaddleJsScript({ onReady }: { onReady: () => void }) {
    const initializePaddle = () => {
        if (!paddleClientToken || !window.Paddle)
            return;

        if (window.lithiumGitPaddleInitializedToken !== paddleClientToken) {
            if (paddleEnvironment.toLowerCase() === "sandbox")
                window.Paddle.Environment.set("sandbox");

            window.Paddle.Initialize({ token: paddleClientToken });
            window.lithiumGitPaddleInitializedToken = paddleClientToken;
        }
        onReady();
    };

    return paddleClientToken
        ? <Script src="https://cdn.paddle.com/paddle/v2/paddle.js" strategy="afterInteractive" onReady={initializePaddle} />
        : null;
}

function isWindowsPlatform(){
    const navigatorWithHints = navigator as Navigator & { userAgentData?: { platform?: string } };
    const platform = navigatorWithHints.userAgentData?.platform || navigator.platform || navigator.userAgent;
    return /win/i.test(platform);
}

export default function PaddleCheckout() {
    const [token, setToken] = useState<string | null>(null);
    const [email, setEmail] = useState("");
    const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");
    const [periodMenuOpen,setPeriodMenuOpen]=useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [appLaunchFailed, setAppLaunchFailed] = useState(false);
    const [paddleReady, setPaddleReady] = useState(false);
    const periodMenuRef=useRef<HTMLDivElement>(null);

    useEffect(()=>{
        if(!periodMenuOpen) return;
        const closeOnOutsideClick=(event:PointerEvent)=>{
            if(!periodMenuRef.current?.contains(event.target as Node)) setPeriodMenuOpen(false);
        };
        const closeOnEscape=(event:KeyboardEvent)=>{
            if(event.key==="Escape") setPeriodMenuOpen(false);
        };
        window.addEventListener("pointerdown",closeOnOutsideClick);
        window.addEventListener("keydown",closeOnEscape);
        return ()=>{
            window.removeEventListener("pointerdown",closeOnOutsideClick);
            window.removeEventListener("keydown",closeOnEscape);
        };
    },[periodMenuOpen]);

    useEffect(() => {
        setToken(sessionStorage.getItem(tokenKey) || "");
        setEmail(sessionStorage.getItem(emailKey) || "");
    }, []);

    const signOut = () => {
        sessionStorage.removeItem(tokenKey);
        sessionStorage.removeItem(emailKey);
        setToken("");
        setEmail("");
    };

    const purchase = async (event: FormEvent) => {
        event.preventDefault(); setError(""); setBusy(true);
        try {
            if (isWindowsPlatform()) {
                setAppLaunchFailed(false);
                window.location.href = `lithiumgit://store/checkout?period=${encodeURIComponent(period)}`;
                window.setTimeout(() => {
                    if (document.hasFocus()) setAppLaunchFailed(true);
                    setBusy(false);
                }, 1800);
                return;
            }
            if (!paddleClientToken)
                throw new Error("Paddle checkout is not configured. Set the site's Sandbox client-side token and redeploy it.");
            if (!paddleReady || !window.Paddle)
                throw new Error("Secure checkout is still loading. Please try again in a moment.");
            if (!apiUrl) throw new Error("Online checkout is not configured yet.");
            const checkoutResponse = await fetch(`${apiUrl}/Subscription/checkout`, {
                method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({ period }),
            });
            if (checkoutResponse.status === 401) {
                signOut();
                throw new Error("Your session has expired. Sign in again to continue.");
            }
            const checkoutEnvelope = await checkoutResponse.json() as IApiEnvelope<ICheckoutResult>;
            const checkout = checkoutEnvelope.data;
            const checkoutUrl = checkout?.checkoutUrl;
            if (!checkoutResponse.ok || !checkoutEnvelope.isSuccess || !checkoutUrl)
                throw new Error(checkoutEnvelope.message || "Checkout could not be started. Please try again.");
            const transactionId = new URL(checkoutUrl).searchParams.get("_ptxn");
            if (!transactionId)
                throw new Error("Paddle did not return a valid checkout transaction.");
            window.Paddle.Checkout.open({
                transactionId,
                ...(email ? { customer: { email } } : {}),
                settings: { successUrl: new URL(Routes.CheckoutSuccess, window.location.origin).toString() }
            });
            setBusy(false);
        } catch (purchaseError) {
            setError(purchaseError instanceof Error ? purchaseError.message : "Could not continue to checkout.");
            setBusy(false);
        }
    };

    if (token === null) return <PaddleJsScript onReady={() => setPaddleReady(true)} />;

    const errorMessage = error && <p className="text-danger" role="alert">{error}</p>;

    if (!token) return <>
        <PaddleJsScript onReady={() => setPaddleReady(true)} />
        <div className="pricing-web-checkout">
        <p>Sign in to your LithiumGit account to continue. New to LithiumGit? Create a free account first. We&apos;ll email you a link to confirm it.</p>
        {errorMessage}
        <a className="pricing-button pricing-button-primary" href={`${Routes.SignIn}?returnTo=${encodeURIComponent(Routes.Checkout)}`}>Sign in</a>
        <a className="pricing-button pricing-button-secondary" href={`${Routes.SignUp}?returnTo=${encodeURIComponent(Routes.Checkout)}`}>Create an account</a>
        </div>
    </>;

    return <>
        <PaddleJsScript onReady={() => setPaddleReady(true)} />
        <form className="pricing-web-checkout" onSubmit={purchase}>
        {email && <p>Signed in as <strong>{email}</strong>. <a href={Routes.Checkout} onClick={e => { e.preventDefault(); signOut(); }}>Sign out</a></p>}
        <label id="checkout-period-label" htmlFor="checkout-period">Billing period</label>
        <div className="checkout-period-dropdown" ref={periodMenuRef}>
            <button id="checkout-period" type="button" className="checkout-period-trigger"
                aria-haspopup="listbox" aria-expanded={periodMenuOpen} aria-labelledby="checkout-period-label checkout-period"
                onClick={()=>setPeriodMenuOpen(open=>!open)}>
                <span>{period==="yearly"?"Yearly — US$24.99":"Monthly — US$2.99"}</span>
                <FiChevronDown aria-hidden="true" />
            </button>
            {periodMenuOpen&&<div className="checkout-period-options" role="listbox" aria-labelledby="checkout-period-label">
                <button type="button" role="option" aria-selected={period==="yearly"}
                    className={`checkout-period-option${period==="yearly"?" is-selected":""}`}
                    onClick={()=>{setPeriod("yearly");setPeriodMenuOpen(false);}}>
                    <span>Yearly — US$24.99</span>{period==="yearly"&&<FiCheck aria-hidden="true" />}
                </button>
                <button type="button" role="option" aria-selected={period==="monthly"}
                    className={`checkout-period-option${period==="monthly"?" is-selected":""}`}
                    onClick={()=>{setPeriod("monthly");setPeriodMenuOpen(false);}}>
                    <span>Monthly — US$2.99</span>{period==="monthly"&&<FiCheck aria-hidden="true" />}
                </button>
            </div>}
        </div>
        {errorMessage}
        {appLaunchFailed && <p role="status">LithiumGit did not open? <a href={Distributions.MsStoreLink} target="_blank" rel="noreferrer">Install LithiumGit from Microsoft Store</a>, then return here to continue.</p>}
        <button className="pricing-button pricing-button-primary" type="submit" disabled={busy}>{busy ? (isWindowsPlatform() ? "Opening LithiumGit…" : "Preparing secure checkout…") : "Continue to payment"}</button>
        </form>
    </>;
}
