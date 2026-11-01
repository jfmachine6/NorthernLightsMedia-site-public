function renderFooter(homePrefix = "") {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="site-footer__inner">
      <div class="site-footer__identity">
        <a class="site-footer__name" href="${homePrefix}index.html">Northern Lights Media</a>
        <p>A student-run creative community for DFX artists at Northern Kentucky University.</p>
        <a class="site-footer__instagram" href="https://www.instagram.com/nlmdotobj/" target="_blank" rel="noopener noreferrer">Instagram @nlmdotobj <span aria-hidden="true">&nearr;</span><span class="sr-only"> (opens in a new tab)</span></a>
      </div>
      <nav class="site-footer__links" aria-label="Footer navigation">
        <a href="${homePrefix}index.html#about">About the club</a>
        <a href="${homePrefix}calendar.html">Event calendar</a>
        <a href="${homePrefix}showcase.html">Student showcase</a>
        <a href="${homePrefix}members.html">Meet our members</a>
        <a href="${homePrefix}news.html">News &amp; stories</a>
        <a href="https://myengagement.nku.edu/NLM/club_signup" target="_blank" rel="noopener noreferrer">Join the club <span aria-hidden="true">&nearr;</span><span class="sr-only"> (opens in a new tab)</span></a>
      </nav>
    </div>
  `;
  document.body.append(footer);
}

export { renderFooter };
