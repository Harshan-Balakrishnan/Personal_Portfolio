# Harshan Balakrishnan — portfolio

A static, portrait-led editorial portfolio focused on data science and AI. No database, runtime framework, tracking or paid dependency.

## Update content
- Edit `content/projects.json` to update publicly visible projects (title, kind/status, question, description, HTTPS GitHub URL).
- Edit the biography, contacts and education directly in the clearly labelled sections of `index.html`.
- Replace `assets/portrait.webp` with an approved portrait and update its alt text/dimensions.
- CSS variables in `style.css` define the theme.
- Do not publish private datasets, personal identifiers, unconfirmed credentials or placeholder results.

## Run locally
```sh
python3 -m http.server 8000
npm test
```
Visit http://localhost:8000. Serve through HTTP, not file://, so the browser can load JSON.

## Rust experiment
The lab compares synthetic observations with their least-squares fitted line. The Rust module exports the slope calculation; JS draws the chart and handles interactions. Build and copy the optional WASM file:
```sh
rustup target add wasm32-unknown-unknown
cargo test --manifest-path lab/Cargo.toml
cargo build --manifest-path lab/Cargo.toml --release --target wasm32-unknown-unknown
cp lab/target/wasm32-unknown-unknown/release/hb_lab.wasm lab/engine.wasm
```
Without the built file the site transparently uses a tested JS implementation. The UI displays the active engine. The quality workflow builds and validates Rust, then assembles a downloadable hb-portfolio-preview artifact containing the compiled WASM. It does not deploy production.

## Release checklist
Review content, portrait, links and mobile layout. Confirm the actual hosting configuration before merging. A static host should publish the root folder including content and assets. To enable Rust on the public site, include the compiled lab/engine.wasm in the deployment artifact. No fake CV link is displayed; add a verified PDF when available.
