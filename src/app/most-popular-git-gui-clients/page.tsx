import { PopularGitClients } from '../../lib/constants/PopularGitClients';
import { IMetadataParams } from '../../lib/interfaces';
import { UiUtils } from '../../lib/utilities/UiUtils';
import '../styles/gitclients.scss';
import { Comparision } from './comparision';
import { Description } from './description';
import { GitClientItem } from './gitClientItem';
import { FaqSection, faqs } from './faqSection';

const PAGE_URL = "https://lithiumgit.com/most-popular-git-gui-clients";
const DATE_PUBLISHED = "2025-01-26";
// Update together with LAST_UPDATED_LABEL whenever the page content changes.
const DATE_MODIFIED = "2026-12-22";
const LAST_UPDATED_LABEL = "22 December 2026";
const CURRENT_YEAR = new Date().getFullYear();
const CLIENT_COUNT = PopularGitClients.list.length;
const IMAGE_URL = "https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/icon.png";

const TITLE = `Best Git GUI Clients in ${CURRENT_YEAR}: ${CLIENT_COUNT} Git Desktop Apps Compared`;
const DESCRIPTION = `Compare the ${CLIENT_COUNT} best Git GUI clients of ${CURRENT_YEAR} for Windows, Mac, and Linux, including LithiumGit, GitHub Desktop, GitKraken, Fork, and Tower, with pros and cons.`;

const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `Best Git GUI Clients in ${CURRENT_YEAR}`,
    "description": DESCRIPTION,
    "url": PAGE_URL,
    "numberOfItems": CLIENT_COUNT,
    "itemListElement": PopularGitClients.list.map((client, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": client.name,
        "url": client.website,
        "description": client.bestFor || client.description,
    })),
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "mainEntityOfPage": { "@type": "WebPage", "@id": PAGE_URL },
    "headline": TITLE,
    "description": DESCRIPTION,
    "url": PAGE_URL,
    "image": { "@type": "ImageObject", "url": IMAGE_URL, "width": 512, "height": 512 },
    "datePublished": DATE_PUBLISHED,
    "dateModified": DATE_MODIFIED,
    "author": { "@type": "Organization", "name": "LithiumGit", "url": "https://lithiumgit.com" },
    "publisher": {
        "@type": "Organization",
        "name": "LithiumGit",
        "url": "https://lithiumgit.com",
        "logo": { "@type": "ImageObject", "url": IMAGE_URL },
    },
    "articleSection": "Git Tools",
    "inLanguage": "en-US",
};

// Built from the same list the page shows, so the structured data always matches the visible FAQ.
const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
    })),
};

export function generateMetadata(args: IMetadataParams) {
    const data = UiUtils.getCommonHeaderInfo(args,"most-popular-git-gui-clients");
    data.title = TITLE;
    data.description = DESCRIPTION;
    data.keywords = `best Git GUI clients ${CURRENT_YEAR}, best Git GUI client, best Git desktop applications, Git GUI for Windows, Git GUI for Mac, Git GUI for Linux, free Git GUI, open-source Git client, Git client comparison, LithiumGit vs GitKraken, GitHub Desktop alternative, Sourcetree alternative`;
    data.openGraph!.title = TITLE;
    data.openGraph!.description = `Compare ${CLIENT_COUNT} Git GUI clients for Windows, Mac, and Linux, from free open-source tools to paid apps, with pros, cons, and a quick decision guide.`;
    (data.openGraph as any).type = "article";
    (data as any).twitter = {
        ...(data as any).twitter,
        title: TITLE,
        description: `Compare ${CLIENT_COUNT} Git GUI clients for Windows, Mac, and Linux, with pros, cons, and a quick decision guide.`,
    };
    return data;
}

export default function GitClients(){
    return <main className="git-clients">
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <div className="content bg-second-color">
            <h1>Best Git GUI Clients in {CURRENT_YEAR}: {CLIENT_COUNT} Git Desktop Apps Compared</h1>
            <p className="small">Last updated: <time dateTime={DATE_MODIFIED}>{LAST_UPDATED_LABEL}</time></p>
            <p>Looking for the <strong>best Git desktop application</strong> to streamline your workflow?
                Whether you are a beginner or an experienced developer, the right <strong>Git GUI client</strong> can
                transform how you manage branches, resolve merge conflicts, and visualize your project history —
                all without needing to memorize command-line syntax.
            </p>
            <p>We compared <strong>{CLIENT_COUNT} popular Git desktop apps of {CURRENT_YEAR}</strong> for Windows, Mac, and Linux,
                including free, open-source, and paid options, so you can pick the one that fits your workflow.
            </p>
            <p className="small">
                <strong>Disclosure:</strong> LithiumGit is our own product, so we list it first. Every client on this page,
                including LithiumGit, is described with its limitations so you can compare fairly. Prices and plans change
                often, so check each vendor&apos;s site before buying.
            </p>
            <Description />
            <Comparision />
            <ul className="tool-list">
                {
                    PopularGitClients.list.map((client,i)=>(
                        <GitClientItem
                            serial={i+1}
                            title={`${client.name}`}
                            description={client.description}
                            iconWidth={client.iconWidth}
                            price={client.price}
                            imageUrl={client.imageUrl}
                            key={client.name}
                            website={client.website}
                            keyFeatures={client.keyFeatures}
                            firstReleaseYear={client.firstReleaseYear}
                            bestFor={client.bestFor}
                            pros={client.pros}
                            cons={client.cons}
                            os={client.os}
                        />
                    ))
                }
            </ul>
            <FaqSection />
        </div>
    </main>
}
