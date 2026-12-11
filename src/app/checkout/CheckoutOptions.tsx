"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Distributions, Routes } from "../../lib";
import { FiCheck, FiChevronDown } from "react-icons/fi";

type BillingPeriod = "monthly" | "yearly";
interface IEnvelope<T>{isSuccess?:boolean;data?:T;message?:string;}
interface ICheckout{checkoutUrl?:string;}

const apiUrl=process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/,"")||"";

function isWindowsPlatform() {
    const navigatorWithHints = navigator as Navigator & { userAgentData?: { platform?: string } };
    const platform = navigatorWithHints.userAgentData?.platform || navigator.platform || navigator.userAgent;
    return /win/i.test(platform);
}

export default function CheckoutOptions() {
    const [platform, setPlatform] = useState<"windows" | "other" | null>(null);
    const [period, setPeriod] = useState<BillingPeriod>("yearly");
    const [periodMenuOpen, setPeriodMenuOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    const [appLaunchFailed, setAppLaunchFailed] = useState(false);
    const [error,setError]=useState("");
    const periodMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setPlatform(isWindowsPlatform() ? "windows" : "other");
    }, []);

    useEffect(() => {
        if (!periodMenuOpen)
            return;

        const closeOnOutsideClick = (event: PointerEvent) => {
            if (!periodMenuRef.current?.contains(event.target as Node))
                setPeriodMenuOpen(false);
        };
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape")
                setPeriodMenuOpen(false);
        };

        window.addEventListener("pointerdown", closeOnOutsideClick);
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            window.removeEventListener("pointerdown", closeOnOutsideClick);
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [periodMenuOpen]);

    const purchase = async (event: FormEvent) => {
        event.preventDefault();
        setError("");
        if(platform === "windows"){
            setAppLaunchFailed(false);
            setBusy(true);
            window.location.href = `lithiumgit://store/checkout?period=${encodeURIComponent(period)}`;
            window.setTimeout(() => {
                if (document.hasFocus())
                    setAppLaunchFailed(true);
                setBusy(false);
            }, 1800);
            return;
        }

        const token=window.sessionStorage.getItem("lithiumgit.accessToken");
        if(!token){
            window.location.assign(`${Routes.SignIn}?returnTo=${encodeURIComponent(Routes.Checkout)}`);
            return;
        }
        if(!apiUrl){
            setError("Checkout is not available right now.");
            return;
        }

        setBusy(true);
        try{
            const response=await fetch(`${apiUrl}/Subscription/checkout`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify({period}),
                cache:"no-store",
            });
            const envelope=await response.json() as IEnvelope<ICheckout>;
            const checkoutUrl=envelope.data?.checkoutUrl;
            if(!response.ok||!envelope.isSuccess||!checkoutUrl)
                throw new Error(envelope.message||"Could not open the payment page.");
            const target=new URL(checkoutUrl);
            if(target.protocol!=="https:"||target.hostname!=="checkout.freemius.com")
                throw new Error("The payment link returned by the server is invalid.");
            window.location.assign(target.toString());
        }
        catch(checkoutError){
            setError(checkoutError instanceof Error?checkoutError.message:"Could not open the payment page.");
            setBusy(false);
        }
    };

    if (platform === null)
        return <div className="pricing-web-checkout"><p>Checking available checkout options…</p></div>;

    return <form className="pricing-web-checkout" onSubmit={purchase}>
        <label id="checkout-period-label" htmlFor="checkout-period">Billing period</label>
        <div className="checkout-period-dropdown" ref={periodMenuRef}>
            <button
                id="checkout-period"
                type="button"
                className="checkout-period-trigger"
                aria-haspopup="listbox"
                aria-expanded={periodMenuOpen}
                aria-labelledby="checkout-period-label checkout-period"
                onClick={() => setPeriodMenuOpen(open => !open)}
            >
                <span>{period === "yearly" ? "Yearly — US$24.99" : "Monthly — US$2.99"}</span>
                <FiChevronDown aria-hidden="true" />
            </button>
            {periodMenuOpen && <div className="checkout-period-options" role="listbox" aria-labelledby="checkout-period-label">
                <button
                    type="button"
                    role="option"
                    aria-selected={period === "yearly"}
                    className={`checkout-period-option${period === "yearly" ? " is-selected" : ""}`}
                    onClick={() => { setPeriod("yearly"); setPeriodMenuOpen(false); }}
                >
                    <span>Yearly — US$24.99</span>{period === "yearly" && <FiCheck aria-hidden="true" />}
                </button>
                <button
                    type="button"
                    role="option"
                    aria-selected={period === "monthly"}
                    className={`checkout-period-option${period === "monthly" ? " is-selected" : ""}`}
                    onClick={() => { setPeriod("monthly"); setPeriodMenuOpen(false); }}
                >
                    <span>Monthly — US$2.99</span>{period === "monthly" && <FiCheck aria-hidden="true" />}
                </button>
            </div>}
        </div>
        {error&&<p className="text-danger" role="alert">{error}</p>}
        {appLaunchFailed && <p role="status">
            LithiumGit did not open? <a href={Distributions.MsStoreLink} target="_blank" rel="noreferrer">Install LithiumGit from Microsoft Store</a>, then return here.
        </p>}
        <button className="pricing-button pricing-button-primary" type="submit" disabled={busy}>
            {busy ? (platform === "windows" ? "Opening LithiumGit…" : "Opening secure checkout…") : (platform === "windows" ? "Continue in LithiumGit" : "Continue to payment")}
        </button>
        {platform === "other"&&<p>Sign in to your LithiumGit account to connect the purchase to your Premium access.</p>}
    </form>;
}
