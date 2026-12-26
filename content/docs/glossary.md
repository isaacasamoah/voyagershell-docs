# Glossary

| Word | Meaning |
| --- | --- |
| Arrangement | A named, saved split tree of Placements. |
| Avatar | The Voyager assistant figure. It holds its user's authority, and docking it selects the Context. |
| Backend | The Core terminal that runs behind a Vessel. Hiding, moving or uninstalling the Vessel leaves it running. |
| Canvas | The whole window surface and the script package in desktop/canvas that draws it. |
| Context | What the avatar acts on, which is the workspace, a Voyage, a Fleet, a Vessel or a Portal. Docking sets it. It stays separate from keyboard focus, visual selection and delegated assignment. |
| Core | Herdr Core, the external process that owns terminals, screens and processes. Voyager never supervises a process itself. |
| Core session | One named Core session. Stop session ends every program that Core started in it. |
| Dock | To place the Avatar on a Vessel, a Portal, a Fleet, a Voyage or Overwatch. A dock on a Vessel shows that Vessel. It also gives it keyboard focus, unless the chat, a rename or a dialog is open. A dock on Overwatch leaves focus where it was. |
| Fleet | A tab in a Voyage. It holds a split tree of Placements. |
| Layout | The whole stored workspace document. It holds the Voyages, Fleets, Placements, Vessels, Arrangements, Context and Canvas regions. |
| Overwatch | The name users see for the workspace Context, which covers every Voyage. |
| Panel | The drawn frame of one Placement, with its title bar. It names a drawing, never a stored or wire object. |
| Placement | Where one Vessel sits, in a Fleet or as a Portal. It has a PlacementId, a Vessel, a name and a hidden flag. |
| Portal | A Placement that stays on screen across every Fleet of its Voyage. Its mode is overlay, which is the default, or make-room. |
| Profile | The user's data directory, passed as --profile. It holds canvas, vessels, data, themes and the avatar pack. |
| Program | What Core runs in a Core terminal, such as a shell or a coding agent. |
| Settings | The profile's settings.json and the dialog that edits it. Settings hold choices for the app itself, such as the agent Voyager runs on, and never describe a Vessel or a Placement. |
| Vessel | One piece of content with its own identity, configuration, state and revision, of one Vessel type. A Placement puts it on screen. |
| Vessel type | The kind of a Vessel, keyed by type_id. The built-in types are terminal, agent and agents. |
| Voyage | A space for one project. It holds Fleets and a Portal column. |
