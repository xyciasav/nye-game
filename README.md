# Game Night

A self-hosted party-game prototype with a TV display, player phones, and a separate host page. Event data is saved in a Docker volume. Everyone should use the same network unless you deliberately configure secure remote access.

## Portainer

Deploy the repository as a Git stack using `compose.yaml`. Set these stack environment variables:

- `HOST_PIN`: a unique host PIN, never the example development PIN.
- `PUBLIC_URL`: the URL that guests' phones can reach, for example `http://192.168.1.20:38651`. The join QR code uses this address. Do not use `localhost`.
- `HOST_PORT` (optional): the port exposed on the Portainer host; defaults to `38651`. If that port is already in use on your server, choose another and use it in `PUBLIC_URL` as well.

Open `/tv.html` on the TV, `/host.html` on the host phone, and `/` on guest phones. Players can switch between Game and Market; the TV shows the current game with active predictions underneath, with the leaderboard and collapsible past predictions at the side. The host page has separate **Overview & markets** and **Games** sections; `/host.html?section=games` can be bookmarked directly. Use the same address for all views. The host port (38651 by default) must be reachable from the phones. Keep the `game-night-data` volume when updating or redeploying: it contains player identities, scores, wagers, and the current game.

The app includes a web-app manifest, icons, and a service worker for installing it to a phone's home screen. Browsers generally require a trusted HTTPS address for full PWA installation and service workers on phones; a plain `http://` local IP is not a secure context (except localhost on the same device). To enable that, place the app behind an HTTPS reverse proxy with a certificate trusted by guests' phones, and set `PUBLIC_URL` to that HTTPS address. On iPhone, use Safari's Share → Add to Home Screen; on supported Android browsers, use the browser's Install or Add to Home Screen command. Availability varies by browser. The app still needs a network connection to the server; it does not provide offline play.

To start a fresh event, use **End game night & start over** on the host page and confirm. This permanently removes the current players, scores, coins, predictions, and game; connected guests return to the join screen. The host PIN and deployment settings are unchanged.

The version appears at the bottom of every page and is available at `/version`. The current release is **0.5.0**, built locally by Portainer and tagged `game-night:0.5.0`; this tag does not publish an image to a registry. For updates, fetch the latest Git repository contents in Portainer and redeploy the stack with a rebuild, keeping the existing data volume. Reload the TV and phone pages and check the version at the bottom. If it still shows an older version, check that the stack points to the `main` branch of `https://github.com/xyciasav/nye-game` and that Portainer actually rebuilt and recreated the container. The port and required environment variables remain the same.

When releasing a change, increment the version in `package.json` and `package-lock.json`, update the image tag in `compose.yaml`, and update the release version in this section so the image and UI identify the same build.

To run locally, install Node.js 20 or newer, run `npm install`, set `HOST_PIN` and optionally `PUBLIC_URL`, then run `npm start`. The development PIN defaults to `1234`; do not expose a default-PIN instance to the internet.

## Current prototype

- Players join with a name and avatar and reconnect using their browser's local storage.
- Host-controlled prediction markets use a shared pot. The host can optionally set a timer in minutes when opening a market; betting closes automatically when it expires, including after a server restart. The host still selects the outcome to settle it. The +/− American-style odds reflect the current pot and are estimates, not locked prices. A positive number shows estimated profit per 100 coins wagered; a negative number shows the estimated stake needed to profit 100 coins. An actual wager changes the pool, so the 100-coin example and personal preview include the proposed wager in both the pot and selected side. Both can change as others wager. Winnings are distributed proportionally in whole coins, with rounding remainder assigned to the last winning wager. If nobody wagered on the outcome, all wagers are returned. Close betting before the outcome becomes known.
- Every game opens on a ready screen. The host starts a 15-second countdown before play begins. Trivia reveals the correct answer after someone gets it right; the host can also reveal and skip a question without awarding progress. The next question appears automatically after five seconds. Trivia uses a small built-in set of questions, one accepted answer per question, with one-character tolerance for answers of five or more characters. It does not yet supply enough questions for a large, long game.
- Team cards uses physical cards: the host records correct calls and misses. The stealing team continues from the last successful call. A second miss ends the round. The host awards points.
- Pricing can draw a random historical item from the bundled, source-linked catalog, without repeating items during the event. Prices are historical U.S. prices and are not adjusted for inflation; entries specify if the price was a sale or suggested retail price. The catalog currently has 12 items and uses category icons rather than product photos. After those items are used, enter a custom item or start a new event. The host can still enter an item and price manually. The app draws three contestants, takes private bids, reveals the price and source, supports rebids if everyone goes over, and lets the host award points. Tied winning bids share the win.
- Selecting trivia, team cards, or pricing automatically opens a winner prediction for up to two minutes. If the host starts the game while betting is open, the game waits for betting to close before the 15-second countdown. The host can close betting early to start the countdown sooner. The game settles its prediction automatically. A pricing tie or a game replaced before it finishes returns wagers; if all pricing contestants go over, the prediction stays closed until the rebid result. Manually created predictions still use host settlement.
- Transaction history/corrections, annual events, and automatic year-end bonuses are not implemented yet. Points and coins can be adjusted manually.

This is an early prototype, not ready for an event without a full rehearsal. Player rejoining depends on the same browser retaining its local storage. The host PIN is an access convenience, not a secure account system; use this on a trusted home network. Back up the data volume before updates.
