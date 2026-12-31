# Workshop discovery gallery

Browse the public source projects across six repositories without guessing what a title means.

- Search titles, descriptions and project slugs.
- Filter by collection, media format and earlier/recent workshop era.
- Project cards link to the original Pages entrypoint or source repository; artwork is loaded from the actual project source when available.
- Six manually selected starting points are shown before filtering. The random pick operates only within the current filtered results, appears in a separate replaceable recommendation, and never changes the result grid or pagination. Changing a filter clears the recommendation.
- Audio never autoplays; the gallery itself uses no accounts, telemetry, or external dependencies.

The catalog is a dated snapshot. Each description is based on the project's public README or introductory text, with editorial corrections to clarify what the project does. The source files remain in their respective repositories. Not every entry is a browser game or a previously verified mobile site.

`catalog.json` is the machine-readable index; the HTML contains the same data for reliable static hosting. Run `node test.js` to test filtering and ordering, and `node test-random.js` to check recommendation, pagination and embedded catalog behavior in a DOM mock.
