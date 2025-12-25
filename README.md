# Vajra - Medical Asset Management Dashboard

A React-based dashboard application for managing medical assets and generating reports, built according to the Figma design specifications.

## Features

- **Responsive Dashboard**: Fully responsive design that works on desktop, tablet, and mobile devices
- **Interactive Charts**: Visual representation of asset data using pie charts and bar charts
- **Sidebar Navigation**: Collapsible sidebar with menu items and dropdowns
- **Header Navigation**: Header with breadcrumbs, filters, and action buttons
- **Asset Management**: View and manage medical assets across different departments
- **Reporting**: Generate monthly reports with detailed statistics

## Project Structure

```
src/
├── components/
│   ├── Cards/           # Dashboard cards component
│   ├── Dashboard/       # Main dashboard with charts
│   ├── Header/          # Top navigation header
│   ├── Main/            # Additional dashboard components
│   ├── MenuCard/        # Department and incident cards
│   └── Sidebar/         # Sidebar navigation component
├── assets/              # Images and static assets
├── App.js               # Main application component
├── App.css              # Global application styles
├── index.js             # Application entry point
└── index.css            # Global styles
```

## Technologies Used

- **React 19.2.3**: UI library
- **React DOM 19.2.3**: React rendering library
- **React Bootstrap 2.10.10**: Bootstrap components for React
- **Recharts 3.6.0**: Charting library for data visualization
- **Font Awesome 6.7.2**: Icon library
- **Bootstrap 5.3.3**: CSS framework for responsive design
- **React Icons 5.5.0**: Additional icon library

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or extract the project files
2. Navigate to the project directory:
   ```bash
   cd my_project
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The build folder will contain the production-ready files.

## Component Details

### Sidebar
- Fixed sidebar with navigation menu
- Collapsible dropdown menus for Assets, Users, and Reports
- Responsive: hidden on mobile, accessible via hamburger menu
- Footer with Contact Us and Logout buttons

### Header
- Top navigation bar with breadcrumbs
- Filter chips for Non Bio Medical and location
- Action icons (grid, notifications, user avatar)
- Bottom section with Monthly Report controls
- Date navigation and PDF download functionality

### Dashboard
- Hospital information card
- Pie chart showing asset status distribution
- Bar chart for incidents, work orders, and checkouts
- Summary cards displaying total assets, non-working assets, and downtime
- Detailed cards for checkouts, incidents, and work orders
- Department-wise incident reporting section

## Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: < 768px
- **Tablet**: 768px - 991px
- **Desktop**: > 992px

## Code Quality

- Clean component structure following React best practices
- Proper folder organization
- Reusable components
- Responsive CSS with media queries
- No linting errors

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project was created for evaluation purposes.

## Contact

For any questions or issues, please contact the development team.
