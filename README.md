# G-Force Operations Dashboard

I flew tandem paragliding for G-Force Paragliding in Queenstown. In January 2026 I started building a web app for my own flights. It was my first real project with Claude Code.

<!-- [TODO: ask Brooke how he worked with Claude Code on this project] -->

[Try the demo](https://jedipiehut.github.io/gforce-dashboard-showcase/) · [Read the case study](https://jedipiehut.github.io/gforce-dashboard-showcase/case-study.html) · [Email Brooke](mailto:info@brookewhatnall.com) · [Portfolio](https://jedipiehut.com/)

[![The demo office view, with two pilots out and one in the office.](assets/01-office.png)](https://jedipiehut.github.io/gforce-dashboard-showcase/)

## How it started

My flights went into an Excel spreadsheet on my phone. I wanted more consistent data, so I made an Apple Numbers form. Then I built a small web app that logged the date, flight time, landing spot and wing maintenance. Other pilots found it quite handy. I used it on my own flights for two to three months.

The office kept track of pilots with WhatsApp, radios and Excel. WhatsApp was pretty reliable and the radios were okay. It was just a lot of systems to keep checking. So I gave the office its own view of the same flights. Staff can see who is available and allocate passengers at check-in. Pilots see the passenger’s name, weight and booking type on their phone. The office sees each pilot going up the hill, in the air or landed, and who they are flying with.

## Where it is now

The company launched it, and a team of about 25 uses it every day. A busy day is around 100 flights. I handed it over at the end of April 2026 and showed the team how to use Claude Code. As of December 2026 they still use it and have kept developing it.

<!-- [TODO: owner quote] -->

## What I would change

Next time I would build native iOS and Android apps for the pilots and keep the web for the office. GPS flight timing and better push notifications would come next. I would also learn more about data security and storage first.

## The demo

This repository has a simplified browser version of the office view and flight log. It does not include the pilot view or connect to G-Force’s system. The demo and the screenshots below use made-up pilots and bookings. Press **+5 minutes** and Maya Vale is overdue to check in. Mark her landed, then open **Flight log**. The timer does not show where a pilot is. [Overdue state](assets/02-overdue.png) · [Flight log](assets/03-flight-log.png) · [Phone layout](assets/04-mobile-office.png)

The version I handed over was a PWA built with HTML, CSS and JavaScript. It read flight records from a REST API and refreshed the office view when a WebSocket message arrived. [Original office view](assets/office.png) · [Original flight log](assets/flights.png)

## Run it locally

Open `index.html` in a browser. No installation or build is needed. To serve it, run this from the repository folder and open <http://127.0.0.1:8765>:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```
