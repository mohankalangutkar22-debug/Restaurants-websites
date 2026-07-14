# The Canopy Deck - Tropical Garden & Riverside Bistro

The Canopy Deck is a premium, modern, fully responsive restaurant website for an outdoor garden and riverside bistro located near the Terekhol River in Querim (Keri), North Goa. 

Designed with rich visual aesthetics, custom micro-interactions, smooth scrolling, and dynamic state synchronization, the application offers an outstanding user experience.

---

## Technical Stack
- **Frontend**: React.js 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 (using `@tailwindcss/vite` integration)
- **Animations**: Framer Motion
- **Icons**: Lucide Icons
- **Form Management**: React Hook Form
- **Validation Rules**: Zod schema constraints
- **Database Schema**: Prisma ORM with PostgreSQL configurations
- **Data Persistence**: LocalStorage fallback (enables a fully functional demo with local reservations, reviews, cart order checkout, and dashboard portals)

---

## Key Features

1. **Interactive Restaurant Menu**
   - Filter items by category (River Catch, Goan Classics, Veg, Vegan, Breakfast, Drinks).
   - Real-time search by keyword or description.
   - Dietary allergens and estimated calorie counts.
   - Add-to-cart functionality with item count badges.

2. **Table Reservations Manager**
   - Multi-step booking form with phone/email verification.
   - Interactive seating map representing Forest Deck, River View, and Garden Patio.
   - Live availability stats that dynamically count occupancy based on chosen dates/times.
   - Automatic Twilio/WhatsApp Business API simulated notification templates (reservation details, cancellation links, directions).

3. **Multilingual AI Chatbot Assistant**
   - Floating assistance window.
   - Switchable languages (English, Hindi, Konkani, Marathi).
   - Automated parser for dish recommendations, timings, parking rules, and booking requests.

4. **Patron Reviews System**
   - Dynamic reviews summary dashboard showing average scores and counts breakdowns.
   - Star-rating inputs and comments validations (with spam filtering).
   - Syncs with local storage, enabling users to like reviews or post new reviews that immediately reflect in the feed.

5. **Customer & Admin Dashboards**
   - **Customer Portal**: Displays active table bookings, reward points, membership tiers (Bronze, Silver, Gold, Platinum), and past order logs.
   - **Staff Dashboard**: Gathers booking analytics, table occupancy summaries, and enables restaurant staff to Approve, Reject, or Cancel pending table bookings.

6. **Online Orders & Cart Checkout**
   - Self-pickup or delivery modes.
   - Simulated payment flows supporting Stripe Card processing and Razorpay UPI virtual ID validations.
   - Receipt generation with estimated prep times and loyalty points earnings.

---

## Folder Structure

```text
querim-garden-restaurant/
├── prisma/
│   ├── schema.prisma        # Production PostgreSQL schema (Prisma models)
│   └── seed.ts              # SQL seeder for menus, admins, and review logs
├── public/                  # Static assets and icons
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.tsx       # Sticky navigation, theme toggler, and portals
│   │   ├── Hero.tsx         # Parallax entry view with CTA triggers
│   │   ├── About.tsx        # Restaurant heritage, sourcing, and timeline
│   │   ├── Menu.tsx         # Categories navigation, Search box, and detailed modal
│   │   ├── Reservations.tsx # Multi-step booking form & seating map
│   │   ├── Attractions.tsx  # Maps and directions for Fort Tiracol and River Ferry
│   │   ├── Reviews.tsx      # Reviews analytics dashboard and write review form
│   │   ├── FAQ.tsx          # Collapsible accordions for common questions
│   │   ├── Blog.tsx         # Diaries list cards and modal article readers
│   │   ├── Careers.tsx      # Form for resume uploads & openings list
│   │   ├── GiftCards.tsx    # Voucher buying form & balance checking tools
│   │   ├── Chatbot.tsx      # Multilingual AI conversational widget
│   │   ├── CartDrawer.tsx   # Sidebar order items manager and billing
│   │   ├── CheckoutModal.tsx# Stripe/Razorpay payment simulator
│   │   ├── CustomerDashboard.tsx # Profile, points progress, and bookings
│   │   ├── AdminDashboard.tsx    # Bookings approve/reject manager & analytics
│   │   └── ThemeToggle.tsx  # Light/Dark mode switcher
│   ├── data/
│   │   └── mockData.ts      # Catalog values, initial reviews, and FAQs
│   ├── types/
│   │   └── index.ts         # TypeScript structural interfaces
│   ├── App.tsx              # Central coordinator component
│   ├── index.css            # Google Fonts and Tailwind CSS v4 variables
│   └── main.tsx             # StrictMode DOM entry point
├── .env.example             # Setup parameters documentation
├── index.html               # Head metadata, description, and OG social tags
├── package.json             # Build commands and package references
└── vite.config.ts           # Vite server configurations
```

---

## Running Locally

1. **Clone the directory and enter it**:
   ```bash
   cd querim-garden-restaurant
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Start the local Vite development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

4. **Verify TypeScript compilation and production builds**:
   ```bash
   npm run build
   ```

---

## Database Configuration (Production Ready)

To deploy with a PostgreSQL database, configure your backend environment variables using `.env` (refer to `.env.example`).

1. **Deploy your database schema**:
   ```bash
   npx prisma db push
   ```

2. **Run the database seed script**:
   ```bash
   npx prisma db seed
   ```

---

## Testing Guidelines

- **Customer Flow**: Click "Explore Menu" or scroll to the Menu. Click "Add to Order" on a dish. Open the cart in the navbar, toggle between "Self Pickup" or "Delivery", click "Checkout Pay", enter mock card numbers (e.g. `41112222...`), and click Authorize. Verify that your points increase in the Customer Portal.
- **Table Booking Flow**: Fill in the Reservation form. Click on tables in the seating grid. Complete the form and submit. Click "Send Confirmation to WhatsApp" to inspect the formatting.
- **Admin Review Flow**: Sign in as "Staff Portal" in the Navbar. Toggle to the Bookings tab. Approve a pending booking. Switch back to "Customer Sign-In" and verify the status is updated to "APPROVED".
