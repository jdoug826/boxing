# Files

```
boxing-coach/
├── HANDOFF.md                         Tool-agnostic project handoff: product rules, deploy, status
├── index.html                         The coach app: class player, saved Charon cues, Safari fallback, chapter picker, workout time, combo notes, agenda, capture
├── manifest.webmanifest               Web app manifest for Add to Home Screen
├── sw.js                              Service worker that caches the app files and saved cue audio; this branch uses cache heavy-bag-coach-v9
├── cues/
│   ├── manifest.json                  Map of spoken cue lines to saved Charon MP3 files
│   ├── 01c19192a2411b52.mp3         Saved Charon cue audio
│   ├── 02bc475b82e96dec.mp3         Saved Charon cue audio
│   ├── 032afd7bf697ce2f.mp3         Saved Charon cue audio
│   ├── 03ee7cb975d6df3f.mp3         Saved Charon cue audio
│   ├── 049423451280ac3d.mp3         Saved Charon cue audio
│   ├── 062c5b0c7b67df00.mp3         Saved Charon cue audio
│   ├── 06635bbe71facc82.mp3         Saved Charon cue audio
│   ├── 07fc9d299e33f1b0.mp3         Saved Charon cue audio
│   ├── 09f3d15f863dba27.mp3         Saved Charon cue audio
│   ├── 0a0db4611254bc61.mp3         Saved Charon cue audio
│   ├── 0b373f73ff297cba.mp3         Saved Charon cue audio
│   ├── 0c5fef20e384c82e.mp3         Saved Charon cue audio
│   ├── 0cbde58e205fca25.mp3         Saved Charon cue audio
│   ├── 0f0077a6e9db4121.mp3         Saved Charon cue audio
│   ├── 110cd3d2142f9aa6.mp3         Saved Charon cue audio
│   ├── 14e8800976b84f4a.mp3         Saved Charon cue audio
│   ├── 1663e30ee5ab8a7b.mp3         Saved Charon cue audio
│   ├── 17d93daf5ad0f37a.mp3         Saved Charon cue audio
│   ├── 1d1f77aac9099913.mp3         Saved Charon cue audio
│   ├── 1e0db1ee2f044043.mp3         Saved Charon cue audio
│   ├── 1eecb80481d464cb.mp3         Saved Charon cue audio
│   ├── 206bbc0a4b1f6464.mp3         Saved Charon cue audio
│   ├── 23d95228033ae6be.mp3         Saved Charon cue audio
│   ├── 295b20974a248f18.mp3         Saved Charon cue audio
│   ├── 2eaf6d123bc9769f.mp3         Saved Charon cue audio
│   ├── 2fda886feb40c0a3.mp3         Saved Charon cue audio
│   ├── 31784f6a6d6bd6e5.mp3         Saved Charon cue audio
│   ├── 31d03f6450921125.mp3         Saved Charon cue audio
│   ├── 3327955142d5cd83.mp3         Saved Charon cue audio
│   ├── 365bd5772d46935a.mp3         Saved Charon cue audio
│   ├── 3772a527286d8f96.mp3         Saved Charon cue audio
│   ├── 38ab638a7afa3c7f.mp3         Saved Charon cue audio
│   ├── 3aefc7fbff3e8164.mp3         Saved Charon cue audio
│   ├── 411b1a40fd8956f7.mp3         Saved Charon cue audio
│   ├── 41e7b87b1e2ddec9.mp3         Saved Charon cue audio
│   ├── 4652377f63d3651b.mp3         Saved Charon cue audio
│   ├── 49124c87c8f6072d.mp3         Saved Charon cue audio
│   ├── 49d2e1849a4f6b41.mp3         Saved Charon cue audio
│   ├── 4ac188d908b26917.mp3         Saved Charon cue audio
│   ├── 507c285b248fc9a9.mp3         Saved Charon cue audio
│   ├── 53ea9a9226c895c1.mp3         Saved Charon cue audio
│   ├── 53ef8932573b5fb4.mp3         Saved Charon cue audio
│   ├── 553a1d8eecf9a4be.mp3         Saved Charon cue audio
│   ├── 5d4295c182925ed7.mp3         Saved Charon cue audio
│   ├── 5d97a0d6707f088e.mp3         Saved Charon cue audio
│   ├── 5ef02ab36d40b51b.mp3         Saved Charon cue audio
│   ├── 5f240192f68d4aea.mp3         Saved Charon cue audio
│   ├── 68d0df1767b9214a.mp3         Saved Charon cue audio
│   ├── 69f2f9648045333a.mp3         Saved Charon cue audio
│   ├── 6b56d31d85a14af7.mp3         Saved Charon cue audio
│   ├── 6b9f8ff75ecadb16.mp3         Saved Charon cue audio
│   ├── 6c9cf38f49e22e0b.mp3         Saved Charon cue audio
│   ├── 6e41d18eef685967.mp3         Saved Charon cue audio
│   ├── 6f43a2779c1c9b11.mp3         Saved Charon cue audio
│   ├── 703ef1d0fb44178f.mp3         Saved Charon cue audio
│   ├── 70600e25156d2b1a.mp3         Saved Charon cue audio
│   ├── 71d5eca189c61d9a.mp3         Saved Charon cue audio
│   ├── 73b27409e8a7cd06.mp3         Saved Charon cue audio
│   ├── 7447aae584edb4e4.mp3         Saved Charon cue audio
│   ├── 76930df5254a6a72.mp3         Saved Charon cue audio
│   ├── 76c92820aa7e19d6.mp3         Saved Charon cue audio
│   ├── 7918198294cfbf96.mp3         Saved Charon cue audio
│   ├── 7b1fda344b4e50fd.mp3         Saved Charon cue audio
│   ├── 7c73c55a93dfc17d.mp3         Saved Charon cue audio
│   ├── 7d053227076d3709.mp3         Saved Charon cue audio
│   ├── 7d249110b5c348ad.mp3         Saved Charon cue audio
│   ├── 7d39a0451ba0e190.mp3         Saved Charon cue audio
│   ├── 8159187d9d5ca6d9.mp3         Saved Charon cue audio
│   ├── 833315c1f4e091b5.mp3         Saved Charon cue audio
│   ├── 843a72515668a965.mp3         Saved Charon cue audio
│   ├── 8779325e2e09b971.mp3         Saved Charon cue audio
│   ├── 8b2fad1b1b015f8e.mp3         Saved Charon cue audio
│   ├── 8bd9648e44908c5b.mp3         Saved Charon cue audio
│   ├── 8cd5a8d49fe0327a.mp3         Saved Charon cue audio
│   ├── 8d543a509a456080.mp3         Saved Charon cue audio
│   ├── 8eaa6c99414d24fb.mp3         Saved Charon cue audio
│   ├── 8f17a657a466b1d8.mp3         Saved Charon cue audio
│   ├── 8f66d89364b51e4a.mp3         Saved Charon cue audio
│   ├── 8fc40aef45e123d1.mp3         Saved Charon cue audio
│   ├── 93951962599b8a62.mp3         Saved Charon cue audio
│   ├── 947bf49f8d84fc3b.mp3         Saved Charon cue audio
│   ├── 956dba3637237dfd.mp3         Saved Charon cue audio
│   ├── 957d728146b06d8b.mp3         Saved Charon cue audio
│   ├── 96b9b6f136459066.mp3         Saved Charon cue audio
│   ├── 9feb1cb169acc66c.mp3         Saved Charon cue audio
│   ├── a31234452d848ea8.mp3         Saved Charon cue audio
│   ├── a38b149d63924fa0.mp3         Saved Charon cue audio
│   ├── a60d366eee086e68.mp3         Saved Charon cue audio
│   ├── a651965be8c4d0bd.mp3         Saved Charon cue audio
│   ├── a75893997ee92de8.mp3         Saved Charon cue audio
│   ├── ac8686c974f8d9ff.mp3         Saved Charon cue audio
│   ├── adf8d75cb7c370d1.mp3         Saved Charon cue audio
│   ├── af24b8ef2b11d1e5.mp3         Saved Charon cue audio
│   ├── b055369ad2e98bba.mp3         Saved Charon cue audio
│   ├── b32461afcba83fdc.mp3         Saved Charon cue audio
│   ├── b6f0e06676436ff9.mp3         Saved Charon cue audio
│   ├── b7848a4c4719b2eb.mp3         Saved Charon cue audio
│   ├── b7863c90a5bd81ec.mp3         Saved Charon cue audio
│   ├── b7c08e70c8991806.mp3         Saved Charon cue audio
│   ├── b7e24ef3bfe2d963.mp3         Saved Charon cue audio
│   ├── bae84a90bd49eebe.mp3         Saved Charon cue audio
│   ├── bb92beddd299dd28.mp3         Saved Charon cue audio
│   ├── c29f3ab3c3ac390d.mp3         Saved Charon cue audio
│   ├── c54c95c6ac141d23.mp3         Saved Charon cue audio
│   ├── c57b10f5b2d17cb8.mp3         Saved Charon cue audio
│   ├── c5d4ff8da324b336.mp3         Saved Charon cue audio
│   ├── c9345a4e6e175b03.mp3         Saved Charon cue audio
│   ├── ca9a540e250b9fc3.mp3         Saved Charon cue audio
│   ├── ccd4d5c869990c6c.mp3         Saved Charon cue audio
│   ├── cf06066a1e0e3dfc.mp3         Saved Charon cue audio
│   ├── d4068bb6ddc2c8ba.mp3         Saved Charon cue audio
│   ├── d501d5af33c0d107.mp3         Saved Charon cue audio
│   ├── d7036768e4d8936d.mp3         Saved Charon cue audio
│   ├── d9e2b4a3e2ac3565.mp3         Saved Charon cue audio
│   ├── db88e30677695b7c.mp3         Saved Charon cue audio
│   ├── dc91becfbc0e298f.mp3         Saved Charon cue audio
│   ├── dfc66d4df9a6ef85.mp3         Saved Charon cue audio
│   ├── e018c97c727165b9.mp3         Saved Charon cue audio
│   ├── e559daa1e155bc88.mp3         Saved Charon cue audio
│   ├── e72fe229d7e6cdcc.mp3         Saved Charon cue audio
│   ├── e73b918a4ef9d355.mp3         Saved Charon cue audio
│   ├── e74eb1efbe2a80c7.mp3         Saved Charon cue audio
│   ├── eb22b19bbfb4a1ef.mp3         Saved Charon cue audio
│   ├── ed287b09b7ac7a02.mp3         Saved Charon cue audio
│   ├── ef81a5fadf1737ff.mp3         Saved Charon cue audio
│   ├── f1b55c26817b28d2.mp3         Saved Charon cue audio
│   ├── f1d45a6a8160d32d.mp3         Saved Charon cue audio
│   ├── f27008015da4c917.mp3         Saved Charon cue audio
│   ├── f65af5322231d217.mp3         Saved Charon cue audio
│   ├── f9d01b04d06adac4.mp3         Saved Charon cue audio
│   ├── fafc5c6213c51aa9.mp3         Saved Charon cue audio
│   ├── fc7c83e7a85c3f0a.mp3         Saved Charon cue audio
│   └── fdedcdb3b848b464.mp3         Saved Charon cue audio
├── .cursor/rules/
│   ├── claude-handoff.mdc             Claude-format log, status, and file list after each task
│   └── project-handoff.mdc            Keep HANDOFF.md and the handoff files current for any tool
└── handoff/
    ├── LOG.md                         Task log, newest entry first
    ├── STATUS.md                      Current snapshot: URL, chapters, workout time, saved cues, cache, issues
    └── FILES.md                       This file
```
