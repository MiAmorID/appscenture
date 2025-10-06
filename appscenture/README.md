# Appscenture

## Overview
Appscenture is a web application built with Next.js that integrates a Discord widget for community engagement. The application features a feed of posts and utilizes React Query for data fetching.

## Features
- **Discord Widget**: A floating button that opens a popup to join the Discord community.
- **Feed Component**: Displays a list of posts fetched from an API.
- **Meta Configuration**: Sets meta tags for SEO and social sharing.

## Project Structure
```
appscenture
├── src
│   ├── components
│   │   ├── DiscordWidget.tsx  # Implementation of the Discord widget
│   │   └── MetaConfig.tsx      # Component for setting meta tags
│   ├── libs
│   │   └── utils
│   │       └── notion.ts        # Utility functions for Notion
│   ├── pages
│   │   ├── _app.tsx             # Custom App component for Next.js
│   │   ├── index.tsx            # Main landing page
│   │   └── types.ts             # TypeScript types
│   ├── routes
│   │   └── Feed.tsx             # Component for displaying posts
│   ├── constants
│   │   └── queryKey.ts          # Constants for query keys
│   ├── apis
│   │   └── index.ts             # API functions for data fetching
│   ├── styles
│   │   └── globals.css          # Global CSS styles
│   └── site.config.ts           # Configuration settings for the site
├── package.json                  # npm configuration file
├── tsconfig.json                 # TypeScript configuration file
└── README.md                     # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd appscenture
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage
To run the application in development mode, use:
```
npm run dev
```
Visit `http://localhost:3000` in your browser to view the application.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.