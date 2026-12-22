/** Shown on the page and used for the FAQPage structured data, so both always match. */
export const faqs = [
    {
        question: "What is the best free Git desktop application?",
        answer: "It depends on your platform and workflow. GitHub Desktop is the simplest free option for GitHub users on Windows and Mac. LithiumGit's core app is free on Windows, Mac, and Linux with no account required. Sourcetree, TortoiseGit, Git Extensions, Git Cola, and Gittyup are also free."
    },
    {
        question: "Is LithiumGit free?",
        answer: "Yes. LithiumGit's core features are free on Windows, Mac, and Linux and need no account. An optional Premium subscription adds Insights and the Diff Checker."
    },
    {
        question: "What is the best Git GUI client for Windows?",
        answer: "LithiumGit, GitHub Desktop, Sourcetree, Fork, Tower, Git Extensions, and TortoiseGit all run on Windows. TortoiseGit is the only one that works inside Windows Explorer, and Git Extensions is a strong free choice for power users."
    },
    {
        question: "What is the best Git GUI client for Mac?",
        answer: "Fork and Tower are popular paid clients built specifically for Mac and Windows. LithiumGit, GitHub Desktop, Sourcetree, GitKraken, Sublime Merge, SmartGit, and GitButler also run on Mac."
    },
    {
        question: "What is the best Git desktop application for Linux?",
        answer: "LithiumGit, GitKraken, SmartGit, Sublime Merge, and GitButler have official Linux builds, and Git Cola and Gittyup are free open-source options. Fork, Tower, and Sourcetree are not available on Linux, and GitHub Desktop has only a community build."
    },
    {
        question: "Is there a Git GUI client that works on Windows, Mac, and Linux?",
        answer: "Yes. LithiumGit, GitKraken, SmartGit, Sublime Merge, GitButler, Git Cola, and Gittyup support all three. LithiumGit's core app is free; GitKraken is free for local and public repositories, with paid plans for private ones."
    },
    {
        question: "What is the best Git client for beginners?",
        answer: "GitHub Desktop is the gentlest starting point for GitHub users. LithiumGit and Sourcetree are also approachable and show a visual branch graph, which helps beginners understand how branches relate."
    },
    {
        question: "Which Git desktop application works with GitHub, GitLab, and Bitbucket?",
        answer: "Most Git desktop applications work with any standard Git remote. LithiumGit is origin-independent and works with GitHub, GitLab, Bitbucket, Gerrit, and self-hosted Git servers. Features such as in-app pull requests depend on each client's integrations."
    },
    {
        question: "Do I need a Git GUI client or can I use the command line?",
        answer: "Most developers use both. The command line is great for quick operations and scripts, while a Git desktop application adds a visual branch history, easier conflict resolution, and clearer diffs that make complex operations easier to follow."
    },
    {
        question: "Does Git come with a GUI?",
        answer: "Yes. Git includes git gui for staging and committing and gitk for browsing history. They are basic, so most developers move to a fuller client for daily work."
    },
    {
        question: "What is the best terminal Git client?",
        answer: "lazygit is the most popular all-round choice, gitui is built for speed on very large repositories, and tig is a lightweight history and blame browser. Emacs users usually prefer Magit."
    },
    {
        question: "Can I use more than one Git client on the same repository?",
        answer: "Yes. Git clients work on the same repository files, so you can switch between a desktop app, a terminal UI, and the command line. GitButler is the exception to watch, because it manages its own workspace branch."
    }
];

export function FaqSection() {
    return (
        <section className="faq-section pt-5">
            <h2>Frequently Asked Questions About Git Desktop Applications</h2>
            <dl>
                {faqs.map((faq, i) => (
                    <div key={i} className="faq-item">
                        <dt><strong>{faq.question}</strong></dt>
                        <dd>{faq.answer}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
