# Build from source

You need these tools:

- Git, Python 3, Node.js 24, Rust and Zig 0.17.
- A working Vulkan driver and the GPUI native libraries for X11 or Wayland.
- [Herdr Core](https://github.com/herdrdev/herdr-core), with `hc` on your
  `PATH`. VoyagerShell supports Core 0.1.18 and newer. CI tests it against
  Core 0.1.21.

Build from the repository root:

```sh
python3 desktop/prepare-sdk.py
npm ci --ignore-scripts
cargo build --release --locked -p voyager-desktop -p voyager-app --bin voyager-shell --bin voyager
```

Start the app from the project you want to work in:

```sh
cd ~/your-project
/path/to/voyagershell/target/release/voyager-shell \
	--profile "$HOME/.local/share/voyagershell-dev" \
	--session voyager-main
```

Both flags are required. `--profile` is the absolute path of the folder that
holds your settings, theme and interface scripts. `--session` names your Herdr
Core session. The name starts with `voyager-` and uses lowercase letters,
digits and hyphens. A new session name opens a new workspace, and a name you
used before reopens its saved layout.

The native checks drive the real app on X11 only. The app is built with
Wayland support, but no check covers it there.

Read [CONTRIBUTING.md](https://github.com/isaacasamoah/voyagershell/blob/main/CONTRIBUTING.md) for the checks every change passes and
[CONSTRAINTS.md](https://github.com/isaacasamoah/voyagershell/blob/main/CONSTRAINTS.md) for the review rules. Agents start with
[AGENTS.md](https://github.com/isaacasamoah/voyagershell/blob/main/AGENTS.md). Every pull request runs the checks in GitHub Actions.
