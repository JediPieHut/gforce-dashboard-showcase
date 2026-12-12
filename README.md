# Flight desk for a paragliding office

When a pilot leaves the office, the person at the desk needs to know when to expect a check-in. I built a dashboard for a paragliding company that shows who is out and gives staff a place to record landings. This was my first AI-assisted project for a company. As of December 2026, the team still uses the original dashboard.

[Try the flight desk](https://brookewhatnall.github.io/gforce-dashboard-showcase/) · [Read the case study](https://brookewhatnall.github.io/gforce-dashboard-showcase/case-study.html)

[![Two pilots are out and one is in the office. The sample clock starts paused.](assets/01-office.png)](https://brookewhatnall.github.io/gforce-dashboard-showcase/)

## Try a missed check-in

Select **+5 minutes** to make Pilot 01 overdue, then choose **Mark landed** on that pilot’s card. Open **Flight log**, select Pilot 01 and choose **Export selected pilot**. The timer shows when a check-in is due or how long it has been overdue. It does not show the pilot’s location.

The interactive version is a reconstruction with fictional records and a simulated clock. It has no connection to the company’s systems. [See the overdue state](assets/02-overdue.png), [flight log](assets/03-flight-log.png) or [phone layout](assets/04-mobile-office.png).

## The delivered dashboard

The original interface was built with HTML, CSS and JavaScript. It read records from a REST API and refreshed the office view when a WebSocket event arrived. These screenshots show the original interface running locally with fictional records.

[Original office view](assets/office.png) · [Original flight log](assets/flights.png)

## Run the reconstruction

Open `index.html` in a browser. No installation or build is needed. To serve it locally, run the command below from this folder and open <http://127.0.0.1:8765>:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Choose **Reset shift** or reload the page to return to the sample records.