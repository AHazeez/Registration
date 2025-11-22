# Hero Beginner Full-Stack Example

This is a beginner-friendly example showing a simple **Register** and **Login** flow using:

- Frontend: HTML/CSS/JS (in `public/`)
- Backend: Node.js + Express (`server.js`)
- Database: MySQL (use XAMPP / phpMyAdmin to create DB from `db.sql`)

## Setup (Windows + XAMPP)

1. Install Node.js (you have it).
2. Put this project folder inside a workspace (you already have `D:\programfile\htdocs\hero`).
3. In XAMPP, start **MySQL** and **Apache** (Apache not used by Node but optional).
4. Create the database:
   - Open phpMyAdmin (http://localhost/phpmyadmin) and run the SQL in `db.sql` OR
   - From command line: `mysql -u root -p < db.sql` (enter password if set)

5. Configure DB connection in `server.js` if your MySQL user/password is different.
   Default assumes: user `root`, password `''`, database `hero_db` (no password).

6. Install dependencies:
```bash
npm install
```

7. Start server:
```bash
npm start
```

8. Open the app in browser:
```
http://localhost:3000
```

## Notes for beginners
- This example uses plain responses (no sessions or JWT). In production, add session management or tokens.
- Passwords are hashed with bcryptjs before storing.
- For XAMPP, phpMyAdmin makes DB creation easy: import `db.sql`.

## Files included
- server.js
- package.json
- db.sql
- public/index.html
- public/js/main.js
- public/css/styles.css

---
If you want, I can:
- Add a login session using `express-session` and cookies.
- Add a small admin panel to list users.
- Convert to use SQLite instead of MySQL.
