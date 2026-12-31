# sidestreetdev.github.io

This repository holds the home page for Side Street. The page lists the public Side Street projects in a table. Each row has a link to the repository and one sentence about the project. If the project has a live app, the row also links to the app.

The page is plain HTML and CSS, with one small script for the light and dark mode button. There is no build step.

## Light and dark mode

On the first visit, the page follows the color mode of your system. The button in the top right corner changes the mode. The browser saves your choice in `localStorage` under the key `side-street-theme`. To follow the system again, delete that key.

If JavaScript is off, the page hides the button and follows the system.

## Look at the page locally

Start a web server from the root of a clone of this repository. This command needs Python 3:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Use the button in the top right corner to see light mode and dark mode.

## Change the project list

To add, change, or remove a project, follow the [add-project skill](.agents/skills/add-project/SKILL.md). A person or an agent can use it.

## Publish a change

After GitHub Pages is on for this repository, each change on the `main` branch goes live at <https://sidestreet.dev/>.

## Brand files

The logo, favicons, color tokens and font come from the [Side Street brand kit](https://github.com/sidestreetdev/side-street-kit). Do not edit them here. Change them in the kit, then copy them again.

The Overpass font uses the [SIL Open Font License](fonts/OFL.txt).
