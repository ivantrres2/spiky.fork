# Edit the home-page board

The source file is `public/data/board-members.csv`. Each nonempty row becomes one card, in CSV order, between Visión and the footer. The included names and degrees are examples; replace them with the real board information.

| Column | Card content |
| --- | --- |
| `position` | Position above the portrait (required) |
| `name` | Member's name below the portrait (required) |
| `degree` | Degree or academic program below the name (required) |
| `photo` | Photo path or HTTPS URL (optional) |

Keep the four headers. Add, remove, or reorder rows to change the cards. Save as **CSV UTF-8 (comma delimited)** when using Excel. Put fields containing commas, quotation marks, or line breaks in double quotes; double any quotation mark inside a quoted field.

Example:

```csv
position,name,degree,photo
Presidencia,Nombre Apellido,"Bachillerato en Ingeniería Civil, quinto año",images/board/presidencia.jpg
```

For local photos, create `public/images/board/` and place the images there. Write `images/board/filename.jpg` in the CSV (without `public/` or a leading slash). Relative photo paths respect the site's deployment base path. Blank or broken photos show a neutral silhouette.

Refresh the home page after saving the CSV. With static hosting, deploy the updated CSV and photos before refreshing the live site; editing your local file alone does not update a published website. Only put information intended for public display in this file.

`boardMembers.vue` loads the CSV and handles loading, empty, and error states. `boardMemberCard.vue` owns the card design. You can restyle the cards without changing the data. To use another CSV, pass its URL to `<BoardMembers csv-url="/data/another-board.csv" />`.

Validation: `node --test src/utils/boardMembers.test.js` and `npm run build`.
