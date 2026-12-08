// Keep collection links out of Midom Project and preview editions.
// Anchors and their destinations are authored in index.html for portable export.
const host = window.location.hostname.toLowerCase();
const isGitHubPages = host === 'github.io' || host.endsWith('.github.io');
for (const element of document.querySelectorAll('[data-github-only]')) {
  element.hidden = !isGitHubPages;
}
