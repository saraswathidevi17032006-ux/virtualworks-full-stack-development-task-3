VirtualWorks Full Stack Development internship
Task 3: Coffee Rating Application
============================================================

A starter project with schema.sql, seed data and coffee icons, a checker that sends 100
votes at once, and a guide to atomic updates.

WHAT IS INSIDE
--------------
- README_template.md
    A README to fill, with the API table and a screenshot.
- atomic_updates.md
    Why "read, add one, write" loses votes when clicks arrive together, and how one UPDATE
    fixes it (example: likes on a post).
- check_votes.py
    Sends 100 votes at the same moment and checks that every one was counted, that an
    unknown item gives 404, and that votes survive a restart.
- coffees.json
    Six coffees with a one-line description and the address of each icon in the starter, if
    you want more than the name on each card.
- lost_update.png
    Two requests on a timeline: how a vote is lost, and why the single UPDATE cannot lose
    it.
- starter/
    A Flask starter that creates and fills the database from schema.sql, with the list and
    vote routes to complete, the page, and six coffee-cup icons (static/icons, drawn by
    VirtualWorks).

USEFUL LINKS
------------
- SQLite: UPDATE: https://www.sqlite.org/lang_update.html
- Python sqlite3: Cursor.rowcount: https://docs.python.org/3/library/sqlite3.html#sqlite3.Cursor.rowcount

HOW TO USE THESE FILES
----------------------
1. Run the starter once: it creates coffee.db from schema.sql with six coffees.
2. Complete the two routes in app.py and the page in static/app.js.
3. Run your server and then: python check_votes.py
4. Restart the server and run: python check_votes.py --after-restart
5. Fill the README and add a screenshot.

GOOD TO KNOW
------------
- check_votes.py adds about 100 votes to the first coffee. Delete coffee.db and restart to
  start again from zero.

These files were made by VirtualWorks for internship practice. You may use them in this
task and show your finished work in your portfolio.
