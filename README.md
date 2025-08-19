# Marine Weather App

A Next.js application that provides marine weather information for coastal locations worldwide. The app uses the Open-Meteo API suite for location search and marine weather data.

## Features

- **Location Search**: Search for any city or location worldwide
- **Marine Weather Data**: 
  - Wave height measurements in meters
  - Sea surface temperature in Celsius
  - Real-time data updates
- **Responsive Design**: Built with Tailwind CSS and shadcn/ui components
- **Error Handling**: 
  - Graceful handling of locations without marine data
  - Loading states for all async operations
  - Clear user feedback

## Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: 
  - Tailwind CSS
  - shadcn/ui components
- **APIs**: Open-Meteo API suite

## API Documentation

### Geocoding API

Used for location search:
```
GET https://geocoding-api.open-meteo.com/v1/search
```

Parameters:
- `name`: Location name to search for
- `count`: Number of results (default: 10)
- `language`: Response language (default: en)
- `format`: Response format (default: json)

Example Response:
```json
{
    "results": [
        {
            "id": 123456,
            "name": "Los Angeles",
            "latitude": 34.0258,
            "longitude": -118.7804,
            "country": "United States",
            "admin1": "California",
            "timezone": "America/Los_Angeles"
        }
    ]
}
```

### Marine Weather API

Used for fetching marine weather data:
```
GET https://marine-api.open-meteo.com/v1/marine
```

Parameters:
- `latitude`: Location latitude
- `longitude`: Location longitude
- `current`: Requested weather variables (wave_height,sea_surface_temperature)

Example Response:
```json
{
    "latitude": 33.875,
    "longitude": -118.95833,
    "timezone": "GMT",
    "timezone_abbreviation": "GMT",
    "current_units": {
        "time": "iso8601",
        "interval": "seconds",
        "wave_height": "m",
        "sea_surface_temperature": "°C"
    },
    "current": {
        "time": "2025-08-19T06:00",
        "interval": 3600,
        "wave_height": 0.74,
        "sea_surface_temperature": 21.4
    }
}
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx    # Main layout component
│   └── page.tsx      # Home page with search and results
├── components/
│   └── ui/           # shadcn/ui components
├── types/
│   ├── geocoding.ts  # Types for location search
│   └── marine.ts     # Types for marine weather data
└── lib/
    └── utils.ts      # Utility functions
```

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Enter a coastal city name in the search box
2. Select a location from the search results
3. View the marine weather data including:
   - Wave height
   - Sea surface temperature
   - Last update time

Note: Not all locations will have marine weather data available. The application will display a message if no marine data is found for a selected location.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Open-Meteo API Documentation](https://open-meteo.com/en/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
