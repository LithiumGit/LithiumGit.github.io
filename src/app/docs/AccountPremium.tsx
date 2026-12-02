import { useEffect } from "react";
import { HtmlIds } from "../../lib/constants/HtmlIds";
import { useInViewPort } from "@/lib/hooks/useInViewPort";

interface IProps{
    onViewPort:()=>void;
}

export function AccountPremium(props:IProps){
    const {inViewPort}=useInViewPort(HtmlIds.account_premium,"#"+HtmlIds.scrollContainer);

    useEffect(()=>{
        if(inViewPort)
            props.onViewPort();
    },[inViewPort]);

    return <section id={HtmlIds.account_premium}>
        <h4>Account and Premium</h4>
        <p>
            A LithiumGit account lets you manage your subscription and use Premium features. Create an account or sign in
            with your email and password, Google, or Microsoft from the account option at the bottom of the app&apos;s sidebar.
            When you sign in from the app, complete the sign-in in your browser and return to LithiumGit.
        </p>

        <h5>Premium features</h5>
        <ul>
            <li><strong>Insights</strong> summarizes repository activity and contribution data.</li>
            <li><strong>Diff Checker</strong> compares two text inputs or files and lets you navigate between changes.</li>
        </ul>
        <p>
            Select a Premium feature in the app to see the sign-in and subscription options. Once subscribed, sign in with
            the same LithiumGit account on your devices to access Premium. Windows purchases use Microsoft Store; purchases
            on other platforms are available through the LithiumGit website. See the <a href="/pricing">pricing page</a>
            for current plans and prices.
        </p>

        <h5>Account and subscription status</h5>
        <p>
            Open the account menu at the bottom of the sidebar to see your name and current plan. Your subscription status
            is checked when the app starts and saved account information is used while offline or if the service cannot be
            reached. Sign out from this menu to remove the saved LithiumGit account from the app.
        </p>
    </section>;
}
