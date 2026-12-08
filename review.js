(() => {
  // Add the exact official Google Business Profile "Get more reviews" URL here
  // after the restaurant owner supplies and verifies it.
  const GOOGLE_REVIEW_URL = '';

  const button = document.getElementById('openGoogleReview');
  const status = document.getElementById('reviewStatus');

  if (!button || !status) return;

  if (GOOGLE_REVIEW_URL) {
    try {
      const parsed = new URL(GOOGLE_REVIEW_URL);
      if (parsed.protocol === 'https:') {
        button.disabled = false;
        button.addEventListener('click', () => {
          window.location.assign(parsed.href);
        });
        status.textContent = 'You will continue to Google to leave your review. / మీ అభిప్రాయాన్ని తెలియజేయడానికి Googleకు వెళ్తారు.';
      }
    } catch {
      status.textContent = 'The review destination could not be verified. Please contact the restaurant team.';
    }
  }
})();
