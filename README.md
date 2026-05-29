# Acme Bank — Template Store

The Acme Bank Internal Developer Platform's curated catalog of [`azd`][azd] templates. This repo holds the catalog manifest and the browsable storefront. Each template lives in its own repository so `azd init -t <owner>/<repo>` works out of the box.

## What's in the catalog

The catalog ([`templates.json`](./templates.json)) currently lists:

- **Acme Bank — .NET Microservice** ([`octodemo/acme-bank-microservice-template`][microservice-template]) — a paved-road .NET 10 microservice scaffold.
- **Acme Bank — React Frontend** ([`octodemo/acme-bank-frontend-template`][frontend-template]) — a paved-road React 19 + Vite + TypeScript SPA scaffold.

Each template is a working, deployable, opinionated starting point. Both templates ship the same baseline guardrails: CodeQL, dependency review, SBOM and provenance attestation, OIDC-based deploys, and conventions captured in `.github/copilot-instructions.md` so GitHub Copilot stays on the paved road.

[microservice-template]: https://github.com/octodemo/acme-bank-microservice-template
[frontend-template]: https://github.com/octodemo/acme-bank-frontend-template

## Browse the storefront

The storefront is a small static site rendered from `templates.json` and published via GitHub Pages. Visit [the Acme Bank Template Store][storefront] to browse the catalog visually.

[storefront]: https://octodemo.github.io/acme-bank-templates/

## Use a template from the CLI

Add the Acme catalog as an `azd` template source (one-time):

```sh
azd template source add acme \
  --type url \
  --location https://raw.githubusercontent.com/octodemo/acme-bank-templates/main/templates.json \
  --name "Acme Bank"
```

List the catalog:

```sh
azd template list --filter acme-bank
```

Scaffold a new project from a template:

```sh
mkdir my-new-service && cd my-new-service
azd init -t octodemo/acme-bank-microservice-template
```

## Add a new template to the catalog

1. Create the template repository (an `azd`-compatible repo with `azure.yaml` and `infra/`).
2. Add an entry to [`templates.json`](./templates.json):
   ```json
   {
     "name": "<display name>",
     "description": "<one paragraph that explains what the template is and what guardrails it ships with>",
     "repositoryPath": "octodemo/<repo>",
     "tags": ["<short lowercase tags>"]
   }
   ```
3. Open a pull request. CI lints the JSON. Once merged, the storefront and CLI catalog update automatically.

## Repository layout

- [`templates.json`](./templates.json) — the catalog manifest, the source of truth for both the CLI source and the storefront site.
- [`site/`](./site) — static storefront published via GitHub Pages.
- [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) — builds and deploys the storefront on every push to `main`.

## Related repositories

- [`octodemo/acme-bank`][acme-bank] — the reference application built from these templates. Read it to see what a service looks like after a year on the paved road.

[acme-bank]: https://github.com/octodemo/acme-bank
[azd]: https://learn.microsoft.com/azure/developer/azure-developer-cli/
