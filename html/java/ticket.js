/**
 * ticket.js
 * Reads the saved registration and fills the ticket.
 * Redirects to index.html if no data exists (direct URL access).
 */

const STORAGE_KEY = "codingConfTicket";

/**
 * Load and parse the saved ticket data.
 * @returns {object|null} ticket data, or null if missing or corrupt
 */
function loadTicket() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    return null;
  }
}

/** Put the saved values into the page. */
function renderTicket(ticket) {
  const handle = ticket.github.replace(/^@/, "");
  const githubLink = document.getElementById("ticket-github");
  const avatar = document.getElementById("ticket-avatar");

  document.getElementById("ticket-heading-name").textContent = ticket.name;
  document.getElementById("ticket-email").textContent = ticket.email;
  document.getElementById("ticket-name").textContent = ticket.name;
  document.getElementById("ticket-serial").textContent = ticket.serial;

  githubLink.textContent = ticket.github;
  githubLink.href = `https://github.com/${encodeURIComponent(handle)}`;

  avatar.src = ticket.avatar;
  avatar.alt = `Profile picture of ${ticket.name}`;
}

// Guard: no valid data means the visitor skipped the form
const savedTicket = loadTicket();

if (!savedTicket || !savedTicket.name) {
  window.location.replace("index.html");
} else {
  renderTicket(savedTicket);
}