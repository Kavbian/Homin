# 📘 Development Documentation

---

## 💻 1. Hosting Setup

### Where & How
The project is hosted on Campus Cloud (ustp.cloud).

### Tools & Services Used
| Purpose       | Tool / Service         |
|---------------|------------------------|
| Frontend      | React, Vite, TailwindCSS |
| Backend       | Node.js, Express, Socket.io |
| Database      | MySQL                  |
| Hosting       | Campus Cloud (ustp.cloud) |
| Other         | Groq SDK (LLM integration) |

### Deployment
- **Frontend:** Built via standard build commands (e.g., `npm run build`) and served statically on Campus Cloud.
- **Backend:** Node server deployed to Campus Cloud and connected to the university's MySQL instance.

---

## 🗃️ 2. Source Code Submission

- **ZIP file:** Uploaded to eCampus ✅
- **GitLab repository:** https://git.nwt.fhstp.ac.at/cc251060/homin

> The repository includes a `README.md` explaining the project to third parties.

---

## 💬 3. Code Documentation

- Comments are added where logic is non-obvious or complex (e.g., inside concurrent `useState` handlers or AI prompt generation). Also comments mark the logical parts of the code (e.g. HTML structure)
- Variable and function names follow clear, descriptive conventions (e.g., `generateQuestionsForTopics`, `handleOpenModal`).
- The codebase is structured to separate concerns, isolating routes, controllers, and database models.

---

## 🏗️ 4. Project Architecture

```
/backend
  ├── config/         # Database connection setup
  ├── controllers/    # Business logic per route
  ├── middlewares/    # Auth, role guards, file uploads
  ├── models/         # Database queries
  ├── routes/         # API route definitions
  ├── services/       # External services (Groq AI)
  └── app.js          # Entry point

/frontend
  ├── src/
  │   ├── components/ # Reusable UI components
  │   ├── contexts/   # Global state (Auth, Socket)
  │   ├── pages/      # Page views
  │   ├── services/   # API call wrappers
  │   └── main.jsx    # Entry point
```

> The architecture separates the backend into models and controllers for clarity (MVC pattern), making the API RESTful and predictable. The frontend uses `contexts` to avoid prop-drilling for essential state like user authentication and socket connections.

---

## 👤 5. User Interaction Overview

### Problem & Purpose
This app breaks the ice in communication between students. It establishes strong bonds by providing a platform for communication and discussion about topics users chose. By using AI to create open-ended, discussion-provoking questions, it guides people to deep discussions rather than hollow dialogues about the weather.

### Main Flow
1. User registers or logs in.
2. User creates a game room (or joins an existing one from the global dashboard).
3. All connected users write topics they are interested in.
4. The host presses the "start game" button.
5. AI generates questions based on the topics.
6. Users start to answer the questions in the room's chat.
7. When everybody is ready, users vote for the next question.
8. When questions end, the game room is closed and users can review all the discussed questions.

### Features to Test
- [x] Registration and login
- [x] Global dashboard and room creation
- [x] Room lobby (topic submission and starting the game)
- [x] Game room chat and question voting
- [x] Full CRUD operations (Admin user management)

### Design Decisions
> - **Sockets over Polling:** We chose `socket.io` to simplify real-time, bidirectional event handling (joining rooms, chatting, and voting).
> - **Groq SDK:** Used to rapidly prompt the LLM and explicitly format the generated questions into a strict JSON structure.
> - **Global Contexts:** Role and username are stored in a React Context (`AuthContext`) for immediate UI access across the app.

### Known Issues & Limitations
- No email verification on registration.
- Not fully adaptive / responsive for mobile devices.
- No restrictions or passwords to join rooms.

---

## ♿ 6. Accessibility

> Accessibility was prioritized according to WCAG Level A standards. Please see the `AccessibilityStatement.md` and the attached WCAG-EM Report PDF for detailed compliance information.
