# Gforce Staff Dashboard

![Gforce Staff Dashboard with sample pilot statuses and countdowns.](assets/cover.jpg)

I built this dashboard for the office side of a paragliding flight log. When a pilot left the office, staff needed a quick way to see who was out, how long they’d been away and who had reported landing.

## A look around the dashboard

1. **Mark a pilot out.** Use **Left Office** to start a countdown and keep the pilot’s booking reference alongside it.
2. **Check who’s due back.** Active timers are visible together. As a timer runs low, the countdown changes colour. An expired timer brings up an alert.
3. **Record a landing.** When a pilot reports back, staff can use **Landed** to clear the active timer.
4. **Review the log.** The **Flights** tab groups flight records by date with CSV export for one pilot or the full list.

### Office view

![Office view with three fictional pilots, two active countdowns and a booking reference on each active card.](assets/office.png)

### Flight log

![Flight log with two fictional flight records and CSV export buttons.](assets/flights.png)

## How it was built

The browser interface used HTML, CSS and JavaScript. It read flight records over a REST API and refreshed the office view when a WebSocket event arrived.

This is an archived project. The screenshots come from the original dashboard rendered locally with fictional pilots, bookings and flights.
