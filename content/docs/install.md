# Install

```sh
curl -fsSL https://github.com/isaacasamoah/voyagershell/releases/latest/download/install.sh | sh
```

You need:

- Linux on x86_64. Releases are built on Ubuntu 22.04.
- A working Vulkan driver.
- Claude Code, for Voyager. Voyager works best in Claude Code's auto mode, the
  default in current versions. If you
  [choose a Codex Voyager](https://github.com/isaacasamoah/voyagershell/blob/main/docs/workspace.md#settings) instead, you need Codex.
  Shells need neither.

The installer checks the download's sha256 and checks that the build runs. It
puts the build in `~/.local/share/voyagershell`, links the `voyager` command
into `~/.local/bin` and adds VoyagerShell to your apps. If it finds no Herdr
Core, it installs Core with Core's own installer. It leaves an older Core alone
and tells you. It doesn't set up Claude Code, Codex or voice.

Open VoyagerShell from your apps, or run `voyager start`.

A release build checks for a newer release 10 seconds after it opens and then
every hour. When one is ready, it offers **Restart**, and your programs keep running
through it. `voyager update` stages the latest release for the next start, and
`voyager rollback` stages the previous build.
[Install and daily start](https://github.com/isaacasamoah/voyagershell/blob/main/docs/workspace.md#install-and-daily-start) describes
how the install keeps its builds.

Voice is optional and needs a one-time setup, which
[Set up local voice](/docs/set-up-local-voice) describes.
