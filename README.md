# Travlr Getaways

A full-stack travel website built with Node.js and Express, following the Express Generator architecture pattern.

## Architecture

```
travlr-getaways/
├── bin/                  # Server startup scripts
│   └── www              # HTTP server entry point
├── node_modules/        # Node.js dependencies
├── public/              # Static assets (CSS, images, client-side JS)
│   ├── css/
│   └── images/
├── routes/              # Express route handlers
│   ├── index.js         # Home, About, Contact routes
│   └── travel.js        # Travel, Rooms, Meals, News routes
├── views/               # HTML view templates
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   ├── travel.html
│   ├── rooms.html
│   ├── meals.html
│   └── news.html
├── .gitignore
├── app.js               # Express application configuration
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

```bash
npm start
```

The server will start on port 3000. Open your browser and navigate to `http://localhost:3000`.

## Routes

| URL | Page |
|-----|------|
| `/` | Home |
| `/about` | About |
| `/contact` | Contact |
| `/travel` | Travel |
| `/travel/rooms` | Rooms |
| `/travel/meals` | Meals |
| `/travel/news` | News |

## Technologies

- **Node.js** - Runtime environment
- **Express** - Web application framework
- **HTML/CSS** - Frontend presentation
