# BuildWise - Construction Management System

A polished, responsive construction management application with real-time inventory tracking, financial analytics, and voice-activated commands.

## Features

- **Dashboard**: Real-time project health and key metrics.
- **Inventory**: QR-ready material tracking with low-stock alerts.
- **Finance**: Cash flow analytics and transaction history.
- **Invoices**: Automated invoice generation and tracking.
- **Suppliers**: Comprehensive supplier and labor management.
- **Voice Commands**: System-wide voice control powered by Gemini AI.

## Deployment on Vercel

This application is ready for one-click deployment on Vercel.

### Prerequisites

- A Vercel account.
- A Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Steps

1. **Push to GitHub**: Push this repository to your GitHub account.
2. **Import to Vercel**: Create a new project in Vercel and import your repository.
3. **Configure Environment Variables**:
   - Add `GEMINI_API_KEY`: Your Gemini API key.
4. **Deploy**: Vercel will automatically detect the Vite configuration and deploy the app.

### SPA Routing

A `vercel.json` file is included to handle Single Page Application (SPA) routing, ensuring that page refreshes work correctly.

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Motion (formerly Framer Motion)
- **Icons**: Lucide React
- **Charts**: Recharts
- **AI**: Google Gemini API (@google/genai)
