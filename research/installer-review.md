# Local installer review

The distributed installer decreased from 6,064 to 5,058 bytes. The source template grew from 3,043 to 3,162 bytes to make instruction selection and directory handling explicit. Only dist/install.mjs changed in the release archive.

| Area | Decision |
|---|---|
| CLI and project scope | Keep validation of the existing project directory and supported agent names. Retain rejection of the filesystem root and home directory. |
| Agent instructions | Read Codex override content once. Keep Claude and Gemini path selection, encoding checks, existing content, and marker deduplication. |
| Manifest | Generate a parent-first list of folders and filenames from the approved build list. Keep the same 117 files without repeating each folder prefix. Never discover installation candidates by scanning the target project. |
| Path validation | Inspect every destination directory, including intermediate parents, before writing. Keep file type and link checks. |
| Installation | Check all source files and existing destinations for conflicts first. Create each missing directory once. Use exclusive creation for missing files and leave identical files untouched. |
| Output | Keep file counts, instruction counts, the local path, and the manual activation reminder. |

## Verification

Compared the old and new manifests, checked ZIP contents, installed from an extracted archive, compared the result with a manual copy, ran documented excerpts, and repeated installation with all three agent flags in a path containing spaces. Tests also cover an altered local file, missing files, late conflicts, invalid parents, encoding problems, shared instructions, and saved decisions.

Existing modified files still require manual review. The installer does not delete obsolete files or provide rollback for an operating system error during writing.
