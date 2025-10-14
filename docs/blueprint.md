# **App Name**: Electron Drive

## Core Features:

- Nearby EV Stations: Use the Google Maps API to display charging stations and live statuses with plug types, rate per kWh and available slots.
- AI Trip Planner: Use the OpenAI API to suggest optimal routes, and calculate estimated costs and best charging times.
- Slot Booking System: Users select a station, date, and time slot, with payment options via Stripe or payment at the station. Generates a QR code and verification code for each booking.
- Receipt & Verification: Station staff scan a QR code or enter a verification code, using the tool, and update the booking status.
- AI Chatbot: Use the OpenAI API for context-aware, real-time support with access to user bookings, location, and trip data.
- User Dashboard: History of bookings, payments, and routes, including analytics and downloadable receipts, and wallet and loyalty point tracker.
- Pump Dashboard (Admin Side): Route for station staff with login, viewing all slots and upcoming bookings, verifying receipts via QR/Code, marking payments, starting sessions, and showing dashboard stats such as revenue.

## Style Guidelines:

- Primary color: Electric green (#7CFC00) to evoke innovation and energy.
- Background color: Dark, desaturated blue-gray (#22333B) for a futuristic feel.
- Accent color: Neon blue (#1E90FF) to highlight interactive elements.
- Body font: 'Inter', a sans-serif font for a modern look; Headline font: 'Space Grotesk', for headlines and short amounts of body text
- Code font: 'Source Code Pro' for displaying code snippets.
- Use glowing icons with a neon aesthetic to represent different features and categories.
- Incorporate Framer Motion transitions for a smooth, cinematic experience and particle backgrounds on home page.