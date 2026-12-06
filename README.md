# TicketGo: Event Ticket Booking App with QR Tickets

Semester project for Mobile Application Development (MAD), BSSE 2024, Punjab University College of Information Technology.

Student: Khadija Aslam

## About

TicketGo lets university students browse society events, pick seats, book them, and show a QR ticket that gate staff can scan. It replaces paper tickets and WhatsApp payment screenshots, where the same seat can be promised twice and one screenshot can be shown by many people.

The app is built with React Native and Expo, works offline, and has no server. Event data comes from one file, `data/events.json`.

## Screens

| Screen | What it does |
| --- | --- |
| Login | Email and password form. Static for now: any input is accepted. |
| Signup | Name, email, password and confirm password, with basic checks. |
| Home | List of events with title, date, venue and price. Buttons for My Tickets and Scan. |
| Event Details | Event information and a seat grid. Free seats are green, taken seats are grey, chosen seats are blue. Shows the total. |
| Checkout | Order summary, a name box and a Confirm button that shows a success message. |
| My Tickets | One card per ticket with event, seat, code and a QR code. Tap a card for a larger QR. |
| Scanner | Verifies a ticket code. Green for valid, red for "Already used" or "Not found". |

## Tech

- React Native with Expo (JavaScript)
- React Navigation (native stack)
- react-native-qrcode-svg and react-native-svg for QR codes
- Planned: AsyncStorage for saving bookings, expo-camera for scanning QR codes

## Run the app

```
npm install
npx expo start
```

Scan the QR code in the terminal with the Expo Go app on an Android phone. The phone and the computer must be on the same Wi-Fi network.

## Project structure

```
App.js                  Navigation and screen list
theme.js                All colours (navy and gold theme)
data/events.json        The 5 sample events
data/staticData.js      Sample taken seats and tickets (stage 1 only)
screens/                One file for each screen
```

## Project status

| Stage | Content | Status |
| --- | --- | --- |
| 1 | All screens with static data | Done |
| 2 | Save bookings with AsyncStorage, tickets in My Tickets, booked seats stay grey after reopening | Planned |
| 3 | Camera QR scanning with expo-camera, loading, empty and error screens | Planned |

## Notes

- No backend, no real payments and no internet requests.
- Login and Signup are static screens that do not store accounts.
- All event names and data are made up.
