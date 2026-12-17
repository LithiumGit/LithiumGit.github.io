"use client";

import { useEffect, useState } from "react";
import { Routes } from "../../../lib";

interface IEnvelope<T>{
    isSuccess?:boolean; data?:T; message?:string;
}
interface IProfile{
    fullName?:string; emailAddress?:string;
}
interface ISubscription{subscription?:string;source?:string;}

const apiUrl=process.env.NEXT_PUBLIC_LITHIUMGIT_API_URL?.replace(/\/+$/,"")||"";

export default function AccountSettings(){
    const [profile,setProfile]=useState<{fullName:string;emailAddress:string}|null>(null);
    const [subscription,setSubscription]=useState("");
    const [subscriptionSource,setSubscriptionSource]=useState("");
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [portalBusy,setPortalBusy]=useState(false);
    const [portalError,setPortalError]=useState("");

    useEffect(()=>{
        const token=window.sessionStorage.getItem("lithiumgit.accessToken");
        if(!token){
            window.location.replace(`${Routes.SignIn}?returnTo=${encodeURIComponent(Routes.AccountSettings)}`);
            return;
        }
        if(!apiUrl){
            setError("Account settings are not configured yet.");
            setLoading(false);
            return;
        }

        (async()=>{
            try{
                const headers={Authorization:`Bearer ${token}`};
                const [profileResponse,subscriptionResponse]=await Promise.all([
                    fetch(`${apiUrl}/Auth/profile`,{headers}),
                    fetch(`${apiUrl}/Subscription`,{headers}),
                ]);
                if(profileResponse.status===401||subscriptionResponse.status===401){
                    window.sessionStorage.removeItem("lithiumgit.accessToken");
                    window.sessionStorage.removeItem("lithiumgit.accountEmail");
                    window.sessionStorage.removeItem("lithiumgit.accountName");
                    window.location.replace(`${Routes.SignIn}?returnTo=${encodeURIComponent(Routes.AccountSettings)}`);
                    return;
                }
                const [profileEnvelope,subscriptionEnvelope]=await Promise.all([
                    profileResponse.json() as Promise<IEnvelope<IProfile>>,
                    subscriptionResponse.json() as Promise<IEnvelope<ISubscription>>,
                ]);
                const profileData=profileEnvelope.data;
                const subscriptionData=subscriptionEnvelope.data;
                if(!profileResponse.ok||!profileEnvelope.isSuccess||!profileData)
                    throw new Error(profileEnvelope.message||"Could not load your profile.");
                if(!subscriptionResponse.ok||!subscriptionEnvelope.isSuccess||!subscriptionData)
                    throw new Error(subscriptionEnvelope.message||"Could not load your subscription.");
                const fullName=profileData.fullName||"";
                const emailAddress=profileData.emailAddress||"";
                const plan=subscriptionData.subscription||"FREE";
                setProfile({fullName,emailAddress});
                setSubscription(plan.toUpperCase());
                setSubscriptionSource(subscriptionData.source||"");
                if(emailAddress) window.sessionStorage.setItem("lithiumgit.accountEmail",emailAddress);
                if(fullName) window.sessionStorage.setItem("lithiumgit.accountName",fullName);
            }
            catch(loadError){
                setError(loadError instanceof Error?loadError.message:"Could not load account settings.");
            }
            finally{
                setLoading(false);
            }
        })();
    },[]);

    if(loading) return <div className="account-settings-shell"><p>Loading account settings…</p></div>;
    if(error) return <div className="account-settings-shell">
        <span className="pricing-eyebrow">LithiumGit account</span>
        <h1>Account settings</h1>
        <p className="text-danger" role="alert">{error}</p>
    </div>;

    const isPremium=subscription==="PREMIUM";
    const normalizedSource=subscriptionSource.toLowerCase();

    const openCustomerPortal=async()=>{
        setPortalError("");
        const token=window.sessionStorage.getItem("lithiumgit.accessToken");
        if(!token){
            window.location.assign(`${Routes.SignIn}?returnTo=${encodeURIComponent(Routes.AccountSettings)}`);
            return;
        }
        setPortalBusy(true);
        try{
            const response=await fetch(`${apiUrl}/Subscription/customer-portal`,{
                method:"POST",
                headers:{Authorization:`Bearer ${token}`},
                cache:"no-store",
            });
            const envelope=await response.json() as IEnvelope<{link?:string}>;
            const link=envelope.data?.link;
            if(!response.ok||!envelope.isSuccess||!link)
                throw new Error(envelope.message||"Could not open the Freemius Customer Portal.");
            const portal=new URL(link);
            if(portal.protocol!=="https:"||!(portal.hostname==="freemius.com"||portal.hostname.endsWith(".freemius.com")))
                throw new Error("The Customer Portal link returned by the server is invalid.");
            window.location.assign(portal.toString());
        }
        catch(portalException){
            setPortalError(portalException instanceof Error?portalException.message:"Could not open the Freemius Customer Portal.");
            setPortalBusy(false);
        }
    };

    return <div className="account-settings-shell">
        <header className="account-settings-heading">
            <span className="pricing-eyebrow">LithiumGit account</span>
            <h1>Account settings</h1>
            <p>View your profile and subscription plan.</p>
        </header>
        <div className="account-settings-grid">
            <section className="account-settings-card" aria-labelledby="profile-heading">
                <h2 id="profile-heading">Profile</h2>
                <dl>
                    <div><dt>Full name</dt><dd>{profile?.fullName||"—"}</dd></div>
                    <div><dt>Email</dt><dd>{profile?.emailAddress||"—"}</dd></div>
                </dl>
            </section>
            <section className="account-settings-card" aria-labelledby="subscription-heading">
                <h2 id="subscription-heading">Subscription</h2>
                <div className="account-settings-plan-row">
                    <div>
                        <div className="account-settings-plan-name">{isPremium?"Premium":"Free"}</div>
                        <p>{isPremium?"Premium features are enabled for your account.":"Your account is on the Free plan."}</p>
                    </div>
                    <span className={`account-settings-plan-badge${isPremium?" is-premium":""}`}>{isPremium?"Active":"Current plan"}</span>
                </div>
                {!isPremium&&<a className="pricing-button pricing-button-primary" href={Routes.Pricing}>View Premium plans</a>}
                {isPremium&&<div className="account-settings-cancellation">
                    <h3>Cancel your subscription</h3>
                    <p>Cancelling stops future renewals. Premium access continues until the end of your current paid period.</p>
                    {normalizedSource==="microsoftstore"&&<p>
                        Manage or cancel your purchase from the Microsoft account used to subscribe: {" "}
                        <a href="https://account.microsoft.com/services" target="_blank" rel="noopener noreferrer">Microsoft Services &amp; subscriptions</a>.
                    </p>}
                    {normalizedSource==="freemius"&&<div>
                        <p>Manage or cancel your website subscription from the Freemius Customer Portal.</p>
                        <button className="pricing-button" type="button" onClick={openCustomerPortal} disabled={portalBusy}>
                            {portalBusy?"Opening portal…":"Manage subscription"}
                        </button>
                    </div>}
                    {normalizedSource!=="microsoftstore"&&normalizedSource!=="freemius"&&<p>
                        Contact <a href="mailto:tulshidas37@gmail.com">LithiumGit support</a> for help with your subscription.
                    </p>}
                </div>}
                {!isPremium&&normalizedSource==="freemius"&&<div className="account-settings-cancellation">
                    <h3>Website subscription</h3>
                    <p>Open the Freemius Customer Portal to review your purchase or renew your subscription.</p>
                    <button className="pricing-button" type="button" onClick={openCustomerPortal} disabled={portalBusy}>
                        {portalBusy?"Opening portal…":"Open customer portal"}
                    </button>
                </div>}
                {portalError&&<p className="text-danger" role="alert">{portalError}</p>}
            </section>
        </div>
    </div>;
}
