# Appscenture Project

## Overview
Appscenture is a web application built with Next.js that features a blog and community engagement through a Discord widget. The application fetches and displays posts, allowing users to interact with the content and join the community via Discord.

## Features
- **Blog Posts**: Dynamic routing for individual blog posts.
- **Discord Widget**: A floating button that opens a popup to join the Discord community.
- **Responsive Design**: The application is designed to be mobile-friendly.

## Project Structure
```
appscenture
├── src
│   ├── components
│   │   ├── DiscordWidget.tsx
│   │   └── MetaConfig.tsx
│   ├── pages
│   │   ├── _app.tsx
│   │   ├── index.tsx
│   │   └── posts
│   │       └── [slug].tsx
│   ├── routes
│   │   └── Feed.tsx
│   ├── constants
│   │   └── queryKey.ts
│   ├── apis
│   │   └── index.ts
│   ├── libs
│   │   ├── react-query.ts
│   │   └── utils
│   │       └── notion.ts
│   ├── types
│   │   └── index.ts
│   └── styles
│       └── globals.css
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started
To get started with the project, follow these steps:

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd appscenture
   ```

2. **Install Dependencies**: 
   ```
   npm install
   ```

3. **Run the Development Server**: 
   ```
   npm run dev
   ```

4. **Open in Browser**: Navigate to `http://localhost:3000` to view the application.

## Usage
- Navigate through the blog posts on the main page.
- Use the Discord widget to join the community and interact with other users.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.