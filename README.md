# Mailing List Signup UI

This is a single static page for Redae Foundation's mailing list signup.

Files:
- `index.html` — the signup page
- `styles.css` — styles for the page
- `script.js` — client-side form handling and fetch to backend

Backend endpoint used:
https://mail-list-phi.vercel.app/add-email?email={email}

Logo: https://raw.githubusercontent.com/Redae-Foundation/redae-foundation.github.io/cf148b5782d54fc4df2ef06ad3dc47695c3bc8eb/logo.png
Donate button linking to Zeffy: https://www.zeffy.com/en-US/donation-form/donate-to-help-refugees-2

How to test locally:
- Open `index.html` in your browser, or run a simple static server (e.g., `npx http-server` or `Live Server` VS Code extension).

Note: per project request, the client sends the signup request **twice** on submit (the page considers signup successful if at least one attempt succeeds).

Let me know if you want a deployed preview (Vercel / GitHub Pages) or tweaks to copy/design.
