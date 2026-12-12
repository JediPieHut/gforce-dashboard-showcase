# Flight desk for a paragliding office

When a pilot leaves the office, the person at the desk needs to know who is out and when to expect a check-in. I built a dashboard for a paragliding company so staff could see that at a glance and record the landing in the same place. This was my first AI-assisted project for a company. The team still uses the original dashboard as of December 2026.

[Try the flight desk](https://brookewhatnall.github.io/gforce-dashboard-showcase/) · [Read the case study](https://brookewhatnall.github.io/gforce-dashboard-showcase/case-study.html)

[![Two pilots are out and one is in the office. The sample clock starts paused.](assets/01-office.png)](https://brookewhatnall.github.io/gforce-dashboard-showcase/)

## Try a missed check-in

Select **+5 minutes**. Pilot 01 is now overdue. Mark the pilot as landed, open **Flight log** and export the records for that pilot. The clock tells you how long it has been since departure. It cannot tell you where a pilot is.

The interactive version is a reconstruction with fictional records and a simulated clock. It has no connection to the company’s systems. [See the overdue state](assets/02-overdue.png), [flight log](assets/03-flight-log.png) or [phone layout](assets/04-mobile-office.png).

## The delivered dashboard

The original HTML, CSS and JavaScript interface read records from a REST API. WebSocket events told the browser when the office view needed an update. These screenshots show the original interface rendered locally with fictional records.

[Original office view](assets/office.png) · [Original flight log](assets/flights.png)

## Run the reconstruction

Open `index.html` in a browser. No installation or build is needed. To preview it over HTTP, run this from this folder, then open <http://127.0.0.1:8765>:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Choose **Reset shift** or reload the page to return to the sample records.