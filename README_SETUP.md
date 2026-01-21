# KDS - Atlats by Kedai dari Sebrang

A modern restaurant website built with Next.js, TypeScript, and Tailwind CSS.

## Features

✅ **Landing Page** with 8 sections:
- Hero Section with call-to-action buttons
- About Us section with imagery
- Google Reviews showcase
- Signature Menu highlights
- Past Events gallery
- Table Reservation section
- Google Maps location integration
- Contact information

✅ **Sub Pages:**
- **Menu** - Full restaurant menu with categories and pricing
- **Reservation** - WhatsApp integration for table bookings
- **Events** - Upcoming and past events showcase
- **Locations** - Multiple restaurant locations with maps
- **Contact** - Contact form and business information

✅ **Additional Features:**
- Responsive design (mobile, tablet, desktop)
- Smooth animations with Framer Motion
- Navigation navbar with mobile menu
- Professional footer with links
- WhatsApp integration for reservations
- Google Maps embedded

## Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Hosting Ready:** Vercel compatible

## Project Structure

```
kds/
├── src/
│   ├── app/
│   │   ├── page.tsx              (Landing page)
│   │   ├── menu/page.tsx         (Menu page)
│   │   ├── reservation/page.tsx  (Reservation page)
│   │   ├── events/page.tsx       (Events page)
│   │   ├── locations/page.tsx    (Locations page)
│   │   ├── contact/page.tsx      (Contact page)
│   │   ├── layout.tsx            (Root layout)
│   │   └── globals.css           (Global styles)
│   └── components/
│       ├── Navbar.tsx            (Navigation component)
│       ├── Footer.tsx            (Footer component)
│       └── Button.tsx            (Reusable button)
├── tailwind.config.ts            (Tailwind configuration)
├── tsconfig.json                 (TypeScript configuration)
├── next.config.js                (Next.js configuration)
└── package.json                  (Dependencies)
```

## Getting Started

### Prerequisites
- Node.js 18+ or higher
- npm or yarn

### Installation

1. **Navigate to the project:**
   ```bash
   cd kds
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:**
   Visit `http://localhost:3000`

## Configuration

### Update WhatsApp Number
Replace `6281234567890` with your actual WhatsApp Business number in:
- `src/app/page.tsx`
- `src/app/reservation/page.tsx`
- `src/components/Footer.tsx`
- `src/app/contact/page.tsx`

### Update Google Maps
Replace the Google Maps embed URLs with your restaurant location in:
- `src/app/page.tsx` (Location section)
- `src/app/locations/page.tsx`

### Update Restaurant Information
Replace placeholder information:
- Restaurant name, address, phone, email in components
- Business hours in all relevant pages
- Menu items and pricing in `/menu`
- Event dates and descriptions in `/events`

## Color Scheme

- **Primary Color:** `#D4A574` (Gold/Brown)
- **Dark:** `#1a1a1a` (Almost Black)
- **Light:** `#f5f1ed` (Cream/Beige)

You can customize these in `tailwind.config.ts`

## Building for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

```bash
npm install -g vercel
vercel
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features to Add (Optional)

- [ ] Online ordering system
- [ ] Image gallery with real photos
- [ ] Review/rating system
- [ ] Loyalty program
- [ ] Newsletter signup
- [ ] Table management system
- [ ] Email notifications for reservations
- [ ] Admin dashboard for menu/events management
- [ ] Social media feed integration
- [ ] Video background sections

## Customization Tips

### Adding new menu items:
Edit `src/app/menu/page.tsx` and update the `menuCategories` array.

### Adding new events:
Edit `src/app/events/page.tsx` and update the `events` array.

### Changing colors:
Edit `tailwind.config.ts` theme colors section.

### Adding new pages:
Create new folder in `src/app/` and add `page.tsx` file.

## Performance Optimization

- Images are optimized by Next.js
- Code splitting for faster page loads
- SEO-friendly with metadata
- Mobile-responsive design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

© 2026 KDS - Atlats by Kedai dari Sebrang. All rights reserved.

## Support

For support and inquiries:
- 📞 Phone: +62 812 3456 7890
- 📧 Email: info@kdsrestaurant.com
- 💬 WhatsApp: https://wa.me/6281234567890

---

**Happy dining! 🍽️**
