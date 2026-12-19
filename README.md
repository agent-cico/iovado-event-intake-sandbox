# IoVado event-page reference

**Start here: [Developer handoff](HANDOFF.md).**

A minimal, standalone visual reference for turning an event photo into information a person can review.

**This is a page layout and a field guide—not an AI application, an ingestion API, or a production integration.** The contributor chooses the extraction, storage, review workflow and deployment architecture. Replace this tiny implementation if a different stack is useful.

Visual reference: https://iovado.info/event/260. The example here is entirely fictional; it is not a copy of that event's data or images.

## Language

Developer-facing instructions, draft/demo notices, controls and loading/error messages are
in English. Event content, date formatting, event-page labels and missing-information
placeholders are in Italian. The document uses `lang="en"` and the event preview uses
`lang="it"` so assistive technology can distinguish them. Keep this separation as the
workflow develops.

## Included

- `index.html`, `style.css`, `app.js`: responsive event-page layout.
- `example.json`: fictional information displayed on the page.
- `placeholder.svg`: an original placeholder illustration.
- `FIELDS.md`: field meanings, unknown-value behavior and review considerations.
- `.github/workflows/pages.yml`: publish the static reference to GitHub Pages when `main` changes.

No dependencies, build system, accounts, credentials or external services are needed.

## Run locally

Serve this directory with any static HTTP server, for example:

```sh
python3 -m http.server 8080
```

Open http://localhost:8080. Edit `example.json` and reload to change the preview. The small **Incomplete example** toggle demonstrates missing fields; it does not implement editing or approval.

The page reads only the bundled example and local placeholder. It does not call IoVado services. All styling is local; there are no remotely loaded fonts, map tiles or analytics.

## Intended next workflow

A contributor can build photo intake → extracted draft → human corrections → reviewed preview using this page as the display target. The photo, extracted values and ambiguities should be available to the reviewer. The architecture and AI tools are deliberately unspecified.

Reviewing a draft in this project does not publish it anywhere. Any later exchange with another system needs a separately agreed interface. The field names here are a display vocabulary, not a promise of API or database compatibility.

## Collaboration and public-demo safety

Work in branches and open pull requests into `main`. Merging updates the Pages demo. Repository write access is required to push branches; public visibility alone does not grant it.

Keep commits and the public demo limited to synthetic or explicitly authorized examples. Do not commit personal photos, extracted personal information, credentials, provider keys or production data. Do not embed API secrets in browser code. Future uploads and AI calls need an explicit privacy and credential-handling design before they are enabled.

The published demo is marked as a draft reference and requests no search indexing. This is not access control: the repository and demo are public.
