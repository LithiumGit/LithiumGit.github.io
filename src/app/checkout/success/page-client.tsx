"use client";

import { useEffect, useState } from "react";

const desktopRefreshUrl = "lithiumgit://subscription/refresh";

export default function CheckoutSuccessLauncher() {
    const [launchFailed, setLaunchFailed] = useState(false);

    useEffect(() => {
        const launchTimer = window.setTimeout(() => {
            window.location.href = desktopRefreshUrl;
            window.setTimeout(() => {
                if (document.hasFocus())
                    setLaunchFailed(true);
            }, 1800);
        }, 300);

        return () => window.clearTimeout(launchTimer);
    }, []);

    return <>
        <p role="status">
            {launchFailed
                ? "LithiumGit did not open automatically. Use the button below to open it and refresh your subscription."
                : "Opening LithiumGit to refresh your subscription…"}
        </p>
        <a className="pricing-button pricing-button-primary" href={desktopRefreshUrl}>
            Open LithiumGit
        </a>
    </>;
}
