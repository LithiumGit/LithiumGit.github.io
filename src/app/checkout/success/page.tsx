import { Constants, Routes } from "../../../lib";
import { IMetadataParams } from "../../../lib/interfaces";
import { UiUtils } from "../../../lib/utilities/UiUtils";
import CheckoutSuccessLauncher from "./page-client";
import "../../styles/pricing.scss";

export function generateMetadata(args: IMetadataParams) {
    const data = UiUtils.getCommonHeaderInfo(args, Routes.CheckoutSuccess.slice(1));
    data.title = "Subscription confirmed | LithiumGit Premium";
    data.description = "Your LithiumGit Premium checkout is complete.";
    data.openGraph!.title = data.title;
    data.openGraph!.description = data.description;
    return data;
}

export default function CheckoutSuccessPage() {
    return <main className="pricing-page signin-page" style={{ minHeight: `calc(100vh - ${Constants.navHeight} - ${Constants.footerHeight})` }}>
        <section className="signin-card">
            <span className="pricing-eyebrow">LithiumGit Premium</span>
            <h1>Checkout complete</h1>
            <p>Your purchase is complete. We’re refreshing your subscription in LithiumGit.</p>
            <CheckoutSuccessLauncher />
        </section>
    </main>;
}
