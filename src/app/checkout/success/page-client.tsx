"use client";

import { useEffect,useState } from "react";

export default function CheckoutSuccess(){
    const [launchAttempted,setLaunchAttempted]=useState(false);

    useEffect(()=>{
        const token=window.sessionStorage.getItem("lithiumgit.accessToken");
        if(!token)
            return;
        setLaunchAttempted(true);
        window.location.href="lithiumgit://subscription/refresh";
    },[]);

    return <div>
        <p>Your payment was submitted. Premium access will update after Freemius confirms the purchase.</p>
        <p>{launchAttempted?"LithiumGit is opening to refresh your subscription.":"Open LithiumGit and sign in to refresh your Premium access."}</p>
        <a className="pricing-button pricing-button-primary" href="lithiumgit://subscription/refresh">Open LithiumGit</a>
        <p><a href="/account/settings">Return to account settings</a></p>
    </div>;
}
