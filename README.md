# Healthcare Appointment Booking App

A modern, responsive web application for booking healthcare appointments with doctors. Built with React, TypeScript, and Tailwind CSS.

## Features

- Browse and search for doctors by name or specialization
- View detailed doctor profiles with available time slots
- Book appointments with a simple form
- Responsive design that works on all devices
- Form validation for better user experience

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Routing**: React Router v6
- **Date Handling**: date-fns
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/healthcare-booking-app.git
   cd healthcare-booking-app
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── components/       # Reusable UI components
├── context/         # React context for state management
├── data/            # Mock data and types
├── App.tsx          # Main application component
├── main.tsx         # Application entry point
└── index.css        # Global styles
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Improvements with More Time

- Implement user authentication
- Add a real backend with a database
- Add doctor ratings and reviews
- Implement appointment reminders via email/SMS
- Add calendar integration
- Implement payment processing
- Add more advanced filtering and sorting options

## Challenges Faced

1. **State Management**
   - Challenge: Managing state across multiple components
   - Solution: Used React Context API to share state between components

2. **Form Validation**
   - Challenge: Implementing real-time form validation
   - Solution: Created custom validation logic with helpful error messages

3. **Responsive Design**
   - Challenge: Ensuring the app works well on all screen sizes
   - Solution: Used Tailwind CSS's responsive utilities

4. **Date/Time Handling**
   - Challenge: Managing time zones and date formatting
   - Solution: Used date-fns for consistent date handling

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
