<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All visitor-facing content comes from `data/appguiden.json`; never invent copy beyond UI labels. Why: the owner requires the file as the single data source.
- `src/data/appguiden.generated.ts` is built by `bun scripts/build-data.mjs`, which strips internal review fields; re-run it after changing the JSON and never import the raw JSON in app code. Why: internal notes must not reach the browser bundle.
- Level colours come from `regelverk.nivaer[].farg` via the `--level` CSS variable and the `level-*` utilities, always with the level name in text.
- AI assessments of unlisted apps go through `src/lib/bedomning.*`: the model returns only scores and short texts in a strict schema, and `beraknaBetyg` derives sum and colour from `regelverk`. Why: the colour must follow the owner's rules, not the model.
- The per-IP daily question limit is counted atomically in the database (`register_question`, service role only), never in server memory. Why: server instances share no memory.
