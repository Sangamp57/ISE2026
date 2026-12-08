# SathiPay

SathiPay is my final project for Introduction to Software Engineering. I am making a simple digital wallet for Nepal. The real app will use Django and MySQL, and every balance and payment in it will be simulated.

## What I have made so far

I have finished the first version of the web pages:

- sign-in page
- dashboard
- add funds
- send money
- transaction history
- account details
- QR payment concept

They are built with HTML and CSS. The forms and buttons are only visual for now. Login, the database, top-ups, transfers and the real transaction history are not connected yet.

I used a deep navy, electric blue and cyan design, with a custom S logo and the tagline "Your Money. Your Sathi." The pages also change for smaller phone screens.

## How to view the pages

The best way is to run a small local server from the `interface` folder:

```powershell
cd interface
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

The sign-in button opens the dashboard. From there you can visit the other pages through the sidebar or the mobile navigation.

## Next steps

I will set up the Django project and MySQL database next. After that I will connect the login, wallet balances, simulated top-up and transfer features, then replace the sample history with real database records.

This is a student project. No real money, bank account or payment gateway is connected.
