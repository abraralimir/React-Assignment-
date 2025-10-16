# React Profile Management Application

This is a comprehensive profile management application built as a solution to the assignment. It allows users to create, view, update, and delete their profile information through a clean and responsive user interface.

The application is built with a modern tech stack, focusing on clean code, scalability, and a great user experience.

**Live Demo:** [https://your-vercel-deployment-link.vercel.app/](https://your-vercel-deployment-link.vercel.app/)

---

## Features

- **Create & Update Profile:** A user-friendly form with client-side validation for creating and editing profile details (Name, Email, Age).
- **View Profile:** A dedicated page to display the user's current profile information in a clean, card-based layout.
- **Delete Profile:** Functionality to delete the user profile with a confirmation prompt to prevent accidental deletion.
- **State Management:** Centralized state management using **Redux Toolkit** to handle profile data, API status, and errors across the application.
- **Routing:** Seamless client-side navigation between pages using **React Router**, including a custom **404 Not Found** page for invalid routes.
- **Data Persistence:** User profile data is persisted in the browser's **Local Storage**, ensuring data remains available after page refreshes.
- **API Simulation:** A mock API service is implemented to simulate asynchronous data operations (GET, POST, DELETE) with realistic delays.
- **Responsive UI:** The user interface is fully responsive and designed with **Tailwind CSS** for a consistent experience on both desktop and mobile devices.
- **Notifications:** Clear and non-intrusive notifications for success and error messages related to API actions.
- **Dynamic Navbar:** The navigation bar displays the user's first name and an initial avatar, updated in real-time from the Redux store.

---

## Technology Stack

- **Core:** React 19, TypeScript
- **State Management:** Redux Toolkit, React-Redux
- **Routing:** React Router
- **Styling:** Tailwind CSS (via CDN)
- **Development Setup:** ES Modules with Import Maps (Build-tool free)

---

## Project Structure

The project follows a feature-based organization to keep the codebase modular and easy to navigate.

```
/
├── components/       # Reusable UI components (Navbar, Spinner, etc.)
├── pages/            # Page-level components (ProfilePage, ProfileFormPage)
├── services/         # Mock API service (profileApi.ts)
├── store/            # Redux Toolkit setup (store.ts, profileSlice.ts)
├── App.tsx           # Root component with routing setup
├── index.html        # Main HTML entry point with import maps
├── index.tsx         # React application entry point
├── types.ts          # Shared TypeScript interfaces
└── README.md         # You are here!
```

---

## Getting Started

This project uses a modern, build-tool-free setup. You do not need to install dependencies via `npm` or `yarn`. All required libraries are loaded directly in the browser via a CDN using an `importmap`.

### Prerequisites

You only need a local web server to serve the project files. Most modern operating systems have tools for this.

### Running the Application

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Start a local web server.** Here are a few common ways:

    -   **Using Python:**
        If you have Python 3 installed, run:
        ```bash
        python -m http.server
        ```

    -   **Using Node.js (`serve` package):**
        If you have Node.js, you can use the `serve` package.
        ```bash
        # Install serve globally if you haven't already
        npm install -g serve

        # Run the server
        serve .
        ```

    -   **Using VS Code Live Server Extension:**
        If you are using Visual Studio Code, you can install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension and click "Go Live" from the editor's status bar.

3.  **Open the application:**
    Open your web browser and navigate to the URL provided by your local server (e.g., `http://localhost:8000` or `http://127.0.0.1:5500`).

---

## Design and Approach

### State Management
I chose **Redux Toolkit** for its robust and scalable state management capabilities. `createAsyncThunk` simplifies handling asynchronous API calls, and a dedicated `profileSlice` keeps all related logic (actions, reducers, and state) organized in one place. This makes the application's state predictable and easy to debug.

### API Layer
The data fetching logic is abstracted into a `profileApi.ts` service. This service currently uses `localStorage` to simulate a real backend API. This separation of concerns is a key design choice: if we need to connect to a real backend in the future, we only need to update this service file, with no changes required in the UI components.

### Environment Variables
The assignment mentioned using `.env` files. In a typical project with a build step (like Vite or Create React App), I would set up `.env.development` and `.env.production` files to store the API base URL. However, since this project uses a build-free setup and a mock API that relies on `localStorage`, there are no external URLs to configure, making `.env` files unnecessary for this implementation.

### Styling
I used **Tailwind CSS** for styling. Its utility-first approach allowed for rapid development of a custom, responsive, and modern design directly within the JSX, improving developer velocity and ensuring consistency across the application.
