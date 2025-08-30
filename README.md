# Uptime Converter

A React-based web application that converts uptime percentages to meaningful downtime metrics across different time periods. Perfect for DevOps engineers, SREs, and system administrators who need to understand the real-world impact of availability targets.

## Features

- **Real-time Calculations**: Enter any uptime percentage (0-100%) and instantly see downtime across multiple time periods
- **Comprehensive Time Periods**: Shows downtime per day, week, month (30 days), and year (365 days)
- **Copy-to-Clipboard**: Copy individual results or all results at once for sharing
- **Input Validation**: Prevents invalid inputs and provides helpful error messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with Shadcn/UI components and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
npm run preview
```

## Usage Examples

### Common SLA Targets

| Uptime % | Downtime per Year | Use Case |
|----------|-------------------|----------|
| 99.99% | ~52.56 minutes | High availability systems |
| 99.9% | ~8.76 hours | Critical business applications |
| 99.5% | ~43.8 hours | Standard enterprise systems |
| 99% | ~87.6 hours | Basic availability requirements |
| 95% | ~18.25 days | Development/testing environments |

### How to Use

1. Enter an uptime percentage in the input field (e.g., 99.99)
2. View the calculated downtime across different time periods
3. Click the copy buttons to copy results to clipboard
4. Use "Copy All" to get a formatted summary of all calculations

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling and development
- **Shadcn/UI** for component library
- **Tailwind CSS** for styling
- **Lucide React** for icons

## Project Structure

```
src/
├── components/
│   ├── ui/              # Shadcn/UI components
│   ├── UptimeCalculator.tsx
│   ├── ResultsDisplay.tsx
│   └── Layout.tsx
├── lib/
│   ├── utils.ts         # Utility functions
│   └── calculations.ts  # Uptime calculation logic
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx
└── main.tsx
```

## Calculations

The application uses precise calculations based on standard time periods:

- **Day**: 86,400 seconds
- **Week**: 604,800 seconds  
- **Month**: 2,592,000 seconds (30 days)
- **Year**: 31,536,000 seconds (365 days)

**Formula**: `Downtime = Total Time × (Downtime Percentage / 100)`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Acknowledgments

- Built with [Vite](https://vitejs.dev/) for fast development
- UI components from [Shadcn/UI](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)