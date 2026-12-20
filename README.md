# K-Vault

K-Vault is a student K-pop album store at Astana IT University. Assignment 2 moves the original site to Express. Search and item lookup display request parameters. A full catalog is planned.

## Run locally

Install Node.js LTS. From the k-vault folder run `npm ci` and then `npm start`. Open http://localhost:3000. Stop with Ctrl+C. Run `npm test` to check the routes using temporary storage.

## Routes

| Method | Path | Result |
| --- | --- | --- |
| GET | / | Home and search form |
| GET | /about | Team and project |
| GET | /contact | Contact form |
| POST | /contact | Saves URL-encoded name, email and message. Returns 201 on success or 400 for missing or blank fields |
| GET | /search?q=BTS | Displays req.query.q. Missing or blank q returns 400 |
| GET | /item/42 | Displays req.params.id from /item/:id |
| GET | /style.css | Static stylesheet |
| Any | Unknown path | Custom 404 page |

## Structure

- app.js configures middleware, the router, the 404 handler and the server.
- middleware/logger.js logs the method and URL before routing.
- routes/store.js maps HTTP methods and paths to controllers.
- controllers/store.js serves pages, validates input and saves messages.
- views/ contains index.html, about.html, contact.html and 404.html.
- public/style.css styles all pages.
- data/messages.json holds the array of contact messages. Use sample details for demos.
- package.json and package-lock.json define scripts and dependencies.
- store.test.js checks the HTTP responses and verifies that two submissions are retained.

## Team contributions


- Issembekova Ruza (IT-2510) 
- Taimanova Shyrailym (IT-2510)

