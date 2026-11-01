import { upcomingEvents, eventDate, eventLink, statusLabel } from "./events.js";

const list = document.querySelector("[data-upcoming-events]");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function eventCard(event) {
  const article = element("article", "showcase-upcoming__event");
  const date = eventDate(event);
  const time = element("time");
  time.dateTime = event.date;
  time.append(element("span", "", date.toLocaleDateString("en-US", { month: "short" }).toUpperCase()), element("strong", "", String(date.getDate())));

  const body = element("div");
  const heading = element("h3");
  const link = element("a", "", event.calendarTitle || event.title);
  link.href = eventLink(event);
  heading.append(link);
  body.append(heading);
  if (event.subtitle || event.description) body.append(element("p", "", event.subtitle || event.description));
  const meta = [event.time || "Time to be announced", event.location || "Location to be announced"].join(" / ");
  body.append(element("p", "showcase-upcoming__meta", `${statusLabel(event)} / ${meta}`));

  const more = element("a", "showcase-text-link", "Event details ");
  more.href = eventLink(event);
  const arrow = element("span", "", "\u2192");
  arrow.setAttribute("aria-hidden", "true");
  more.append(arrow);
  article.append(time, body, more);
  return article;
}

if (list) {
  const events = upcomingEvents(3);
  list.replaceChildren(...(events.length
    ? events.map(eventCard)
    : [element("p", "showcase-upcoming__empty", "No upcoming events are listed right now. Check back soon!")]));
}
