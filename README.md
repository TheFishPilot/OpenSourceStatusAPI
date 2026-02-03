# Open-Source Status API
**A self-documenting RESTful API serving professional portfolio data.**

## Project Philosophy
This project was built to demonstrate **backend routing discipline** and **API documentation standards**. Instead of a static portfolio site, I wanted my professional data (skills, bio, active sprint) to be consumable by *any* frontend, promoting a headless architecture. It proves that clean data structure is just as important as visual presentation.

## Key Features
- **RESTful Design**: Semantic `GET` endpoints for intuitive resource access.
- **Self-Documenting**: The root endpoint (`/`) serves a human-readable API guide.
- **JSON Schema**: Strict data typing for `/bio`, `/skills`, and `/current-sprint`.
- **CORS Enabled**: Ready to be consumed by any client-side application.

## Tech Stack
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)

- **Node.js**: Server runtime.
- **Express.js**: Web framework for routing.
- **Helmet**: Middleware for security headers.

## How I Built This / Challenges

### API Versioning
One of the main challenges was designing the route structure (`/api/v1/...`) to allow for future breaking changes without disrupting current consumers. I implemented a router-level separation to keep versions distinct.

### Middleware Chain
Ensuring `cors` and error handlers were correctly placed to catch malformed requests before they crashed the server required careful ordering of the middleware stack.

### Data persistence simulation
Since this is a lightweight status API, rather than a heavy DB, I structured the data in static JSON files but accessed them via an Async Data Access Layer, simulating a real database call to keep the architecture "ready to scale".

## Quick Start

### Prerequisites
- Node.js installed

### Installation & Run
```bash
# Clone the repository
git clone https://github.com/yourusername/antigravity-opencode.git
cd 01-status-api

# Install dependencies
npm install

# Start the application
npm start
```

### Usage
1. Open `http://localhost:3000` in your browser to see the documentation.
2. Visit `http://localhost:3000/api/bio` for JSON data.
3. Visit `http://localhost:3000/api/current-sprint` for sprint status.

## Project Structure
```
01-status-api/
├── data/
│   └── profile.json
├── public/
│   └── index.html
├── routes/
│   └── api.js
├── server.js
└── package.json
```

## Contributing
Pull requests are welcome. For major changes, please open an issue first.

---
