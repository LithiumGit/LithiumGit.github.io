import { IMetadataParams } from '../../../lib/interfaces';
import { UiUtils } from '../../../lib/utilities/UiUtils';
import '../../styles/blogs/3_ways_to_undo_in_git.scss';

const PAGE_URL = 'https://lithiumgit.com/blogs/recover-commit-after-git-hard-reset';
const DATE_PUBLISHED = '2026-12-09';
const TITLE = 'How to Recover a Commit After Git Hard Reset';
const DESCRIPTION = 'Learn how to use git reflog to find and recover a commit after git reset --hard, protect it on a recovery branch, and understand the limits of recovering discarded uncommitted work.';

const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
    headline: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_PUBLISHED,
    author: { '@type': 'Organization', name: 'LithiumGit', url: 'https://lithiumgit.com' },
    publisher: {
        '@type': 'Organization',
        name: 'LithiumGit',
        url: 'https://lithiumgit.com',
        logo: { '@type': 'ImageObject', url: 'https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/icon.png' },
    },
    image: { '@type': 'ImageObject', url: 'https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/icon.png', width: 512, height: 512 },
    articleSection: 'Git Tutorials',
    keywords: 'recover commit after git reset hard, git reflog recover commit, undo git reset --hard, git lost commit, Git recovery',
    wordCount: 1200,
    inLanguage: 'en-US',
};

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Can I recover a commit after git reset --hard?',
            acceptedAnswer: { '@type': 'Answer', text: 'Usually, if the commit is still recorded in the repository reflog. Find its hash with git reflog, then create a branch at that hash to keep the commit reachable.' },
        },
        {
            '@type': 'Question',
            name: 'Can git reflog recover uncommitted changes discarded by git reset --hard?',
            acceptedAnswer: { '@type': 'Answer', text: 'No. The reflog records changes to references such as HEAD, not the contents of uncommitted working-tree edits. Those edits may be unrecoverable unless another tool or backup saved them.' },
        },
        {
            '@type': 'Question',
            name: 'How do I keep a recovered commit safe?',
            acceptedAnswer: { '@type': 'Answer', text: 'Create a new branch at the recovered commit hash with git branch recovery <commit-hash>. This gives the commit a branch reference so it is not merely an unreachable reflog entry.' },
        },
    ],
};

export function generateMetadata(args: IMetadataParams) {
    const data = UiUtils.getCommonHeaderInfo(args, 'blogs/recover-commit-after-git-hard-reset');
    data.title = `${TITLE} | Git Recovery Guide`;
    data.description = DESCRIPTION;
    data.keywords = 'recover commit after git reset --hard, git reflog, git reflog recover commit, recover lost commit git, undo hard reset, Git recovery tutorial, LithiumGit';
    data.openGraph = {
        ...data.openGraph,
        title: TITLE,
        description: DESCRIPTION,
        type: 'article',
        url: PAGE_URL,
        images: [{ url: 'https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/icon.png', width: 512, height: 512, alt: 'LithiumGit Git recovery guide' }],
        // @ts-ignore
        publishedTime: DATE_PUBLISHED,
        modifiedTime: DATE_PUBLISHED,
        section: 'Git Tutorials',
        tags: ['git reflog', 'git reset --hard', 'Git recovery', 'LithiumGit'],
    };
    (data as any).twitter = {
        card: 'summary_large_image',
        title: TITLE,
        description: DESCRIPTION,
        images: ['https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/icon.png'],
    };
    (data as any).robots = { index: true, follow: true, googleBot: { index: true, follow: true } };
    return data;
}

