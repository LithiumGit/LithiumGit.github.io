import { Config } from '../../config';
import { IMetadataParams } from '../../lib/interfaces';
import { UiUtils } from '../../lib/utilities/UiUtils';
import '../styles/blogs/blog_index.scss';

const PAGE_URL = "https://lithiumgit.com/blogs";
const DATE_MODIFIED = "2026-12-09";

const blogs = [
    {
        title: "How to Recover a Commit After Git Hard Reset",
        href: "/blogs/recover-commit-after-git-hard-reset",
        category: "Git Recovery",
        description: "Use Git's reflog to find a commit moved out of your branch by git reset --hard, save it on a recovery branch, and understand which discarded changes cannot be restored.",
        note: "Find the commit first; protect it before changing your branch again.",
    },
    {
        title: "Why Anthropic Replaced Git With Scion - What Broke and What Changed",
        href: "/blogs/why-anthropic-replaced-git-with-scion",
        category: "Git Ecosystem",
        description: "What happened when AI agents pushed one monorepo to 30,000 merges a day, how Scion changes commits, fetching, and caching, and why Git isn't going anywhere.",
        note: "Explained with diagrams, straight from Anthropic's own write-up.",
    },
    {
        title: "The Danger of Rebase in Git - 7 Ways It Can Go Wrong",
        href: "/blogs/the-danger-of-rebase-in-git",
        category: "Git Workflow",
        description: "How rebase duplicates commits, erases a teammate's pushed work, and hides bad conflict resolutions, plus how to recover with the reflog and rebase safely.",
        note: "Read this before your next force push.",
    },
    {
        title: "Understanding Git's Working Directory, Staging Area, and HEAD",
        href: "/blogs/understanding-git-working-directory-staging-area-and-head",
        category: "Git Fundamentals",
        description: "What Git's three areas actually hold, which one every common command touches, and how to read git status and git diff without guessing.",
        note: "The mental model that makes the rest of Git make sense.",
    },
    {
        title: "3 Ways to Undo in Git - And Only One Is Safe to Push",
        href: "/blogs/3-ways-to-undo-in-git-and-only-one-is-safe-to-push",
        category: "Git Workflow",
        description: "What git reset, git revert, and git restore each actually undo, when they rewrite history, and which one is safe on branches you've already pushed.",
        note: "Read this before you run --hard on anything.",
    },
    {
        title: "Git Merge vs Rebase - What's the Difference and When to Use Each",
        href: "/blogs/git-merge-vs-rebase",
        category: "Git Workflow",
        description: "Understand how merge and rebase shape history differently, when each operation is safe, and how LithiumGit visualizes both workflows.",
        note: "Best read before choosing a team branching policy.",
    },
    {
        title: "Share Your Local Changes With a Team Member",
        href: "/blogs/share-local-changes-with-team-member-using-git-patch-and-lithiumgit",
        category: "Collaboration",
        description: "Use git patch files and LithiumGit import/export actions to hand off local, uncommitted changes without pushing a branch.",
        note: "Useful for quick reviews, debugging handoffs, and experimental work.",
    },
    {
        title: "Stop Guessing: Choose the Right Git Merge Strategy Every Time",
        href: "/blogs/stop-guessing-choose-the-right-git-merge-strategy-every-time",
        category: "Git Internals",
        description: "A visual guide to fast-forward, ort, recursive, resolve, subtree, octopus, ours, and squash merge strategies.",
        note: "Keep this nearby when a merge is not as simple as it looks.",
    },
    {
        title: "Best Git GUI Clients: 13 Git Desktop Apps Compared",
        href: "/most-popular-git-gui-clients",
        category: "Git Tools",
        description: "Compare 13 Git GUI clients for Windows, Mac, and Linux, from free open-source tools to paid apps, with pros, cons, and a quick decision guide.",
        note: "Start here when selecting a Git GUI for your team.",
    },
];

const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "LithiumGit Blogs",
    "description": "Git tutorials, workflow guides, and Git GUI comparisons from LithiumGit.",
    "url": PAGE_URL,
    "dateModified": DATE_MODIFIED,
    "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": blogs.length,
        "itemListElement": blogs.map((blog, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": blog.title,
            "url": `https://lithiumgit.com${blog.href}`,
            "description": blog.description,
        })),
    },
};

export function generateMetadata(args: IMetadataParams) {
    const data = UiUtils.getCommonHeaderInfo(args, "blogs");
    data.title = "LithiumGit Blogs | Git Tutorials, Workflow Guides, and Git GUI Tips";
    data.description = "Browse LithiumGit blog posts about Git merge, rebase, patch sharing, merge strategies, and Git GUI client comparisons.";
    data.keywords = "LithiumGit blogs, Git tutorials, Git workflow, Git merge, Git rebase, git patch, Git GUI client, version control guides";
    data.openGraph = {
        ...data.openGraph,
        title: "LithiumGit Blogs | Git Tutorials and Workflow Guides",
        description: "Developer-focused Git tutorials and practical LithiumGit workflow guides in one place.",
        type: "website",
        url: PAGE_URL,
    };
    (data as any).twitter = {
        card: "summary",
        title: "LithiumGit Blogs | Git Tutorials and Workflow Guides",
        description: "Browse practical Git tutorials, workflow notes, and Git GUI comparisons from LithiumGit.",
    };
    return data;
}

export default function Blogs() {
    return (
        <main className="blogs-index">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
            />
            <div className="content bg-second-color">
                <div className="blogs-header">
                    <h1>LithiumGit Blogs</h1>
                    <p>
                        Practical Git writing for software developers: visual workflows, command-line equivalents, collaboration patterns, and tool comparisons that help teams make cleaner version-control decisions.
                    </p>
                </div>

                <div className="blog-notes">
                    <div className="blog-note">
                        <strong>Workflow clarity</strong>
                        Read the merge, rebase, and patch guides when the team needs a shared Git vocabulary.
                    </div>
                    <div className="blog-note">
                        <strong>Visual learning</strong>
                        Most guides pair Git CLI commands with LithiumGit screens so behavior is easier to inspect.
                    </div>
                    <div className="blog-note">
                        <strong>Team decisions</strong>
                        Use these posts to decide when to push a branch, share a patch, squash commits, or preserve history.
                    </div>
                </div>

                <section className="blog-grid" aria-label="Blog posts">
                    {blogs.map((blog, index) => (
                        <a
                            className={`blog-card${index === 0 && blogs.length % 2 !== 0 ? ' blog-card-featured' : ''}`}
                            href={blog.href}
                            key={blog.href}
                        >
                            <span className="blog-card-kicker">{blog.category}</span>
                            <h2>{blog.title}</h2>
                            <p>{blog.description}</p>
                            <span className="blog-card-note">{blog.note}</span>
                        </a>
                    ))}
                </section>
            </div>
        </main>
    );
}
