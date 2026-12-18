# Font distribution review

Keep all five files in the modular skill. The kit supports offline projects. A site using the kit only needs to deploy the styles it uses. No font is downloaded by installing the skill from a local copy.

| File | Bytes | Reason to keep |
|---|---:|---|
| normal.css | 226 | Registers the upright variable face at weights 400–700 with swap behavior. Disables synthetic bold and italic styles. |
| plus-jakarta-sans-latin-wght-normal.woff2 | 27,348 | Supplies the local upright Latin glyphs and variable weights without an external font service. |
| italic.css | 194 | Registers the italic face separately. Sites that use only the upright face can copy normal.css without a reference to an absent italic font. |
| plus-jakarta-sans-latin-wght-italic.woff2 | 29,600 | Supplies true italics for content that requires emphasis. The upright font cannot supply this style with synthesis disabled. |
| LICENSE | 4,534 | Carries the copyright notice and SIL Open Font License 1.1 with the redistributed font files. See [condition 2](https://openfontlicense.org/open-font-license-official-text/). |

For direct CSS, use normal.css, its WOFF2 file, and LICENSE. Add the italic pair only when needed. For a native font loader, register the required WOFF2 files directly, keep the license, and avoid duplicate CSS registration. Confirm glyph coverage for the product locale.

## Regression checks

- tests/dist.test.mjs checks the five files in a new installation, the face declarations, and byte equality with the source fonts.
- tests/fonts.cjs runs Chrome offline. It checks both styles at weights 400, 500, 600, and 700. It verifies that loading the italic stylesheet alone triggers no second font request and that using italic text loads the intended local face.
