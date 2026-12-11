"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Distributions } from "../../lib";
import { FiCheck, FiChevronDown } from "react-icons/fi";

type BillingPeriod = "monthly" | "yearly";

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

    const purchase = (event: FormEvent) => {
        event.preventDefault();
        setAppLaunchFailed(false);
        setBusy(true);
        window.location.href = `lithiumgit://store/checkout?period=${encodeURIComponent(period)}`;
        window.setTimeout(() => {
            if (document.hasFocus())
                setAppLaunchFailed(true);
            setBusy(false);
        }, 1800);
    };

    if (platform === null)
        return <div className="pricing-web-checkout"><p>Checking available checkout options…</p></div>;

    if (platform === "other")
        return <div className="pricing-web-checkout">
            <p>Payment system is under construction.</p>
        </div>;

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
        {appLaunchFailed && <p role="status">
            LithiumGit did not open? <a href={Distributions.MsStoreLink} target="_blank" rel="noreferrer">Install LithiumGit from Microsoft Store</a>, then return here.
        </p>}
        <button className="pricing-button pricing-button-primary" type="submit" disabled={busy}>
            {busy ? "Opening LithiumGit…" : "Continue in LithiumGit"}
        </button>
    </form>;
}
