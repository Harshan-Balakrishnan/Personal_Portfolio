# Harshan Balakrishnan — portfolio

A static, portrait-led editorial portfolio focused on data science and AI. No database, runtime framework, tracking or paid dependency.

## Update content
- Edit `content/projects.json` to update publicly visible projects (title, kind/status, question, description, HTTPS GitHub URL).
- Edit the biography, contacts and education directly in the clearly labelled sections of `index.html`.
- Replace `assets/portrait.webp` with an approved portrait and update its alt text/dimensions.
- CSS variables in `editorial.css` define the theme.
- Do not publish private datasets, personal identifiers, unconfirmed credentials or placeholder results.

## Run locally
```sh
python3 -m http.server 8000
npm test
```
Visit http://localhost:8000. Serve through HTTP, not file://, so the browser can load JSON.

## Rust experiment
The lab compares synthetic observations with their least-squares fitted line. The Rust module exports the slope calculation; JS draws the chart and handles interactions. The compiled WASM is checked in for the existing GitHub Pages branch deployment. Rebuild after changing Rust source (using the same pinned toolchain as CI):
```sh
rustup toolchain install 1.85.1 --profile minimal --target wasm32-unknown-unknown
cargo +1.85.1 test --manifest-path lab/Cargo.toml
cargo +1.85.1 build --manifest-path lab/Cargo.toml --release --target wasm32-unknown-unknown
cp lab/target/wasm32-unknown-unknown/release/hb_lab.wasm lab/engine.wasm
```
Without the built file the site transparently uses a tested JS implementation. The UI displays the active engine. The quality workflow builds and validates Rust, then assembles a downloadable hb-portfolio-preview artifact containing the compiled WASM. The existing GitHub Pages site serves the repository root on its configured publishing branch.

## Release checklist
Review content, portrait, links and mobile layout. Check the GitHub Pages deployment and verify the active calculation engine after merging. Do not remove lab/engine.wasm from the published root. No fake CV link is displayed; add a verified PDF when available.