export default function RecoverCommitAfterHardReset() {
    return (
        <main className="blog-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lithiumgit.com' },
                            { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://lithiumgit.com/blogs' },
                            { '@type': 'ListItem', position: 3, name: TITLE, item: PAGE_URL },
                        ],
                    }),
                }}
            />
            <div className="content bg-second-color">
                <article>
                    <header className="blog-header">
                        <h1>{TITLE}</h1>
                        <p className="blog-meta">Published <time dateTime={DATE_PUBLISHED}>{DATE_PUBLISHED}</time> &nbsp;·&nbsp; LithiumGit Team &nbsp;·&nbsp; 6 min read</p>
                        <p className="blog-intro">
                            A hard reset can make a commit disappear from your branch, but it often remains recoverable for a while.
                            Git&apos;s reflog records where your branch and <code>HEAD</code> recently pointed. Find the old commit,
                            give it a branch name, and you can bring the work back without guessing.
                        </p>
                        <p className="blog-prereq"><strong>Important:</strong> This recovers commits. It does not normally recover uncommitted file changes that <code>git reset --hard</code> discarded.</p>
                    </header>

                    <section className="blog-section">
                        <h2>1. Stop and avoid another cleanup</h2>
                        <p>Don&apos;t run <code>git gc</code>, prune unreachable objects, or repeat a reset while you investigate. If the lost commit exists only in the reflog, it may eventually become harder to recover after Git expires old reflog entries and removes unreachable objects.</p>
                        <p>Run the following from the affected repository. If you have uncommitted changes you still want, copy the working directory elsewhere before doing anything that could overwrite them.</p>
                    </section>

                    <section className="blog-section">
                        <h2>2. Find the previous commit in the reflog</h2>
                        <p>The reflog lists recent movements of <code>HEAD</code>. The entry immediately before the reset usually points to the commit that was at the tip of your branch before the reset.</p>
                        <div className="cli-block"><span className="cli-label">Terminal</span><pre><code>{'git reflog --date=local'}</code></pre></div>
                        <p>Look for output similar to this:</p>
                        <div className="cli-block"><span className="cli-label">Example</span><pre><code>{'a1b2c3d HEAD@{0}: reset: moving to HEAD~2\n9f8e7d6 HEAD@{1}: commit: finish the feature\n4c3b2a1 HEAD@{2}: commit: start the feature'}</code></pre></div>
                        <p>Here, <code>9f8e7d6</code> is the commit that was at <code>HEAD</code> before the reset. Reflog entries are repository-specific; use the hash and message from your own output, not these example values.</p>
                    </section>

                    <section className="blog-section">
                        <h2>3. Inspect it and create a recovery branch</h2>
                        <p>Before changing your current branch, inspect the candidate commit. If it is the work you want, create a branch pointing to it. This makes the commit reachable by a normal branch reference.</p>
                        <div className="cli-block"><span className="cli-label">Terminal</span><pre><code>{'git show --stat 9f8e7d6\ngit branch recovery 9f8e7d6'}</code></pre></div>
                        <p>Replace <code>9f8e7d6</code> with your recovered commit hash. You can now inspect the commit on <code>recovery</code> without moving the branch you were working on.</p>
                    </section>

                    <section className="blog-section">
                        <h2>4. Continue from the recovered work</h2>
                        <p>Choose how to bring the recovered commit back:</p>
                        <ul>
                            <li><strong>Review it separately:</strong> switch to the recovery branch with <code>git switch recovery</code>.</li>
                            <li><strong>Restore the original branch pointer:</strong> after protecting any current work, move that branch to the recovered commit with <code>git reset --hard 9f8e7d6</code>.</li>
                            <li><strong>Bring the commit onto your current branch:</strong> use <code>git cherry-pick 9f8e7d6</code> when you want to apply just that commit. Resolve any conflicts and review the result before pushing.</li>
                        </ul>
                        <div className="tip-box"><span className="tip-label">Safer first move</span>Create the recovery branch before resetting or cherry-picking. Keep it until you have verified the recovered files and commits.</div>
                    </section>

                    <section className="blog-section">
                        <h2>What if the reflog entry is missing?</h2>
                        <p>Check other copies before assuming the commit is gone: another clone, a remote branch, a teammate&apos;s repository, or your IDE&apos;s local history may still contain it. You can also ask Git to look for unreachable commit objects:</p>
                        <div className="cli-block"><span className="cli-label">Advanced recovery</span><pre><code>{'git fsck --no-reflogs --unreachable'}</code></pre></div>
                        <p>This may list dangling commits that are not referenced by a branch or reflog. Inspect candidate hashes with <code>git show &lt;hash&gt;</code>, then create a recovery branch for the right one. This is a last-resort search; it won&apos;t reconstruct file edits that were never committed.</p>
                    </section>

                    <section className="blog-section">
                        <h2>Can you recover uncommitted changes?</h2>
                        <p>Usually, no. The reflog tracks commits and reference movements, not every version of every working file. A hard reset overwrites tracked files with the selected commit and removes staged changes. If those edits were never committed or saved elsewhere, Git may have no recoverable copy.</p>
                        <p>Check your editor&apos;s local history, file-system backups, or another copy of the project. If the changes had been staged, <code>git fsck</code> may sometimes find dangling objects, but it is not a dependable recovery method for uncommitted work.</p>
                    </section>

                    <section className="faq-section">
                        <h2>Frequently Asked Questions</h2>
                        <dl>
                            <div className="faq-item"><dt><strong>Can I recover a commit after git reset --hard?</strong></dt><dd>Usually, yes, if the commit is still in the reflog or exists in another clone. Find its hash and create a branch at it.</dd></div>
                            <div className="faq-item"><dt><strong>Does git reflog recover my uncommitted files?</strong></dt><dd>No. Reflog records where references pointed, not the contents of uncommitted edits discarded by a hard reset.</dd></div>
                            <div className="faq-item"><dt><strong>How long is a lost commit available?</strong></dt><dd>There is no safe recovery deadline to rely on. Reflog entries expire and unreachable objects can later be pruned, so create a recovery branch as soon as you find the commit.</dd></div>
                        </dl>
                    </section>
                    <p className="blog-prereq">
                        For a broader explanation of when to reset, revert, or restore, read{' '}
                        <a href="/blogs/3-ways-to-undo-in-git-and-only-one-is-safe-to-push">3 Ways to Undo in Git</a>.
                    </p>
                </article>
            </div>
        </main>
    );
}
