# Tool copy for review (draft)

Drafted from the private repos' READMEs (and Cairn's changelog), written fresh. Nothing here is final until Patrick signs off. The same text lives in `src/content/site.js`.

## Tumbler

| Feature bullets | Paragraph | Source README section |
|---|---|---|
| - Rolls each digit to its new value, like an odometer<br>- Works on world-space text and on Canvas<br>- Formats decimals, grouping, signs, prefixes and suffixes<br>- One switch turns every roll off for reduced motion | Tumbler is a small set of juice features for Unity, starting with NumberFlow: a TextMeshPro number that rolls its digits to a new value instead of jumping. It is for developers who want scores, timers and prices to feel alive without hand-animating text. It is a C# port of an idea from the web, built to stay cheap enough to use on dozens of numbers at once. | Tumbler README: NumberFlow (Format, Motion, AnimationsEnabled), Performance |

## Clutch

| Feature bullets | Paragraph | Source README section |
|---|---|---|
| - Makes the Stadia controller a real Gamepad, with rumble<br>- Adds rumble for the Switch Pro Controller over USB<br>- Tells you which button prompts to show: Xbox, PlayStation, Switch<br>- Includes Rumble Gym, a test bench under Tools > Clutch | Clutch fills the gaps in Unity's Input System for gamepads: pads that show up as generic joysticks, or that cannot rumble. It is for developers who want every controller to behave the same way in their game. It was pulled out of a game project so every project can share the same fixes. | Clutch README: feature list (Stadia, Switch Pro, Feel bridge, Pad family), Rumble Gym |

## Gantry

| Feature bullets | Paragraph | Source README section |
|---|---|---|
| - Runs Claude Code sessions inside the Unity Editor<br>- Keeps several sessions in a list, each with its own history<br>- Shows the project's GitHub issues next to the work<br>- Lets an agent work in its own git worktree, then review it | Gantry is a control panel for agentic coding that lives inside the Unity Editor. It is for developers who want an agent to read the code, drive the Editor and work through GitHub issues without leaving Unity. It began as a read-only GitHub panel and grew into the place where agent sessions are run and reviewed. | Gantry README: intro, Features > Session tab, Issues tab, Worktree lanes and review |

## Mortise

| Feature bullets | Paragraph | Source README section |
|---|---|---|
| - Draws a real Neovim inside a Unity Editor window<br>- Opens scripts at the right line from a double-click or console error<br>- Saving in Neovim refreshes Unity's assets<br>- Shows file tabs, a split terminal and a Markdown preview | Mortise puts Neovim inside the Unity Editor as a proper graphical client, not a terminal emulator. It is for developers who prefer Neovim and are tired of switching to a separate application to edit a script. It registers as Unity's external script editor, so opening a file just works. | Mortise README: intro, Features list |

## Cairn

| Feature bullets | Paragraph | Source README section |
|---|---|---|
| - Places are authored as small, readable JSON files<br>- Imports them into real Unity assets with checks at import<br>- Reports every malformed field by name instead of failing quietly<br>- Each project declares its own vocabulary of place types | Cairn keeps the places in a game world as typed records instead of burying them in scenes. It is for teams who want a change to a location to show up in a pull request as two readable lines, not an unreviewable scene diff. The same record can be a place in the world and a place in a story. | Cairn README: intro, example record; CHANGELOG 0.2.0 (records, importer, parsers) |
