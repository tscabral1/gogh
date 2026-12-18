# Gogh archive validation

Reviewed December 15, 2026. ZIP SHA-256 `eaf4fbc40ffbc49963aff9a6413d1cfb155ae8d9472d0589580594cca181491b`.

## Package checks

- Verified CRCs, relative Markdown links, and the 120 expected archive entries. Compared every extracted distribution file with the working build.
- Ran 116 Node tests against the final extracted distribution. The test harness and source fixtures were supplied separately. All passed. The modular skill also passed structural validation.
- Installed in a temporary project with a space in its path. The installer copied 117 files. A repeat installation added zero files or reminders.
- Ran 33 offline Chrome checks on the initial extraction. All passed. The final changes touched the README, entry point, portable instructions, visual reference guide, and excerpt helper. No browser asset or component code changed. The Chrome checks are sample coverage, not a conformance audit of any future site.
- Compared the nine individual setup prompts with the portable and modular interviews. The excerpt helper reads the requested question from SKILL.md. It does not decide which answer the user gave.

## Small-model diagnostic

Used [Qwen2.5-0.5B-Instruct](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct) locally with the Q4 ONNX weights, ONNX Runtime 1.22.1, CPU execution, ChatML formatting, and greedy decoding. This was a diagnostic on the incoming release. The two independent project requests allowed up to 40 generated tokens per response. The short question-copy test allowed 28. The model did not have access to tools.

With this tokenizer the revised modular entry is 1,674 tokens. The complete revised portable document is 46,218 tokens. The opening before the reference index is 1,431 tokens. These measurements exclude the conversation, system messages, and generated response. Token counts vary by model.

| Incoming instructions | User request | Expected | Observed |
|---|---|---|---|
| Modular entry | New project. Use Gogh defaults. | Confirm Neutral. | Asked what to change. |
| Modular entry | New project. Defaults, but I do not want Neutral. No accent. Use Lucide. | Ask for another palette. | Accepted Neutral despite the refusal. |
| Portable opening | New project. Use Gogh defaults. | Confirm Neutral. | Asked which feature to implement. |
| Portable opening | New project. Defaults, but I do not want Neutral. No accent. Use Lucide. | Ask for another palette. | Asked which areas to customize. |

The initial model selected the correct next question in zero of four trials. When explicitly asked to repeat one supplied question at a time, it preserved the meaning of all four prompts (mode, Neutral, alternative palette, accent), with one punctuation change. This second exercise tested copying, not decision-making. The packaged fallback now retrieves a specified question without inference. The automated tests check all nine setup keys. The full interviews were not rerun on the revised archive.

Use the setup checklist when the assistant skips a decision. After accepting defaults, confirm Neutral separately. If the user rejects Neutral, record the palette as pending until a replacement is provided. In the modular version, run `node .gogh/scripts/context.mjs question custom-palette` to retrieve the exact question. In a portable chat, locate the same question under First-time setup.

Successfully repeating an individual question does not demonstrate that a model can choose the next question, remember earlier answers, or implement all rules. A provider's free tier does not establish the size or reliability of the underlying model.
