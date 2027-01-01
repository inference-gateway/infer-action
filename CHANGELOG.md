## [0.60.6](https://github.com/inference-gateway/infer-action/compare/v0.60.5...v0.60.6) (2027-01-01)

### Bug Fixes

* install on runners where /usr/local/bin is not writable and a Bun is in use ([#529](https://github.com/inference-gateway/infer-action/issues/529)) ([029ca37](https://github.com/inference-gateway/infer-action/commit/029ca378dc759f4f133fc8febe0b835edcb091b6))

### Maintenance

* **deps:** bump actions/create-github-app-token ([#528](https://github.com/inference-gateway/infer-action/issues/528)) ([2ecbcf7](https://github.com/inference-gateway/infer-action/commit/2ecbcf79edb7711f0d18e78c8c855b5d1da730df))

### Continuous Integration

* set up orchestrators from repos.yaml ([#527](https://github.com/inference-gateway/infer-action/issues/527)) ([fbfb044](https://github.com/inference-gateway/infer-action/commit/fbfb0446b17576ad19d51e140c2ba5a9e2a91645))

## [0.60.5](https://github.com/inference-gateway/infer-action/compare/v0.60.4...v0.60.5) (2026-12-22)

### Documentation

* add computer-use and record-demo examples with trusted gate ([#523](https://github.com/inference-gateway/infer-action/issues/523)) ([d5831c8](https://github.com/inference-gateway/infer-action/commit/d5831c8b3492035c6a52a9d9fb5959d4824bc3d7))
* add self-hosted model examples for ollama and llama.cpp ([#524](https://github.com/inference-gateway/infer-action/issues/524)) ([a43269c](https://github.com/inference-gateway/infer-action/commit/a43269c8a31e681b39454168d6dbbd1adea90611)), closes [#518](https://github.com/inference-gateway/infer-action/issues/518)
* align bash allow-list docs with pinned CLI v0.270.3 ([#520](https://github.com/inference-gateway/infer-action/issues/520)) ([ef8a322](https://github.com/inference-gateway/infer-action/commit/ef8a322993986ca3264a261e371a8119a061185d))
* describe review-inline for inline review-comment triggers ([#521](https://github.com/inference-gateway/infer-action/issues/521)) ([4f63f20](https://github.com/inference-gateway/infer-action/commit/4f63f20c1a9b741a78abe348c74f5494c8829f70))
* fix quick start permissions and reminder example schema ([#522](https://github.com/inference-gateway/infer-action/issues/522)) ([d2c2bea](https://github.com/inference-gateway/infer-action/commit/d2c2bead4ae8b4cc338591da494f9d6ec204b82a)), closes [#517](https://github.com/inference-gateway/infer-action/issues/517)

### Maintenance

* **deps:** bump default CLI version to v0.276.3 ([#526](https://github.com/inference-gateway/infer-action/issues/526)) ([5b10fc4](https://github.com/inference-gateway/infer-action/commit/5b10fc440d6368acab422b34b79353db99cfc500))
* **deps:** bump peter-evans/create-pull-request ([#525](https://github.com/inference-gateway/infer-action/issues/525)) ([96d7953](https://github.com/inference-gateway/infer-action/commit/96d79536d6d670dfe7a5dc7fedf1342df418d9cd))

## [0.60.4](https://github.com/inference-gateway/infer-action/compare/v0.60.3...v0.60.4) (2026-12-07)

### Maintenance

* **deps:** bump default CLI version to v0.270.3 ([#514](https://github.com/inference-gateway/infer-action/issues/514)) ([32c9b98](https://github.com/inference-gateway/infer-action/commit/32c9b98ac68267c6b1701fe096556a03e256dea7))

## [0.60.3](https://github.com/inference-gateway/infer-action/compare/v0.60.2...v0.60.3) (2026-12-07)

### Maintenance

* **deps:** bump actions/setup-node ([#512](https://github.com/inference-gateway/infer-action/issues/512)) ([8cb5e15](https://github.com/inference-gateway/infer-action/commit/8cb5e158f92b946c26cbf6f1f9b716e07956362a))

### Continuous Integration

* **release:** bump semantic-release to 26.0.1 on node 26 ([#513](https://github.com/inference-gateway/infer-action/issues/513)) ([b4f5673](https://github.com/inference-gateway/infer-action/commit/b4f56731d1d42a3461543dd4af8c90d3b7282ca3))

## [0.60.2](https://github.com/inference-gateway/infer-action/compare/v0.60.1...v0.60.2) (2026-12-07)

### Continuous Integration

* drop unused GITHUB_TOKEN write scopes in release workflows ([#511](https://github.com/inference-gateway/infer-action/issues/511)) ([7f46db9](https://github.com/inference-gateway/infer-action/commit/7f46db94c2efa9dff2236e945a9d94405a3e9f4e)), closes [#510](https://github.com/inference-gateway/infer-action/issues/510)

## [0.60.1](https://github.com/inference-gateway/infer-action/compare/v0.60.0...v0.60.1) (2026-12-06)

### Maintenance

* **deps:** bump default CLI version to v0.270.2 ([#508](https://github.com/inference-gateway/infer-action/issues/508)) ([65a5875](https://github.com/inference-gateway/infer-action/commit/65a5875f2068c8eb45e3ad5e88591ba73348e26c))
* **deps:** bump flox dependencies to latest ([#497](https://github.com/inference-gateway/infer-action/issues/497)) ([2d817b3](https://github.com/inference-gateway/infer-action/commit/2d817b3b82ad6be8daad632ba953e8d6add87568))

### Refactoring

* **otel:** bump collector to 0.166.0 and use otlp_http ([#506](https://github.com/inference-gateway/infer-action/issues/506)) ([f4076b0](https://github.com/inference-gateway/infer-action/commit/f4076b0b07ce58bc72c76853bd07932413108fc1)), closes [#502](https://github.com/inference-gateway/infer-action/issues/502)
* **prelude:** share positive integer env var parsing ([#507](https://github.com/inference-gateway/infer-action/issues/507)) ([a2af15c](https://github.com/inference-gateway/infer-action/commit/a2af15c306931d71d8cf5b9157d8953d9d33aa75))
* **report:** derive cooking comment presence from its id ([#504](https://github.com/inference-gateway/infer-action/issues/504)) ([db26017](https://github.com/inference-gateway/infer-action/commit/db26017e84219adc87fc7495ce1771f08246b896)), closes [#498](https://github.com/inference-gateway/infer-action/issues/498)
* **report:** skip infer traces and stats when debug is off ([#503](https://github.com/inference-gateway/infer-action/issues/503)) ([3ddf5de](https://github.com/inference-gateway/infer-action/commit/3ddf5dea933ebe1e5005b04371a151e538e08710))
* **runner:** drop unread result step output ([#505](https://github.com/inference-gateway/infer-action/issues/505)) ([2220b35](https://github.com/inference-gateway/infer-action/commit/2220b35537c268f892dde9b4fdee878683297651)), closes [#500](https://github.com/inference-gateway/infer-action/issues/500)

## [0.60.0](https://github.com/inference-gateway/infer-action/compare/v0.59.13...v0.60.0) (2026-12-05)

### Features

* **action:** authenticate git push from the github-token input ([#493](https://github.com/inference-gateway/infer-action/issues/493)) ([52b77c2](https://github.com/inference-gateway/infer-action/commit/52b77c22112631f3b8a1468a8ebb539d86b3b2fd))

### Bug Fixes

* **action:** narrow git push allow-list to fast-forward pushes of a named branch ([#495](https://github.com/inference-gateway/infer-action/issues/495)) ([e634bc8](https://github.com/inference-gateway/infer-action/commit/e634bc8c0756000420d7c655703c0233a029fef2))
* **action:** verify Infer CLI release checksum before extracting ([#494](https://github.com/inference-gateway/infer-action/issues/494)) ([79409e3](https://github.com/inference-gateway/infer-action/commit/79409e3cd35cc69a13876a1b1031d6d6c057a5c4))
* **ci:** stop persisting checkout credentials in CI and bump workflows ([#486](https://github.com/inference-gateway/infer-action/issues/486)) ([786d2cf](https://github.com/inference-gateway/infer-action/commit/786d2cf78a98cafd4a9ed4b23654e1e9e94ce358))

### Maintenance

* **deps:** bump Bun from 1.3.13 to 1.4.5 and regenerate dist ([#492](https://github.com/inference-gateway/infer-action/issues/492)) ([2102a09](https://github.com/inference-gateway/infer-action/commit/2102a09b137904668ebb372c4411c4fc07149966))
* **deps:** bump default CLI version to v0.270.0 ([#496](https://github.com/inference-gateway/infer-action/issues/496)) ([21400c8](https://github.com/inference-gateway/infer-action/commit/21400c8a57ebf81940088e204e895b18e88ba4f2))

### Refactoring

* **context:** one toPrComment mapper instead of three inline copies ([#487](https://github.com/inference-gateway/infer-action/issues/487)) ([4653d67](https://github.com/inference-gateway/infer-action/commit/4653d67da554243641684790fb2fda0889346832))
* **github:** share comment pagination loop and redact check in GithubClient ([#488](https://github.com/inference-gateway/infer-action/issues/488)) ([ab4f121](https://github.com/inference-gateway/infer-action/commit/ab4f121688d3ff0f976eaeacbe32c7b5d350db5b)), references [#487](https://github.com/inference-gateway/infer-action/issues/487)
* **prelude:** share cooking-id parsing, step-summary append and main-branch guard ([#491](https://github.com/inference-gateway/infer-action/issues/491)) ([ddc12cf](https://github.com/inference-gateway/infer-action/commit/ddc12cf124037e013150ab745c94c39cd5c5671b))
* **report:** drop unreachable truncation branch and merge details blocks ([#489](https://github.com/inference-gateway/infer-action/issues/489)) ([611233e](https://github.com/inference-gateway/infer-action/commit/611233e3aeca679845f465002bf84352f07ad8ff))

## [0.59.13](https://github.com/inference-gateway/infer-action/compare/v0.59.12...v0.59.13) (2026-11-23)

### Maintenance

* **deps:** bump default CLI version to v0.267.0 ([#476](https://github.com/inference-gateway/infer-action/issues/476)) ([a99e3a6](https://github.com/inference-gateway/infer-action/commit/a99e3a65064ad43617c660c49280fe60ac5623a1))
* **deps:** bump the github-actions group with 2 updates ([#475](https://github.com/inference-gateway/infer-action/issues/475)) ([5f8ea09](https://github.com/inference-gateway/infer-action/commit/5f8ea09f65002f22e0283974a5277753fc49e795))

## [0.59.12](https://github.com/inference-gateway/infer-action/compare/v0.59.11...v0.59.12) (2026-11-22)

### Documentation

* **agents:** fix claims that no longer match the repo ([#472](https://github.com/inference-gateway/infer-action/issues/472)) ([7bb9e15](https://github.com/inference-gateway/infer-action/commit/7bb9e155f5f529e0171bdd90bfa5194d07ad52d5))

### Maintenance

* **deps:** bump default CLI version to v0.265.4 ([#473](https://github.com/inference-gateway/infer-action/issues/473)) ([4233fa4](https://github.com/inference-gateway/infer-action/commit/4233fa43e94837ee815143a9445826813d544e2b))
* **deps:** bump default CLI version to v0.266.0 ([#474](https://github.com/inference-gateway/infer-action/issues/474)) ([3998820](https://github.com/inference-gateway/infer-action/commit/3998820c0c89f11559701232360edc210f3eb633))

## [0.59.11](https://github.com/inference-gateway/infer-action/compare/v0.59.10...v0.59.11) (2026-11-18)

### Documentation

* **agents:** add code readability guidelines ([#467](https://github.com/inference-gateway/infer-action/issues/467)) ([5e440e2](https://github.com/inference-gateway/infer-action/commit/5e440e2359e194147b4b0d72e33fc6c3cbc1e4ae))

### Maintenance

* **deps:** bump default CLI version to v0.263.0 ([#471](https://github.com/inference-gateway/infer-action/issues/471)) ([eec9b47](https://github.com/inference-gateway/infer-action/commit/eec9b47771d238473aa67fcdd2f68fd19452993d))

### Refactoring

* apply code readability guidelines ([#470](https://github.com/inference-gateway/infer-action/issues/470)) ([e84ffaf](https://github.com/inference-gateway/infer-action/commit/e84ffaf89aa2d1beed9ff873193b66d3eab6f96f)), closes [#468](https://github.com/inference-gateway/infer-action/issues/468)

## [0.59.10](https://github.com/inference-gateway/infer-action/compare/v0.59.9...v0.59.10) (2026-11-17)

### Bug Fixes

* **artifacts:** collect the CLI's per-session artifacts directories ([#453](https://github.com/inference-gateway/infer-action/issues/453)) ([798240a](https://github.com/inference-gateway/infer-action/commit/798240a5067bc7a750a539da91610b57bc3db52f))

### Documentation

* align input descriptions and README bash baseline with CLI v0.262.0 ([#464](https://github.com/inference-gateway/infer-action/issues/464)) ([e33ee15](https://github.com/inference-gateway/infer-action/commit/e33ee15aa63fe243f09cbad92e4cd8e93391ff68))
* **examples:** add a time-budget example with job timeout and action outputs ([#466](https://github.com/inference-gateway/infer-action/issues/466)) ([c44b53b](https://github.com/inference-gateway/infer-action/commit/c44b53b01ffd603118ea72a11fd71a28853e48f3))
* **examples:** add reminders-config and task template override examples ([#465](https://github.com/inference-gateway/infer-action/issues/465)) ([0e1d08d](https://github.com/inference-gateway/infer-action/commit/0e1d08d063857e5c65c1d14f075e38f2f5be8b02)), references [#464](https://github.com/inference-gateway/infer-action/issues/464)
* **examples:** make with-inline-review.yml able to trigger inline reviews ([#462](https://github.com/inference-gateway/infer-action/issues/462)) ([1006b31](https://github.com/inference-gateway/infer-action/commit/1006b31411c3f0e7ad74b5b7ed5aad9055904a78))
* **readme:** correct minimum CLI version to v0.166.0 for the headless subcommand ([#456](https://github.com/inference-gateway/infer-action/issues/456)) ([7bce308](https://github.com/inference-gateway/infer-action/commit/7bce3089839b9f8eabb896f3cd112556d3735bae))
* **readme:** sync demo-recording snippet and act dry-run sample with the code ([#463](https://github.com/inference-gateway/infer-action/issues/463)) ([4428ed7](https://github.com/inference-gateway/infer-action/commit/4428ed7d9459790fe614549d1ecbedde50cbf161))

### Continuous Integration

* set up orchestrators from repos.yaml ([#454](https://github.com/inference-gateway/infer-action/issues/454)) ([61d83f8](https://github.com/inference-gateway/infer-action/commit/61d83f80d4d537f7b60e8c26dd57dff84f852bfe))

## [0.59.9](https://github.com/inference-gateway/infer-action/compare/v0.59.8...v0.59.9) (2026-11-16)

### Maintenance

* **deps:** bump default CLI version to v0.262.0 ([#452](https://github.com/inference-gateway/infer-action/issues/452)) ([a121977](https://github.com/inference-gateway/infer-action/commit/a1219773e6eaea332719ba6d1c8b12cb2a4ce10d))
* **deps:** bump flox dependencies to latest ([#448](https://github.com/inference-gateway/infer-action/issues/448)) ([69df95e](https://github.com/inference-gateway/infer-action/commit/69df95e42a01605817b4a1eaa41ce6a67a996f90))
* **deps:** bump flox dependencies to latest ([#449](https://github.com/inference-gateway/infer-action/issues/449)) ([0f12399](https://github.com/inference-gateway/infer-action/commit/0f123992b236caea78d66038371bc9605a458a9b))
* **deps:** bump peter-evans/create-pull-request ([#451](https://github.com/inference-gateway/infer-action/issues/451)) ([8f58d35](https://github.com/inference-gateway/infer-action/commit/8f58d359e9716c9d49ec52a915395b3b9afeec7e))

### Continuous Integration

* align Dependabot schedule and grouping ([#450](https://github.com/inference-gateway/infer-action/issues/450)) ([cd59d12](https://github.com/inference-gateway/infer-action/commit/cd59d12ed8feece6c859bde7d49ce58e15871efc))

## [0.59.8](https://github.com/inference-gateway/infer-action/compare/v0.59.7...v0.59.8) (2026-11-13)

### Maintenance

* **deps:** bump claude-code 2.1.308 -> 2.1.318 ([#445](https://github.com/inference-gateway/infer-action/issues/445)) ([d60e40b](https://github.com/inference-gateway/infer-action/commit/d60e40b4f62ca5366737ea32db48d067020a3da8))
* **deps:** bump default CLI version to v0.261.0 ([#447](https://github.com/inference-gateway/infer-action/issues/447)) ([6db2c29](https://github.com/inference-gateway/infer-action/commit/6db2c29f51c76f57ada45787945b5b3768a65cab))
* **deps:** bump peter-evans/create-pull-request ([#446](https://github.com/inference-gateway/infer-action/issues/446)) ([b91e725](https://github.com/inference-gateway/infer-action/commit/b91e7252cac299bab4fbacc31bc50858e56ba6c8))

## [0.59.7](https://github.com/inference-gateway/infer-action/compare/v0.59.6...v0.59.7) (2026-11-10)

### Maintenance

* **deps:** bump default CLI version to v0.254.0 ([#444](https://github.com/inference-gateway/infer-action/issues/444)) ([1d68388](https://github.com/inference-gateway/infer-action/commit/1d6838830c31bf9320a440b9beebb5d7fe3f5534))

## [0.59.6](https://github.com/inference-gateway/infer-action/compare/v0.59.5...v0.59.6) (2026-11-10)

### Maintenance

* **deps:** bump default CLI version to v0.252.0 ([#443](https://github.com/inference-gateway/infer-action/issues/443)) ([4f34fd4](https://github.com/inference-gateway/infer-action/commit/4f34fd4b9f1d8b7833d09736eeb812f0370cdef1))

## [0.59.5](https://github.com/inference-gateway/infer-action/compare/v0.59.4...v0.59.5) (2026-11-07)

### Maintenance

* **deps:** bump default CLI version to v0.246.0 ([#442](https://github.com/inference-gateway/infer-action/issues/442)) ([cd1f8b2](https://github.com/inference-gateway/infer-action/commit/cd1f8b249ff58369b17bd3a452d9676c9917dd41))

## [0.59.4](https://github.com/inference-gateway/infer-action/compare/v0.59.3...v0.59.4) (2026-11-05)

### Documentation

* **action:** document infer-action-wrap-up-time and the elapsed_minutes trigger ([#438](https://github.com/inference-gateway/infer-action/issues/438)) ([139074e](https://github.com/inference-gateway/infer-action/commit/139074ee177b663741edd99a3ed78a98bb58883d))
* fix stale CLI references in README and agents input ([#440](https://github.com/inference-gateway/infer-action/issues/440)) ([bdbd473](https://github.com/inference-gateway/infer-action/commit/bdbd473221686049c097e081bd73c177e8539ce5))
* **readme:** fix Outputs table rendering and drop duplicated direct-prompt block ([#439](https://github.com/inference-gateway/infer-action/issues/439)) ([877deba](https://github.com/inference-gateway/infer-action/commit/877debac833e7ae03d3f0b11fe2014dab58ac1c9))

### Maintenance

* **deps:** bump default CLI version to v0.244.0 ([#441](https://github.com/inference-gateway/infer-action/issues/441)) ([bd7930e](https://github.com/inference-gateway/infer-action/commit/bd7930e1a14f41a3c19b6a3a6e2892ef02439c14))

## [0.59.3](https://github.com/inference-gateway/infer-action/compare/v0.59.2...v0.59.3) (2026-11-03)

### Bug Fixes

* install the CLI from its release tarball ([#433](https://github.com/inference-gateway/infer-action/issues/433)) ([d2235ea](https://github.com/inference-gateway/infer-action/commit/d2235ea1a27ec28feac8c933ffa010d1803a4495)), references [inference-gateway/cli#1687](https://github.com/inference-gateway/cli/issues/1687)

### Maintenance

* **deps:** bump actions/setup-python ([#432](https://github.com/inference-gateway/infer-action/issues/432)) ([7fa5e2c](https://github.com/inference-gateway/infer-action/commit/7fa5e2c5f151395231d0d5f420531b4e248f4385))
* **deps:** bump default CLI version to v0.242.0 ([#434](https://github.com/inference-gateway/infer-action/issues/434)) ([b635dfd](https://github.com/inference-gateway/infer-action/commit/b635dfdcbb2719d98d4217f5c4983c0f4d0dc3f9))

## [0.59.2](https://github.com/inference-gateway/infer-action/compare/v0.59.1...v0.59.2) (2026-10-28)

### Maintenance

* **deps:** bump default CLI version to v0.238.0 ([#431](https://github.com/inference-gateway/infer-action/issues/431)) ([ec52686](https://github.com/inference-gateway/infer-action/commit/ec5268656ca79bea295210e04ed6b3e37dbfd77a))

## [0.59.1](https://github.com/inference-gateway/infer-action/compare/v0.59.0...v0.59.1) (2026-10-27)

### Maintenance

* **deps:** bump claude-code 2.1.296 -> 2.1.308 ([#429](https://github.com/inference-gateway/infer-action/issues/429)) ([2e567aa](https://github.com/inference-gateway/infer-action/commit/2e567aabca5885cc44804e07760b70a48cc6729b))
* **deps:** bump default CLI version to v0.237.0 ([#430](https://github.com/inference-gateway/infer-action/issues/430)) ([a695bb9](https://github.com/inference-gateway/infer-action/commit/a695bb9372615299da741bf75e0cae54f9dd20ca))

## [0.59.0](https://github.com/inference-gateway/infer-action/compare/v0.58.3...v0.59.0) (2026-10-26)

### Features

* **comments:** show the gateway version in the cooking comment identity line ([#428](https://github.com/inference-gateway/infer-action/issues/428)) ([25aa94b](https://github.com/inference-gateway/infer-action/commit/25aa94bce8ed0b5a44f4acd77e7b4c39149b7303))

### Maintenance

* **deps:** bump default CLI version to v0.235.0 ([#427](https://github.com/inference-gateway/infer-action/issues/427)) ([926fd46](https://github.com/inference-gateway/infer-action/commit/926fd465b7735ac2f389d18d01e5861c87845cba))

## [0.58.3](https://github.com/inference-gateway/infer-action/compare/v0.58.2...v0.58.3) (2026-10-21)

### Maintenance

* **deps:** bump default CLI version to v0.234.1 ([#426](https://github.com/inference-gateway/infer-action/issues/426)) ([f736cdd](https://github.com/inference-gateway/infer-action/commit/f736cdd7e1b83cc42d013aaadabaefbbda72776e))

## [0.58.2](https://github.com/inference-gateway/infer-action/compare/v0.58.1...v0.58.2) (2026-10-20)

### Maintenance

* **deps:** bump default CLI version to v0.234.0 ([#425](https://github.com/inference-gateway/infer-action/issues/425)) ([2266cc8](https://github.com/inference-gateway/infer-action/commit/2266cc86293010d72e35f8f164f14d9d029c34d3))

## [0.58.1](https://github.com/inference-gateway/infer-action/compare/v0.58.0...v0.58.1) (2026-10-20)

### Maintenance

* **deps:** bump default CLI version to v0.233.2 ([#424](https://github.com/inference-gateway/infer-action/issues/424)) ([ec11c28](https://github.com/inference-gateway/infer-action/commit/ec11c28f4aa3934bb88ea1572c8e49fe09ad47d7))

### Refactoring

* **compact:** default compact-auto-at to 80 ([#423](https://github.com/inference-gateway/infer-action/issues/423)) ([95a8f9f](https://github.com/inference-gateway/infer-action/commit/95a8f9f60e4ae8618129f4597be5caa45d8aa2d5))

## [0.58.0](https://github.com/inference-gateway/infer-action/compare/v0.57.0...v0.58.0) (2026-10-20)

### Features

* add a wall-clock time budget for the agent run ([#420](https://github.com/inference-gateway/infer-action/issues/420)) ([6674aad](https://github.com/inference-gateway/infer-action/commit/6674aad3e53f114a26d948f8181cb66e4f34595e)), references [inference-gateway/cli#1573](https://github.com/inference-gateway/cli/issues/1573) [cli#1575](https://github.com/cli/issues/1575)

### Maintenance

* **deps:** bump default CLI version to v0.233.0 ([#421](https://github.com/inference-gateway/infer-action/issues/421)) ([3bb828a](https://github.com/inference-gateway/infer-action/commit/3bb828a46f98c691056047de41dbe2759e74da76))
* **deps:** bump infer CLI v0.226.0 -> v0.231.1 ([#418](https://github.com/inference-gateway/infer-action/issues/418)) ([60f8c69](https://github.com/inference-gateway/infer-action/commit/60f8c696aa00511520e16543fbe256f71917fb93))

## [0.57.0](https://github.com/inference-gateway/infer-action/compare/v0.56.2...v0.57.0) (2026-10-19)

### Features

* **computer-use:** start a session D-Bus and AT-SPI with the virtual display ([#415](https://github.com/inference-gateway/infer-action/issues/415)) ([5cfb6c1](https://github.com/inference-gateway/infer-action/commit/5cfb6c1ab820e758fbc24e34f1d1b0af8d532277)), closes [#385](https://github.com/inference-gateway/infer-action/issues/385)

### Maintenance

* **deps:** bump claude-code 2.1.289 -> 2.1.296 ([#416](https://github.com/inference-gateway/infer-action/issues/416)) ([7f6b5b6](https://github.com/inference-gateway/infer-action/commit/7f6b5b6f51ab722d3e62fe13802f9578e03c719d))
* **deps:** bump default CLI version to v0.231.1 ([#417](https://github.com/inference-gateway/infer-action/issues/417)) ([b7c16de](https://github.com/inference-gateway/infer-action/commit/b7c16de81d655afd2054b2f54b6d803e0eac5a77))

## [0.56.2](https://github.com/inference-gateway/infer-action/compare/v0.56.1...v0.56.2) (2026-10-18)

### Maintenance

* **deps:** bump default CLI version to v0.230.2 ([#414](https://github.com/inference-gateway/infer-action/issues/414)) ([9d37900](https://github.com/inference-gateway/infer-action/commit/9d37900e6d6e73026c3afcc1a17d61666135affd))
* **deps:** bump the github-actions group with 3 updates ([#413](https://github.com/inference-gateway/infer-action/issues/413)) ([a512157](https://github.com/inference-gateway/infer-action/commit/a5121575431de4ce4ed5ccc74cc4d1cc02167c4b))

## [0.56.1](https://github.com/inference-gateway/infer-action/compare/v0.56.0...v0.56.1) (2026-10-12)

### Bug Fixes

* **runner:** pin action and CLI versions in the comment header for the whole run ([#412](https://github.com/inference-gateway/infer-action/issues/412)) ([778dadc](https://github.com/inference-gateway/infer-action/commit/778dadc94dbbe7c09c420f9315d2462a548cde43))

## [0.56.0](https://github.com/inference-gateway/infer-action/compare/v0.55.6...v0.56.0) (2026-10-12)

### Features

* **report:** surface the action and CLI versions in every run ([#411](https://github.com/inference-gateway/infer-action/issues/411)) ([5312f1f](https://github.com/inference-gateway/infer-action/commit/5312f1f9e02df3da0639c85ee92ccd531a4613f4))

### Maintenance

* **deps:** bump default CLI version to v0.229.0 ([#410](https://github.com/inference-gateway/infer-action/issues/410)) ([647d9f6](https://github.com/inference-gateway/infer-action/commit/647d9f61a90d7ffb2d6e4ddc3b7f2a8a57629bd1))
* **release:** 0.56.0 [skip ci] ([175daed](https://github.com/inference-gateway/infer-action/commit/175daedf51775c8074ccc517bc4b595741ccc0cc))

## [0.56.0](https://github.com/inference-gateway/infer-action/compare/v0.55.6...v0.56.0) (2026-10-12)

### Features

* **report:** surface the action and CLI versions in every run ([#411](https://github.com/inference-gateway/infer-action/issues/411)) ([5312f1f](https://github.com/inference-gateway/infer-action/commit/5312f1f9e02df3da0639c85ee92ccd531a4613f4))

### Maintenance

* **deps:** bump default CLI version to v0.229.0 ([#410](https://github.com/inference-gateway/infer-action/issues/410)) ([647d9f6](https://github.com/inference-gateway/infer-action/commit/647d9f61a90d7ffb2d6e4ddc3b7f2a8a57629bd1))

## [0.55.6](https://github.com/inference-gateway/infer-action/compare/v0.55.5...v0.55.6) (2026-10-11)

### Documentation

* **agents:** add code readability guidelines ([#401](https://github.com/inference-gateway/infer-action/issues/401)) ([841f6c6](https://github.com/inference-gateway/infer-action/commit/841f6c61e3b64fedf47d4f93c4a07d10aad14b53))
* clarify task-pr scope and system-prompt-pr vars ([#404](https://github.com/inference-gateway/infer-action/issues/404)) ([57d36fb](https://github.com/inference-gateway/infer-action/commit/57d36fb07b7c7e295d822f674d348a5ff23cd883))
* correct bash allow-list baseline for CLI v0.222.0 ([#403](https://github.com/inference-gateway/infer-action/issues/403)) ([2256c22](https://github.com/inference-gateway/infer-action/commit/2256c229517aaf97bf83391fa29966736bf0a7c4))
* correct languages toolchain version behavior ([#402](https://github.com/inference-gateway/infer-action/issues/402)) ([0f563e6](https://github.com/inference-gateway/infer-action/commit/0f563e65ec85cd9eaaab67e7355b1e8ef4946e9f))
* correct stale version, otlp, demo and no-color notes ([#405](https://github.com/inference-gateway/infer-action/issues/405)) ([af6fe37](https://github.com/inference-gateway/infer-action/commit/af6fe37e0241d1258de78445259036733bcc7709))

### Maintenance

* **deps:** bump claude-code 2.1.283 -> 2.1.285 ([#396](https://github.com/inference-gateway/infer-action/issues/396)) ([247f419](https://github.com/inference-gateway/infer-action/commit/247f41993d33e4baa973f29aa55fc90b1f82cd08))
* **deps:** bump claude-code 2.1.285 -> 2.1.289 ([#406](https://github.com/inference-gateway/infer-action/issues/406)) ([3cbde1e](https://github.com/inference-gateway/infer-action/commit/3cbde1e540ed4acd49a26d5d759091e7bb3f1157))
* **deps:** bump default CLI version to v0.226.0 ([#407](https://github.com/inference-gateway/infer-action/issues/407)) ([bee848c](https://github.com/inference-gateway/infer-action/commit/bee848c8985a037cfe8f14c545675f20c5d18362))
* **deps:** bump default CLI version to v0.228.0 ([#409](https://github.com/inference-gateway/infer-action/issues/409)) ([e7bb761](https://github.com/inference-gateway/infer-action/commit/e7bb7618a1a7edbc5d193389d4df262c29c0096e))
* **deps:** bump infer CLI v0.221.1 -> v0.226.0 ([#408](https://github.com/inference-gateway/infer-action/issues/408)) ([bae1135](https://github.com/inference-gateway/infer-action/commit/bae1135a501c9ddca0d5e23df06f71e04a79685b))

## [0.55.5](https://github.com/inference-gateway/infer-action/compare/v0.55.4...v0.55.5) (2026-10-02)

### Maintenance

* **deps:** bump default CLI version to v0.222.0 ([#395](https://github.com/inference-gateway/infer-action/issues/395)) ([7f3811c](https://github.com/inference-gateway/infer-action/commit/7f3811cdcd7c682bc3a8f6d5925a021231e18270))
* **deps:** bump infer CLI v0.218.0 -> v0.221.1 ([#393](https://github.com/inference-gateway/infer-action/issues/393)) ([846969d](https://github.com/inference-gateway/infer-action/commit/846969d7597b84bfe5b79a39c90c23ea932fea19))

## [0.55.4](https://github.com/inference-gateway/infer-action/compare/v0.55.3...v0.55.4) (2026-10-01)

### Maintenance

* **deps:** bump default CLI version to v0.221.1 ([#392](https://github.com/inference-gateway/infer-action/issues/392)) ([91b5835](https://github.com/inference-gateway/infer-action/commit/91b5835ad5d6fd8d2b4e7b1eef7df2ee0df4038a))

## [0.55.3](https://github.com/inference-gateway/infer-action/compare/v0.55.2...v0.55.3) (2026-09-30)

### Maintenance

* **deps:** bump claude-code 2.1.280 -> 2.1.283 ([#389](https://github.com/inference-gateway/infer-action/issues/389)) ([55ced24](https://github.com/inference-gateway/infer-action/commit/55ced24ad1c126c4011f71d8d8f6a18156fc77e3))
* **deps:** bump default CLI version to v0.220.0 ([#391](https://github.com/inference-gateway/infer-action/issues/391)) ([01408e6](https://github.com/inference-gateway/infer-action/commit/01408e6161f15d5458fde9c228fa0691323ebe7d))
* **deps:** bump infer CLI v0.208.0 -> v0.218.0 ([#390](https://github.com/inference-gateway/infer-action/issues/390)) ([4d23cda](https://github.com/inference-gateway/infer-action/commit/4d23cdab563bdc1dd0e62ab6b0da2b328258880c))

## [0.55.2](https://github.com/inference-gateway/infer-action/compare/v0.55.1...v0.55.2) (2026-09-28)

### Maintenance

* **deps:** bump default CLI version to v0.218.0 ([#388](https://github.com/inference-gateway/infer-action/issues/388)) ([b7d187b](https://github.com/inference-gateway/infer-action/commit/b7d187b6bac3058fa2f61b8b5b58d7aab7a7e8fc))

## [0.55.1](https://github.com/inference-gateway/infer-action/compare/v0.55.0...v0.55.1) (2026-09-28)

### Maintenance

* **deps:** bump default CLI version to v0.216.1 ([#386](https://github.com/inference-gateway/infer-action/issues/386)) ([a9ca287](https://github.com/inference-gateway/infer-action/commit/a9ca287e6481f39506345da6d10c6a5d818131b3))
* **deps:** bump default CLI version to v0.217.0 ([#387](https://github.com/inference-gateway/infer-action/issues/387)) ([b650a2c](https://github.com/inference-gateway/infer-action/commit/b650a2c9506ce96cbcb36ad74b273bbad875f1b5))

## [0.55.0](https://github.com/inference-gateway/infer-action/compare/v0.54.0...v0.55.0) (2026-09-27)

### Features

* **computer-use:** add an input that enables the CLI's Computer tool ([#384](https://github.com/inference-gateway/infer-action/issues/384)) ([f06971d](https://github.com/inference-gateway/infer-action/commit/f06971d9f4d18da5499d2072721d6901c4a42a8a))

## [0.54.0](https://github.com/inference-gateway/infer-action/compare/v0.53.3...v0.54.0) (2026-09-27)

### Features

* **record-demo:** defer the demo procedure to the CLI's demo skill ([#382](https://github.com/inference-gateway/infer-action/issues/382)) ([af671b9](https://github.com/inference-gateway/infer-action/commit/af671b91cf7fb37c07c6d4e80787db413078998c))

### Maintenance

* **deps:** bump default CLI version to v0.215.0 ([#383](https://github.com/inference-gateway/infer-action/issues/383)) ([0b41529](https://github.com/inference-gateway/infer-action/commit/0b41529334f4a8dd7dd39b7cf21254a1bf9d167b))

## [0.53.3](https://github.com/inference-gateway/infer-action/compare/v0.53.2...v0.53.3) (2026-09-27)

### Maintenance

* **deps:** bump default CLI version to v0.214.0 ([#381](https://github.com/inference-gateway/infer-action/issues/381)) ([6f81352](https://github.com/inference-gateway/infer-action/commit/6f81352aa28bedbc1cc923fa5281f316a29414f5))

## [0.53.2](https://github.com/inference-gateway/infer-action/compare/v0.53.1...v0.53.2) (2026-09-27)

### Bug Fixes

* let the agent resolve PR review threads it addressed ([#380](https://github.com/inference-gateway/infer-action/issues/380)) ([3e0998b](https://github.com/inference-gateway/infer-action/commit/3e0998b494ee4e076c5c8b07a980499e3d281e84)), references [inference-gateway/cli#1348](https://github.com/inference-gateway/cli/issues/1348)

## [0.53.1](https://github.com/inference-gateway/infer-action/compare/v0.53.0...v0.53.1) (2026-09-27)

### Bug Fixes

* give the demo terminal a dark background and keep memory sync out of it ([#379](https://github.com/inference-gateway/infer-action/issues/379)) ([b74168a](https://github.com/inference-gateway/infer-action/commit/b74168a3f2c5dd6143a883a4cb4c939b6f71eafe))

## [0.53.0](https://github.com/inference-gateway/infer-action/compare/v0.52.1...v0.53.0) (2026-09-27)

### Features

* add record-demo input to record a terminal demo GIF with RecordStart/RecordStop ([#376](https://github.com/inference-gateway/infer-action/issues/376)) ([ee83d88](https://github.com/inference-gateway/infer-action/commit/ee83d882bb1b3032ba9775d98156ce116b5ffbe1))

### Documentation

* **agents:** add code readability guidelines ([#374](https://github.com/inference-gateway/infer-action/issues/374)) ([6a0e011](https://github.com/inference-gateway/infer-action/commit/6a0e0114237fd7f33bd43cdb99eb0437fc3ec4ea))
* **agents:** add code readability guidelines ([#375](https://github.com/inference-gateway/infer-action/issues/375)) ([2a3cd75](https://github.com/inference-gateway/infer-action/commit/2a3cd7500e0744f22f76cbe4451217cbb3d75a01))

### Maintenance

* **deps:** bump default CLI version to v0.212.0 ([#378](https://github.com/inference-gateway/infer-action/issues/378)) ([1816413](https://github.com/inference-gateway/infer-action/commit/1816413584028e9977517a72d200db444bf6ff7a))

### Refactoring

* append the action's reminders to reminders-config instead of replacing them ([#377](https://github.com/inference-gateway/infer-action/issues/377)) ([ce46a8c](https://github.com/inference-gateway/infer-action/commit/ce46a8cfb735b92ca6e91cbe5af45ae1961769f0))

## [0.52.1](https://github.com/inference-gateway/infer-action/compare/v0.52.0...v0.52.1) (2026-09-26)

### Maintenance

* **deps:** bump default CLI version to v0.209.0 ([#373](https://github.com/inference-gateway/infer-action/issues/373)) ([8dc7949](https://github.com/inference-gateway/infer-action/commit/8dc794949f331ec3de77164fcb244d3a62ac92bf))

## [0.52.0](https://github.com/inference-gateway/infer-action/compare/v0.51.13...v0.52.0) (2026-09-26)

### Features

* **report:** submit a verdict review in inline review mode ([#372](https://github.com/inference-gateway/infer-action/issues/372)) ([d8d6460](https://github.com/inference-gateway/infer-action/commit/d8d64609181d6af851d5c31594b3e650e1d50af6))

## [0.51.13](https://github.com/inference-gateway/infer-action/compare/v0.51.12...v0.51.13) (2026-09-26)

### Bug Fixes

* **action:** trigger on submitted pull request reviews ([#371](https://github.com/inference-gateway/infer-action/issues/371)) ([570c13f](https://github.com/inference-gateway/infer-action/commit/570c13f48523c67e5c654ef1d49684404196783c))
* **report:** drop a closing turn the agent restated after a continuation nudge ([#370](https://github.com/inference-gateway/infer-action/issues/370)) ([020bd93](https://github.com/inference-gateway/infer-action/commit/020bd93285c957cd8c66f54bca0d3699ede34604)), references [schemas#255](https://github.com/schemas/issues/255)

## [0.51.12](https://github.com/inference-gateway/infer-action/compare/v0.51.11...v0.51.12) (2026-09-26)

### Bug Fixes

* **action:** wire review-inline and skills-repository inputs to the steps that read them ([#366](https://github.com/inference-gateway/infer-action/issues/366)) ([504328f](https://github.com/inference-gateway/infer-action/commit/504328f6cdc24903f3f42464dc6c50d6c7a17e4c))

### Documentation

* **readme:** align footer, artifacts, and otel docs with report.ts ([#367](https://github.com/inference-gateway/infer-action/issues/367)) ([a1b8b80](https://github.com/inference-gateway/infer-action/commit/a1b8b805c9418f566a3ac7418e2674b4248b2068)), closes [366/#368](https://github.com/inference-gateway/infer-action/issues/368)
* **readme:** align step references, PR flow, and allow-list text with the current pipeline ([#368](https://github.com/inference-gateway/infer-action/issues/368)) ([6810d26](https://github.com/inference-gateway/infer-action/commit/6810d26f33eded22d41a009a9a7a2eb18ba18eac))
* **readme:** complete inputs table and local-testing docs ([#369](https://github.com/inference-gateway/infer-action/issues/369)) ([b3da81f](https://github.com/inference-gateway/infer-action/commit/b3da81f3785180e6888e531b123e6b5875b44752)), closes [366/#368](https://github.com/inference-gateway/infer-action/issues/368) [#364](https://github.com/inference-gateway/infer-action/issues/364)
* **readme:** fix failing usage examples ([#365](https://github.com/inference-gateway/infer-action/issues/365)) ([b848e1b](https://github.com/inference-gateway/infer-action/commit/b848e1b163b2c69f580ba23c366454147fb9aa6a)), closes [#361](https://github.com/inference-gateway/infer-action/issues/361)

## [0.51.11](https://github.com/inference-gateway/infer-action/compare/v0.51.10...v0.51.11) (2026-09-25)

### Maintenance

* **deps:** bump claude-code 2.1.278 -> 2.1.280 ([#357](https://github.com/inference-gateway/infer-action/issues/357)) ([564d5d7](https://github.com/inference-gateway/infer-action/commit/564d5d7293d3dc28808650976b397b1919da4ec8))
* **deps:** bump default CLI version to v0.208.0 ([#359](https://github.com/inference-gateway/infer-action/issues/359)) ([b891e72](https://github.com/inference-gateway/infer-action/commit/b891e72553551f302fa3983b0da4c4c4d4bb1ee8))
* **deps:** bump infer CLI v0.205.3 -> v0.208.0 ([#358](https://github.com/inference-gateway/infer-action/issues/358)) ([c445ab5](https://github.com/inference-gateway/infer-action/commit/c445ab5df7e0688b012926a4fcfaeaa997c1931f))

## [0.51.10](https://github.com/inference-gateway/infer-action/compare/v0.51.9...v0.51.10) (2026-09-24)

### Maintenance

* **deps:** bump claude-code 2.1.266 -> 2.1.278 ([#353](https://github.com/inference-gateway/infer-action/issues/353)) ([74be49a](https://github.com/inference-gateway/infer-action/commit/74be49aa8914f6c745f91728bbd87d2eb7eefc02))
* **deps:** bump default CLI version to v0.207.0 ([#356](https://github.com/inference-gateway/infer-action/issues/356)) ([f9890ab](https://github.com/inference-gateway/infer-action/commit/f9890abd53e5960ee5d0d48ee4702990f7eeaf98))
* **deps:** bump infer CLI v0.192.0 -> v0.205.3 ([#354](https://github.com/inference-gateway/infer-action/issues/354)) ([2f7e086](https://github.com/inference-gateway/infer-action/commit/2f7e0861444830ae2cbd4b61093d4289b4a982e6))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#355](https://github.com/inference-gateway/infer-action/issues/355)) ([b52cf4b](https://github.com/inference-gateway/infer-action/commit/b52cf4b7a9a78382a5fb9e842836753f4fad4621))

## [0.51.9](https://github.com/inference-gateway/infer-action/compare/v0.51.8...v0.51.9) (2026-09-22)

### Maintenance

* **deps:** bump default CLI version to v0.205.3 ([#352](https://github.com/inference-gateway/infer-action/issues/352)) ([e651937](https://github.com/inference-gateway/infer-action/commit/e651937aea28e724a584afc6efc586aade41c34b))

## [0.51.8](https://github.com/inference-gateway/infer-action/compare/v0.51.7...v0.51.8) (2026-09-20)

### Maintenance

* **deps:** bump default CLI version to v0.205.1 ([#351](https://github.com/inference-gateway/infer-action/issues/351)) ([06b1931](https://github.com/inference-gateway/infer-action/commit/06b1931d008480d54b5ecd57543feea5408860cf))

## [0.51.7](https://github.com/inference-gateway/infer-action/compare/v0.51.6...v0.51.7) (2026-09-19)

### Maintenance

* **deps:** bump default CLI version to v0.204.2 ([#350](https://github.com/inference-gateway/infer-action/issues/350)) ([ec9b8c5](https://github.com/inference-gateway/infer-action/commit/ec9b8c5168d130451de0b8961e469bc31819c4cb))

## [0.51.6](https://github.com/inference-gateway/infer-action/compare/v0.51.5...v0.51.6) (2026-09-18)

### Documentation

* refresh AGENTS.md for accuracy and CI parity ([#348](https://github.com/inference-gateway/infer-action/issues/348)) ([849b4c6](https://github.com/inference-gateway/infer-action/commit/849b4c6941394184eedb1bb65e57399b335f098b))

### Maintenance

* **deps:** bump default CLI version to v0.203.0 ([#349](https://github.com/inference-gateway/infer-action/issues/349)) ([c90fb1a](https://github.com/inference-gateway/infer-action/commit/c90fb1a6f7ec8c04c3972d253466cbdf5bd000f5))

## [0.51.5](https://github.com/inference-gateway/infer-action/compare/v0.51.4...v0.51.5) (2026-09-17)

### Maintenance

* **deps:** bump default CLI version to v0.199.5 ([#347](https://github.com/inference-gateway/infer-action/issues/347)) ([aed1003](https://github.com/inference-gateway/infer-action/commit/aed1003a92161764a52c7aaa774e86342bdd8cdd))

## [0.51.4](https://github.com/inference-gateway/infer-action/compare/v0.51.3...v0.51.4) (2026-09-16)

### Maintenance

* **deps:** bump claude-code 2.1.245 -> 2.1.266 ([#344](https://github.com/inference-gateway/infer-action/issues/344)) ([9c9e15b](https://github.com/inference-gateway/infer-action/commit/9c9e15ba1cbd6eab6b95957557c9fa7a9010a25f))
* **deps:** bump default CLI version to v0.199.4 ([#346](https://github.com/inference-gateway/infer-action/issues/346)) ([7e44c92](https://github.com/inference-gateway/infer-action/commit/7e44c920be2708136c9e1d26b994bd67990bdc54))
* **deps:** bump infer CLI v0.188.0 -> v0.192.0 ([#345](https://github.com/inference-gateway/infer-action/issues/345)) ([22a339a](https://github.com/inference-gateway/infer-action/commit/22a339a6b3834bf9f374b0cf611de37cba2e9bf2))

## [0.51.3](https://github.com/inference-gateway/infer-action/compare/v0.51.2...v0.51.3) (2026-09-14)

### Maintenance

* bump flox deps ([4251a3b](https://github.com/inference-gateway/infer-action/commit/4251a3b2a792e155b1e01bcd46332fb469c876df))
* **deps:** bump claude-code 2.1.238 -> 2.1.245 ([#342](https://github.com/inference-gateway/infer-action/issues/342)) ([7ae7b8e](https://github.com/inference-gateway/infer-action/commit/7ae7b8e9871141ca445f172ff6dfa9a76ce27139))
* **deps:** bump default CLI version to v0.192.0 ([#343](https://github.com/inference-gateway/infer-action/issues/343)) ([3275751](https://github.com/inference-gateway/infer-action/commit/3275751d47e6b1a8971b0cb43d534c3a5dfa2281))

## [0.51.2](https://github.com/inference-gateway/infer-action/compare/v0.51.1...v0.51.2) (2026-09-03)

### Maintenance

* **deps:** bump default CLI version to v0.188.0 ([#341](https://github.com/inference-gateway/infer-action/issues/341)) ([dd73809](https://github.com/inference-gateway/infer-action/commit/dd73809fbbb68c9fa4376071be3cc217b4d0c303))

## [0.51.1](https://github.com/inference-gateway/infer-action/compare/v0.51.0...v0.51.1) (2026-09-02)

### Maintenance

* **deps:** bump default CLI version to v0.187.0 ([#339](https://github.com/inference-gateway/infer-action/issues/339)) ([04d6791](https://github.com/inference-gateway/infer-action/commit/04d679111ed519be7b7dbdeed1aedf5c41215664))

## [0.51.0](https://github.com/inference-gateway/infer-action/compare/v0.50.3...v0.51.0) (2026-08-29)

### Features

* add enable-git-hooks and hooks-path inputs for repo pre-commit hooks ([#337](https://github.com/inference-gateway/infer-action/issues/337)) ([2c6e1fe](https://github.com/inference-gateway/infer-action/commit/2c6e1fe9eb0a4428e48c5ed0c2828a088486ad92))

### Documentation

* refresh AGENTS.md repository guidelines ([#335](https://github.com/inference-gateway/infer-action/issues/335)) ([87078ad](https://github.com/inference-gateway/infer-action/commit/87078ad2ec732b0015cd286deed92db6c7428b3f))

## [0.50.3](https://github.com/inference-gateway/infer-action/compare/v0.50.2...v0.50.3) (2026-08-29)

### Maintenance

* **deps:** bump default CLI version to v0.183.5 ([#334](https://github.com/inference-gateway/infer-action/issues/334)) ([386424c](https://github.com/inference-gateway/infer-action/commit/386424c414406931fa30ece2cc9d9d77168ce610))

## [0.50.2](https://github.com/inference-gateway/infer-action/compare/v0.50.1...v0.50.2) (2026-08-28)

### Maintenance

* **deps:** bump default CLI version to v0.183.2 ([#333](https://github.com/inference-gateway/infer-action/issues/333)) ([b6ff011](https://github.com/inference-gateway/infer-action/commit/b6ff0114f53beff072c06838e7fb367df2aa6e4e))
* **deps:** bump infer CLI v0.181.0 -> v0.183.0 ([#332](https://github.com/inference-gateway/infer-action/issues/332)) ([8429aad](https://github.com/inference-gateway/infer-action/commit/8429aade4997267f3de2501aaa2aa2ab3db3fe70))

## [0.50.1](https://github.com/inference-gateway/infer-action/compare/v0.50.0...v0.50.1) (2026-08-27)

### Maintenance

* **deps:** bump default CLI version to v0.183.0 ([#331](https://github.com/inference-gateway/infer-action/issues/331)) ([9ec4a35](https://github.com/inference-gateway/infer-action/commit/9ec4a35fcaa8f901f02d8fd26aaf6271d3ea5ced))
* **skill:** remove vendored opentask skill ([#330](https://github.com/inference-gateway/infer-action/issues/330)) ([269b128](https://github.com/inference-gateway/infer-action/commit/269b128e66d7c6cef5d112672dda81139504f9f5))

## [0.50.0](https://github.com/inference-gateway/infer-action/compare/v0.49.2...v0.50.0) (2026-08-26)

### Features

* **skills:** add github-workflow agent skill ([#329](https://github.com/inference-gateway/infer-action/issues/329)) ([6ad58ef](https://github.com/inference-gateway/infer-action/commit/6ad58ef8c5140ac5bf8737f75f3f5cad5f35fb48))

### Maintenance

* **deps:** update flox dependencies ([fc8c090](https://github.com/inference-gateway/infer-action/commit/fc8c090a3b6c67db7be9ba2546ebf5819c38a9e1))

## [0.49.2](https://github.com/inference-gateway/infer-action/compare/v0.49.1...v0.49.2) (2026-08-21)

### Maintenance

* **deps:** bump default CLI version to v0.178.1 ([#328](https://github.com/inference-gateway/infer-action/issues/328)) ([b32e76f](https://github.com/inference-gateway/infer-action/commit/b32e76ff9adba91dda2cfb69f0ed7d8a5aadc1e2))

## [0.49.1](https://github.com/inference-gateway/infer-action/compare/v0.49.0...v0.49.1) (2026-08-20)

### Maintenance

* **deps:** bump default CLI version to v0.177.0 ([#327](https://github.com/inference-gateway/infer-action/issues/327)) ([7825bac](https://github.com/inference-gateway/infer-action/commit/7825bacece4e1c3c9580e012880e594d754ca799))

## [0.49.0](https://github.com/inference-gateway/infer-action/compare/v0.48.1...v0.49.0) (2026-08-18)

### Features

* cache apt packages installed via the apt input ([#325](https://github.com/inference-gateway/infer-action/issues/325)) ([5859319](https://github.com/inference-gateway/infer-action/commit/5859319f0dcef5a0de1b8fa06426091c66ffecc5))

### Maintenance

* **deps:** bump default CLI version to v0.174.0 ([#326](https://github.com/inference-gateway/infer-action/issues/326)) ([4060997](https://github.com/inference-gateway/infer-action/commit/4060997a2627cf5c5655a8ced243c441b0d855a6))

## [0.48.1](https://github.com/inference-gateway/infer-action/compare/v0.48.0...v0.48.1) (2026-08-13)

### Bug Fixes

* **apt:** run apt-get update before apt-get install ([#319](https://github.com/inference-gateway/infer-action/issues/319)) ([19b01ab](https://github.com/inference-gateway/infer-action/commit/19b01ab30638132a6e245df6c29d5410064dcd55))

## [0.48.0](https://github.com/inference-gateway/infer-action/compare/v0.47.0...v0.48.0) (2026-08-13)

### Features

* add apt input for pre-agent package installation ([#315](https://github.com/inference-gateway/infer-action/issues/315)) ([7905ee1](https://github.com/inference-gateway/infer-action/commit/7905ee1f5308bd2454ed9b71130b7e710b4eaaaa))
* add languages input for built-in toolchain setup ([#317](https://github.com/inference-gateway/infer-action/issues/317)) ([d8cbd9f](https://github.com/inference-gateway/infer-action/commit/d8cbd9f17a48cc3e489557e4ce317007abc748c0))

## [0.47.0](https://github.com/inference-gateway/infer-action/compare/v0.46.4...v0.47.0) (2026-08-13)

### Features

* **prompts:** include CI check failures in PR task prompt ([#312](https://github.com/inference-gateway/infer-action/issues/312)) ([231750b](https://github.com/inference-gateway/infer-action/commit/231750b8a7d539802496bd018a99ec3aff68486f))

### Bug Fixes

* **artifacts:** scan .infer/artifacts instead of .infer/tmp ([#310](https://github.com/inference-gateway/infer-action/issues/310)) ([3b99c07](https://github.com/inference-gateway/infer-action/commit/3b99c07353507098f8103903e973686d89c121d0))

### Maintenance

* **deps:** bump default CLI version to v0.169.0 ([#313](https://github.com/inference-gateway/infer-action/issues/313)) ([23612d5](https://github.com/inference-gateway/infer-action/commit/23612d5e9a6c8ca58e7d7341be684b1a522a28f0))

## [0.46.4](https://github.com/inference-gateway/infer-action/compare/v0.46.3...v0.46.4) (2026-08-10)

### Bug Fixes

* **ticker:** parse bare-JSON tool content from infer headless ([#306](https://github.com/inference-gateway/infer-action/issues/306)) ([9ea15bf](https://github.com/inference-gateway/infer-action/commit/9ea15bff78e685eed74bc85f9759745d58800897))

## [0.46.3](https://github.com/inference-gateway/infer-action/compare/v0.46.2...v0.46.3) (2026-08-10)

### Bug Fixes

* **runner:** spawn renamed infer headless with json-pretty output ([#303](https://github.com/inference-gateway/infer-action/issues/303)) ([60bb802](https://github.com/inference-gateway/infer-action/commit/60bb802bd9aefb0967ba6cc7abcbb5e11f2a1784)), closes [#302](https://github.com/inference-gateway/infer-action/issues/302)

### Maintenance

* **deps:** bump default CLI version to v0.166.0 ([#304](https://github.com/inference-gateway/infer-action/issues/304)) ([e39fd63](https://github.com/inference-gateway/infer-action/commit/e39fd6359b6a3bc78dfbb1d503add05231c04226))

## [0.46.2](https://github.com/inference-gateway/infer-action/compare/v0.46.1...v0.46.2) (2026-08-08)

### Documentation

* add review-inline input docs and example workflow ([#301](https://github.com/inference-gateway/infer-action/issues/301)) ([f4e97b1](https://github.com/inference-gateway/infer-action/commit/f4e97b170cc605e2b9e39ca0b2763ab310c42f20))

## [0.46.1](https://github.com/inference-gateway/infer-action/compare/v0.46.0...v0.46.1) (2026-08-07)

### Maintenance

* **deps:** bump default CLI version to v0.164.1 ([#300](https://github.com/inference-gateway/infer-action/issues/300)) ([0c64d8e](https://github.com/inference-gateway/infer-action/commit/0c64d8e5adbbfc27a2905099a96f8a91766590ac))
* **deps:** bump infer CLI v0.156.0 -> v0.164.0 ([#299](https://github.com/inference-gateway/infer-action/issues/299)) ([64533d1](https://github.com/inference-gateway/infer-action/commit/64533d1ef448094dc66266ebde96e542df4254dd))

## [0.46.0](https://github.com/inference-gateway/infer-action/compare/v0.45.1...v0.46.0) (2026-08-06)

### Features

* opt-in inline PR review with suggestion comments ([#297](https://github.com/inference-gateway/infer-action/issues/297)) ([e9e2fdc](https://github.com/inference-gateway/infer-action/commit/e9e2fdc1cb83d1af899763a7e3b7c974655aa942))

### Maintenance

* **deps:** bump default CLI version to v0.164.0 ([#298](https://github.com/inference-gateway/infer-action/issues/298)) ([7c07618](https://github.com/inference-gateway/infer-action/commit/7c076185262c4564c47a01d05aa2ba0bfbe216f6))

## [0.45.1](https://github.com/inference-gateway/infer-action/compare/v0.45.0...v0.45.1) (2026-08-05)

### Maintenance

* **deps:** bump default CLI version to v0.163.0 ([#295](https://github.com/inference-gateway/infer-action/issues/295)) ([513cabc](https://github.com/inference-gateway/infer-action/commit/513cabc8afc5cf03d62b534f59679a77adbe2c78))

## [0.45.0](https://github.com/inference-gateway/infer-action/compare/v0.44.4...v0.45.0) (2026-08-05)

### Features

* **runner:** debug implies agent log mirroring unless explicitly disabled ([#294](https://github.com/inference-gateway/infer-action/issues/294)) ([d3f7960](https://github.com/inference-gateway/infer-action/commit/d3f7960d860e9e1a71cdcf6d1887685aaa070925))

## [0.44.4](https://github.com/inference-gateway/infer-action/compare/v0.44.3...v0.44.4) (2026-08-05)

### Maintenance

* **deps:** bump default CLI version to v0.162.1 ([#293](https://github.com/inference-gateway/infer-action/issues/293)) ([68e245d](https://github.com/inference-gateway/infer-action/commit/68e245d804a5107165d6eb50985577f0d15ffee2))

## [0.44.3](https://github.com/inference-gateway/infer-action/compare/v0.44.2...v0.44.3) (2026-08-05)

### Maintenance

* **deps:** bump default CLI version to v0.162.0 ([#292](https://github.com/inference-gateway/infer-action/issues/292)) ([ba78ff7](https://github.com/inference-gateway/infer-action/commit/ba78ff7018c775b17a52a33eac681935d2d81bcd))

## [0.44.2](https://github.com/inference-gateway/infer-action/compare/v0.44.1...v0.44.2) (2026-08-04)

### Maintenance

* **deps:** bump default CLI version to v0.161.0 ([#291](https://github.com/inference-gateway/infer-action/issues/291)) ([8924e6a](https://github.com/inference-gateway/infer-action/commit/8924e6a7b0e6c759ba7615c17525202cabb3a040))

## [0.44.1](https://github.com/inference-gateway/infer-action/compare/v0.44.0...v0.44.1) (2026-08-04)

### Maintenance

* **deps:** bump default CLI version to v0.160.2 ([#289](https://github.com/inference-gateway/infer-action/issues/289)) ([7639908](https://github.com/inference-gateway/infer-action/commit/76399086cb46217d4330297bee2685c28650c5de))

## [0.44.0](https://github.com/inference-gateway/infer-action/compare/v0.43.2...v0.44.0) (2026-08-04)

### Features

* handle CLI max-turns exit code 2 as stopped-early and improve wrap-up handoff ([#284](https://github.com/inference-gateway/infer-action/issues/284)) ([0c49c47](https://github.com/inference-gateway/infer-action/commit/0c49c47b7326f72a81d8ac2c7dccfce39cbf3b28)), closes [cli#1007](https://github.com/cli/issues/1007)

### Maintenance

* **deps:** bump default CLI version to v0.160.1 ([#285](https://github.com/inference-gateway/infer-action/issues/285)) ([1a51046](https://github.com/inference-gateway/infer-action/commit/1a510460add121bf01467c0497a7e316a2c628dd))

## [0.43.2](https://github.com/inference-gateway/infer-action/compare/v0.43.1...v0.43.2) (2026-08-03)

### Maintenance

* **deps:** bump default CLI version to v0.160.0 ([#282](https://github.com/inference-gateway/infer-action/issues/282)) ([251f711](https://github.com/inference-gateway/infer-action/commit/251f7114edd311f9fce2abfd57ba943bf353b72f))

## [0.43.1](https://github.com/inference-gateway/infer-action/compare/v0.43.0...v0.43.1) (2026-08-03)

### Maintenance

* **deps:** bump default CLI version to v0.159.1 ([#280](https://github.com/inference-gateway/infer-action/issues/280)) ([3d9546c](https://github.com/inference-gateway/infer-action/commit/3d9546cd2d2abf6b06d095e26ea4aacc5b83c668))

## [0.43.0](https://github.com/inference-gateway/infer-action/compare/v0.42.4...v0.43.0) (2026-08-03)

### Features

* add vision-model and image-model inputs for image understanding and generation ([#278](https://github.com/inference-gateway/infer-action/issues/278)) ([037f3db](https://github.com/inference-gateway/infer-action/commit/037f3db1e4b4fa4ca004cd1f37cac046bee917d1))

## [0.42.4](https://github.com/inference-gateway/infer-action/compare/v0.42.3...v0.42.4) (2026-08-03)

### Maintenance

* **deps:** bump default CLI version to v0.159.0 ([#277](https://github.com/inference-gateway/infer-action/issues/277)) ([9de97f6](https://github.com/inference-gateway/infer-action/commit/9de97f6447eb7f9248ae70261488f8bbd9d54669))

## [0.42.3](https://github.com/inference-gateway/infer-action/compare/v0.42.2...v0.42.3) (2026-08-03)

### Maintenance

* **deps:** bump default CLI version to v0.158.1 ([#276](https://github.com/inference-gateway/infer-action/issues/276)) ([77a6304](https://github.com/inference-gateway/infer-action/commit/77a6304ac2b3f332c672ba735e5d732a0d3f093f))

## [0.42.2](https://github.com/inference-gateway/infer-action/compare/v0.42.1...v0.42.2) (2026-08-02)

### Maintenance

* **deps:** bump default CLI version to v0.158.0 ([#275](https://github.com/inference-gateway/infer-action/issues/275)) ([004b44e](https://github.com/inference-gateway/infer-action/commit/004b44eb3c4b390d7b954f36786c1772e6cfbe7d))

## [0.42.1](https://github.com/inference-gateway/infer-action/compare/v0.42.0...v0.42.1) (2026-08-01)

### Bug Fixes

* bootstrap the infer-artifacts branch from git's empty-tree object ([#274](https://github.com/inference-gateway/infer-action/issues/274)) ([5e551c5](https://github.com/inference-gateway/infer-action/commit/5e551c5b649ea99ee576e928a2b86cc6fe7025c8))

## [0.42.0](https://github.com/inference-gateway/infer-action/compare/v0.41.4...v0.42.0) (2026-08-01)

### Features

* bump CLI to v0.157.0 and auto-download A2A task artifacts ([#273](https://github.com/inference-gateway/infer-action/issues/273)) ([1d3b70e](https://github.com/inference-gateway/infer-action/commit/1d3b70e290b18a55bb41a97c4a76566bf4c7c719))

## [0.41.4](https://github.com/inference-gateway/infer-action/compare/v0.41.3...v0.41.4) (2026-08-01)

### Continuous Integration

* sign bump-cli-version commits as the app and default to latest cli release ([#272](https://github.com/inference-gateway/infer-action/issues/272)) ([f628fa4](https://github.com/inference-gateway/infer-action/commit/f628fa4cebdd7efb0d55296339b5185b8e3d1de3))

## [0.41.3](https://github.com/inference-gateway/infer-action/compare/v0.41.2...v0.41.3) (2026-08-01)

### Bug Fixes

* **ci:** fix invalid actions/checkout version and replace() expression in bump-cli-version workflow ([#270](https://github.com/inference-gateway/infer-action/issues/270)) ([6f848b9](https://github.com/inference-gateway/infer-action/commit/6f848b907e80ed8f35960d5f40c622700e9459c4))

### Maintenance

* **deps:** bump default CLI version to v0.156.3 ([#271](https://github.com/inference-gateway/infer-action/issues/271)) ([e176134](https://github.com/inference-gateway/infer-action/commit/e1761346d558cb9b07b522429b9f3c2836f76a37))

## [0.41.2](https://github.com/inference-gateway/infer-action/compare/v0.41.1...v0.41.2) (2026-08-01)

### Bug Fixes

* rename A2A_TELEMETRY_ENABLE to A2A_TELEMETRY_ENABLED and instruct submit-once for A2A tasks ([#268](https://github.com/inference-gateway/infer-action/issues/268)) ([7c9f093](https://github.com/inference-gateway/infer-action/commit/7c9f093016a6f7b8c7bd6b07bf3c91e42a53f3b2))

## [0.41.1](https://github.com/inference-gateway/infer-action/compare/v0.41.0...v0.41.1) (2026-08-01)

### Bug Fixes

* capture A2A agent logs before --rm removal and auto-approve WebFetch ([#267](https://github.com/inference-gateway/infer-action/issues/267)) ([9361160](https://github.com/inference-gateway/infer-action/commit/93611607831683a59915aed061fdde2e639944e0)), references [#265](https://github.com/inference-gateway/infer-action/issues/265) [cli#980](https://github.com/cli/issues/980)

## [0.41.0](https://github.com/inference-gateway/infer-action/compare/v0.40.2...v0.41.0) (2026-08-01)

### Features

* dump A2A agent container logs in cleanup when debug is on ([#265](https://github.com/inference-gateway/infer-action/issues/265)) ([32d0450](https://github.com/inference-gateway/infer-action/commit/32d04508acbe65217a1914e91e4960229d7975c1))

## [0.40.2](https://github.com/inference-gateway/infer-action/compare/v0.40.1...v0.40.2) (2026-08-01)

### Maintenance

* **debug:** enable debug mode in infer.yml workflow ([a1e63f2](https://github.com/inference-gateway/infer-action/commit/a1e63f28e63f30c798823a8dbffbd03531d2bef7))
* **deps:** bump default CLI version to v0.156.1 ([#263](https://github.com/inference-gateway/infer-action/issues/263)) ([e8b4d95](https://github.com/inference-gateway/infer-action/commit/e8b4d95dadb557340b49a5c45f06bd55a41d95da))

## [0.40.1](https://github.com/inference-gateway/infer-action/compare/v0.40.0...v0.40.1) (2026-08-01)

### Maintenance

* **deps:** bump default CLI version to v0.156.0 ([#261](https://github.com/inference-gateway/infer-action/issues/261)) ([e5fa85c](https://github.com/inference-gateway/infer-action/commit/e5fa85ca1b56bb01880a6e8b9ac565005dd02d50))

## [0.40.0](https://github.com/inference-gateway/infer-action/compare/v0.39.0...v0.40.0) (2026-08-01)

### Features

* **report:** gate traces, stats, and logs behind debug mode ([#260](https://github.com/inference-gateway/infer-action/issues/260)) ([8cc72fd](https://github.com/inference-gateway/infer-action/commit/8cc72fd5ef52c4e9e634b129e2769119d7ec417d))
* upload run artifacts and embed images in the result comment ([#257](https://github.com/inference-gateway/infer-action/issues/257)) ([b963500](https://github.com/inference-gateway/infer-action/commit/b96350035726aaef1c2c86b2d3743101d41ca390)), closes [#255](https://github.com/inference-gateway/infer-action/issues/255)

### Maintenance

* **deps:** bump infer CLI v0.153.1 -> v0.155.0 ([#254](https://github.com/inference-gateway/infer-action/issues/254)) ([a172ba2](https://github.com/inference-gateway/infer-action/commit/a172ba24e040e90b60085df331fd9948739bc4fa))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#256](https://github.com/inference-gateway/infer-action/issues/256)) ([397e48b](https://github.com/inference-gateway/infer-action/commit/397e48b6af9a84aa5de576ae144c701707bdfe7f))
* **claude:** centralize claude.yml via reusable workflow ([#258](https://github.com/inference-gateway/infer-action/issues/258)) ([a9391a9](https://github.com/inference-gateway/infer-action/commit/a9391a9f20a470c30d0c8743ea8583f32589cac0))

## [0.39.0](https://github.com/inference-gateway/infer-action/compare/v0.38.2...v0.39.0) (2026-07-31)

### Features

* **agents:** support name:tag syntax for OCI image tag selection ([#249](https://github.com/inference-gateway/infer-action/issues/249)) ([42213df](https://github.com/inference-gateway/infer-action/commit/42213df3b508d01f18efc32060982a852f6a870b))
* bump default CLI version to v0.155.0 and remove agents enable calls ([#252](https://github.com/inference-gateway/infer-action/issues/252)) ([5b8e45c](https://github.com/inference-gateway/infer-action/commit/5b8e45c22b6695ba747adfbf53abe8cc79fd22a5))
* expose catalog skill discovery as action inputs ([#251](https://github.com/inference-gateway/infer-action/issues/251)) ([6adcef6](https://github.com/inference-gateway/infer-action/commit/6adcef642dec49c0bfaf72b9a0c8626ca4e16e18))

## [0.38.2](https://github.com/inference-gateway/infer-action/compare/v0.38.1...v0.38.2) (2026-07-29)

### Bug Fixes

* **report:** show the tool call id in log entries ([#247](https://github.com/inference-gateway/infer-action/issues/247)) ([bb8bbb4](https://github.com/inference-gateway/infer-action/commit/bb8bbb44de33474410109c96c078619cf0015701))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#246](https://github.com/inference-gateway/infer-action/issues/246)) ([2eeb58e](https://github.com/inference-gateway/infer-action/commit/2eeb58e29cc3d3069ccd781824778ea967a535d5))

## [0.38.1](https://github.com/inference-gateway/infer-action/compare/v0.38.0...v0.38.1) (2026-07-28)

### Bug Fixes

* **report:** include every closing turn in the result comment ([#245](https://github.com/inference-gateway/infer-action/issues/245)) ([4213eae](https://github.com/inference-gateway/infer-action/commit/4213eae6e3337b09af095cb5004eeab8859fb163))

## [0.38.0](https://github.com/inference-gateway/infer-action/compare/v0.37.1...v0.38.0) (2026-07-28)

### Features

* add otel-collector input for correlated distributed traces ([#244](https://github.com/inference-gateway/infer-action/issues/244)) ([d0cd5cc](https://github.com/inference-gateway/infer-action/commit/d0cd5ccb0d02a8694005e3a8cf1ada6dd85cc7cf))

## [0.37.1](https://github.com/inference-gateway/infer-action/compare/v0.37.0...v0.37.1) (2026-07-28)

### Maintenance

* **deps:** bump default CLI version to v0.154.0 ([#243](https://github.com/inference-gateway/infer-action/issues/243)) ([732ad0e](https://github.com/inference-gateway/infer-action/commit/732ad0eaf03a302b6f102880202b826748b921ba))

## [0.37.0](https://github.com/inference-gateway/infer-action/compare/v0.36.2...v0.37.0) (2026-07-27)

### Features

* add show-footer input to control result footer visibility and add OSS badge ([#241](https://github.com/inference-gateway/infer-action/issues/241)) ([e368d4d](https://github.com/inference-gateway/infer-action/commit/e368d4d752adaef0b74e70d25c62c4a3d8cfdc7b))

### Maintenance

* **deps:** bump default CLI version to v0.153.3 ([#242](https://github.com/inference-gateway/infer-action/issues/242)) ([278da8b](https://github.com/inference-gateway/infer-action/commit/278da8bdaa8b1d9779a01acabab5a6706da0288e))

## [0.36.2](https://github.com/inference-gateway/infer-action/compare/v0.36.1...v0.36.2) (2026-07-27)

### Bug Fixes

* **report:** surface the agent's stderr error in the result footer ([#240](https://github.com/inference-gateway/infer-action/issues/240)) ([6ef3f06](https://github.com/inference-gateway/infer-action/commit/6ef3f0641365f2f13ee913bf903b0e4676dc79a8))

## [0.36.1](https://github.com/inference-gateway/infer-action/compare/v0.36.0...v0.36.1) (2026-07-27)

### Bug Fixes

* **ci:** update maintainer app ID to client ID in workflows and documentation ([8038253](https://github.com/inference-gateway/infer-action/commit/803825354b3d21738d2798a35f632c1aad5dee0d))

### Maintenance

* **deps:** bump default CLI version to v0.153.2 ([#237](https://github.com/inference-gateway/infer-action/issues/237)) ([1cc73e9](https://github.com/inference-gateway/infer-action/commit/1cc73e91dd06b2ce7a20f7f922f36f2da51ea83a))
* **deps:** bump infer CLI v0.147.1 -> v0.153.1 ([#236](https://github.com/inference-gateway/infer-action/issues/236)) ([8789af5](https://github.com/inference-gateway/infer-action/commit/8789af5e8f0f00a5d78c3ed1a7897cedeb490e80))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#238](https://github.com/inference-gateway/infer-action/issues/238)) ([41cea9f](https://github.com/inference-gateway/infer-action/commit/41cea9fd653d8666edc2008f89d7edef4b1461df))

## [0.36.0](https://github.com/inference-gateway/infer-action/compare/v0.35.2...v0.36.0) (2026-07-26)

### Features

* add optional llamacpp-api-key input for authenticated llama.cpp servers ([#235](https://github.com/inference-gateway/infer-action/issues/235)) ([3dc2775](https://github.com/inference-gateway/infer-action/commit/3dc277528e4e1159e48339c9f33b7c47c6485b4d))

## [0.35.2](https://github.com/inference-gateway/infer-action/compare/v0.35.1...v0.35.2) (2026-07-26)

### Maintenance

* **deps:** bump default CLI version to v0.153.1 ([#234](https://github.com/inference-gateway/infer-action/issues/234)) ([1fd1109](https://github.com/inference-gateway/infer-action/commit/1fd1109b863c9237802d51260a702cea61426261))

## [0.35.1](https://github.com/inference-gateway/infer-action/compare/v0.35.0...v0.35.1) (2026-07-26)

### Bug Fixes

* un-gate A2A tool approval when the action registers A2A agents ([#232](https://github.com/inference-gateway/infer-action/issues/232)) ([99cf376](https://github.com/inference-gateway/infer-action/commit/99cf376cb4314f0662f94a18eeef9afc7b847b43))

### Maintenance

* **deps:** bump default CLI version to v0.153.0 ([#233](https://github.com/inference-gateway/infer-action/issues/233)) ([0d4ce4e](https://github.com/inference-gateway/infer-action/commit/0d4ce4e0f9e5893214f2aae5f3394478a13c862d))

## [0.35.0](https://github.com/inference-gateway/infer-action/compare/v0.34.6...v0.35.0) (2026-07-25)

### Features

* add review mode that hard-disables code-mutating tools ([#231](https://github.com/inference-gateway/infer-action/issues/231)) ([509ab87](https://github.com/inference-gateway/infer-action/commit/509ab87f5978fc18b9ea0e3b768b3930fad67177)), closes [inference-gateway/opentask#57](https://github.com/inference-gateway/opentask/issues/57), references [#55](https://github.com/inference-gateway/infer-action/issues/55)

## [0.34.6](https://github.com/inference-gateway/infer-action/compare/v0.34.5...v0.34.6) (2026-07-24)

### Bug Fixes

* **git:** attribute agent commits to the app bot, not github-actions[bot] ([#230](https://github.com/inference-gateway/infer-action/issues/230)) ([a34bf00](https://github.com/inference-gateway/infer-action/commit/a34bf00abf0d92dbc152c2056b0dc14fe07520ac))

### Maintenance

* **deps:** bump actions/checkout in the github-actions group ([#227](https://github.com/inference-gateway/infer-action/issues/227)) ([b2c82b0](https://github.com/inference-gateway/infer-action/commit/b2c82b06afa8e64e821009638dcd21f83133aac2))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#228](https://github.com/inference-gateway/infer-action/issues/228)) ([1f16962](https://github.com/inference-gateway/infer-action/commit/1f169621682249db171d99e3152d9d352ee9d0ac))
* **claude:** centralize claude.yml via reusable workflow ([#229](https://github.com/inference-gateway/infer-action/issues/229)) ([db0b2dc](https://github.com/inference-gateway/infer-action/commit/db0b2dc9e103f2fe26aaa379e8a0a6679d44294b))

## [0.34.5](https://github.com/inference-gateway/infer-action/compare/v0.34.4...v0.34.5) (2026-07-22)

### Bug Fixes

* **prompts:** put the complete review/answer in the final message ([#226](https://github.com/inference-gateway/infer-action/issues/226)) ([36d1c2d](https://github.com/inference-gateway/infer-action/commit/36d1c2d68261f4b5b490ff7f2b4a162837ecda31))

## [0.34.4](https://github.com/inference-gateway/infer-action/compare/v0.34.3...v0.34.4) (2026-07-22)

### Maintenance

* **deps:** bump default CLI version to v0.152.0 ([#224](https://github.com/inference-gateway/infer-action/issues/224)) ([0c7df51](https://github.com/inference-gateway/infer-action/commit/0c7df51d670a48a07d6c081d07b645cca6e4c479))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#223](https://github.com/inference-gateway/infer-action/issues/223)) ([d46293d](https://github.com/inference-gateway/infer-action/commit/d46293dc619c9602283c585497c61d11ea2a0d6f))

## [0.34.3](https://github.com/inference-gateway/infer-action/compare/v0.34.2...v0.34.3) (2026-07-21)

### Bug Fixes

* **prompts:** do not commit or push on review-only PR requests ([#222](https://github.com/inference-gateway/infer-action/issues/222)) ([c48d102](https://github.com/inference-gateway/infer-action/commit/c48d10257c94719ef12648b22cd787d3d45155da))

## [0.34.2](https://github.com/inference-gateway/infer-action/compare/v0.34.1...v0.34.2) (2026-07-21)

### Bug Fixes

* **providers:** skip API-key generation for ollama and llamacpp ([#221](https://github.com/inference-gateway/infer-action/issues/221)) ([a9fd610](https://github.com/inference-gateway/infer-action/commit/a9fd6105164153cf64c7e9a75f1c1d44b1ab5f4b))

### Maintenance

* add precommit tasks and docs ([103becb](https://github.com/inference-gateway/infer-action/commit/103becb0623a4e235bf7f1734c2f89add9f2e6c9))
* **bunfig:** add shell configuration for bun ([658383f](https://github.com/inference-gateway/infer-action/commit/658383fb9c8246b3f695268dedd95c4e8fc153ef))
* **deps:** bump actions/setup-node in the github-actions group ([#219](https://github.com/inference-gateway/infer-action/issues/219)) ([197ce21](https://github.com/inference-gateway/infer-action/commit/197ce2177cf9999b121cbc8f5cf1db889d6637fc))
* **deps:** update default CLI version to v0.151.0 ([4314032](https://github.com/inference-gateway/infer-action/commit/43140320bde4faf1dbe9faf350cd348c92d2b184))
* **generate:** run bun generate ([f67b008](https://github.com/inference-gateway/infer-action/commit/f67b008892c8bbf7ba7e9ea02bbb62dfe3c176db))

## [0.34.1](https://github.com/inference-gateway/infer-action/compare/v0.34.0...v0.34.1) (2026-07-17)

### Maintenance

* **deps:** bump infer CLI v0.146.0 -> v0.147.1 ([#218](https://github.com/inference-gateway/infer-action/issues/218)) ([853d875](https://github.com/inference-gateway/infer-action/commit/853d8754f2f4a2327a7775654e8d7fddfc78f1f7))
* **deps:** update default CLI version to v0.148.1 ([f52746b](https://github.com/inference-gateway/infer-action/commit/f52746bb725372e96a98a770c83640deb88016be))

## [0.34.0](https://github.com/inference-gateway/infer-action/compare/v0.33.0...v0.34.0) (2026-07-16)

### Features

* add no-color input to disable colored CLI output ([#215](https://github.com/inference-gateway/infer-action/issues/215)) ([aff635e](https://github.com/inference-gateway/infer-action/commit/aff635e910576089c51b4d92827f75d4022832a3))

### Refactoring

* **report:** reorder footer sections to traces, stats, logs and rename failures to logs ([#217](https://github.com/inference-gateway/infer-action/issues/217)) ([aa3b86f](https://github.com/inference-gateway/infer-action/commit/aa3b86f66b1f79d4d3fea6f78eb8bf33a064a632))

## [0.33.0](https://github.com/inference-gateway/infer-action/compare/v0.32.2...v0.33.0) (2026-07-16)

### Features

* **report:** add folded traces and stats sections to the result footer ([#213](https://github.com/inference-gateway/infer-action/issues/213)) ([904c3ce](https://github.com/inference-gateway/infer-action/commit/904c3ced5bbadd6d109e88b50b9acad893b978ee))

### Maintenance

* **deps:** update Inference Gateway CLI version to v0.146.0 ([70c626d](https://github.com/inference-gateway/infer-action/commit/70c626d4aa9667511da0438a12c00947673531ea))
* **release:** update GitHub App credentials to use RELEASER_APP_ID and RELEASER_APP_PRIVATE_KEY ([1384b18](https://github.com/inference-gateway/infer-action/commit/1384b188f55a3876b83178b1ad48f929da0a2532))

## [0.32.2](https://github.com/inference-gateway/infer-action/compare/v0.32.1...v0.32.2) (2026-07-15)

### Bug Fixes

* **context:** tell the agent when the triggering PR is merged or closed ([#212](https://github.com/inference-gateway/infer-action/issues/212)) ([1cb8f00](https://github.com/inference-gateway/infer-action/commit/1cb8f004711b5e6b1135b9ea4629d7ad679ce09b)), references [#211](https://github.com/inference-gateway/infer-action/issues/211)

## [0.32.1](https://github.com/inference-gateway/infer-action/compare/v0.32.0...v0.32.1) (2026-07-13)

### Maintenance

* **deps:** update default CLI version to v0.146.0 ([6b4aa3a](https://github.com/inference-gateway/infer-action/commit/6b4aa3a76b2fda07089c4b0f3fd1a3765d078f7f))

## [0.32.0](https://github.com/inference-gateway/infer-action/compare/v0.31.3...v0.32.0) (2026-07-13)

### Features

* **report:** truncate failed tool call messages to 2 lines with code fences ([#209](https://github.com/inference-gateway/infer-action/issues/209)) ([c2ba6bd](https://github.com/inference-gateway/infer-action/commit/c2ba6bd53049819787a87d83df60b66f9866b83c)), closes [#208](https://github.com/inference-gateway/infer-action/issues/208), references [#207](https://github.com/inference-gateway/infer-action/issues/207) [#207](https://github.com/inference-gateway/infer-action/issues/207)

### Refactoring

* **otel:** remove action-side OTLP exporter, pass through to CLI ([#207](https://github.com/inference-gateway/infer-action/issues/207)) ([779217e](https://github.com/inference-gateway/infer-action/commit/779217e252c00d39e15fe9e17a21b189765f9a28))

## [0.31.3](https://github.com/inference-gateway/infer-action/compare/v0.31.2...v0.31.3) (2026-07-12)

### Maintenance

* **deps:** update default CLI version to v0.145.0 ([6422e9b](https://github.com/inference-gateway/infer-action/commit/6422e9be4cce8565b10230290eb35e35626d740e))

## [0.31.2](https://github.com/inference-gateway/infer-action/compare/v0.31.1...v0.31.2) (2026-07-10)

### Maintenance

* **deps:** bump infer CLI v0.140.1 -> v0.141.0 ([#205](https://github.com/inference-gateway/infer-action/issues/205)) ([b664cd9](https://github.com/inference-gateway/infer-action/commit/b664cd991bacef194e28ed3a7405463cca14b5ba))
* **deps:** update default CLI version to v0.142.0 ([d2daa24](https://github.com/inference-gateway/infer-action/commit/d2daa240086d14b58495ed9247ad0224ce2144df))

## [0.31.1](https://github.com/inference-gateway/infer-action/compare/v0.31.0...v0.31.1) (2026-07-10)

### Maintenance

* **deps:** update default CLI version to v0.141.0 ([a1ca280](https://github.com/inference-gateway/infer-action/commit/a1ca280a923deb0b37f173bc024a0ee0a6c0028a))

## [0.31.0](https://github.com/inference-gateway/infer-action/compare/v0.30.9...v0.31.0) (2026-07-10)

### Features

* enforce repo checks via committed pre-commit hook ([#204](https://github.com/inference-gateway/infer-action/issues/204)) ([16047ed](https://github.com/inference-gateway/infer-action/commit/16047ed455cffb45ee99f2442cb1f501b6f7523d))

### Bug Fixes

* reply on the same PR review comment thread instead of posting a general comment ([#203](https://github.com/inference-gateway/infer-action/issues/203)) ([8d4a303](https://github.com/inference-gateway/infer-action/commit/8d4a303b9b2a35fea22eccdfc52653e73feedbb7))

## [0.30.9](https://github.com/inference-gateway/infer-action/compare/v0.30.8...v0.30.9) (2026-07-09)

### Bug Fixes

* gate dumpAgentTail behind INFER_MIRROR_AGENT_LOGS in cancellation and salvage paths ([#201](https://github.com/inference-gateway/infer-action/issues/201)) ([9b4ee3b](https://github.com/inference-gateway/infer-action/commit/9b4ee3b76866949af7fc2f9f4e9e238dadbbc44e))

## [0.30.8](https://github.com/inference-gateway/infer-action/compare/v0.30.7...v0.30.8) (2026-07-09)

### Maintenance

* **deps:** bump claude-code-action v1.0.165 -> v1.0.169 ([#193](https://github.com/inference-gateway/infer-action/issues/193)) ([bf138f6](https://github.com/inference-gateway/infer-action/commit/bf138f6a87b86ca3728b090837aef523867b57d3))
* **deps:** bump infer CLI v0.138.0 -> v0.140.1 ([#196](https://github.com/inference-gateway/infer-action/issues/196)) ([6dd6757](https://github.com/inference-gateway/infer-action/commit/6dd67573131ebc62234ac6659c04fb88bca4b656))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#194](https://github.com/inference-gateway/infer-action/issues/194)) ([e45778b](https://github.com/inference-gateway/infer-action/commit/e45778b9d7dc7a465bb8fa47fa547c8abb569a7c))
* **infer:** centralize infer.yml via reusable workflow ([#198](https://github.com/inference-gateway/infer-action/issues/198)) ([81c0202](https://github.com/inference-gateway/infer-action/commit/81c02029a02c16f904fda476657ba631e7ae4a24))
* **infer:** centralize infer.yml via reusable workflow ([#199](https://github.com/inference-gateway/infer-action/issues/199)) ([a3f5843](https://github.com/inference-gateway/infer-action/commit/a3f5843dec55f39d7b379765e3f93b44cc06653b))

### Refactoring

* remove Claude Code subscription mode ([#197](https://github.com/inference-gateway/infer-action/issues/197)) ([0684a6b](https://github.com/inference-gateway/infer-action/commit/0684a6bb450f4afdec5da7d7e7af8e210b507091))

## [0.30.7](https://github.com/inference-gateway/infer-action/compare/v0.30.6...v0.30.7) (2026-07-09)

### Maintenance

* **deps:** update default CLI version to v0.140.1 ([b468110](https://github.com/inference-gateway/infer-action/commit/b468110015b2dbdae78106c3b9a59cc4750a11e2))

## [0.30.6](https://github.com/inference-gateway/infer-action/compare/v0.30.5...v0.30.6) (2026-07-09)

### Maintenance

* **deps:** update default CLI version to v0.140.0 ([e6360b1](https://github.com/inference-gateway/infer-action/commit/e6360b14296dd40ba1c7d3abc91e7442629da9fb))

## [0.30.5](https://github.com/inference-gateway/infer-action/compare/v0.30.4...v0.30.5) (2026-07-09)

### Maintenance

* **deps:** update default CLI version to v0.139.1 ([31a4627](https://github.com/inference-gateway/infer-action/commit/31a462764a652c11f59ed983fbc2ef5db6679c01))

## [0.30.4](https://github.com/inference-gateway/infer-action/compare/v0.30.3...v0.30.4) (2026-07-08)

### Bug Fixes

* **action:** download infer via authenticated gh release download to avoid 429 ([#192](https://github.com/inference-gateway/infer-action/issues/192)) ([e4f0d7c](https://github.com/inference-gateway/infer-action/commit/e4f0d7c584f6b60b6ac2b396eeb8f2b1ff155aee))

## [0.30.3](https://github.com/inference-gateway/infer-action/compare/v0.30.2...v0.30.3) (2026-07-08)

### Maintenance

* **deps:** update default CLI version to v0.139.0 ([18a814b](https://github.com/inference-gateway/infer-action/commit/18a814b39b2df8fd16910e6ea1cda4cb9a719a6f))

## [0.30.2](https://github.com/inference-gateway/infer-action/compare/v0.30.1...v0.30.2) (2026-07-08)

### Bug Fixes

* pass github-token to the plugins install step ([#191](https://github.com/inference-gateway/infer-action/issues/191)) ([b62e84a](https://github.com/inference-gateway/infer-action/commit/b62e84a5483dc65ad175355a5d21685f919b300e))

### Maintenance

* **deps:** bump infer CLI v0.137.0 -> v0.138.0, infer-action v0.29.0 -> v0.30.1 ([#187](https://github.com/inference-gateway/infer-action/issues/187)) ([f979c85](https://github.com/inference-gateway/infer-action/commit/f979c8566546913f82840808b87c5f07943d61af))

### Continuous Integration

* **infer:** centralize infer.yml via reusable workflow ([#188](https://github.com/inference-gateway/infer-action/issues/188)) ([e4c54c2](https://github.com/inference-gateway/infer-action/commit/e4c54c2c1b872cc05277d1da19c1f54bd87b4ae5))
* **infer:** centralize infer.yml via reusable workflow ([#189](https://github.com/inference-gateway/infer-action/issues/189)) ([c7df478](https://github.com/inference-gateway/infer-action/commit/c7df4781ef0ca1405f799e07de3018ad1093e2ba))

## [0.30.1](https://github.com/inference-gateway/infer-action/compare/v0.30.0...v0.30.1) (2026-07-08)

### Maintenance

* **deps:** update default CLI version to v0.138.0 ([b1e8be0](https://github.com/inference-gateway/infer-action/commit/b1e8be04f98be8b4826454d68fb92ce4878ac439))

## [0.30.0](https://github.com/inference-gateway/infer-action/compare/v0.29.0...v0.30.0) (2026-07-08)

### Features

* bump schemas ref to v0.5.0 and generate zai provider ([#186](https://github.com/inference-gateway/infer-action/issues/186)) ([6bffebf](https://github.com/inference-gateway/infer-action/commit/6bffebf96ae437b3fd2809fa1bd50456bc646165))

### Maintenance

* **deps:** bump infer CLI v0.133.1 -> v0.137.0, infer-action v0.27.2 -> v0.29.0 ([#185](https://github.com/inference-gateway/infer-action/issues/185)) ([add8fb8](https://github.com/inference-gateway/infer-action/commit/add8fb816ca608dcfd86742dac958d553ca81fdd))

## [0.29.0](https://github.com/inference-gateway/infer-action/compare/v0.28.1...v0.29.0) (2026-07-07)

### Features

* trigger on PR review comments and trim comment context ([#183](https://github.com/inference-gateway/infer-action/issues/183)) ([87e46cb](https://github.com/inference-gateway/infer-action/commit/87e46cb030220cb71afa5fbfcd446dba71213ef5))

### Maintenance

* **deps:** update default CLI version to v0.137.0 ([30a7335](https://github.com/inference-gateway/infer-action/commit/30a73359cccf63d3baaf7c40dabf5decb9ffdfd6))

### Refactoring

* **prompts:** tighten bundled system prompts to reduce per-run token cost ([#184](https://github.com/inference-gateway/infer-action/issues/184)) ([add2e2d](https://github.com/inference-gateway/infer-action/commit/add2e2d094f2e8affa3fbcd67cb3119fb8b706dc)), closes [#182](https://github.com/inference-gateway/infer-action/issues/182)

## [0.28.1](https://github.com/inference-gateway/infer-action/compare/v0.28.0...v0.28.1) (2026-07-07)

### Maintenance

* **deps:** update default CLI version to v0.136.0 ([77e5d69](https://github.com/inference-gateway/infer-action/commit/77e5d698a5447778533ad1f7d56992a0624ba562))

## [0.28.0](https://github.com/inference-gateway/infer-action/compare/v0.27.2...v0.28.0) (2026-07-06)

### Features

* add plugins input to pre-install Infer plugins before the agent runs ([#181](https://github.com/inference-gateway/infer-action/issues/181)) ([2b2a498](https://github.com/inference-gateway/infer-action/commit/2b2a498bee4082a21c8d39bc36a0ef4949379df6))

### Continuous Integration

* **deps:** update inference workflow to version 0.16.5 ([358167c](https://github.com/inference-gateway/infer-action/commit/358167c918e5db237e80d3802fa05dce294bc881))

## [0.27.2](https://github.com/inference-gateway/infer-action/compare/v0.27.1...v0.27.2) (2026-07-06)

### Maintenance

* **deps:** bump infer CLI v0.133.0 -> v0.133.1, infer-action v0.26.0 -> v0.27.1 ([#179](https://github.com/inference-gateway/infer-action/issues/179)) ([6cc2861](https://github.com/inference-gateway/infer-action/commit/6cc2861a0ac2b87e37245b9af712f83e726fc231))

### Continuous Integration

* **deps:** update default CLI version to v0.134.0 ([b800825](https://github.com/inference-gateway/infer-action/commit/b800825780b6844cd429db0356b756f5d4db7d5d))

## [0.27.1](https://github.com/inference-gateway/infer-action/compare/v0.27.0...v0.27.1) (2026-07-06)

### Continuous Integration

* **deps:** update default CLI version to v0.133.1 ([1eb62ee](https://github.com/inference-gateway/infer-action/commit/1eb62ee55f0753f502a0e26948412bd7d0cb0d34))

## [0.27.0](https://github.com/inference-gateway/infer-action/compare/v0.26.1...v0.27.0) (2026-07-06)

### Features

* log the full merged system prompt the agent receives ([#178](https://github.com/inference-gateway/infer-action/issues/178)) ([6de6b12](https://github.com/inference-gateway/infer-action/commit/6de6b12c8894726d6758d01a5b8ff665793b968a))

## [0.26.1](https://github.com/inference-gateway/infer-action/compare/v0.26.0...v0.26.1) (2026-07-06)

### Bug Fixes

* send the agent system prompt via INFER_PROMPTS_AGENT_SYSTEM_PROMPT (dead env var since CLI v0.105.0) ([#177](https://github.com/inference-gateway/infer-action/issues/177)) ([e8e6777](https://github.com/inference-gateway/infer-action/commit/e8e677793bb5e14d8940f8cb3294c3b51741047f))

### Maintenance

* **deps:** bump claude-code 2.1.197 -> 2.1.201 ([#174](https://github.com/inference-gateway/infer-action/issues/174)) ([f925842](https://github.com/inference-gateway/infer-action/commit/f92584271bf8243dd2b9c7e3bafc0a9f5ea0abee))
* **deps:** bump infer CLI v0.130.1 -> v0.133.0, infer-action v0.23.4 -> v0.26.0 ([#175](https://github.com/inference-gateway/infer-action/issues/175)) ([3c4e955](https://github.com/inference-gateway/infer-action/commit/3c4e955499ab6774fb8816aab83729754f957e89))
* **deps:** update package versions in manifest.toml ([b6344e4](https://github.com/inference-gateway/infer-action/commit/b6344e498d860a0ab683b9b60f08701a0ec9eeeb))

## [0.26.0](https://github.com/inference-gateway/infer-action/compare/v0.25.0...v0.26.0) (2026-07-06)

### Features

* allow the agent to edit its own PR title and body ([#173](https://github.com/inference-gateway/infer-action/issues/173)) ([fb72756](https://github.com/inference-gateway/infer-action/commit/fb72756748bc50fc6746ff06985b2313beb39cc5))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#172](https://github.com/inference-gateway/infer-action/issues/172)) ([d815662](https://github.com/inference-gateway/infer-action/commit/d815662d719dddf18e886898647ab6fdcfd86dbd))
* **deps:** update default CLI version to v0.133.0 ([1dc0bca](https://github.com/inference-gateway/infer-action/commit/1dc0bca9124e68072159d6fb73abc9339a596e05))
* **release:** fix release notes not showing ([1d6ac7a](https://github.com/inference-gateway/infer-action/commit/1d6ac7a9a5003d614d594e623b1891b577f1043d))

## [0.25.0](https://github.com/inference-gateway/infer-action/compare/v0.24.0...v0.25.0) (2026-07-05)

### Features

* add nvidia-api-key input for the NVIDIA provider ([#169](https://github.com/inference-gateway/infer-action/issues/169)) ([996911b](https://github.com/inference-gateway/infer-action/commit/996911b509cb386406311c9ee0732cf143a01a5d)), closes [#167](https://github.com/inference-gateway/infer-action/issues/167)
* generate provider-key wiring from the schemas openapi spec ([#171](https://github.com/inference-gateway/infer-action/issues/171)) ([9788069](https://github.com/inference-gateway/infer-action/commit/9788069efe0edbbd93b208e81a005721e9b21971)), closes [167/#169](https://github.com/167/infer-action/issues/169) [#170](https://github.com/inference-gateway/infer-action/issues/170)

### Maintenance

* **deps:** bump claude-code 2.1.177 -> 2.1.197, claude-code-action v1.0.161 -> v1.0.165 ([#168](https://github.com/inference-gateway/infer-action/issues/168)) ([5c8b991](https://github.com/inference-gateway/infer-action/commit/5c8b99128b2e130c605c429312c7b2b03b3e267b))

## [0.24.0](https://github.com/inference-gateway/infer-action/compare/v0.23.7...v0.24.0) (2026-07-04)

### Features

* expose Claude Code system prompt and extra args as action inputs ([#166](https://github.com/inference-gateway/infer-action/issues/166)) ([ecd9859](https://github.com/inference-gateway/infer-action/commit/ecd9859dec16ebdb2a9cf03fa02d6b1b726e787f)), closes [#165](https://github.com/inference-gateway/infer-action/issues/165)

### Continuous Integration

* **deps:** update default CLI version to v0.132.1 ([19a12fc](https://github.com/inference-gateway/infer-action/commit/19a12fc13bc477301a363aaf9ac50cddee808386))

## [0.23.7](https://github.com/inference-gateway/infer-action/compare/v0.23.6...v0.23.7) (2026-07-04)

### Continuous Integration

* **deps:** update default CLI version to v0.132.0 ([7bbf04d](https://github.com/inference-gateway/infer-action/commit/7bbf04da914ef3ff14cd70426c6250e4ed2d0df4))

## [0.23.6](https://github.com/inference-gateway/infer-action/compare/v0.23.5...v0.23.6) (2026-07-04)

### Maintenance

* **build:** drop empty third-party license aggregation ([#163](https://github.com/inference-gateway/infer-action/issues/163)) ([e2e8ebd](https://github.com/inference-gateway/infer-action/commit/e2e8ebdb91c6a55535ffc4ae2f039e42ab9fef5d))

## [0.23.5](https://github.com/inference-gateway/infer-action/compare/v0.23.4...v0.23.5) (2026-07-04)

### Continuous Integration

* **deps:** update inference workflow to version 0.14.15 ([526e929](https://github.com/inference-gateway/infer-action/commit/526e9294f860971add193c88b2c684515a6ea354))
* **release:** install @semantic-release/exec@^7 instead of ^1 ([#162](https://github.com/inference-gateway/infer-action/issues/162)) ([80d6f77](https://github.com/inference-gateway/infer-action/commit/80d6f77f8afa11669ae407cc8d4b9cc0c5b454ad))
* **release:** rebuild dist/ during release via @semantic-release/exec ([#160](https://github.com/inference-gateway/infer-action/issues/160)) ([e7dd315](https://github.com/inference-gateway/infer-action/commit/e7dd31531a68048fe0204a7684b88c8bc6316764))

## [0.23.4](https://github.com/inference-gateway/infer-action/compare/v0.23.3...v0.23.4) (2026-07-04)

### Bug Fixes

* rebuild dist/ to match v0.23.3 ([#158](https://github.com/inference-gateway/infer-action/issues/158)) ([0a4f717](https://github.com/inference-gateway/infer-action/commit/0a4f7170370e4ee36eb4304cda0c9531d9060f07))
* **runner:** fall back to pull/N/head when the PR head branch was deleted ([#159](https://github.com/inference-gateway/infer-action/issues/159)) ([f8ea06a](https://github.com/inference-gateway/infer-action/commit/f8ea06a22b05d42447c6c321a83b08458c31d79c))

### Continuous Integration

* **deps:** update inference workflow to version v0.14.14 ([acffc92](https://github.com/inference-gateway/infer-action/commit/acffc923f6109c20698f22caddd4c85917b28a0b))

## [0.23.3](https://github.com/inference-gateway/infer-action/compare/v0.23.2...v0.23.3) (2026-07-04)

### Continuous Integration

* **deps:** update default CLI version to v0.131.0 ([5334fae](https://github.com/inference-gateway/infer-action/commit/5334fae78a04351f61efb3b53036cfe14b64c72c))

### Refactoring

* consolidate entrypoint prelude, single-pass transcript extraction, drop Octokit ([#157](https://github.com/inference-gateway/infer-action/issues/157)) ([a8637f2](https://github.com/inference-gateway/infer-action/commit/a8637f2ecea83d04aa9291bb1e3c323a225e132f))

## [0.23.2](https://github.com/inference-gateway/infer-action/compare/v0.23.1...v0.23.2) (2026-07-04)

### Bug Fixes

* **prompts:** forbid committing or pushing to main ([#156](https://github.com/inference-gateway/infer-action/issues/156)) ([06b02da](https://github.com/inference-gateway/infer-action/commit/06b02dad74187ebe8070d22aa7352b7ad7cf3795))

### Documentation

* modernize model ids across README and examples ([#155](https://github.com/inference-gateway/infer-action/issues/155)) ([94c46e1](https://github.com/inference-gateway/infer-action/commit/94c46e1116a55c89c0bed35ce17861f7f38fc5bb))

### Maintenance

* **deps:** bump infer-action v0.22.0 -> v0.23.1 ([#154](https://github.com/inference-gateway/infer-action/issues/154)) ([67cfe23](https://github.com/inference-gateway/infer-action/commit/67cfe23bbe6a4d37e30db460ccf2faf27c393dae))

## [0.23.1](https://github.com/inference-gateway/infer-action/compare/v0.23.0...v0.23.1) (2026-07-03)

### Maintenance

* **flox:** bump dev deps ([9e25218](https://github.com/inference-gateway/infer-action/commit/9e25218ce69560e9d0b68ef9f1b2dcce546f8e32))

### Continuous Integration

* **deps:** update default CLI version to v0.130.1 ([138e8e3](https://github.com/inference-gateway/infer-action/commit/138e8e35b1f08ac8a78f28111dea95feac41bbb4))

## [0.23.0](https://github.com/inference-gateway/infer-action/compare/v0.22.0...v0.23.0) (2026-07-03)

### Features

* **prompts:** steer agent away from gh search code bursts with cross-repo read guidance ([#152](https://github.com/inference-gateway/infer-action/issues/152)) ([77027e1](https://github.com/inference-gateway/infer-action/commit/77027e1da7f7962b9acf6962d127af2d820889d4))
* **reminders:** merge composed reminders onto CLI built-ins (merge: true) ([#153](https://github.com/inference-gateway/infer-action/issues/153)) ([6f6a47e](https://github.com/inference-gateway/infer-action/commit/6f6a47e6adae481f1e7dadbb4aa3f89c27024943)), closes [inference-gateway/cli#735](https://github.com/inference-gateway/cli/issues/735) [#736](https://github.com/inference-gateway/infer-action/issues/736)

### Continuous Integration

* **deps:** update inference workflow version to v0.14.10 ([15957d0](https://github.com/inference-gateway/infer-action/commit/15957d0f6c5c12804029c78d2792d84a13150a04))

## [0.22.0](https://github.com/inference-gateway/infer-action/compare/v0.21.1...v0.22.0) (2026-07-03)

### Features

* **reminders:** richer native-reminder configuration ([#151](https://github.com/inference-gateway/infer-action/issues/151)) ([620ce46](https://github.com/inference-gateway/infer-action/commit/620ce46dc722f9de8363d1e6200842f0db7a8b50)), closes [#144](https://github.com/inference-gateway/infer-action/issues/144) [inference-gateway/cli#734](https://github.com/inference-gateway/cli/issues/734)

### Bug Fixes

* **prompts:** warn when a system-prompt override drops the git-safety block ([#150](https://github.com/inference-gateway/infer-action/issues/150)) ([5e968e9](https://github.com/inference-gateway/infer-action/commit/5e968e914bc0186a1ed27ebd4997dd4bace49367)), closes [#147](https://github.com/inference-gateway/infer-action/issues/147)

### Continuous Integration

* **deps:** update inference workflow version to v0.14.9 ([56830c8](https://github.com/inference-gateway/infer-action/commit/56830c8b6d5514d54c3fad42fd6f88ceec9bd530))

## [0.21.1](https://github.com/inference-gateway/infer-action/compare/v0.21.0...v0.21.1) (2026-07-03)

### Bug Fixes

* salvage unpushed work on graceful exit and harden agent completion protocol ([#143](https://github.com/inference-gateway/infer-action/issues/143)) ([c914d9e](https://github.com/inference-gateway/infer-action/commit/c914d9e2a26901b011d29155bed37d65d1aded47)), closes [#137](https://github.com/inference-gateway/infer-action/issues/137) [#137](https://github.com/inference-gateway/infer-action/issues/137) [inference-gateway/docs#301](https://github.com/inference-gateway/docs/issues/301)

## [0.21.0](https://github.com/inference-gateway/infer-action/compare/v0.20.3...v0.21.0) (2026-07-03)

### Features

* support the persistent memory git backend ([#142](https://github.com/inference-gateway/infer-action/issues/142)) ([c8d9ff7](https://github.com/inference-gateway/infer-action/commit/c8d9ff7bb55c29d6d35129e1aaf0e48907cf3959)), closes [#140](https://github.com/inference-gateway/infer-action/issues/140) [cli#707](https://github.com/inference-gateway/cli/issues/707) [#140](https://github.com/inference-gateway/infer-action/issues/140) [#141](https://github.com/inference-gateway/infer-action/issues/141)

### Maintenance

* **deps:** bump the github-actions group with 2 updates ([#141](https://github.com/inference-gateway/infer-action/issues/141)) ([81360c0](https://github.com/inference-gateway/infer-action/commit/81360c0b3afa9812bd69f7ae3bb5b352b689a605))

## [0.20.3](https://github.com/inference-gateway/infer-action/compare/v0.20.2...v0.20.3) (2026-07-03)

### Continuous Integration

* **deps:** update Infer CLI default version to v0.128.0 ([5ba1a52](https://github.com/inference-gateway/infer-action/commit/5ba1a52406524bf52edc5d6b5421e2eba0a1b601))

## [0.20.2](https://github.com/inference-gateway/infer-action/compare/v0.20.1...v0.20.2) (2026-07-02)

### Bug Fixes

* remove --usespace flag, it's deprecated ([9d6a7bb](https://github.com/inference-gateway/infer-action/commit/9d6a7bb48c064483e6974eebc4cc1bcd7bff73c0))

## [0.20.1](https://github.com/inference-gateway/infer-action/compare/v0.20.0...v0.20.1) (2026-07-02)

### Continuous Integration

* **deps:** update Infer CLI version to v0.127.0 ([349f329](https://github.com/inference-gateway/infer-action/commit/349f3298e939089e44b89af485546bc1593b1b27))

## [0.20.0](https://github.com/inference-gateway/infer-action/compare/v0.19.1...v0.20.0) (2026-06-28)

### Features

* pin the picked model in the comment header at all times ([#139](https://github.com/inference-gateway/infer-action/issues/139)) ([4131288](https://github.com/inference-gateway/infer-action/commit/4131288ac63f307fa909c55aefcd2fb406a59998)), closes [#138](https://github.com/inference-gateway/infer-action/issues/138)

### Maintenance

* **deps:** bump infer CLI v0.122.2 -> v0.125.0, infer-action v0.17.2 -> v0.19.1 ([#136](https://github.com/inference-gateway/infer-action/issues/136)) ([4ad0d0e](https://github.com/inference-gateway/infer-action/commit/4ad0d0edd5582078768b2b1ef277bd5ad97b4c62))

## [0.19.1](https://github.com/inference-gateway/infer-action/compare/v0.19.0...v0.19.1) (2026-06-28)

### Maintenance

* **deps:** bump the github-actions group with 2 updates ([#135](https://github.com/inference-gateway/infer-action/issues/135)) ([02b858e](https://github.com/inference-gateway/infer-action/commit/02b858e0ef64d98692094b9c2b8a5c3975d41fcd))
* **deps:** update Infer CLI version to v0.125.0 ([5568990](https://github.com/inference-gateway/infer-action/commit/5568990c6b7f5231a1e9ff76a57d3dd294493591))

## [0.19.0](https://github.com/inference-gateway/infer-action/compare/v0.18.1...v0.19.0) (2026-06-25)

### Features

* print effective configuration under debug ([#134](https://github.com/inference-gateway/infer-action/issues/134)) ([5c4f786](https://github.com/inference-gateway/infer-action/commit/5c4f786d7c698c3a831441f944532251f01b384b))

## [0.18.1](https://github.com/inference-gateway/infer-action/compare/v0.18.0...v0.18.1) (2026-06-24)

### Maintenance

* **deps:** update Infer CLI version to v0.123.1 ([2eff072](https://github.com/inference-gateway/infer-action/commit/2eff07245570914d68bae3149187d300da6afe38))

## [0.18.0](https://github.com/inference-gateway/infer-action/compare/v0.17.2...v0.18.0) (2026-06-24)

### Features

* support Claude Code subscription mode (Max/Pro) ([#133](https://github.com/inference-gateway/infer-action/issues/133)) ([de2c217](https://github.com/inference-gateway/infer-action/commit/de2c2177fe7e122f8aa490078a47548a15e528ea)), closes [#132](https://github.com/inference-gateway/infer-action/issues/132)

### Maintenance

* **deps:** update Infer CLI version to v0.123.0 ([918bbec](https://github.com/inference-gateway/infer-action/commit/918bbec16400f864d2977100eca26822b97fa1a7))

## [0.17.2](https://github.com/inference-gateway/infer-action/compare/v0.17.1...v0.17.2) (2026-06-24)

### Bug Fixes

* run bun run package ([7b08894](https://github.com/inference-gateway/infer-action/commit/7b088944e534dfee9feb5ef74a52f86676180c76))
* salvage only on cancel/failure; merge recover+post-results into report ([#130](https://github.com/inference-gateway/infer-action/issues/130)) ([#131](https://github.com/inference-gateway/infer-action/issues/131)) ([184e6ed](https://github.com/inference-gateway/infer-action/commit/184e6ed44391ff69de3ac6b87393b76ab8ff88db)), closes [#85](https://github.com/inference-gateway/infer-action/issues/85) [#85](https://github.com/inference-gateway/infer-action/issues/85)
* standardize punctuation in comments and documentation ([341dcaf](https://github.com/inference-gateway/infer-action/commit/341dcaf3f4cf9ea58f6404bf02b1fca1df392600))

## [0.17.1](https://github.com/inference-gateway/infer-action/compare/v0.17.0...v0.17.1) (2026-06-23)

### Bug Fixes

* configure git user for GitHub App commits ([1152765](https://github.com/inference-gateway/infer-action/commit/115276519d5514055af477cb2950af2feaf37c7f))

## [0.17.0](https://github.com/inference-gateway/infer-action/compare/v0.16.0...v0.17.0) (2026-06-23)

### Features

* add agents input to spin up A2A agents as local containers ([#127](https://github.com/inference-gateway/infer-action/issues/127)) ([6bdcff3](https://github.com/inference-gateway/infer-action/commit/6bdcff3535025975c1bd4a094d96850e56847115))

### Maintenance

* enable persist-credentials in release workflow ([487a317](https://github.com/inference-gateway/infer-action/commit/487a317d79e99f9e148130c684383278732b8be5))

## [0.16.0](https://github.com/inference-gateway/infer-action/compare/v0.15.5...v0.16.0) (2026-06-23)

### Features

* add minimax-api-key input and MINIMAX_API_KEY env mapping ([#128](https://github.com/inference-gateway/infer-action/issues/128)) ([e4128a1](https://github.com/inference-gateway/infer-action/commit/e4128a1bb5c74ca3a8da1c6847c633b4d7676d91))

### Continuous Integration

* **deps:** update inference workflow to version 0.13.0 ([8fccb2e](https://github.com/inference-gateway/infer-action/commit/8fccb2e2cc9876b2964ff411a1b0d16c28cc56c6))

## [0.15.5](https://github.com/inference-gateway/infer-action/compare/v0.15.4...v0.15.5) (2026-06-22)

### Maintenance

* **deps:** bump infer CLI v0.121.1 -> v0.122.2, infer-action v0.15.1 -> v0.15.4 ([#122](https://github.com/inference-gateway/infer-action/issues/122)) ([94a35a0](https://github.com/inference-gateway/infer-action/commit/94a35a0c3033a67b71d63f8d50799d57316983ce))
* **infer:** remove default configuration ([93c77b6](https://github.com/inference-gateway/infer-action/commit/93c77b660fae5c71e5984734dc96668bff1680bc))

### Refactoring

* remove infer init --overwrite, use env vars ([#124](https://github.com/inference-gateway/infer-action/issues/124)) ([6a58e91](https://github.com/inference-gateway/infer-action/commit/6a58e9117d766765811dc05efb95176c80f9532c)), closes [#123](https://github.com/inference-gateway/infer-action/issues/123)

## [0.15.4](https://github.com/inference-gateway/infer-action/compare/v0.15.3...v0.15.4) (2026-06-20)

### Maintenance

* **deps:** bump default Infer CLI version to v0.122.2 ([f43e85b](https://github.com/inference-gateway/infer-action/commit/f43e85b080f9e28b75263a8be1708b4779b82d01))

## [0.15.3](https://github.com/inference-gateway/infer-action/compare/v0.15.2...v0.15.3) (2026-06-20)

### Maintenance

* **deps:** bump claude-code-action v1.0.150 -> v1.0.152 ([#120](https://github.com/inference-gateway/infer-action/issues/120)) ([57be6ce](https://github.com/inference-gateway/infer-action/commit/57be6ce56a59b651dcd4b64417e1d50ea8d1b1da))
* **deps:** bump the github-actions group across 1 directory with 2 updates ([#119](https://github.com/inference-gateway/infer-action/issues/119)) ([ce6a03d](https://github.com/inference-gateway/infer-action/commit/ce6a03d3737b07663caba528b4255bd526924af8))
* **deps:** update schema version to 1.13.0 in manifest files ([e9feef6](https://github.com/inference-gateway/infer-action/commit/e9feef6f061548b72de14198971321dc4bcd25c8))

### Continuous Integration

* **deps:** upgrade actions/checkout from v6.0.3 to v7.0.0 across workflows ([10f8b36](https://github.com/inference-gateway/infer-action/commit/10f8b368b574f4acc8a81528e3c3ea08424db23f))
* **infer:** centralize infer.yml + sync .infer config ([#121](https://github.com/inference-gateway/infer-action/issues/121)) ([0531e9d](https://github.com/inference-gateway/infer-action/commit/0531e9dee50ea375f87ecdec7724a8f7836f5a8f))

## [0.15.2](https://github.com/inference-gateway/infer-action/compare/v0.15.1...v0.15.2) (2026-06-18)

### Bug Fixes

* **recover:** retry push after pull --rebase on non-fast-forward rejection ([#100](https://github.com/inference-gateway/infer-action/issues/100)) ([c5c094e](https://github.com/inference-gateway/infer-action/commit/c5c094edd510f7af985bc22847d4bf9a3891c281)), closes [#99](https://github.com/inference-gateway/infer-action/issues/99) [#99](https://github.com/inference-gateway/infer-action/issues/99)

### Maintenance

* **deps:** bump claude-code 2.1.170 -> 2.1.177, claude-code-action v1.0.142 -> v1.0.150 ([#116](https://github.com/inference-gateway/infer-action/issues/116)) ([f0fc5ce](https://github.com/inference-gateway/infer-action/commit/f0fc5cef4611cd92c4d316a851ef3618593a3cfd))
* **deps:** bump infer-action v0.15.0 -> v0.15.1 ([#115](https://github.com/inference-gateway/infer-action/issues/115)) ([5d60d4e](https://github.com/inference-gateway/infer-action/commit/5d60d4eef0477b9813cdd155fbd30e4ffc9b5be9))

### Continuous Integration

* **infer:** centralize infer.yml + sync .infer config ([#117](https://github.com/inference-gateway/infer-action/issues/117)) ([3f5953d](https://github.com/inference-gateway/infer-action/commit/3f5953d99869653a1a8d3367ea2bf2b9f64dadd5))

## [0.15.1](https://github.com/inference-gateway/infer-action/compare/v0.15.0...v0.15.1) (2026-06-16)

### Bug Fixes

*  change gen_ai.client.token.usage from Gauge to Histogram per GenAI convention ([#108](https://github.com/inference-gateway/infer-action/issues/108)) ([e87e728](https://github.com/inference-gateway/infer-action/commit/e87e728f1bf73b64d6d1adf59e2f4de5f1c70604))
* inject service.version dynamically instead of hardcoding 0.6.0 ([#107](https://github.com/inference-gateway/infer-action/issues/107)) ([7abee01](https://github.com/inference-gateway/infer-action/commit/7abee0193a32f5c8a9f86ec8f863a1d046b34482))

### Documentation

* **ai:** update agents docs ([94e0397](https://github.com/inference-gateway/infer-action/commit/94e03973f114fe538e39eede58ce39e0a187c8b9))

### Maintenance

* **deps:** bump infer-action v0.14.3 -> v0.15.0 ([#106](https://github.com/inference-gateway/infer-action/issues/106)) ([d3b4ae1](https://github.com/inference-gateway/infer-action/commit/d3b4ae1ceb80a8fc41eb4263db0c39d109bb7e34))

### Continuous Integration

* **infer:** centralize infer.yml + sync .infer config ([#114](https://github.com/inference-gateway/infer-action/issues/114)) ([5d41184](https://github.com/inference-gateway/infer-action/commit/5d41184ca46839551a5a9841cb00988fdc5b48a2))

### Refactoring

* clean up extractWorkflowName no-op and postJson abort listener in otel.ts ([#112](https://github.com/inference-gateway/infer-action/issues/112)) ([c7d9beb](https://github.com/inference-gateway/infer-action/commit/c7d9beb0d009986d6a898d6f647da9585f0b92be)), closes [#103](https://github.com/inference-gateway/infer-action/issues/103)
* reduce redundant agent-output.txt parsing in post-results.ts ([#111](https://github.com/inference-gateway/infer-action/issues/111)) ([f58d395](https://github.com/inference-gateway/infer-action/commit/f58d395ce018955d92f7d31f94c4bb0566826d37))
* remove dead .failed field and consolidate iterations in extractToolCallCounts ([#109](https://github.com/inference-gateway/infer-action/issues/109)) ([46cae35](https://github.com/inference-gateway/infer-action/commit/46cae35620eaf540e2d4d0551a1f7f27af0bc37c))

## [0.15.0](https://github.com/inference-gateway/infer-action/compare/v0.14.3...v0.15.0) (2026-06-16)

### Features

* export run telemetry (token usage, tool failures, cost) to OpenTelemetry collector ([#96](https://github.com/inference-gateway/infer-action/issues/96)) ([6e9aba6](https://github.com/inference-gateway/infer-action/commit/6e9aba68ad2fff9962d8ab743b2072171aa8e5ae)), closes [#58](https://github.com/inference-gateway/infer-action/issues/58)

### Bug Fixes

* **prompts:** stop agent todos from auto-linking unrelated GitHub issues ([#98](https://github.com/inference-gateway/infer-action/issues/98)) ([75daa30](https://github.com/inference-gateway/infer-action/commit/75daa30bd3550641b43b8f5f3d1486428749507f))

### Documentation

* update CLI version from v0.121.0 to v0.121.1 in documentation ([e59cf68](https://github.com/inference-gateway/infer-action/commit/e59cf68caf5d1f5d7b20ba0c0dc5e15c9d166c39))

### Maintenance

* **deps-dev:** bump vite from 8.0.14 to 8.0.16 ([#95](https://github.com/inference-gateway/infer-action/issues/95)) ([b3ccfdc](https://github.com/inference-gateway/infer-action/commit/b3ccfdc7dcc4144b8635539a670df1b92596644d))
* **deps:** bump infer reuseable workflow 0.9.3 -> 0.9.4 ([34015f5](https://github.com/inference-gateway/infer-action/commit/34015f5482119c686ca3b904cb014d190748c8c1))

### Refactoring

* migrate the action from Node to Bun (build, test, runtime) ([#97](https://github.com/inference-gateway/infer-action/issues/97)) ([6e77f7f](https://github.com/inference-gateway/infer-action/commit/6e77f7fea1c608b46bf31e72bc0364f3f507666d)), closes [93/#94](https://github.com/93/infer-action/issues/94)

## [0.14.3](https://github.com/inference-gateway/infer-action/compare/v0.14.2...v0.14.3) (2026-06-15)

### Bug Fixes

* recover agent work when the job times out (always() recover step) ([#94](https://github.com/inference-gateway/infer-action/issues/94)) ([1ad1616](https://github.com/inference-gateway/infer-action/commit/1ad161606630f5e0d9ed413e546631b0e8e02fd8)), closes [#93](https://github.com/inference-gateway/infer-action/issues/93) [#58](https://github.com/inference-gateway/infer-action/issues/58) [#58](https://github.com/inference-gateway/infer-action/issues/58)

### Maintenance

* upgrade infer.yml to version 0.9.3 and enable debug ([16952dc](https://github.com/inference-gateway/infer-action/commit/16952dcf4efaf6fb2014d6daf41e42f9e8e9e362))

## [0.14.2](https://github.com/inference-gateway/infer-action/compare/v0.14.1...v0.14.2) (2026-06-15)

### Bug Fixes

* recover unpushed agent work into a draft PR (runner safety net) ([#93](https://github.com/inference-gateway/infer-action/issues/93)) ([c8e8d92](https://github.com/inference-gateway/infer-action/commit/c8e8d92e0a4950b19816f96c686399f5b9198651)), closes [#85](https://github.com/inference-gateway/infer-action/issues/85) [#85](https://github.com/inference-gateway/infer-action/issues/85)

### Maintenance

* **deps:** bump infer-action v0.14.0 -> v0.14.1 ([#92](https://github.com/inference-gateway/infer-action/issues/92)) ([dfed4a5](https://github.com/inference-gateway/infer-action/commit/dfed4a5f08fd51ce0b3009f4a808308992eb02c5))

## [0.14.1](https://github.com/inference-gateway/infer-action/compare/v0.14.0...v0.14.1) (2026-06-15)

### Bug Fixes

* **prompts:** slim periodic reminders to context essentials ([#91](https://github.com/inference-gateway/infer-action/issues/91)) ([20de0b5](https://github.com/inference-gateway/infer-action/commit/20de0b564f34aae5f69ce05631e1e8abf22a0e07)), closes [#N](https://github.com/inference-gateway/infer-action/issues/N) [#88](https://github.com/inference-gateway/infer-action/issues/88)
* stop .infer/ config writes from trapping the agent and faking the footer ([#90](https://github.com/inference-gateway/infer-action/issues/90)) ([5f09b87](https://github.com/inference-gateway/infer-action/commit/5f09b872d2852ae85f2033b03e4e4536947a4e22))

### Maintenance

* **deps:** bump infer-action v0.13.2 -> v0.14.0 ([#89](https://github.com/inference-gateway/infer-action/issues/89)) ([103d737](https://github.com/inference-gateway/infer-action/commit/103d737ea623df69c7bc2867f298cd17bf5b09be))

## [0.14.0](https://github.com/inference-gateway/infer-action/compare/v0.13.2...v0.14.0) (2026-06-15)

### Features

* graceful agent stop - draft-PR-early, wrap-up reminders, stopped-early status ([#88](https://github.com/inference-gateway/infer-action/issues/88)) ([c4e6e36](https://github.com/inference-gateway/infer-action/commit/c4e6e36d784fd7390f40c0cf5f896ecc1d4fd7b6))

### Bug Fixes

* keep View Job link pinned in cooking comment across all states ([#87](https://github.com/inference-gateway/infer-action/issues/87)) ([17ae0c7](https://github.com/inference-gateway/infer-action/commit/17ae0c77cdd7ce41aa44c3c56015e947c3d70b88))

### Maintenance

* **deps:** bump infer-action v0.13.1 -> v0.13.2 ([#86](https://github.com/inference-gateway/infer-action/issues/86)) ([7ebd6d4](https://github.com/inference-gateway/infer-action/commit/7ebd6d40bf904b56356c3c17ac5adf6b45414715))

## [0.13.2](https://github.com/inference-gateway/infer-action/compare/v0.13.1...v0.13.2) (2026-06-15)

### Maintenance

* change default max-turns 50 -> 150 ([8ba8d80](https://github.com/inference-gateway/infer-action/commit/8ba8d800fdacd6798aebc15e759791be3dd7f966))
* **deps:** bump infer CLI v0.121.0 -> v0.121.1, infer-action v0.12.1 -> v0.13.1 ([#82](https://github.com/inference-gateway/infer-action/issues/82)) ([f8d79ec](https://github.com/inference-gateway/infer-action/commit/f8d79ecb74ae9c3301d43643bb74fd224b4e1c10))

### Refactoring

* default mirror-agent-logs to false (quiet/secure by default) ([#84](https://github.com/inference-gateway/infer-action/issues/84)) ([4540b6f](https://github.com/inference-gateway/infer-action/commit/4540b6f5b76a1bb5927f8633396046c3cf830120))

## [0.13.1](https://github.com/inference-gateway/infer-action/compare/v0.13.0...v0.13.1) (2026-06-14)

### Bug Fixes

* ensure agent PRs get a real description across models ([#81](https://github.com/inference-gateway/infer-action/issues/81)) ([0c9e320](https://github.com/inference-gateway/infer-action/commit/0c9e320a43ff7178e62e7ab8df0b148cde001493))

### Maintenance

* change default Infer CLI version to v0.121.1 ([9c1cbc0](https://github.com/inference-gateway/infer-action/commit/9c1cbc097df50f7600078f17d0d79ca44dcb878b))

## [0.13.0](https://github.com/inference-gateway/infer-action/compare/v0.12.1...v0.13.0) (2026-06-14)

### Features

* add mirror-agent-logs input ([#74](https://github.com/inference-gateway/infer-action/issues/74)) ([9461bd5](https://github.com/inference-gateway/infer-action/commit/9461bd567da6d9351cb01b9704c9b1a89640d605))
* track and display agent run duration in result footer ([#80](https://github.com/inference-gateway/infer-action/issues/80)) ([8c2e5d6](https://github.com/inference-gateway/infer-action/commit/8c2e5d609e9c9433191f00992622054e391c456a))

### Maintenance

* **deps:** bump claude-code 2.1.161 -> 2.1.170, claude-code-action v1.0.135 -> v1.0.142 ([#78](https://github.com/inference-gateway/infer-action/issues/78)) ([8c66f08](https://github.com/inference-gateway/infer-action/commit/8c66f08050398d2f0187d673f3bdba85f1601048))
* **deps:** bump infer-action v0.12.0 -> v0.12.1 ([#75](https://github.com/inference-gateway/infer-action/issues/75)) ([715f4d4](https://github.com/inference-gateway/infer-action/commit/715f4d4643bf51d04c74310aebd62c3798a3952c))
* **deps:** bump inference-gateway/.github/.github/workflows/infer.yml ([#79](https://github.com/inference-gateway/infer-action/issues/79)) ([4cb4dee](https://github.com/inference-gateway/infer-action/commit/4cb4deea4fd9fc9e39e49c93d668bb8275731786))

### Continuous Integration

* centralize claude.yml via reusable workflow ([#76](https://github.com/inference-gateway/infer-action/issues/76)) ([6a76241](https://github.com/inference-gateway/infer-action/commit/6a762412cc528e13ef3a98949b31d23dfcac2b3c))

## [0.12.1](https://github.com/inference-gateway/infer-action/compare/v0.12.0...v0.12.1) (2026-06-09)

### Maintenance

* update inference workflow to version 0.7.9 ([0deee40](https://github.com/inference-gateway/infer-action/commit/0deee4058bf2a346b7e30a4ad382eb2641d06a45))

### Refactoring

* remove agent output tail from issue comment footer ([#70](https://github.com/inference-gateway/infer-action/issues/70)) ([4a51883](https://github.com/inference-gateway/infer-action/commit/4a5188333551ab58d21334537dbff2256cd76c51))

## [0.12.0](https://github.com/inference-gateway/infer-action/compare/v0.11.7...v0.12.0) (2026-06-08)

### Features

* migrate to Infer CLI v0.121.0 bash-allow append model ([#63](https://github.com/inference-gateway/infer-action/issues/63)) ([6d7bc98](https://github.com/inference-gateway/infer-action/commit/6d7bc9871ce6b45803e9627c1c04fd11d6169d33))

### Maintenance

* **deps:** bump claude-code 2.1.158 -> 2.1.161 ([#64](https://github.com/inference-gateway/infer-action/issues/64)) ([0385e71](https://github.com/inference-gateway/infer-action/commit/0385e7174b4105598d97a215d6079c2d58213924))
* **deps:** bump infer CLI v0.120.0 -> v0.120.1, infer-action v0.11.6 -> v0.11.7 ([#62](https://github.com/inference-gateway/infer-action/issues/62)) ([326d59b](https://github.com/inference-gateway/infer-action/commit/326d59b6a5b009725dae67da82541d7f01b95f03))
* **deps:** bump infer CLI v0.120.1 -> v0.121.0 ([#65](https://github.com/inference-gateway/infer-action/issues/65)) ([5fdf8eb](https://github.com/inference-gateway/infer-action/commit/5fdf8ebcb8ccb4d40a98f628e5b98d878509a8ff))

### Continuous Integration

* push release as the bypass app token, not the default GITHUB_TOKEN ([#66](https://github.com/inference-gateway/infer-action/issues/66)) ([20acf43](https://github.com/inference-gateway/infer-action/commit/20acf433b132710ed9ce51be217471446f30bbef))

## [0.11.7](https://github.com/inference-gateway/infer-action/compare/v0.11.6...v0.11.7) (2026-06-06)

### Maintenance

* **deps:** bump infer cli default version 0.120.0 -> 0.120.1 ([35c68f3](https://github.com/inference-gateway/infer-action/commit/35c68f31107f44c40b8306924a3b1b4af75f641b))
* **deps:** bump infer CLI v0.119.0 -> v0.120.0, infer-action v0.11.4 -> v0.11.6 ([#61](https://github.com/inference-gateway/infer-action/issues/61)) ([63fd2ac](https://github.com/inference-gateway/infer-action/commit/63fd2acccaeaffbd7d81259bf079c24d0477b084))

## [0.11.6](https://github.com/inference-gateway/infer-action/compare/v0.11.5...v0.11.6) (2026-06-06)

### Maintenance

* **deps:** bump infer cli default version 0.119.0 -> 0.120.0 ([6b4f47d](https://github.com/inference-gateway/infer-action/commit/6b4f47d6180c894762f2acc5a89fda1c26990528))

## [0.11.5](https://github.com/inference-gateway/infer-action/compare/v0.11.4...v0.11.5) (2026-06-06)

### Bug Fixes

* resolve commit identity via /users/{slug}[bot] instead of /user ([#60](https://github.com/inference-gateway/infer-action/issues/60)) ([b2f66ab](https://github.com/inference-gateway/infer-action/commit/b2f66ab5fab8ff1a944362b41ed4cfcee4cfd08c))

### Maintenance

* **deps:** bump infer CLI v0.117.1 -> v0.119.0, infer-action v0.11.2 -> v0.11.4 ([#59](https://github.com/inference-gateway/infer-action/issues/59)) ([4d70a27](https://github.com/inference-gateway/infer-action/commit/4d70a27568bbedc786561f5a20a9f34ccf81b35c))

## [0.11.4](https://github.com/inference-gateway/infer-action/compare/v0.11.3...v0.11.4) (2026-06-06)

### Maintenance

* bump default Infer CLI version v0.118.0 -> v0.119.0 ([42de6f0](https://github.com/inference-gateway/infer-action/commit/42de6f06b2a1bcaba779284b2a02b995ebcbc26b))
* **deps:** bump codex 0.133.0 -> 0.135.0 ([#57](https://github.com/inference-gateway/infer-action/issues/57)) ([37a61e3](https://github.com/inference-gateway/infer-action/commit/37a61e3faa643cfe6cdd9fdbbbc38c9d15da6288))

## [0.11.3](https://github.com/inference-gateway/infer-action/compare/v0.11.2...v0.11.3) (2026-06-05)

### Maintenance

* **deps:** bump default infer cli version v0.117.1 -> v0.118.0 ([ef4de05](https://github.com/inference-gateway/infer-action/commit/ef4de05ed4674669167c84ac67b76d9b41257801))
* **deps:** bump infer-action v0.11.1 -> v0.11.2 ([#55](https://github.com/inference-gateway/infer-action/issues/55)) ([b0897de](https://github.com/inference-gateway/infer-action/commit/b0897deb545ace41c615b65c6ec1c6ccc43b5f9e))
* **deps:** bump the github-actions group with 3 updates ([#56](https://github.com/inference-gateway/infer-action/issues/56)) ([cde648d](https://github.com/inference-gateway/infer-action/commit/cde648d405a326fb56cd168db878615a7ac99d0c))

## [0.11.2](https://github.com/inference-gateway/infer-action/compare/v0.11.1...v0.11.2) (2026-06-03)

### Bug Fixes

* switch trigger-phrase matching from substring to whole-word via … ([#54](https://github.com/inference-gateway/infer-action/issues/54)) ([81239fd](https://github.com/inference-gateway/infer-action/commit/81239fdfca229d3a1adfdda63380eecfc03038f2)), closes [#53](https://github.com/inference-gateway/infer-action/issues/53)

### Maintenance

* add infer.yml to prettier ignore list ([0725b41](https://github.com/inference-gateway/infer-action/commit/0725b41def829d937f350fa7cb315cbbde1a9080))
* **deps:** bump claude-code 2.1.148 -> 2.1.158 ([#51](https://github.com/inference-gateway/infer-action/issues/51)) ([6644e51](https://github.com/inference-gateway/infer-action/commit/6644e51b2da060f8610ec46ced7e2dbe03165cdd))
* **deps:** bump infer CLI v0.117.0 -> v0.117.1, infer-action v0.9.1 -> v0.11.1 ([#50](https://github.com/inference-gateway/infer-action/issues/50)) ([947f47b](https://github.com/inference-gateway/infer-action/commit/947f47bfe5575292e869ae26a4427c51e21b019f))
* **flox:** add missing manifest.lock file ([8386204](https://github.com/inference-gateway/infer-action/commit/83862045d1b4deecf821343f655c3b1da3776a81))

## [0.11.1](https://github.com/inference-gateway/infer-action/compare/v0.11.0...v0.11.1) (2026-06-02)

### Bug Fixes

* show the agent's final response in the result comment ([#48](https://github.com/inference-gateway/infer-action/issues/48)) ([#49](https://github.com/inference-gateway/infer-action/issues/49)) ([8f0751d](https://github.com/inference-gateway/infer-action/commit/8f0751d6c2f57385456fdedb4f7532933184c7d2))

## [0.11.0](https://github.com/inference-gateway/infer-action/compare/v0.10.1...v0.11.0) (2026-06-02)

### Features

* add direct-prompt input for manual (workflow_dispatch) runs ([#46](https://github.com/inference-gateway/infer-action/issues/46)) ([834c913](https://github.com/inference-gateway/infer-action/commit/834c913aeb814058ac5799517b08e9b6ae7bd82f))

### Maintenance

* ignore node_modules in linters and raise markdown line length ([dbbbd85](https://github.com/inference-gateway/infer-action/commit/dbbbd85ded5136b94b00273c13d8c57230ac5899))
* remove redundant inline comment ([56a80fa](https://github.com/inference-gateway/infer-action/commit/56a80fad2595094316e2a65229a33cdf4ea9e5ae))

## [0.10.1](https://github.com/inference-gateway/infer-action/compare/v0.10.0...v0.10.1) (2026-06-02)

### Continuous Integration

* **deps:** update Infer CLI version v0.117.0 -> v0.117.1 ([7da3b31](https://github.com/inference-gateway/infer-action/commit/7da3b316af29237fe6a79ef23d3f0c9894ed90fb))

## [0.10.0](https://github.com/inference-gateway/infer-action/compare/v0.9.2...v0.10.0) (2026-06-02)

### Features

* show total tool calls and success rate in result footer ([#44](https://github.com/inference-gateway/infer-action/issues/44)) ([edc8211](https://github.com/inference-gateway/infer-action/commit/edc8211100191058d239e312296ecf5bb1e11f0d)), closes [#43](https://github.com/inference-gateway/infer-action/issues/43)

### Continuous Integration

* **infer:** centralize infer.yml + bump infer CLI and sync .infer config ([#42](https://github.com/inference-gateway/infer-action/issues/42)) ([02e1841](https://github.com/inference-gateway/infer-action/commit/02e184179c87506456fbe5f43e3c5b3679cc0400))

## [0.9.2](https://github.com/inference-gateway/infer-action/compare/v0.9.1...v0.9.2) (2026-06-01)

### Maintenance

* add claude.yml to prettier ignore file ([2d0f92a](https://github.com/inference-gateway/infer-action/commit/2d0f92a6e120c33d9fd2d3baad8bb04a9945a376))
* **deps:** bump infer cli default version 0.115.2 -> 0.117.0 ([ebbc67a](https://github.com/inference-gateway/infer-action/commit/ebbc67a3dd828a8b2049480d9da700a706f377fb))

### Continuous Integration

* centralize claude.yml via reusable workflow ([#35](https://github.com/inference-gateway/infer-action/issues/35)) ([96e6692](https://github.com/inference-gateway/infer-action/commit/96e66926128a0700ab55ccd6d697790de98750e3))
* centralize claude.yml via reusable workflow ([#36](https://github.com/inference-gateway/infer-action/issues/36)) ([8d0ab7c](https://github.com/inference-gateway/infer-action/commit/8d0ab7cc77ae95860a829ece1309c3247d2bbaf2))
* centralize claude.yml via reusable workflow ([#37](https://github.com/inference-gateway/infer-action/issues/37)) ([48b7e88](https://github.com/inference-gateway/infer-action/commit/48b7e88f5271bc14756e6dee34c0461fb8cf3ecb))
* centralize infer.yml + bump infer CLI and sync .infer config ([#40](https://github.com/inference-gateway/infer-action/issues/40)) ([a59e743](https://github.com/inference-gateway/infer-action/commit/a59e743a019a5e84b84d2739ae4a159cbed56b37))
* centralize infer.yml + sync .infer config ([#39](https://github.com/inference-gateway/infer-action/issues/39)) ([7f1bb71](https://github.com/inference-gateway/infer-action/commit/7f1bb71480e51270d079438ad9f13a315a510090))
* centralize infer.yml via reusable workflow ([#38](https://github.com/inference-gateway/infer-action/issues/38)) ([23f98df](https://github.com/inference-gateway/infer-action/commit/23f98df4a66ed7786129806f2c7735c91c2e138a))
* **claude:** standardize workflow + task-based branch prefix ([a81c4a1](https://github.com/inference-gateway/infer-action/commit/a81c4a11377f985df3caf141275efe73dbcffb84))

## [0.9.1](https://github.com/inference-gateway/infer-action/compare/v0.9.0...v0.9.1) (2026-05-30)

### Maintenance

* **deps:** bump infer cli version 0.115.1 -> 0.115.2 ([23c74cb](https://github.com/inference-gateway/infer-action/commit/23c74cb74433c0beecdf2756fdfccbfeb9143607))

## [0.9.0](https://github.com/inference-gateway/infer-action/compare/v0.8.0...v0.9.0) (2026-05-30)

### Features

* add per-session cost to result footer ([1dd6544](https://github.com/inference-gateway/infer-action/commit/1dd6544c194b56e88ec44548566e5423edb9b081))
* expand agent safe defaults and add credential redaction ([ed9c32a](https://github.com/inference-gateway/infer-action/commit/ed9c32a552291afdae0118d3e176945277271a9e))

## [0.8.0](https://github.com/inference-gateway/infer-action/compare/v0.7.1...v0.8.0) (2026-05-30)

### Features

* detect PR-comment context, modularize prompts as markdown, add overrides ([#34](https://github.com/inference-gateway/infer-action/issues/34)) ([30ff451](https://github.com/inference-gateway/infer-action/commit/30ff451f14813b1da7c7d174ce02ab44b55d06ba))

## [0.7.1](https://github.com/inference-gateway/infer-action/compare/v0.7.0...v0.7.1) (2026-05-29)

### Bug Fixes

* pass github-token to the skills install step ([#33](https://github.com/inference-gateway/infer-action/issues/33)) ([883567c](https://github.com/inference-gateway/infer-action/commit/883567cee05c386ad5ad465eef6eabedebc1afa4)), closes [inference-gateway/cli#556](https://github.com/inference-gateway/cli/issues/556)

### Maintenance

* **flox:** bump infer cli to latest ([d82e944](https://github.com/inference-gateway/infer-action/commit/d82e94408723b5f7ba0de451994605ea82c3ff6a))

## [0.7.0](https://github.com/inference-gateway/infer-action/compare/v0.6.3...v0.7.0) (2026-05-29)

### Features

* add moonshot provider ([#29](https://github.com/inference-gateway/infer-action/issues/29)) ([08c2953](https://github.com/inference-gateway/infer-action/commit/08c295313f368c018a5266c5009025f394a14336)), closes [cli#373](https://github.com/inference-gateway/cli/issues/373) [#27](https://github.com/inference-gateway/infer-action/issues/27)
* agent-owned PRs, token-usage footer, override/append bash whitelist ([#26](https://github.com/inference-gateway/infer-action/issues/26)) ([f09cac8](https://github.com/inference-gateway/infer-action/commit/f09cac8bbd7e07eb417484611e1bdcba4ef0c7fd))
* replace cooking GIF with CLI-matched spinner loading indicator ([#32](https://github.com/inference-gateway/infer-action/issues/32)) ([444e1a7](https://github.com/inference-gateway/infer-action/commit/444e1a7f185f8a5fde5265421997cc75f8ae5426)), closes [#28](https://github.com/inference-gateway/infer-action/issues/28) [#28](https://github.com/inference-gateway/infer-action/issues/28)

### Bug Fixes

* forward COHERE_API_KEY to the agent env ([#31](https://github.com/inference-gateway/infer-action/issues/31)) ([a228710](https://github.com/inference-gateway/infer-action/commit/a22871010b481e1f64caf7cee8f9c240e72b5642)), closes [#30](https://github.com/inference-gateway/infer-action/issues/30)

### Maintenance

* replace em dashes with normal dashes ([9921f71](https://github.com/inference-gateway/infer-action/commit/9921f71380deb2c4f39b9971a56f7930dda8682c))

## [0.6.3](https://github.com/inference-gateway/infer-action/compare/v0.6.2...v0.6.3) (2026-05-29)

### Maintenance

* **deps:** bump infer cli version 0.114.0 -> 0.115.0 ([2ac6763](https://github.com/inference-gateway/infer-action/commit/2ac6763bb85b7c16fd851c8ea4c06f855287c249))

## [0.6.2](https://github.com/inference-gateway/infer-action/compare/v0.6.1...v0.6.2) (2026-05-29)

### Continuous Integration

* **release:** add missing ci and refactor prefixes ([988007b](https://github.com/inference-gateway/infer-action/commit/988007b11b4d770552560d388dcb1c4d253a1a36))

### Refactoring

* use bot id if available ([27abb12](https://github.com/inference-gateway/infer-action/commit/27abb1291304061a290c4c42426fdeacb60108db))

## [0.6.1](https://github.com/inference-gateway/infer-action/compare/v0.6.0...v0.6.1) (2026-05-29)

### Maintenance

* **deps:** bump infer cli version 0.113.0 -> 0.114.0 and reduce percentage for auto compact ([8f7ee26](https://github.com/inference-gateway/infer-action/commit/8f7ee26ab0e58d295e83ae91207057e2daf7f9c1))

## [0.6.0](https://github.com/inference-gateway/infer-action/compare/v0.5.1...v0.6.0) (2026-05-29)

### Features

* add debug and compact inputs ([#25](https://github.com/inference-gateway/infer-action/issues/25)) ([7ecc24d](https://github.com/inference-gateway/infer-action/commit/7ecc24dfd9396ac1433a2dbc67712a85b1b35677))

### Maintenance

* **deps:** bump default version of the cli to latest 0.113.0 ([6869569](https://github.com/inference-gateway/infer-action/commit/6869569af5f81d7ec117767b3dc1806558606d37))
* **deps:** bump inference-gateway/infer-action ([#23](https://github.com/inference-gateway/infer-action/issues/23)) ([5230c00](https://github.com/inference-gateway/infer-action/commit/5230c009eef8ae67c84114159d1fcee5b29905b6))

## [0.6.0-rc.3](https://github.com/inference-gateway/infer-action/compare/v0.6.0-rc.2...v0.6.0-rc.3) (2026-05-28)

### Bug Fixes

* **prompt:** require branch-first push and commit-per-todo, with periodic reminder ([#22](https://github.com/inference-gateway/infer-action/issues/22)) ([fe7ecbe](https://github.com/inference-gateway/infer-action/commit/fe7ecbe75a4978245647c2f14515da87e21fdf04)), closes [typescript-adk#48](https://github.com/inference-gateway/typescript-adk/issues/48)

### Maintenance

* replace em dashes with regular dashes ([bb8bb21](https://github.com/inference-gateway/infer-action/commit/bb8bb21afe79deffff1318471d540f62c22d9e56))

## [0.6.0-rc.2](https://github.com/inference-gateway/infer-action/compare/v0.6.0-rc.1...v0.6.0-rc.2) (2026-05-28)

### Maintenance

* **deps:** bump infer cli default version v0.112.2 -> v0.112.3 ([3bf4648](https://github.com/inference-gateway/infer-action/commit/3bf4648587431d569bc5357a8e4059458b141d91))

## [0.6.0-rc.1](https://github.com/inference-gateway/infer-action/compare/v0.5.0...v0.6.0-rc.1) (2026-05-28)

### Features

* replace dogfood workflow with use-mock-agent action input ([bbc81d3](https://github.com/inference-gateway/infer-action/commit/bbc81d306165580cfb678adbc01caffcc847db41))
* rewrite agent runner and post-results as TypeScript hot path ([0b4bfa7](https://github.com/inference-gateway/infer-action/commit/0b4bfa7c4af6bfa33988b4a5e8476cae9cbb28ce))
## [0.5.1](https://github.com/inference-gateway/infer-action/compare/v0.5.0...v0.5.1) (2026-05-28)

### Bug Fixes

* use the same comment for a workflow ([a5210cb](https://github.com/inference-gateway/infer-action/commit/a5210cbcf27328344bc8c964dd32d153a1f57b04))

### Maintenance

* **build:** drop sourcemaps from dist bundles ([48ee0a4](https://github.com/inference-gateway/infer-action/commit/48ee0a4fa4d139e009a766711cf4d590f8b8f900))
* **release:** enable rc prerelease branch ([daf3949](https://github.com/inference-gateway/infer-action/commit/daf3949cbf8bb2d19665a6bb5e7b9957e061115e))

## [0.5.0](https://github.com/inference-gateway/infer-action/compare/v0.4.0...v0.5.0) (2026-05-28)

### Features

* **skills:** add the option to install skills ([1e9abab](https://github.com/inference-gateway/infer-action/commit/1e9ababb3f83b7242760c8af39ece7d2ecbe7cc9))
* Use any model dynamically for a task ([b26350f](https://github.com/inference-gateway/infer-action/commit/b26350fd3de8689aa2a3a80ce20ce04a5d0a4762))
* **workflow:** Add cooking message with animated GIF ([7a202f7](https://github.com/inference-gateway/infer-action/commit/7a202f78c0fbf4f49af8f062e89344448395e768)), closes [#12](https://github.com/inference-gateway/infer-action/issues/12)

### Bug Fixes

* **ci:** only trigger infer when actually needed ([bdfbe2f](https://github.com/inference-gateway/infer-action/commit/bdfbe2f6f97d105859ade66a33bbb972c87acffa))
* Regex for capturing the model name ([0de861b](https://github.com/inference-gateway/infer-action/commit/0de861bfffa790e71895fc34fa52d2ce5f7d4b95))
* Skip bot comments and prevent duplicate cooking messages ([efc1e89](https://github.com/inference-gateway/infer-action/commit/efc1e893a23716df8efc4d689523607f2ba94b32))
* **system-prompt:** Add branch checking logic to prevent multiple PRs ([#14](https://github.com/inference-gateway/infer-action/issues/14)) ([8d06b91](https://github.com/inference-gateway/infer-action/commit/8d06b9198f2dcc61164373aceb81f20f20ffac88))

### Documentation

* Add AGENTS.md and update existing documentation ([321743b](https://github.com/inference-gateway/infer-action/commit/321743b15911caae7175867fbd052fa859ce577a))
* Add CLAUDE.md file ([a426ab7](https://github.com/inference-gateway/infer-action/commit/a426ab7f7bc645198a8d519cd510758aec089374))
* Regenerate AGENTS.md with codex ([262b583](https://github.com/inference-gateway/infer-action/commit/262b5839d4025ba45000e67c69efd64b8d3553d1))
* Regenerate CLAUDE.md ([24a4d37](https://github.com/inference-gateway/infer-action/commit/24a4d37ca9ecb68f77fc02108aaac507fd12ca16))

### Maintenance

* Add concurrency control to cancel outdated workflow runs ([bb8f4e6](https://github.com/inference-gateway/infer-action/commit/bb8f4e6c552d3c5c9cb733a05ea6f963e1feb8ae))
* Create LICENSE ([82b6ea0](https://github.com/inference-gateway/infer-action/commit/82b6ea097f6e1ca65b3397ba402d15c1c29d7150))
* Delete AGENTS.md ([88e30ce](https://github.com/inference-gateway/infer-action/commit/88e30ce1f71b7d9230a1623b29ef1346dc2ff733))
* **deps:** Add codex and bump infer CLI ([beb2ce6](https://github.com/inference-gateway/infer-action/commit/beb2ce6349d9993bb184fdad61a5b78d9729f135))
* **deps:** Bump dev development dependencies ([186f568](https://github.com/inference-gateway/infer-action/commit/186f568376d28b9e45efbba30458ce730e886e16))
* **deps:** bump infer cli default version to latest ([0039be0](https://github.com/inference-gateway/infer-action/commit/0039be0bfc66cf0024e3bd2187756c3c1adefa5e))
* **deps:** Update infer.flake to v0.109.11 ([6979ccb](https://github.com/inference-gateway/infer-action/commit/6979ccbb3452b55a6eacac5f5159a0932b2638bf))
* **deps:** Upgrade dev dependencies ([ab2702e](https://github.com/inference-gateway/infer-action/commit/ab2702e1274ba0d8fb4535d6935b75e2d537549d))
* **deps:** Upgrade dev dependencies ([0cbe33c](https://github.com/inference-gateway/infer-action/commit/0cbe33c6adc52df9e3138c90b93a5fc472326ef1))
* **docs:** Generate AGENTS.md file ([bc468b2](https://github.com/inference-gateway/infer-action/commit/bc468b2057daae42dff0fad9931d1e42ad485bb3))
* **flox:** Bump schema version ([94c5fcc](https://github.com/inference-gateway/infer-action/commit/94c5fcc0d74f9bdd4f94ba1005d3381ff313a712))
* Generate CLAUDE.md file ([f58da06](https://github.com/inference-gateway/infer-action/commit/f58da063936f189042a50422077bda4396f3cea4))
* **license:** Update license to Apache 2.0 ([6bbb381](https://github.com/inference-gateway/infer-action/commit/6bbb381893809eed40715a87cd0a98c1fd036a7b))
* Remove CLAUDE.md file ([a3d652f](https://github.com/inference-gateway/infer-action/commit/a3d652f540ba7126fcf4e4182043588895c1186b))
* Remove outdated issue templates for bug reports, feature requests, and refactor requests ([efd0ace](https://github.com/inference-gateway/infer-action/commit/efd0ace7cc84df96cce538f07119bff1f0f8da9e))
* Replace em dashes with normal dashes ([b640e9c](https://github.com/inference-gateway/infer-action/commit/b640e9ca66a52baec9522c1194de15259282ad59))
* Update model in infer.yml workflow ([ba113ab](https://github.com/inference-gateway/infer-action/commit/ba113ab1e66198793530d812f3a22f9269f43729))
* Use qwen3-coder by default ([1a79173](https://github.com/inference-gateway/infer-action/commit/1a79173d774f0b1c6f1169636fbdfbb66ff23a05))
* Use transparent gif ([199a75a](https://github.com/inference-gateway/infer-action/commit/199a75a942b1571d7951a57880bc33e09628b52a))

## [0.4.0](https://github.com/inference-gateway/infer-action/compare/v0.3.1...v0.4.0) (2025-11-28)

### Features

* **ci:** Setup infer workflow ([#11](https://github.com/inference-gateway/infer-action/issues/11)) ([c771646](https://github.com/inference-gateway/infer-action/commit/c77164607f1ec061100a7fa242f9b17c433dc1b8))
* **ci:** Setup infer workflow ([#9](https://github.com/inference-gateway/infer-action/issues/9)) ([4cc6311](https://github.com/inference-gateway/infer-action/commit/4cc63110a57b16b4f83bf5240a0e75794cd02921))

## [0.3.1](https://github.com/inference-gateway/infer-action/compare/v0.3.0...v0.3.1) (2025-11-26)

### Bug Fixes

* Properly escape GitHub event data in bash scripts ([48e8df7](https://github.com/inference-gateway/infer-action/commit/48e8df7a4709d36aca7d5877d1c2a3b5065f0955))
* Refactor failed tool call detection to use JSON parsing ([#6](https://github.com/inference-gateway/infer-action/issues/6)) ([562cb64](https://github.com/inference-gateway/infer-action/commit/562cb64c686f6d9f5f20e56b0160130e89a89421)), closes [#5](https://github.com/inference-gateway/infer-action/issues/5)
* **workflow:** Update system prompt to follow conventional commit format ([#8](https://github.com/inference-gateway/infer-action/issues/8)) ([efe0b62](https://github.com/inference-gateway/infer-action/commit/efe0b62860e12f589e2bf6cfa1213386a6ffecfe))

### Documentation

* Update model provider in README ([90a236b](https://github.com/inference-gateway/infer-action/commit/90a236b26d34cea244f2d59162c8882953fc795e))

### Maintenance

* Update version ([4429ff2](https://github.com/inference-gateway/infer-action/commit/4429ff204bb3abd31026b112ac6eb16285b5a7b7))

## [0.3.0](https://github.com/inference-gateway/infer-action/compare/v0.2.0...v0.3.0) (2025-11-26)

### Features

* Implement enable-git-operations and set it to true by default ([07c1b9e](https://github.com/inference-gateway/infer-action/commit/07c1b9e1eec5b6072bef46f32e615dc48cf1f4a3))

### Maintenance

* Adjust infer workflow ([38f6ffd](https://github.com/inference-gateway/infer-action/commit/38f6ffd5ac5c34a45bfa955d7cc9d6f7f793352e))
* **deps:** Bump the cli version to 0.68.4 ([6817cee](https://github.com/inference-gateway/infer-action/commit/6817cee2cdbb364beb2207945d925d6e38a87c48))
* **deps:** Bump the version of infer ([fa25f30](https://github.com/inference-gateway/infer-action/commit/fa25f300869dbc0368a0e0d0c25efe64f7a59578))

## [0.2.0](https://github.com/inference-gateway/infer-action/compare/v0.1.4...v0.2.0) (2025-11-26)

### Features

* Add bash whitelist configuration support ([30bf4ac](https://github.com/inference-gateway/infer-action/commit/30bf4acfb6d4a5d9bf24f7f2bf1b1c693740711c))
* Add PR workflow and custom instructions support ([a96b079](https://github.com/inference-gateway/infer-action/commit/a96b0794cfaa918b11bc97ebf7ce9f527c6e7f91))

## [0.1.4](https://github.com/inference-gateway/infer-action/compare/v0.1.3...v0.1.4) (2025-11-26)

### Bug Fixes

* Make action fail when agent exits with non-zero ([e1142db](https://github.com/inference-gateway/infer-action/commit/e1142dbc0b1d4bc6f9805df95c64788ac11fa8f5))

## [0.1.3](https://github.com/inference-gateway/infer-action/compare/v0.1.2...v0.1.3) (2025-11-26)

### Bug Fixes

* **docs:** Correct the links ([b8b81e6](https://github.com/inference-gateway/infer-action/commit/b8b81e6fa2a9b88e8aab250c4895d09f20290539))

### Documentation

* Improve README.md ([335d67d](https://github.com/inference-gateway/infer-action/commit/335d67d56a76ad5c5f2fac5f16381ff78267ff89))

### Maintenance

* Add github issue templates ([1014a4c](https://github.com/inference-gateway/infer-action/commit/1014a4cd80d48eb9233536e9488820c30aa10695))
* Fix markdown lint issues ([c024a32](https://github.com/inference-gateway/infer-action/commit/c024a325413642ef187651f3394f0e87763f07a0))

## [0.1.2](https://github.com/inference-gateway/infer-action/compare/v0.1.1...v0.1.2) (2025-11-26)

### Maintenance

* Update default Infer CLI version to v0.68.2 ([ce438ef](https://github.com/inference-gateway/infer-action/commit/ce438efa8dc760e4c80aa1fff0d9f37d36deebb1))

## [0.1.1](https://github.com/inference-gateway/infer-action/compare/v0.1.0...v0.1.1) (2025-11-26)

### Documentation

* Update action version in README ([c3a511b](https://github.com/inference-gateway/infer-action/commit/c3a511b4ca9999337b997d600f790523da0827f1))
