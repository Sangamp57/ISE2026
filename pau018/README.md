# SathiPay

SathiPay is a Nepali digital wallet project for my Introduction to Software Engineering final assignment. The plan is to build the working app with Django and MySQL. All money and payments will be simulated.

## What I worked on today

Today I started the web interface. I made two responsive pages:

- `interface/index.html` - sign-in page
- `interface/dashboard.html` - wallet overview with balance, quick actions and recent transactions

These pages are static for now. The sign-in form opens the dashboard preview, but there is no real login yet. I also have not connected the database or the money features.

## How to view it

You can open `interface/index.html` directly in a browser.

Or run a small local server from this folder:

```powershell
cd interface
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

The sign-in button opens `dashboard.html`. You can use the back link in the dashboard to return to the sign-in preview.

## Design

I used a deep navy, electric blue and cyan theme with white and pale blue-grey backgrounds. The interface has a custom S logo, the SathiPay wordmark, and the tagline "Your Money. Your Sathi."

The pages adjust for phone-sized screens, including a mobile bottom navigation on the dashboard.

## Next steps

1. Set up the Django project and MySQL database.
2. Add the user, wallet and transaction tables.
3. Connect sign-in and sessions.
4. Add simulated top-up and money transfer.
5. Add transaction history and account pages.
6. Add validation, tests and setup notes.
