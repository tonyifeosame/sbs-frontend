# Legacy asset register

Every static asset of the legacy frontend. The SHA-256 column is machine-checked: guard **FG-5 (c)** (`scripts/ci-guards.mjs`) fails the build if any file under `public/` has one of these hashes, so no legacy asset is shipped by accident. Bookmaker logos stay unshipped until W3-D15 (permission) is decided.

| Original path | Now at | Bytes | SHA-256 | Origin | Licence status | Shipped |
|---|---|---|---|---|---|---|
| `public/favicon.ico` | deleted (history only) | 3870 | `3d10f7da6c603178340081668c4ac5b3ae9743ca9a262ab0fcd312fbb9f48bdd` | Create React App default | CRA template (MIT) | no |
| `public/index.html` | deleted (history only) | 1764 | `12a1b162e333264616245d82eae52fd038e32fad9bbc367c01e1660f91ba8c05` | Create React App default | CRA template (MIT) | no |
| `public/logo192.png` | deleted (history only) | 5347 | `c386396ec70db3608075b5fbfaac4ab1ccaa86ba05a68ab393ec551eb66c3e00` | Create React App default | CRA template (MIT) | no |
| `public/logo512.png` | deleted (history only) | 9664 | `9ea4f4da7050c0cc408926f6a39c253624e9babb1d43c7977cd821445a60b461` | Create React App default | CRA template (MIT) | no |
| `public/logos/1xbet.png` | `legacy/cra-2025/public/logos/1xbet.png` | 4965 | `770595c44b36b239cb8b6a143aa6d2ee58d13108760aaae334b4cdae5625e453` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/logos/22bet.png` | `legacy/cra-2025/public/logos/22bet.png` | 5812 | `adf89a1f4f69e5c8aa7518cf5fffac4a345aa547c12e341694302f2f9a443f76` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/logos/bet9ja.png` | `legacy/cra-2025/public/logos/bet9ja.png` | 99343 | `279ea60a279ddb01fd6dd2991e68f61e271f57fda0562fdce9f2192af85fc7ca` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/logos/betking.png` | `legacy/cra-2025/public/logos/betking.png` | 7860 | `a2b7d2f7de28841ce33b782577daec139b18e06626e770bbbcc87e1ae03ac169` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/logos/betway.png` | `legacy/cra-2025/public/logos/betway.png` | 5627 | `7d49e93bd98c39e7dbba750403789cb1083cd61ab540770f9c65245777918b03` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/logos/merrybet.png` | `legacy/cra-2025/public/logos/merrybet.png` | 9958 | `91c9cf6c719e17aafc5f96282f17330bf805da3c9de3a2dca2c09f55c4237bd2` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/logos/nairabet.png` | `legacy/cra-2025/public/logos/nairabet.png` | 6704 | `0f465ae753679bae119f9ccd51f96301d3a0a4e29eff1b7337fd6e2c5d76400d` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/logos/sportybet.png` | `legacy/cra-2025/public/logos/sportybet.png` | 8686 | `9681dae7469e9148a1dfba75cf2c036b870831457a9ad6c73df9f282b152b6ee` | Bookmaker logo (third-party trademark); origin and licence unknown | Unknown — W3-D15 [LEGAL] | no |
| `public/manifest.json` | deleted (history only) | 517 | `33fdb99cc2cd3ad8e1815b18b7005eb3f58048990d80ee7c73aed28ab69a4e19` | Create React App default | CRA template (MIT) | no |
| `public/robots.txt` | deleted (history only) | 70 | `e5ab0d231eeb01b4a982d1c79a6729cac9797ad15a69247e4f28ba6afc149b4c` | Create React App default | CRA template (MIT) | no |
