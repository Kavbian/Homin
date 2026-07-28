# Homin 🚀

Homin is a real-time web application designed to break the ice and foster meaningful communication between students. By providing a platform for structured, AI-guided discussions, Homin moves conversations past hollow small talk and into deep, thought-provoking topics that users genuinely care about.

## 🔗 Quick Links
- **Live Application (Campus Cloud):** [https://cc251060-11326.node.ustp.cloud](https://cc251060-11326.node.ustp.cloud)
- **Source Code (GitLab):** [https://git.nwt.fhstp.ac.at/cc251060/homin](https://git.nwt.fhstp.ac.at/cc251060/homin)

## 🌟 How It Works

1. **Join or Create a Room:** Users can log in and create a new game room or join an existing one from the global dashboard.
2. **Submit Topics:** Once in a room, all connected users submit topics they are interested in discussing.
3. **AI Generation:** When the room host starts the game, Homin uses an advanced LLM (via Groq) to instantly generate open-ended, engaging questions based on the submitted topics.
4. **Real-time Discussion:** Users answer and discuss the questions together in a live chat environment.
5. **Vote to Proceed:** Once the current question has been fully discussed, users vote to move on to the next one.
6. **Review:** After all questions are answered, the game ends, and users can review all the topics and questions they discussed.

## 🛠️ Technology Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Real-Time Communication:** Socket.io
- **Database:** MySQL
- **AI Integration:** Groq SDK (Llama 3) for generating structured JSON question sets.
- **Hosting:** Campus Cloud (ustp.cloud)

## 📦 Project Structure

The repository is structured as a monorepo containing both the frontend and backend:

- `/frontend` - Contains the React application, global contexts (Auth, Sockets), and UI components.
- `/backend` - Contains the Express server, REST API routes, controllers (MVC pattern), middleware (Authentication, Admin Guards), and Socket.io event handlers.

## 🚀 Running Locally

### Prerequisites
- Node.js (v16+)
- MySQL Server

### Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd homin
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   # Create a .env file with your DB credentials, JWT secret, and GROQ API Key
   node app.js
   ```

3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## ♿ Accessibility

Homin has been developed with accessibility in mind, adhering to WCAG Level A compliance to ensure the platform is usable by as many people as possible. Semantic HTML, keyboard navigability, and clear visual structures are maintained throughout the app. 

## 📝 Documentation

For more detailed technical information, design decisions, and hosting specifics, please refer to the `DevelopmentDocumentation.md` file included in this repository.