# MindMesh

MindMesh is a modern chat application designed to deliver seamless, intelligent communication through AI technology. Whether you're looking for a virtual assistant, creative writing partner, or collaboration tool, MindMesh provides an intelligent platform for dynamic conversations powered by cutting-edge AI.

Deployed Link (Render) 🚀 - https://mindmesh-auud.onrender.com

Deployed Link (AWS EC2) - http://16.179.106.77:5173/

AWS EC2 is faster , cause the backend (container) is deployed within same instance - faster coms with frontend 

Issuse - the backend is deployed separate for render , thus their is delayed , and now it is solved. 

## Project Structure

```
MindMesh/
├── frontend/                    # React-based frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── .env
│
├── backend/                     # Backend API and AI integration
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── config/
│   ├── server.js                # Express server setup
│   ├── app.js                   # Express app configuration
│   ├── package.json
│   ├── .env
│   └── .env.example
│
├── README.md                    # Project documentation
└── .gitignore
```

### Frontend Structure

- **components/** - Reusable React components (ChatWindow, MessageList, InputBox, Sidebar)
- **pages/** - Page components (Home, Chat)
- **context/** - Global state management (ChatContext, ThreadContext)
- **hooks/** - Custom React hooks (useFetch, useThreads)
- **services/** - API service layer (api.js)
- **styles/** - CSS files (App.css, Chat.css)

### Backend Structure

- **models/** - MongoDB schemas (Thread.js, Message.js)
- **controllers/** - Request handlers (threadController, chatController, messageController)
- **routes/** - API route definitions (threadRoutes, chatRoutes)
- **middleware/** - Express middleware (errorHandler, validator, auth)
- **services/** - Business logic (openaiService, threadService, chatService)
- **utils/** - Utility functions (logger, errorMessages, validators)
- **config/** - Configuration (database, env, constants)
- **server.js** - Express server entry point
- **app.js** - Express app configuration

## Tech Stack

### Frontend
- **Framework**: React.js
- **Styling**: Modern CSS/UI libraries
- **State Management**: React hooks/Context API

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **AI Integration**: OpenAI API
- **API**: RESTful architecture

## Database Schema

### Thread Model
The Thread model represents a chat conversation session containing multiple messages.

```javascript
{
  threadId: String (unique, required) - Unique identifier for the chat session
  title: String (default: "New Chat") - Title of the conversation
  messages: [Message] - Array of message objects in the conversation
  createdAt: Date (default: current date) - When the thread was created
  updatedAt: Date (default: current date) - When the thread was last updated
}
```

### Message Schema
The Message schema represents individual messages within a thread.

```javascript
{
  role: String (enum: ["user", "assistant"], required) - Role of the message sender
  content: String (required) - The actual message content
  timestamp: Date (default: current date) - When the message was sent
}
```

## API Routes

All API routes are prefixed with `/api/v1/`

### Chat Routes

#### 1. Create Test Thread
- **Endpoint**: `POST /api/v1/test`
- **Description**: Test route to create a new thread in the database
- **Request Body**:
  ```json
  {
    "threadId": "string (unique identifier)",
    "title": "string (optional conversation title)"
  }
  ```
- **Response**: Returns the created thread object
- **Status Codes**: 
  - `200`: Thread created successfully
  - `500`: Error while posting the thread

#### 2. Get All Threads
- **Endpoint**: `GET /api/v1/thread`
- **Description**: Fetch all chat threads sorted by most recently updated first
- **Response**: Returns an array of all thread objects sorted by `updatedAt` in descending order
- **Status Codes**:
  - `200`: Threads fetched successfully
  - `500`: Error occurred during fetching threads

#### 3. Get Specific Thread
- **Endpoint**: `GET /api/v1/thread/:threadId`
- **Description**: Retrieve a specific thread by its threadId
- **Parameters**:
  - `threadId` (path parameter): The unique thread identifier
- **Response**: Returns the thread object with all its messages
- **Status Codes**:
  - `200`: Thread fetched successfully
  - `404`: Thread not found
  - `500`: Error occurred during fetching the thread

#### 4. Delete Thread
- **Endpoint**: `DELETE /api/v1/thread/:threadId`
- **Description**: Delete a specific thread and all its messages
- **Parameters**:
  - `threadId` (path parameter): The unique thread identifier
- **Response**: Success message with status code
- **Status Codes**:
  - `200`: Thread deleted successfully
  - `404`: Thread not found
  - `500`: Error occurred during deletion of thread

#### 5. Send Chat Message (Main Route)
- **Endpoint**: `POST /api/v1/chat`
- **Description**: Main route for sending messages. Handles storing user messages and getting AI-powered responses from OpenAI
- **Request Body**:
  ```json
  {
    "threadId": "string (unique thread identifier)",
    "message": "string (user message content)"
  }
  ```
- **Process Flow**:
  1. Validates that both threadId and message are provided
  2. Checks if thread exists:
     - If new thread: Creates new thread with user message as title
     - If existing thread: Appends message to existing thread
  3. Sends message to OpenAI API for intelligent response generation
  4. Stores both user message and AI response in the thread
  5. Updates the `updatedAt` timestamp
  6. Saves the thread to database
- **Response**: Returns the AI assistant's reply
  ```json
  {
    "reply": "string (AI-generated response)"
  }
  ```
- **Status Codes**:
  - `200`: Message processed successfully and response generated
  - `400`: Missing threadId or message in request body
  - `500`: Error occurred during storing the data in the thread

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Git
- MongoDB URI (for database connection)
- OpenAI API Key (for AI responses)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohd-parkar/MindMesh.git
   cd MindMesh
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Setup Environment Variables**
   Create a `.env` file in the backend directory:
   ```
   MONGODB_URI=your_mongodb_connection_string
   OPENAI_API_KEY=your_openai_api_key
   ```

### Running the Application

**Start the Backend Server**
```bash
cd backend
npm start
```

**Start the Frontend Application**
```bash
cd frontend
npm start
```


## Usage

1. Open the application in your browser
2. Start a new chat session (or use an existing thread ID)
3. Type your message to interact with the AI
4. View conversation history within each thread
5. Delete conversations as needed

## Development

### Running Tests
```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
npm test
```

### Building for Production
```bash
# Frontend build
cd frontend
npm run build

# Backend build
cd backend
npm run build
```

## Contributing

We welcome contributions to MindMesh! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

- [ ] Enhanced AI model capabilities
- [ ] User authentication and profiles
- [ ] Chat history and persistence
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] Advanced analytics and insights
- [ ] Voice message support
- [ ] File sharing capabilities

## License

This project is open source and available under the MIT License.

## Support

For support, questions, or feedback:
- Open an issue on GitHub
- Check existing issues for solutions
- Review documentation in the wiki

## Repository Links

- **Main Repository**: [MindMesh](https://github.com/mohd-parkar/MindMesh)
- **Issues**: [Report a bug or request a feature](https://github.com/mohd-parkar/MindMesh/issues)
- **Discussions**: [Join the conversation](https://github.com/mohd-parkar/MindMesh/discussions)

---

**Built with ❤️ by [mohd-parkar](https://github.com/mohd-parkar)**

Last Updated: July 22, 2026
