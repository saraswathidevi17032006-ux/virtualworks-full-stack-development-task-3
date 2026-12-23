# Coffee Rating

A full-stack coffee voting web application built with Flask and SQLite where users can browse six coffees, vote for their favourites, and view live rankings ordered by vote count.

![Screenshot](screenshot.png)

## Built with
Python, Flask, SQLite, HTML, CSS, JavaScript (fetch)

## Run it on your computer
Requirements: Python 3.10 or newer.

Windows (PowerShell):
```
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```
macOS / Linux:
```
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```
Open http://127.0.0.1:5000

## API
| Method | Path | What it does |
|---|---|---|
| GET | `/items` | All coffees with their votes, ordered highest votes first |
| POST | `/items/<id>/vote` | Atomically add one vote and return the updated item; 404 if the id does not exist |

## How I tested it
Started the server (`app.py`), ran `python check_votes.py`, restarted the server, and ran `python check_votes.py --after-restart`:

```
PASS  GET /items answers 200 with a list
PASS  there are 4 to 6 items
PASS  every item has id, name and votes
PASS  POST /items/<id>/vote answers 200
PASS  the vote reply holds the saved count
...sending 100 votes at the same moment
PASS  all 100 fast votes were answered with 200
PASS  all 100 fast votes were counted
PASS  voting for an item that does not exist answers 404

Next: stop your server, start it again, then run:  python check_votes.py --after-restart

7 passed, 0 failed
```

After restarting the server:

```
PASS  GET /items answers 200 with a list
PASS  the votes are the same after the restart

2 passed, 0 failed
```

## Project structure
```
app.py            Flask server, SQLite initialization, and API routes
schema.sql        SQLite table definition and initial coffee seed data
requirements.txt  Python dependencies (Flask)
screenshot.png    Screenshot of the running application
static/
  index.html      Main page markup
  app.js          Frontend API calls and DOM rendering
  style.css       Page and card styling
  icons/          SVG icons for each coffee
```

## What I learned
- Why read-modify-write (`SELECT` + `+ 1` in Python + `UPDATE`) loses updates under concurrent requests, and how a single atomic `UPDATE items SET votes = votes + 1 WHERE id = ?` prevents lost votes.
- Using `cursor.rowcount == 0` in `sqlite3` to detect missing IDs and return a clean `404` response.
- Keeping frontend state synchronized with the server response (`result.data`) instead of incrementing counts locally in the browser.
- Persisting data across server restarts using SQLite (`coffee.db`) initialized idempotently via `CREATE TABLE IF NOT EXISTS` and `INSERT OR IGNORE`.

## Credits
- Starter template, database schema, `check_votes.py` verification script, coffee metadata (`coffees.json`), and coffee-cup SVG icons (`static/icons/`) created by VirtualWorks for the Full Stack Development internship.
