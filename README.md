# Mirror-Image Science

Website for the four hands-on chirality stations at the Loudonville PTA Science Fair, March 3, 2027.

- `docs/` is the finished website. GitHub Pages serves this folder.
- `src/` holds the parts. Page text is in `src/build.js`, the look is in `src/site.css`, and the interactive pieces are in `src/site.js`.
- To rebuild after a change: `node src/build.js`. Don't edit `docs/` by hand; a rebuild overwrites it.
- To preview: `python3 -m http.server 8427 --directory docs`, then open http://localhost:8427.
- To remake the table signs for a new address: `node src/make-signs.js https://ACCOUNT.github.io/REPOSITORY/` (needs a Mac with Google Chrome).

After one visit with a connection, the pages and games also work offline on that device.

This site is public. Keep student names, photos of children and private contact details out of this folder.
