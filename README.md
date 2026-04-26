# Morrison Family Tree

Static family tree site with:

- `index.html`: interactive tree view
- `person.html`: detail page for a family member
- `data/family-data.js`: one shared data file that powers both pages

## Local Use

Open `index.html` in a browser, or serve the folder with any static file server.

## Editing The Tree

Each person in `data/family-data.js` has:

- `id`: unique slug used in profile links
- `name`
- `generation`: row in the tree
- `birthYear` and `deathYear`
- `hometown`
- `title`
- `parents`, `spouses`, `children`: arrays of person ids
- `story`
- `notes`

Replace the sample data with your real family members and the site will update automatically.
