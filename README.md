# Ollama Web App

This project is a web application that allows users to interact with a local LLM (Ollama) hosted on a Mac server. The application consists of a client-side React application and a server-side Node.js application.

## Project Structure

```
ollama-web-app
├── client                # Client-side application
│   ├── public            # Public assets
│   │   └── index.html    # Main HTML file
│   ├── src               # Source files for the client
│   │   ├── components     # React components
│   │   ├── services       # API service functions
│   │   ├── types          # TypeScript types
│   │   ├── App.tsx        # Main application component
│   │   └── index.tsx      # Entry point for the React application
│   ├── package.json       # Client package configuration
│   └── tsconfig.json      # TypeScript configuration for client
├── server                # Server-side application
│   ├── src               # Source files for the server
│   │   ├── controllers     # Controllers for handling requests
│   │   ├── middleware       # Middleware functions
│   │   ├── routes          # API routes
│   │   ├── services        # Services for interacting with the LLM
│   │   ├── types          # TypeScript types
│   │   └── app.ts         # Entry point for the server application
│   ├── package.json       # Server package configuration
│   └── tsconfig.json      # TypeScript configuration for server
└── README.md             # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)
- TypeScript (for development)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd ollama-web-app
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd ../server
   npm install
   ```

### Running the Application

1. Start the server:
   ```
   cd server
   npm start
   ```

2. Start the client:
   ```
   cd ../client
   npm start
   ```

The client application will be available at `http://localhost:3000`, and it will communicate with the server running on `http://localhost:5000`.

### Usage

- Use the chat interface to send messages to the local LLM.
- The responses from the LLM will be displayed in the chat interface.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.