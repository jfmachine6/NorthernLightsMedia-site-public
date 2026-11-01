import { notionEvents } from "./events-data.js";

export const semester = { name: "Fall 2026", year: 2026, months: [8, 9, 10, 11] };

// Today's date in Eastern Time (YYYY-MM-DD). Events before today show as Completed.
export const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

// Site-only details for Notion events, keyed by Notion page ID. Event data itself comes from
// events-data.js (run tools/sync-notion-events.py in the dev repo), including Status.
const siteDetails = {
  "4080df37-89c1-81c5-9e22-f2672428257a": { id: "3d-pictionary" },
  "4080df37-89c1-814b-8267-c2628c52180b": { id: "ember-film-festival" },
  "4080df37-89c1-811c-8154-d7c7e7e87bd3": { id: "bob-ross-night", link: "bob-ross-night.html" },
  "4080df37-89c1-81c5-a311-f82ebce57446": { id: "emb-professor-film-screening" },
  "4080df37-89c1-813d-bb0d-e43260b8a92d": { id: "tutoring-night" },
  "4080df37-89c1-8112-a0b4-c043c419a3b4": { id: "scream-jam-2026", link: "scream-jam.html", time: "6:00 PM Kickoff" },
  "4080df37-89c1-81d1-b009-eeb8bf0b94f8": { id: "digital-pumpkin-carving" },
  "4080df37-89c1-81f0-91f1-d9b95732770f": { id: "halloween-awards", link: "monster-mesh.html", calendarTitle: "The Monster Mesh: Awards and Game Night", subtitle: "Northern Lights Media Halloween DFX Contest" },
  "4080df37-89c1-8136-9de2-df5837d5047c": { id: "twine-night" },
  "4080df37-89c1-8130-87bb-d085484bf3b8": { id: "guest-lecture" },
  "4080df37-89c1-8120-8739-eea9f4c6930e": { id: "animated-film-interest" },
  "4080df37-89c1-8169-ae3f-fa20668a28c0": { id: "thanksgiving" },
  "4080df37-89c1-8149-82b5-dd46001dc80d": { id: "animated-film-pitch" },
  "4080df37-89c1-8192-83e3-fcb2eac57edc": { id: "portfolio-review" },
};

function slug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "event";
}

function eventStatus(event) {
  if (event.status === "Canceled") return "Canceled";
  if (event.date < today || event.status === "Completed") return "Completed";
  return event.status === "Planned" ? "Planned" : "Ready";
}

const usedIds = new Set();
export const events = notionEvents.map((source) => {
  const event = { ...source, ...siteDetails[source.notionId] };
  let id = event.id || slug(event.title);
  if (usedIds.has(id)) id = `${id}-${event.date}`;
  usedIds.add(id);
  return { ...event, id, status: eventStatus(event) };
});

export function eventDate(event) {
  return new Date(`${event.date}T12:00:00`);
}

export function statusLabel(event) {
  return event.status === "Ready" ? "Scheduled" : event.status === "Canceled" ? "No meeting" : event.status;
}

export function eventLink(event) {
  if (event.link) return event.link;
  return `event.html?id=${encodeURIComponent(event.id)}`;
}

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

export function upcomingEvents(limit = Infinity) {
  return events.filter((event) => event.date >= today && event.status !== "Completed" && event.status !== "Canceled").slice(0, limit);
}