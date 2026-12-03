# Malaysia International Student Guide — HTML Prototype

**One Platform, Everything You Need.**

A mobile-first (390 × 844 reference) multi-page HTML/CSS/JavaScript prototype for international students in Malaysia. It covers airport arrival, university admission and registration, student pass guidance, campus navigation, nearby sample accommodation and businesses, university services, human support and subscription management.

> **Prototype only.** No backend, database, bank or payment provider is connected. Authentication, payment and support submissions are simulated and stored in `localStorage`. Airport/visa/university guidance must be verified with official sources. Accommodation and business records are clearly labelled **sample data**.

---

## Run it

Because the app uses `localStorage` and multiple pages, open it through a local web server (not `file://`):

```bash
# Option 1 — Python
python -m http.server 8080

# Option 2 — Node
npx serve .
```

Then open <http://localhost:8080/>. In VS Code you can also use the **Live Server** extension.

> If your browser restricts storage on `file://`, the app still renders but state will not persist between pages. Use a local server for the full flow.

### Demo account

Use the **Use demo account** button on the sign-in page, or:

- Email: `student@demo.my`
- Password: `demo1234`

You can also register a new account. Passwords are stored in plain text in your browser for demo purposes only — never use a real password.

### Reset

Profile → **Reset Demo Data** clears the demo account, subscription, selections and saved items from this browser.

---

## Pages (24 screens + screen map)

| # | Page | File |
|---|------|------|
| 01 | Entry / splash | `index.html` |
| 02 | Login | `login.html` |
| 03 | Register | `register.html` |
| 04 | Mode selection (RM50 / RM5) | `mode-selection.html` |
| 05 | Subscription comparison | `subscription.html` |
| 06 | Payment (simulated) | `payment.html` |
| 07 | New Student Home | `home-new.html` |
| 08 | Existing Student Home | `home-existing.html` |
| 09 | Search hub | `search.html` |
| 10 | Airport search | `airport-search.html` |
| 11 | Airport guide | `airport-guide.html` |
| 12 | University search | `university-search.html` |
| 13 | University guide | `university-guide.html` |
| 14 | University services | `university-services.html` |
| 15 | Explore hub | `explore.html` |
| 16 | Accommodation search | `accommodation.html` |
| 17 | Accommodation details | `accommodation-detail.html` |
| 18 | Nearby businesses | `businesses.html` |
| 19 | Business details | `business-detail.html` |
| 20 | Campus navigation | `campus-navigation.html` |
| 21 | Guide details template | `guide.html?id=…` |
| 22 | Human support | `support.html` |
| 23 | Profile & subscription | `profile.html` |
| 24 | Getting Started (setup & checklist) | `getting-started.html` |

`screens.html` is a screen map of the prototype (useful for a demo walkthrough).

---

## Project structure

```
3200UI/
├── index.html, login.html, register.html, ... (24 screens)
├── screens.html                 # screen map
├── assets/
│   ├── css/styles.css           # design tokens + component styles
│   └── js/
│       ├── icons.js             # inline SVG line-icon set
│       ├── data-core.js         # plans, comparison matrix, airports
│       ├── data-universities.js # universities and campuses
│       ├── data-places.js       # sample accommodation, businesses, campus locations
│       ├── data-guides.js       # guide content, FAQ, support categories
│       ├── app.js               # state, auth, nav, search, subscription, saves
│       └── search-ui.js         # shared airport/university result rendering
└── README.md
```

Each page loads the same data + `app.js`, then runs a small page-specific script. The fixed bottom navigation is injected by `app.js` (five items: Home, School/Airport, Explore, Support, Profile) and hidden on onboarding/auth screens.

---

## Implemented interactions

- Login and registration with field validation, remember-me email, simulated auth errors, demo account
- Mode selection with dynamic pricing (RM50 New Student / RM5 Existing Student)
- Plan comparison table, Terms acceptance, simulated payment with card formatting and success receipt
- New/Existing homepages with different content; the full Getting Started setup lives on its own page, with a progress summary on the New Student home
- Dedicated Getting Started page: search and change arrival airport, university and campus, progress bar and 5-step checklist; the same settings are editable directly from Profile
- Airport search by name, city, terminal or IATA code; airport-specific overview, arrival steps, immigration documents, transport, services — available in New Student Mode only (airport pages and search are blocked for Existing Student Mode)
- Admission & Enrolment guide with 8 steps: accept offer, initial fee payment, student pass application, pre-arrival preparation, airport arrival, medical screening, university registration (including student ID and portal activation) and start of studies — every step opens its own detailed guide
- Existing Student Mode covers 14 academic service guides: course registration/add/drop/change/repetition, resit and repeat examination, timetable, results, grade review, absence from examination, credit transfer, study plan, academic warning and academic appeal, plus student insurance (31 guides in total)
- Explore is a searchable directory of every guide and tool available on the current plan, with category filters (Admission & Arrival, Visa & Insurance, Academic, Exams & Results, Housing & Money, Campus & Support, Tools)
- Existing Student Mode quick guides: University Services, Find Housing, Visa and More (Explore)
- New Student Mode (RM50) includes every Existing Student Mode (RM5) service in addition to arrival and admission guidance
- University search with mandatory campus selection for multi-campus universities
- University guide with admission, registration, mode-aware visa guide, services and nearby links
- Accommodation filters (rent range, room type, furnishing, distance, public transport), save listing, details, rental steps and safety tips
- Nearby businesses with category chips, distance filter, text search, details and map links
- Campus navigation with a campus-specific illustrative map, category filters, location details and directions
- Guide details template with saved guides, previous/next navigation and official links
- Human support with FAQ accordion, validated form, simulated submission and request history, plus a demo support phone line (+60 3-1234 5678)
- Profile editing, password change, campus/university/airport changes, subscription mode change with explicit price confirmation, cancel subscription, saved items, logout, reset
- Distinctive bottom navigation: Home has its own highlighted icon tile, each tab has a colour-coded active state and indicator line, and homepage quick-guide icons are colour-coded by function

**Location rules:** airport and university selections are independent. Changing airport updates only airport content (and the airport→university route). Changing university/campus updates university guidance, accommodation, businesses and campus navigation. Pages show a prompt when a required selection is missing.

---

## Data authenticity

- Airport, visa and university pages avoid inventing fares, contact numbers or policies. Official links point to Malaysia Airports, KLIA Ekspres, EMGS, the Immigration Department and each university's website.
- Estimated transport costs are intentionally **not** fabricated — the UI says “Refer to operator”.
- Accommodation listings, landlords, businesses, opening hours and distances are generated **sample data** and labelled as such. They must never be used for a real rental or payment.
- Ratings are omitted because no verified rating data exists.
- Campus maps are illustrative grid maps, not real geography; links open OpenStreetMap searches for the real location.

---

## Notes and limitations

- State lives in `localStorage` under `misg.state.v1` and `misg.users.v1`; there is no server sync.
- Payment is simulated; no card data is transmitted. Only the last four demo digits appear in the receipt.
- External links require an internet connection; fonts fall back to system fonts if Google Fonts is unavailable.
- Designed for a 390 px viewport, responsive up to desktop where the app is centred in a rounded frame.
- Social features (posts, comments, likes, feeds) are intentionally **not** included.

