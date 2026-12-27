# Files

```
boxing-coach/
├── HANDOFF.md                         Tool-agnostic project handoff: product rules, deploy, status
├── index.html                         The coach app: class player, layout, chapter picker, workout time, combo notes, session agenda, English voice settings, preview, and paste-first capture
├── manifest.webmanifest               Web app manifest for Add to Home Screen
├── sw.js                              Service worker that caches the three app files; this branch uses cache heavy-bag-coach-v8
├── .cursor/rules/
│   ├── claude-handoff.mdc             Claude-format log, status, and file list after each task
│   └── project-handoff.mdc            Keep HANDOFF.md and the handoff files current for any tool
└── handoff/
    ├── LOG.md                         Task log, newest entry first
    ├── STATUS.md                      Current snapshot: live URL, branch chapters, workout time, cache, issues
    └── FILES.md                       This file
```
