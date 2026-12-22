import { IGitClientItem } from "../interfaces";

export class PopularGitClients{
    static readonly list:IGitClientItem[]=[
        {
            name:"LithiumGit",
            description:"LithiumGit is a cross-platform Git GUI client for Windows, Mac, and Linux built around an interactive commit graph. From the graph you can merge, rebase, cherry-pick, create and check out branches, and inspect any commit, while the changes view lets you stage whole files or individual hunks, review line-by-line diffs in split or unified view, and resolve merge conflicts inside the app. Because it works through ordinary Git remotes, LithiumGit is origin-independent: it works with GitHub, GitLab, Bitbucket, Gerrit, and self-hosted Git servers alike. It uses the Git already installed on your computer, so your configuration, credentials, and hooks behave exactly as they do on the command line. Stash management, commit search with advanced filters, patch export and import, user and remote configuration, repository cloning, and a recent-projects list are all included. The core app is free and needs no account. An optional Premium subscription adds Insights (repository statistics, code growth, languages, and contributors) and the Diff Checker for comparing any two texts or files. LithiumGit has been in development since 2021 and is updated regularly; bug reports and feature requests are welcome on GitHub.",
            os:"Windows, Mac, & Linux",
            price:"Free; optional Premium subscription",
            imageUrl:"https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/icon.png",
            website:"https://lithiumgit.com",
            firstReleaseYear: 2025,
            keyFeatures: [
                "Interactive commit graph - merge, rebase, cherry-pick, create, and check out branches directly from the graph",
                "Works with any Git host - GitHub, GitLab, Bitbucket, Gerrit, and self-hosted servers",
                "Runs on Windows, Mac, and Linux",
                "Uses the Git installed on your computer, so your configuration and credentials apply",
                "Hunk-by-hunk staging for small, focused commits",
                "Built-in merge conflict resolution",
                "Stash management - stash, pop, apply, and delete stashes",
                "Commit search and advanced filters by message, author, branch, date range, and merge commits",
                "Line-by-line diffs in split or unified view, with a file tree for changed files",
                "Export and import local changes as patch files",
                "User and remote configuration from the interface",
                "Repository cloning, initialization, and recent-projects tracking",
                "Free core app with no account; optional Premium adds Insights and the Diff Checker"
            ],
            bestFor: "Best free cross-platform Git client built around a visual commit graph",
            shortBestFor: "Free cross-platform client built around the commit graph",
            pros: ["Free core app with no account required", "Works on Windows, Mac, and Linux", "Works with any Git hosting service", "Merge, rebase, and cherry-pick from the graph", "Hunk-by-hunk staging", "Uses your own Git installation"],
            cons: ["Newer tool with a growing community", "No interactive rebase yet", "Fewer hosting and issue-tracker integrations than some paid clients", "Insights and Diff Checker require Premium"]
        },
        {
            name:"GitKraken",
            description:"GitKraken Desktop is a cross-platform Git GUI client for Windows, Mac, and Linux aimed at developers and teams. Its visual commit graph supports drag-and-drop operations, cherry-picking, squashing, and interactive rebase. Built-in integrations with GitHub, GitLab, Bitbucket, Azure DevOps, Jira, and Trello connect the client to hosting services and issue trackers. Other features include a built-in merge conflict tool, Git LFS and submodule support, Git Flow, AI-assisted features, and team insights such as DORA metrics on paid plans. GitKraken also offers GitLens for VS Code and a CLI. A GitKraken account is required, and private repositories need a paid plan.",
            price:"Free for local and public repos; paid plans for private repos",
            os:"Windows, Mac, & Linux",
            website:"https://www.gitkraken.com",
            firstReleaseYear: 2015,
            keyFeatures: [
                "Visual commit graph with drag-and-drop operations",
                "Integrations with GitHub, GitLab, Bitbucket, Azure DevOps, Jira, and Trello",
                "Built-in merge conflict tool",
                "Interactive rebase, Git Flow, Git LFS, and submodule support",
                "AI-assisted features and team insights on paid plans",
                "GitLens for VS Code and GitKraken CLI"
            ],
            bestFor: "Best for teams that want hosting and issue-tracker integrations alongside a visual graph",
            shortBestFor: "Visual client with team and issue-tracker integrations",
            pros: ["Polished visual graph", "Cross-platform including Linux", "Strong team and issue-tracker integrations", "AI-assisted workflows"],
            cons: ["Free plan limited to local and public repositories", "Requires a GitKraken account", "Electron app that can be heavy on large repositories", "Subscription pricing for private repos"]
        },
        {
            name:"TortoiseGit",
            description:"TortoiseGit is a free, open-source Windows shell extension for Git, first released in 2008 and based on the TortoiseSVN design. Instead of a separate application window, it adds Git commands to the File Explorer context menu and shows overlay icons that mark modified, added, and untracked files. It covers commit, push, pull, fetch, clone, branching, merge, rebase, cherry-pick, and stash, and includes TortoiseGitMerge for side-by-side diffs and conflict resolution. TortoiseGit supports SSH keys, GPG signing, Git LFS, and submodules, and is available in many languages. It requires Git for Windows to be installed separately.",
            price:"Free (open source)",
            os:"Windows",
            imageUrl:"https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/tortoisegit.png",
            website:"https://tortoisegit.org",
            firstReleaseYear: 2008,
            keyFeatures: [
                "Git commands in the Windows Explorer context menu",
                "Overlay icons showing file and repository status",
                "TortoiseGitMerge for visual diffs and conflict resolution",
                "Free and open source under the GNU GPL",
                "SSH key management, GPG signing, Git LFS, and submodules",
                "Available in many languages"
            ],
            bestFor: "Best for Windows users who want Git inside File Explorer",
            shortBestFor: "Git commands inside Windows Explorer",
            pros: ["Free and open source", "Deep Windows Explorer integration", "No separate application window needed", "Wide language support"],
            cons: ["Windows only", "Needs Git for Windows installed separately", "Less approachable for Git beginners"]
        },
        {
            name:"Fork",
            description:"Fork is a fast, native Git client for Mac and Windows. It offers a side-by-side diff viewer with image comparison, visual interactive rebase for editing, reordering, and squashing commits, a merge conflict resolver, and blame and file history views. It supports fetch, pull, push, commit, amend, branches, tags, cherry-pick, revert, merge, rebase, stash, submodules, Git Flow, Git LFS, worktrees, and the reflog. Fork has a free evaluation and then requires a one-time license for continued use, with no subscription.",
            price:"Free evaluation, then one-time license",
            os:"Windows, Mac",
            imageUrl:"https://git-fork.com/images/logo5.png",
            website:"https://git-fork.com",
            firstReleaseYear: 2017,
            keyFeatures: [
                "Side-by-side diff viewer with image comparison",
                "Visual interactive rebase for editing and reordering commits",
                "Merge conflict resolver",
                "Line-level staging and unstaging",
                "Git Flow, Git LFS, worktrees, and reflog",
                "One-time license with no subscription"
            ],
            bestFor: "Best for developers who want a fast native client without a subscription",
            shortBestFor: "Fast native client with a one-time license",
            pros: ["Fast even on large repositories", "One-time payment instead of a subscription", "Excellent diff viewer", "Drag-and-drop interactive rebase"],
            cons: ["No Linux version", "License required after the evaluation", "Pull requests still happen in the browser"]
        },
        {
            name:"Sourcetree",
            description:"Sourcetree is a free Git and Mercurial client for Windows and Mac developed by Atlassian. It offers branch diagrams, Git Flow support, Git LFS, interactive rebase, submodules, local commit search, and staging by file, hunk, or line. It connects to Bitbucket, GitHub, and GitLab and links to Atlassian tools such as Jira. An Atlassian account is required, and the client is updated less often than many alternatives.",
            price:"Free (Atlassian account required)",
            os:"Windows, Mac",
            imageUrl:"https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/sourceTree.png",
            website:"https://www.sourcetreeapp.com",
            firstReleaseYear: 2010,
            keyFeatures: [
                "Free for Git and Mercurial repositories",
                "Git Flow support out of the box",
                "Git LFS, submodules, and interactive rebase",
                "File, hunk, or line-level staging",
                "Bitbucket and Jira integration",
                "Branch diagrams and local commit search"
            ],
            bestFor: "Best free client for Atlassian and Bitbucket users",
            shortBestFor: "Free client for Atlassian and Bitbucket users",
            pros: ["Free for Git and Mercurial", "Many features for a free tool", "Good Atlassian ecosystem integration"],
            cons: ["Requires an Atlassian account", "Can be slow on large repositories", "Infrequent updates", "No Linux version"]
        },
        {
            name:"Tower",
            description:"Tower is a paid Git client for Mac and Windows focused on guided, polished workflows. It offers undo for many Git operations, drag-and-drop for staging, merging, cherry-picking, and interactive rebase, a conflict wizard, single-line staging, and pull request management for GitHub, GitLab, Bitbucket, and Azure DevOps. It also supports Git Flow, stacked branches, worktrees, Git LFS, submodules, and AI-generated commit messages. Tower offers a free trial, then subscription plans, with discounts for students and education.",
            price:"Free trial, then subscription",
            os:"Windows, Mac",
            imageUrl:"https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/tower.PNG",
            website:"https://www.git-tower.com",
            firstReleaseYear: 2010,
            keyFeatures: [
                "Undo for many Git operations",
                "Conflict wizard for resolving merges",
                "Single-line staging and drag-and-drop operations",
                "Stacked branches and Git Flow workflows",
                "Pull request management for GitHub, GitLab, Bitbucket, and Azure DevOps",
                "Student and education discounts"
            ],
            bestFor: "Best for professionals who want a polished client with undo and guided actions",
            shortBestFor: "Polished paid client with undo and guided actions",
            pros: ["Very polished interface", "Undo for many operations", "Strong documentation and support", "Stacked branches support"],
            cons: ["Subscription pricing", "No Linux version"]
        },
        {
            name:"GitHub Desktop",
            description:"GitHub Desktop is GitHub's free, open-source Git client for Windows and Mac. It focuses on the everyday GitHub workflow: cloning, committing, syncing, and creating and reviewing pull requests. It offers clear diffs, drag-and-drop for cherry-picking, squashing, and reordering commits, stash support, co-authored commits, and integration with popular code editors. History is shown as a list rather than a branch graph, and there is no official Linux build, although a community-maintained build exists.",
            price:"Free (open source)",
            os:"Windows, Mac",
            imageUrl:"https://github.com/LithiumGit/LithiumGit.github.io/releases/download/v1.0.0/githubDesktop.jpg",
            website:"https://github.com/apps/desktop",
            firstReleaseYear: 2015,
            keyFeatures: [
                "Tight GitHub integration, including pull requests",
                "Drag-and-drop for cherry-picking and reordering commits",
                "Clear diffs for reviewing changes",
                "Stash support for work in progress",
                "Co-authored commits for pair programming",
                "Free and open source"
            ],
            bestFor: "Best free client for GitHub users and beginners",
            shortBestFor: "Simple, free client for GitHub users and beginners",
            pros: ["Free and open source", "Excellent GitHub integration", "Beginner-friendly interface"],
            cons: ["Limited advanced Git features", "No branch graph", "GitHub-centric workflow", "No official Linux build"]
        },
        {
            name:"Sublime Merge",
            description:"Sublime Merge, from the makers of Sublime Text, is a fast Git client for Windows, Mac, and Linux. It reads repositories with its own engine, which keeps history, search, and diffs quick even in large projects. It offers powerful commit search, line and hunk staging, a three-column merge tool, blame and file history, and a command palette with extensive keyboard shortcuts. You can evaluate it for free; continued use needs a personal license or a yearly business license. It has no pull request or hosting integration.",
            price:"Free evaluation, then paid license",
            os:"Windows, Mac, & Linux",
            website:"https://www.sublimemerge.com",
            firstReleaseYear: 2018,
            keyFeatures: [
                "Fast history, search, and diffs on large repositories",
                "Powerful commit search",
                "Three-column merge tool",
                "Line and hunk staging",
                "Blame and file history",
                "Command palette and keyboard-driven workflow"
            ],
            bestFor: "Best for keyboard-driven developers who want speed and detailed diffs",
            shortBestFor: "Keyboard-driven speed, search, and diffs",
            pros: ["Very fast", "Excellent search and diffs", "Runs on Linux too", "Keyboard-centric"],
            cons: ["No pull request or hosting integration", "License needed for continued use", "Assumes you already know Git"]
        },
        {
            name:"SmartGit",
            description:"SmartGit from syntevo is a long-running, feature-rich Git client for Windows, Mac, and Linux. It includes a three-way conflict solver, an index editor for staging individual lines, interactive rebase with split and squash, pull request support for popular hosts, and integrations with Jira and CI servers such as Jenkins and TeamCity. It is a Java application with official portable builds. SmartGit is free for eligible non-commercial use such as hobby, education, and open-source projects; commercial use needs a paid license.",
            price:"Free for non-commercial use; paid for commercial use",
            os:"Windows, Mac, & Linux",
            website:"https://www.smartgit.dev",
            keyFeatures: [
                "Three-way conflict solver",
                "Line-level staging with the index editor",
                "Interactive rebase with split and squash",
                "Pull request support for popular hosts",
                "Jira, Jenkins, and TeamCity integrations",
                "Portable builds available"
            ],
            bestFor: "Best for developers who want a very complete cross-platform client",
            shortBestFor: "Feature-rich cross-platform client",
            pros: ["Very complete feature set", "Runs on Linux", "Strong conflict solver", "Perpetual license option"],
            cons: ["Java-based and heavier on memory", "Interface takes time to learn", "Free license excludes commercial work"]
        },
        {
            name:"GitButler",
            description:"GitButler is a newer Git client for Windows, Mac, and Linux that changes how you work with branches. Instead of checking out one branch at a time, you can work on several branches in the same working directory, stack branches for review, and undo actions through an operations log. It can create pull requests on GitHub and GitLab and optionally draft commit messages and branch names with AI. GitButler is free and source-available under a Fair Source license, and it comes with a companion command-line tool.",
            price:"Free (Fair Source license)",
            os:"Windows, Mac, & Linux",
            website:"https://gitbutler.com",
            keyFeatures: [
                "Work on several branches in one working directory",
                "Stacked branches for review",
                "Undo through an operations log",
                "Pull requests for GitHub and GitLab",
                "Optional AI-drafted commit messages and branch names",
                "Companion command-line tool"
            ],
            bestFor: "Best for developers who juggle several branches at once",
            shortBestFor: "Parallel and stacked branches",
            pros: ["Unique parallel-branch workflow", "Undo for operations", "Free to use", "Runs on Linux"],
            cons: ["A different mental model from classic Git", "Adds its own workspace branch and hooks to repositories", "Needs care when mixed with other Git tools"]
        },
        {
            name:"Git Extensions",
            description:"Git Extensions is a free, open-source Git client for Windows that has been developed since 2008. It offers a commit graph, interactive rebase, staging, stash, submodule support, a plugin system, and integration with Visual Studio. It suits developers who want many Git features on Windows without paying for a license, although its dense interface can feel busy to newcomers.",
            price:"Free (open source)",
            os:"Windows",
            website:"https://gitextensions.github.io",
            firstReleaseYear: 2008,
            keyFeatures: [
                "Commit graph and history browser",
                "Interactive rebase",
                "Submodule support",
                "Visual Studio integration",
                "Plugin system",
                "Free and open source"
            ],
            bestFor: "Best free, full-featured Git client for Windows",
            shortBestFor: "Free, full-featured client on Windows",
            pros: ["Free and open source", "Many advanced features", "Visual Studio integration"],
            cons: ["Windows only", "Busy interface for beginners"]
        },
        {
            name:"Git Cola",
            description:"Git Cola is a free, open-source Git client written in Python that runs on Windows, Mac, and Linux. It is built around careful staging: you can stage whole files, individual hunks, or single lines. It includes a history viewer, an interactive rebase editor, keyboard shortcuts, themes, and spell checking for commit messages. It has no hosting or pull request features.",
            price:"Free (open source)",
            os:"Windows, Mac, & Linux",
            website:"https://git-cola.github.io",
            keyFeatures: [
                "Stage files, hunks, or single lines",
                "History viewer",
                "Interactive rebase editor",
                "Keyboard shortcuts and themes",
                "Spell checking for commit messages"
            ],
            bestFor: "Best lightweight open-source client for precise staging",
            shortBestFor: "Lightweight, staging-focused open-source client",
            pros: ["Free and open source", "Precise staging", "Lightweight", "Runs on Linux"],
            cons: ["Plain interface", "No hosting or pull request features"]
        },
        {
            name:"Gittyup",
            description:"Gittyup is the community continuation of GitAhead, a graphical Git client that is no longer developed. It runs on Windows, Mac, and Linux and offers a graphical history browser, line-level staging, history search and filtering, and commit templates. Gittyup is free and open source.",
            price:"Free (open source)",
            os:"Windows, Mac, & Linux",
            website:"https://github.com/Murmele/Gittyup",
            keyFeatures: [
                "Graphical history browser",
                "Line-level staging",
                "History search and filtering",
                "Commit templates",
                "Free and open source"
            ],
            bestFor: "Best free graphical history browser for GitAhead users",
            shortBestFor: "Free graphical history browser (GitAhead successor)",
            pros: ["Free and open source", "Line-level staging", "Runs on Linux"],
            cons: ["Fewer integrations than commercial clients", "Smaller community"]
        }
    ];
}
