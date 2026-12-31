---
name: add-project
description: >-
  Add, change, or remove a project in the directory table on the Side Street home page. Use when a sidestreetdev
  repository becomes public, when a listed project gets a live UI or its own icon, when a project is renamed or
  retired, or when the user asks to add a project to the site or the index.
---

# Add a project to the home page

The home page lists the public repositories of the `sidestreetdev` organization in one table, in `index.html`.
Each project has one row: an optional icon, a name that links to the repository, one sentence, and an optional link to
the live app.

## Steps

1. Read the repository data:

   ```sh
   gh repo view sidestreetdev/<repo> --json name,description,visibility,isArchived,homepageUrl,url
   ```

   If `visibility` is not `PUBLIC`, stop and tell the user. The page must not show a private project.
   Do not list `sidestreetdev.github.io`, because it is this site. Do not list `.github`, because it holds only
   GitHub defaults.

2. Choose the links. The name always links to the repository. If the project has a live UI, add a second link to it
   after the description. A UI that runs only on `localhost` is not live. Open each link to make sure that it works.
   If only some accounts can use the UI, write `(approved accounts only)` after the link.

3. Write the description. Read the README of the project first.
   - Write one sentence that starts with a verb and ends with a period.
   - Say what the project does for the reader. Keep it to 80 characters or fewer.
   - Use plain words. Do not use hype words or exclamation marks.

4. Look for an icon. Use an icon only if the project has its own mark. The Side Street signpost is not a project icon,
   in any color. Many projects use the signpost as their favicon, so open the file and look at it.
   - If the project has its own icon, copy it to `assets/projects/<repo>.svg`. Use a 48px PNG if there is no SVG.
   - If the project has no icon, leave out the `<img>` line. Do not make a placeholder.

5. Add the row to the table body in `index.html`. Keep the rows sorted by name. If the icon is a PNG, change the file
   extension in `src`.

   ```html
   <tr>
     <th scope="row">
       <img class="icon" src="assets/projects/<repo>.svg" width="24" height="24" alt="">
       <a href="https://github.com/sidestreetdev/<repo>"><repo></a>
     </th>
     <td>
       <description>
       <a href="<live UI>">Open <repo></a> (approved accounts only)
     </td>
   </tr>
   ```

   If the project has no live UI, leave out the `Open <repo>` line. If anyone can use the UI, leave out the words in
   parentheses.

   The `alt` is empty because the name is next to the icon.

6. Look at the page in light mode, in dark mode, and at a width of 375px. The README tells you how to start it.

## Change or remove a project

If a project gets a live UI or an icon, change its row with the same rules. If a repository becomes private or is
deleted, remove its row and its icon file.

## When the page changes

This skill describes the current page. If you change the layout or the data in the table, change this skill in the
same pull request.
