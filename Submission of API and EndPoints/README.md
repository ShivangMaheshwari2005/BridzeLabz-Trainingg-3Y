# Assignment 10 – AJAX, Fetch, XMLHttpRequest and Axios

Each question has its own folder and its own `db.json` file. Run each JSON Server on the port shown below.

## Setup
Install Node.js, then install JSON Server version 0.17.4:

```bash
npm install -g json-server@0.17.4
```

Open a terminal inside the required question folder and run its command:

| Question | Folder | Command |
|---|---|---|
| Q1 | Q1_Live_Search | `json-server --watch db.json --port 3001` |
| Q2 | Q2_Employee_Status | `json-server --watch db.json --port 3002` |
| Q3 | Q3_Task_Manager | `json-server --watch db.json --port 3003` |
| Q4 | Q4_Multi_API_Dashboard | `json-server --watch db.json --port 3004` |
| Q5 | Q5_College_Timetable | `json-server --watch db.json --port 3005` |
| Q6 | Q6_User_Registration | `json-server --watch db.json --port 3006` |

Keep that terminal running. Open the matching `index.html` in your browser (Live Server is recommended). Each question uses only its own database file.

## Notes
- Q1 searches `/products?q=value`.
- Q2 uses XMLHttpRequest GET and PATCH.
- Q3 filters `/tasks` with query parameters and PATCHes `completed`.
- Q4 uses Fetch and `Promise.allSettled` so it can show available counts and the required warning if one request fails.
- Q5 fetches `/timetable?day=Monday` (or the selected day).
- Q6 checks duplicate email with Axios GET before Axios POST.

Run one question's server at a time if you prefer; the ports are distinct so multiple servers can also run simultaneously.
