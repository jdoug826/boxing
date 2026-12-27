# Files

```
boxing-coach/
├── HANDOFF.md                         Tool-agnostic project handoff: product rules, deploy, status, blocked voice render
├── index.html                         The coach app: class player, layout, sub-routine picker, session agenda, English voice settings, preview, and paste-first capture
├── manifest.webmanifest               Web app manifest for Add to Home Screen
├── sw.js                              Service worker that caches the three app files
├── .cursor/rules/
│   ├── claude-handoff.mdc             Claude-format log, status, and file list after each task
│   └── project-handoff.mdc            Keep HANDOFF.md and the handoff files current for any tool
└── handoff/
    ├── LOG.md                         Task log, newest entry first
    ├── STATUS.md                      Current snapshot: URL, workout, picker, agenda, settings, capture, issues
    └── FILES.md                       This file
```
