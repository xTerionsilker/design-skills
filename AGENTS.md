# Collecting website designs

Use these instructions when adding or refreshing a design skill in this repository. Write skill instructions and catalog entries in English. Preserve original UI copy, font names, and identifiers in the references.

## 1. Choose the source and folder

- Use the requested public URL. Limit extraction to that page unless the user requests more pages or color modes.
- Check the existing catalog and working tree. Use a lowercase, hyphenated name such as `movavika-design`. Match the directory name and the YAML `name` exactly.
- For a refresh, extract into a temporary directory first. Compare it with the existing references and preserve manual corrections and unrelated edits.

## 2. Extract the design

Use the `extract-design` skill. For example, from the repository root, with designlang available:

```sh
designlang https://www.example.com/ --out example-design/references
```

Replace the example URL and directory with the requested source and skill name. Capture screenshots only when explicitly requested. Ask before installing missing dependencies.

Keep all extracted reports, previews, tokens, themes, and prompts under `<name>/references/`. Keep `SKILL.md` at the top of the skill folder. Check that the report describes the intended page before using its data.

## 3. Reconcile the exports

- Compare the design report with the structured tokens and component data. Resolve serialization errors such as `[object Object]` from the corresponding fields. Omit empty declarations when the source supplies no value. Report any unresolved gaps.
- Check radius names within each scale before parsing formats that silently overwrite duplicate keys. Preserve every distinct size and the effective value of existing names. Give conflicting sizes descriptive or size-based names, then update matching references across formats. Preserve framework-specific conventions.
- Check foreground and background pairs against the report. Describe the scope of automated contrast checks accurately.

## 4. Write the skill

- Start `SKILL.md` with YAML front matter containing `name` and a quoted `description` that tells the agent when to use the skill.
- Link the source page, local design report, and preview. Use relative paths for repository files.
- Write **Do** and **Don't** sections with concrete rules for typography, color combinations, spacing, corner radii, and components. Distinguish measured values from suggested applications.
- Link the available implementation files by platform. Add or update one row in the root README catalog.

## 5. Demonstrate the skill

- Build a responsive example in `<name>/references/demo.html` using the finished skill. Show the typography, actions, and cards together in an original page with working controls.
- Inline styles, scripts, and visual assets so the file opens offline. Use the specified font stacks and document any fallbacks. Link the example alongside the token preview in the README catalog.
- Check narrow and wide layouts and exercise the main interactions without taking screenshots.

## 6. Verify and deliver

- Scan the skill folder for unresolved placeholders. Parse the JSON files, check changed JavaScript syntax, and verify that radius names are unique and values match the source scale.
- Check the YAML name and description, all local Markdown links, and the catalog entry. Review the diff for unrelated files and run `git diff --check`.
- Summarize the affected files, checks, and any limits. Commit and push when the user requests publication.
