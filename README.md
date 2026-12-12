# Tech Quest RPG

# <img src="mobile/assets/images/splash-icon.png" alt="Tech Quest RPG App Icon" width="80" /> Tech Quest RPG

### Level Up Your Java Programming Skills Through Adventure!

A gamified mobile learning application that transforms programming education into an RPG-style experience.

**React Native · Expo · TypeScript · Redux Toolkit · Node.js · Express · MongoDB**

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objectives](#2-project-objectives)
3. [Application Screenshots](#3-application-screenshots)
4. [Key Features](#4-key-features)
5. [Technology Stack](#5-technology-stack)
6. [System Architecture](#6-system-architecture)
7. [Project Structure](#7-project-structure)
8. [Mobile Application](#8-mobile-application)
9. [Backend API](#9-backend-api)
10. [Database Design](#10-database-design)
11. [Learning Content and Challenge System](#11-learning-content-and-challenge-system)
12. [RPG and Gamification System](#12-rpg-and-gamification-system)
13. [Authentication and Security](#13-authentication-and-security)
14. [Installation and Setup](#14-installation-and-setup)
15. [Environment Configuration](#15-environment-configuration)
16. [Running the Application](#16-running-the-application)
17. [API Reference](#17-api-reference)
18. [Testing and Validation](#18-testing-and-validation)
19. [Building the Android APK](#19-building-the-android-apk)
20. [Deployment](#20-deployment)
21. [Troubleshooting](#21-troubleshooting)
22. [Future Improvements](#22-future-improvements)
23. [Author](#23-author)

---

# 1. Project Overview

**Tech Quest RPG** is a cross-platform mobile application designed to make learning Java programming more interactive, engaging, and enjoyable.

Traditional programming education often relies on reading documentation, watching tutorials, and completing exercises. Although these approaches are useful, maintaining motivation and consistently practising programming can be challenging.

Tech Quest RPG addresses this problem by combining structured programming lessons with role-playing game (RPG) mechanics.

Users become players in a programming adventure. They explore learning realms, complete programming challenges, accept quests, earn experience points (XP), increase their levels, maintain learning streaks, and unlock achievements.

The application provides a structured learning journey from Java fundamentals to more advanced programming concepts.

### Main Learning Realms

The application currently organizes its Java learning content into three realms:

| Realm             | Description                                                        |
| ----------------- | ------------------------------------------------------------------ |
| Java Basics       | Introduces fundamental Java programming concepts.                  |
| Java Intermediate | Covers object-oriented programming and intermediate Java concepts. |
| Java Advanced     | Introduces more advanced Java programming topics.                  |

The backend loads the learning content from JavaScript-based content files and makes it available to the mobile application through REST API endpoints.

### Project Information

| Property          | Details                           |
| ----------------- | --------------------------------- |
| Project Name      | Tech Quest RPG                    |
| Application Type  | Cross-platform mobile application |
| Primary Platform  | Android                           |
| Frontend          | React Native with Expo            |
| Frontend Language | TypeScript                        |
| Backend           | Node.js and Express               |
| Database          | MongoDB                           |
| State Management  | Redux Toolkit                     |
| API Communication | REST API using Axios              |
| Authentication    | JWT-based authentication          |
| Android Build     | Expo EAS Build                    |
| Backend Hosting   | Render                            |
| Email Service     | SMTP using Nodemailer             |

---

# 2. Project Objectives

The main objectives of Tech Quest RPG are:

- Make programming education more engaging through gamification.
- Provide structured Java programming lessons.
- Allow learners to practise programming through interactive challenges.
- Encourage consistent learning through daily quests and streaks.
- Track individual learning progress.
- Reward successful learning activities with experience points.
- Help learners identify and revise previously incorrect answers.
- Provide a secure account system with persistent user data.
- Demonstrate the development of a complete mobile application with frontend, backend, database, and cloud deployment.

---

# 3. Application Screenshots

The following section is reserved for screenshots of the latest version of the application.


### 3.1 Login Screen

<img src="readme-assets/login-screen.png"
alt="Tech Quest RPG Login Screen"
width="300"
style="margin-bottom: 30px;" />


### 3.2 Registration Screen

<img src="readme-assets/register-screen.png"
alt="Tech Quest RPG Registration Screen"
width="300"
style="margin-bottom: 30px;" />



### 3.3 Home Dashboard

<img src="readme-assets/home-screen.png"
alt="Tech Quest RPG Home Dashboard"
width="300"
style="margin-bottom: 30px;" />


### 3.4 Learning Map

<img src="readme-assets/learning-map.png"
alt="Tech Quest RPG Learning Map"
width="300"
style="margin-bottom: 30px;" />



### 3.5 Lesson Screen

<img src="readme-assets/lesson-screen.png"
alt="Tech Quest RPG Lesson Screen"
width="300"
style="margin-bottom: 30px;" />



### 3.6 Programming Challenges

<img src="readme-assets/challenge-screen.png"
alt="Tech Quest RPG Programming Challenges"
width="300"
style="margin-bottom: 30px;" />



### 3.7 Quest System

<img src="readme-assets/quests-screen.png"
alt="Tech Quest RPG Quest System"
width="300"
style="margin-bottom: 30px;" />



### 3.8 Player Profile

<img src="readme-assets/profile-screen.png"
alt="Tech Quest RPG Player Profile"
width="300"
style="margin-bottom: 30px;" />



### 3.9 Achievements

<img src="readme-assets/acheivements-screen.png"
alt="Tech Quest RPG Achievements"
width="300"
style="margin-bottom: 30px;" />


### 3.10 Mistake Review

<img src="readme-assets/review-screen.png"
alt="Tech Quest RPG Mistake Review"
width="300"
style="margin-bottom: 30px;" />



### 3.11 Password Recovery

<img src="readme-assets/reset-password-screen.png"
alt="Tech Quest RPG Password Recovery"
width="300"
style="margin-bottom: 30px;" />



---

# 4. Key Features

## 4.1 User Authentication

The application provides an account system that allows users to register, log in, manage their account, and recover forgotten passwords.

Main capabilities include:

- User registration.
- User login.
- JWT-based authentication.
- Authenticated account information retrieval.
- Account profile updates.
- Account deletion.
- Forgot-password functionality.
- Email-based password reset codes.
- Persistent authentication using Expo Secure Store.

## 4.2 Structured Java Learning

Users can learn Java through three progressive learning realms:

1. Java Basics.
2. Java Intermediate.
3. Java Advanced.

Each lesson contains structured educational content and interactive challenges.

The application uses lesson progression rules to control access to later lessons.

A learner must complete the required preceding lessons before progressing to locked lessons or subsequent realms.

## 4.3 Interactive Programming Challenges

Tech Quest RPG supports different challenge types to help learners practise programming concepts.

| Challenge Type  | Description                                       |
| --------------- | ------------------------------------------------- |
| Multiple Choice | Select the correct answer from available choices. |
| Text Answer     | Enter an answer in a text-based challenge.        |
| Order Lines     | Arrange programming lines in the correct order.   |
| Bug Hunt        | Identify and correct programming mistakes.        |

The backend validates submitted answers and returns the result to the mobile application.

## 4.4 Quest System

The quest system encourages users to practise consistently.

Players can roll new quests from a predefined collection of quest templates.

Quest functionality includes:

- Generating quests.
- Displaying active quests.
- Completing quests.
- Abandoning quests.
- Tracking quest completion dates.
- Supporting quests associated with lessons.
- Applying quest availability and difficulty rules.

The backend controls quest generation to prevent players from creating arbitrary quests simply to gain experience points.

## 4.5 Experience Points and Level Progression

Players earn XP by completing supported learning activities and other rewarded actions.

As players accumulate XP, their character level increases.

The application calculates the player's current level and progress towards the next level.

## 4.6 Learning Streaks

Streaks encourage users to practise regularly.

The application tracks:

- Current streak.
- Longest streak.
- Last active day.
- Active learning days.

The backend uses the player's local date context when recording activity.

## 4.7 Achievement System

Achievements reward players for reaching different learning milestones.

Achievement progress is calculated using existing player information, such as:

- Solved challenges.
- Completed lessons.
- Lesson stars.
- Completed quests.
- Quest check-ins.
- Learning streaks.
- Player level.
- Mastered mistakes.

Achievements are calculated dynamically rather than maintained as a separate achievement database collection.

## 4.8 Mistake Review System

The application remembers first-time incorrect challenge answers and adds them to the player's review system.

Players can revisit these challenges through dedicated review sessions.

The review system uses spaced repetition:

- An incorrect review resets the consecutive correct-review progress.
- A correct review schedules another review for a later day.
- Two correct reviews in a row, on separate days, are required to master a mistake.

This helps learners reinforce programming concepts they previously struggled with.

## 4.9 Notifications and Haptic Feedback

The mobile application integrates Expo device features, including:

- Local notifications.
- Haptic feedback.

Remote push notification functionality may require an appropriate development or production build and additional configuration.

---

# 5. Technology Stack

## 5.1 Frontend Technologies

| Technology                     | Purpose                                                      |
| ------------------------------ | ------------------------------------------------------------ |
| React Native                   | Building the cross-platform mobile interface.                |
| Expo                           | Simplifying React Native development and application builds. |
| TypeScript                     | Providing static typing and improved code maintainability.   |
| Expo Router                    | File-based navigation and application routing.               |
| Redux Toolkit                  | Centralized application state management.                    |
| React Redux                    | Connecting React components to Redux.                        |
| Axios                          | Communicating with the backend REST API.                     |
| Expo Secure Store              | Secure local storage for authentication tokens.              |
| Expo Notifications             | Integrating notification functionality.                      |
| Expo Haptics                   | Providing haptic feedback.                                   |
| React Native Safe Area Context | Handling device safe areas.                                  |

## 5.2 Backend Technologies

| Technology     | Purpose                                            |
| -------------- | -------------------------------------------------- |
| Node.js        | JavaScript runtime for the backend.                |
| Express.js     | Building the REST API.                             |
| MongoDB        | Persistent application database.                   |
| Mongoose       | MongoDB object modelling and database interaction. |
| JSON Web Token | Authentication and authorization.                  |
| bcryptjs       | Password hashing.                                  |
| Nodemailer     | Sending password-reset emails through SMTP.        |
| dotenv         | Managing environment variables.                    |
| CORS           | Controlling cross-origin API access.               |

## 5.3 Deployment Technologies

| Service        | Purpose                                                 |
| -------------- | ------------------------------------------------------- |
| GitHub         | Source code hosting and version control.                |
| Render         | Backend API hosting.                                    |
| MongoDB Atlas  | Cloud MongoDB database hosting, if configured.          |
| Expo EAS Build | Cloud Android and iOS application builds.               |
| Brevo SMTP     | Email delivery provider used for password-reset emails. |

---

# 6. System Architecture

Tech Quest RPG uses a client-server architecture.

The system is separated into three main layers:

1. Mobile frontend.
2. Backend REST API.
3. Database.

External services are also integrated for email delivery and cloud hosting.

### 6.1 Architecture Diagram

![Tech Quest RPG System Architecture](readme-assets/architecture.png)


### 6.2 Mobile Frontend

The mobile application is responsible for:

- Displaying application screens.
- Handling user interactions.
- Managing navigation.
- Maintaining global application state.
- Sending API requests.
- Displaying backend responses.
- Storing authentication tokens securely.

### 6.3 Backend API

The backend handles the application's business logic.

Its responsibilities include:

- User authentication.
- Account management.
- Quest generation and management.
- Lesson progression.
- Challenge validation.
- XP and level calculations.
- Achievement calculations.
- Mistake tracking and review.
- Database communication.
- Password-reset email delivery.

### 6.4 Database

MongoDB stores persistent player information and application progress.

Mongoose provides schemas, validation, and database operations.

### 6.5 External Services

The application uses external services for:

- Hosting the backend.
- Hosting the database, when using MongoDB Atlas.
- Delivering password-reset emails.
- Building Android and iOS application packages.

---

# 7. Project Structure

The repository is organized into two main application directories:

- `mobile/` – React Native frontend.
- `server/` – Node.js backend.

```text
Tech_Quest_RPG/
│
├── mobile/
│   ├── assets/
│   │   └── images/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login.tsx
│   │   │   │   ├── register.tsx
│   │   │   │   ├── forgot-password.tsx
│   │   │   │   └── reset-password.tsx
│   │   │   │
│   │   │   ├── (dashboard)/
│   │   │   │   ├── home.tsx
│   │   │   │   ├── learn.tsx
│   │   │   │   ├── quests.tsx
│   │   │   │   └── profile.tsx
│   │   │   │
│   │   │   ├── lesson/
│   │   │   │   └── [lessonId].tsx
│   │   │   │
│   │   │   ├── index.tsx
│   │   │   ├── review.tsx
│   │   │   └── delete-account.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── challenges/
│   │   │   ├── game/
│   │   │   ├── learn/
│   │   │   ├── lesson/
│   │   │   ├── quest/
│   │   │   └── ui/
│   │   │
│   │   ├── constants/
│   │   ├── hooks/
│   │   ├── service/
│   │   ├── store/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── app.json
│   ├── eas.json
│   ├── package.json
│   └── tsconfig.json
│
├── server/
│   ├── scripts/
│   ├── src/
│   │   ├── challenges/
│   │   ├── config/
│   │   ├── content/
│   │   │   ├── questTemplates.js
│   │   │   └── realms/
│   │   │       ├── java-basics/
│   │   │       ├── java-intermediate/
│   │   │       └── java-advanced/
│   │   │
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── index.js
│   │
│   ├── test/
│   ├── package.json
│   └── package-lock.json
│
├── readme-assets/
│
└── README.md
```

## 7.1 Mobile Directory

The mobile directory contains the complete React Native application.

Important directories:

| Directory         | Responsibility                                     |
| ----------------- | -------------------------------------------------- |
| `src/app/`        | Application screens and navigation.                |
| `src/components/` | Reusable interface components.                     |
| `src/constants/`  | Application configuration and theme constants.     |
| `src/hooks/`      | Custom React and Redux hooks.                      |
| `src/service/`    | API services, storage, notifications, and haptics. |
| `src/store/`      | Redux Toolkit store and slices.                    |
| `src/types/`      | TypeScript type definitions.                       |
| `src/utils/`      | Shared utility functions.                          |
| `assets/images/`  | Application icons and splash-screen images.        |

## 7.2 Backend Directory

The server directory contains the backend application.

| Directory          | Responsibility                                                   |
| ------------------ | ---------------------------------------------------------------- |
| `src/challenges/`  | Challenge validation and challenge-type handling.                |
| `src/config/`      | Environment and database configuration.                          |
| `src/content/`     | Learning content and quest templates.                            |
| `src/controllers/` | HTTP request handlers.                                           |
| `src/middleware/`  | Authentication, date context, rate limiting, and error handling. |
| `src/models/`      | MongoDB/Mongoose schemas.                                        |
| `src/routes/`      | REST API route definitions.                                      |
| `src/services/`    | Business logic.                                                  |
| `src/utils/`       | Shared backend utility functions.                                |
| `test/`            | Automated backend tests.                                         |

---

# 8. Mobile Application

The mobile application uses React Native with Expo and TypeScript.

## 8.1 Navigation

Expo Router provides file-based navigation.

The application separates authentication screens from authenticated dashboard screens.

### Authentication Routes

The authentication section includes:

- Login.
- Registration.
- Forgot password.
- Reset password.

### Dashboard Routes

The authenticated dashboard uses tab navigation:

- Home.
- Learn.
- Quests.
- Profile.

Additional screens include individual lessons, mistake review, and account deletion.

## 8.2 State Management

Redux Toolkit is used for centralized state management.

The Redux store contains the following slices:

| Slice               | Responsibility                             |
| ------------------- | ------------------------------------------ |
| `authSlice`         | Authentication and account session state.  |
| `playerSlice`       | Player information and progression.        |
| `questsSlice`       | Quest data and quest operations.           |
| `learnSlice`        | Learning map, lesson, and challenge state. |
| `achievementsSlice` | Achievement information.                   |
| `reviewSlice`       | Mistake review information.                |
| `settingsSlice`     | Application settings.                      |
| `uiSlice`           | User-interface state.                      |

The central Redux store is configured in:

```text
mobile/src/store/index.ts
```

## 8.3 API Communication

Axios is used to communicate with the backend.

The central API client is located at:

```text
mobile/src/service/api.ts
```

The client handles:

- Base API URL configuration.
- Authentication token attachment.
- Local-date request headers.
- API error handling.
- Unauthorized session handling.

Authenticated requests include a JWT in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The application also sends the player's local date using:

```http
X-Local-Date: YYYY-MM-DD
```

## 8.4 Secure Local Storage

Expo Secure Store is used for securely storing the authentication token on the device.

This allows the application to restore the user's authenticated session when the application is opened again.

---

# 9. Backend API

The backend is developed using Node.js and Express.

It exposes REST API endpoints under the `/api` prefix.

The backend follows a layered structure:

```text
HTTP Request
     |
     v
Routes
     |
     v
Middleware
     |
     v
Controllers
     |
     v
Services
     |
     v
Models
     |
     v
MongoDB
```

## 9.1 Routes

The route definitions are located in:

```text
server/src/routes/
```

The main route groups are:

- Authentication.
- Quests.
- Learning.
- Achievements.
- Review.

## 9.2 Controllers

Controllers receive HTTP requests, call the appropriate business logic, and return HTTP responses.

They separate request-handling responsibilities from the core application logic.

## 9.3 Services

Services contain the application's main business logic.

Examples include:

- Account management.
- Player progression.
- Quest generation.
- Learning progression.
- Challenge validation.
- Achievement evaluation.
- Mistake review.
- Email delivery.

## 9.4 Middleware

The backend includes middleware for:

- JWT authentication.
- User loading.
- Local date handling.
- Authentication rate limiting.
- Error handling.

---

# 10. Database Design

MongoDB is used as the application's persistent database.

Mongoose schemas define the structure of the main database collections.

The current implementation includes the following models:

| Model    | Purpose                                                                                       |
| -------- | --------------------------------------------------------------------------------------------- |
| User     | Stores account information, password hashes, XP, streak information, and password-reset data. |
| Quest    | Stores player-specific quests and their completion information.                               |
| Progress | Stores lesson progress, challenge answers, completion state, and stars.                       |
| Mistake  | Stores incorrectly answered challenges and their review progress.                             |

### 10.1 User Model

The User model stores information such as:

- Name.
- Email.
- Password hash.
- XP.
- Current streak.
- Longest streak.
- Last active day.
- Active learning days.
- Password-reset metadata.

Passwords are stored as hashes rather than plain text.

### 10.2 Quest Model

The Quest model stores:

- User reference.
- Quest title.
- Notes.
- Difficulty.
- Repeating days.
- Linked lesson.
- Completion dates.
- Quest template identifier.
- Quest status.
- Creation and update timestamps.

### 10.3 Progress Model

The Progress model tracks the user's learning progress.

It stores lesson completion information, challenge answers, attempts, and earned stars.

### 10.4 Mistake Model

The Mistake model stores challenges that need further revision.

It tracks:

- User reference.
- Lesson identifier.
- Challenge identifier.
- Number of misses.
- Consecutive correct reviews.
- Next review day.
- Mastery information.

### 10.5 Learning Content Storage

Lesson content is maintained in JavaScript content files inside:

```text
server/src/content/realms/
```

This content is loaded and validated by the backend when it starts.

Achievements are dynamically calculated from existing player data rather than stored in a dedicated achievement collection.

---

# 11. Learning Content and Challenge System

The learning engine organizes lessons into realms.

The current repository contains Java learning content for:

- Java Basics.
- Java Intermediate.
- Java Advanced.

Each lesson defines:

- Lesson title.
- Lesson summary.
- Learning sections.
- XP bonus.
- Programming challenges.

## 11.1 Lesson Sections

Lesson content supports different section types:

- Text.
- Heading.
- List.
- Code.
- Tip.
- Warning.

This allows lessons to present programming explanations, code examples, and supplementary information in a structured format.

## 11.2 Challenge Validation

Challenge grading is handled by the backend.

The mobile application submits an answer, and the backend checks it against the correct answer or validation rules.

The result may include:

- Whether the answer is correct.
- An explanation.
- XP earned.
- Lesson completion information.
- Updated player information.
- Level-up information.

## 11.3 Lesson Progression

The learning system controls lesson availability.

A lesson may be:

- Available.
- Locked.
- Completed.

The next lesson becomes available after the required previous lesson is completed.

Progress through a subsequent realm requires completion of the preceding realm.

---

# 12. RPG and Gamification System

The RPG mechanics are designed to encourage continuous programming practice.

## 12.1 XP System

Players receive experience points for eligible activities.

The backend calculates the player's XP and current level.

The level progression formula is:

```text
XP required for level n = 50 × (n - 1)²
```

Examples:

| Level | Total XP Required |
| ----- | ----------------: |
| 1     |                 0 |
| 2     |                50 |
| 3     |               200 |
| 4     |               450 |
| 5     |               800 |
| 6     |             1,250 |

## 12.2 Level Titles

The RPG system includes progression titles such as:

- Novice Coder.
- Syntax Squire.
- Variable Ranger.
- Loop Knight.
- Method Mage.
- Debug Paladin.
- Compiler Sage.
- Stack Warden.
- Heap Archmage.
- Java Legend.

## 12.3 Lesson Stars

Completed lessons receive a star rating based on the number of mistakes made during challenge attempts.

The system awards:

- 3 stars when no mistakes are made.
- 2 stars when the total number of mistakes is between 1 and 2.
- 1 star when the total number of mistakes is greater than 2.

## 12.4 Quest Restrictions

The backend applies rules to quest generation.

The current quest generator enforces:

- A maximum of five active quests.
- A maximum of three quest rolls per day.
- Level-based quest availability.
- Prevention of duplicate active quest templates.
- Lesson-based quest generation where applicable.

## 12.5 Achievement Evaluation

Achievements are evaluated using player statistics and progression data.

The system includes achievement categories for learning, realms, habits, mistakes, and levels.

---

# 13. Authentication and Security

Security is an important part of the application.

The backend implements JWT-based authentication and protects authenticated API routes.

Security-related functionality includes:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Authorization middleware.
- Protected API endpoints.
- Authentication rate limiting.
- Input validation.
- Generic password-reset responses.
- Hashed password-reset codes.
- Environment-based secret configuration.
- Secure token storage on the mobile device.
- HTTP security headers.
- Restricted production email configuration.

### Password Reset

The password-reset workflow uses email delivery through SMTP.

Nodemailer handles communication with the configured email provider.

Only a hash of the reset code is stored in the database.

The application avoids revealing whether an email address is registered when requesting a password reset.

### Environment Variables

Sensitive values must be stored in environment variables rather than committed to the Git repository.

Examples include:

- MongoDB connection strings.
- JWT secrets.
- SMTP credentials.

---

# 14. Installation and Setup

The following instructions explain how to run the project locally.

## 14.1 Prerequisites

Install the following tools:

| Requirement         | Purpose                                                |
| ------------------- | ------------------------------------------------------ |
| Node.js 20 or newer | Running the backend and mobile tooling.                |
| npm                 | Installing project dependencies.                       |
| Git                 | Cloning the repository.                                |
| VS Code             | Recommended development environment.                   |
| Expo Go             | Testing compatible mobile features during development. |
| MongoDB             | Database service, locally or through a cloud provider. |

An Expo account is required for EAS cloud builds.

## 14.2 Clone the Repository

Open a terminal and execute:

```bash
git clone https://github.com/MalinduJayasinghe/Tech_Quest_RPG.git
```

Navigate into the project:

```bash
cd Tech_Quest_RPG
```

The repository contains separate frontend and backend applications.

---

# 15. Environment Configuration

The backend requires environment variables to connect to MongoDB and configure authentication.

## 15.1 Backend Environment Variables

Navigate to:

```bash
cd server
```

Create a file named:

```text
.env
```

Add the following configuration:

```env
NODE_ENV=development

PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_long_random_secret

JWT_EXPIRES_IN=7d

CORS_ORIGIN=*

TRUST_PROXY=

AUTH_RATE_LIMIT_MAX=20

SMTP_HOST=your_smtp_host

SMTP_PORT=587

SMTP_USER=your_smtp_username

SMTP_PASS=your_smtp_password

MAIL_FROM=Tech Quest RPG <your_verified_sender_email>
```

Replace the example values with your actual configuration.

**Important:**

- Use a real MongoDB connection string.
- Use a strong, unique JWT secret.
- Configure SMTP credentials if password-reset emails should be delivered.
- Use an appropriate CORS policy for production.
- Configure `TRUST_PROXY` according to your hosting environment if required.
- Never commit the `.env` file or expose SMTP credentials.

## 15.2 Mobile API Configuration

The mobile application reads its API URL from:

```text
mobile/src/constants/config.ts
```

The default API URL is:

```text
https://tech-quest-rpg.onrender.com/api
```

It can also be overridden using:

```env
EXPO_PUBLIC_API_URL=https://your-backend-domain.com/api
```

For EAS builds, this value is configured in the build profile environment.

The repository's current preview and production profiles point to the deployed Render API.

---

# 16. Running the Application

The mobile application and backend are separate processes.

## 16.1 Start the Backend

Open a terminal:

```bash
cd Tech_Quest_RPG/server
```

Install dependencies:

```bash
npm install
```

Start the backend in development mode:

```bash
npm run dev
```

Alternatively, run:

```bash
npm start
```

When the server starts successfully, it should report that the content was loaded, MongoDB connected, and the API is listening on its configured port.

### Verify the Backend

Open the following endpoint in a browser:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "ok"
}
```

The local port may differ if another port is configured.

## 16.2 Start the Mobile Application

Open another terminal:

```bash
cd Tech_Quest_RPG/mobile
```

Install dependencies:

```bash
npm install
```

Start Expo:

```bash
npx expo start
```

Alternatively:

```bash
npm start
```

Expo will display a QR code.

Open Expo Go on a compatible Android device and scan the QR code.

**Note:** The mobile application must be configured to use an API address accessible from the phone. `localhost` on the phone refers to the phone itself, not your development computer.

## 16.3 Run on Android

If Android development tooling is configured, run:

```bash
npm run android
```

This starts Expo with the Android launch option.

---

# 17. API Reference

The backend API uses the following base path:

```text
/api
```

For the deployed backend:

```text
https://tech-quest-rpg.onrender.com/api
```

## 17.1 Health Check

| Method | Endpoint  | Description                               |
| ------ | --------- | ----------------------------------------- |
| GET    | `/health` | Checks whether the backend is responding. |

## 17.2 Authentication and Account

| Method | Endpoint                | Description                     | Authentication |
| ------ | ----------------------- | ------------------------------- | -------------- |
| POST   | `/auth/register`        | Registers a new user.           | No             |
| POST   | `/auth/login`           | Authenticates a user.           | No             |
| POST   | `/auth/forgot-password` | Requests a password-reset code. | No             |
| POST   | `/auth/reset-password`  | Resets the account password.    | No             |
| GET    | `/auth/me`              | Retrieves the current account.  | Yes            |
| PATCH  | `/auth/me`              | Updates account information.    | Yes            |
| DELETE | `/auth/me`              | Deletes the current account.    | Yes            |

## 17.3 Quests

| Method | Endpoint               | Description                        |
| ------ | ---------------------- | ---------------------------------- |
| GET    | `/quests`              | Retrieves the user's quests.       |
| POST   | `/quests/roll`         | Generates a new quest.             |
| POST   | `/quests/:id/abandon`  | Abandons a quest.                  |
| POST   | `/quests/:id/complete` | Completes or checks in on a quest. |

Quest endpoints require authentication.

Quests are generated by the backend rather than manually created by users.

## 17.4 Learning

| Method | Endpoint                                                  | Description                          |
| ------ | --------------------------------------------------------- | ------------------------------------ |
| GET    | `/learn/map`                                              | Retrieves the learning map.          |
| GET    | `/learn/lessons/:lessonId`                                | Retrieves a lesson and its progress. |
| POST   | `/learn/lessons/:lessonId/challenges/:challengeId/answer` | Submits a challenge answer.          |

Learning endpoints require authentication.

## 17.5 Achievements

| Method | Endpoint        | Description                                     |
| ------ | --------------- | ----------------------------------------------- |
| GET    | `/achievements` | Retrieves achievement information and progress. |

## 17.6 Mistake Review

| Method | Endpoint          | Description                              |
| ------ | ----------------- | ---------------------------------------- |
| GET    | `/review/summary` | Retrieves review statistics.             |
| GET    | `/review/session` | Retrieves challenges due for review.     |
| POST   | `/review/answer`  | Submits an answer to a review challenge. |

Review endpoints require authentication.

### API Authentication

Protected endpoints require a valid JWT:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The backend also uses the local-date header for player activity-related operations:

```http
X-Local-Date: YYYY-MM-DD
```

---

# 18. Testing and Validation

The backend includes automated tests using Node.js's built-in test runner.

Navigate to the backend directory:

```bash
cd server
```

Run all tests:

```bash
npm test
```

## 18.1 Content Validation

The project includes a content validation script.

Run:

```bash
npm run validate:content
```

This validates the structure of the learning realms, lessons, and challenges.

## 18.2 Java Output Verification

The backend also provides a Java output verification script:

```bash
npm run verify:java
```

## 18.3 Mobile Type Checking

Navigate to the mobile directory:

```bash
cd mobile
```

Run:

```bash
npm run typecheck
```

This executes TypeScript type checking.

## 18.4 Mobile Linting

Run:

```bash
npm run lint
```

This executes the configured Expo lint command.

## 18.5 Manual Testing

Important application functionality should also be tested on a physical Android device.

Recommended test scenarios:

- Register a new account.
- Log in with valid credentials.
- Attempt login with invalid credentials.
- Request a password-reset code.
- Reset the password.
- Navigate through the dashboard.
- Open a lesson.
- Submit correct and incorrect challenge answers.
- Verify XP updates.
- Verify lesson progression.
- Generate and complete quests.
- Check achievement progress.
- Complete review challenges.
- Update profile information.
- Delete an account using the account deletion functionality.
- Restart the application and verify session behaviour.

---

# 19. Building the Android APK

Expo EAS Build is used to generate the Android APK.

The repository already includes an `eas.json` configuration with a preview profile configured for APK output.

## 19.1 Install EAS CLI

```bash
npm install -g eas-cli
```

## 19.2 Log In to Expo

```bash
eas login
```

Verify the account:

```bash
eas whoami
```

## 19.3 Navigate to the Mobile Directory

```bash
cd mobile
```

## 19.4 Generate the APK

Execute:

```bash
eas build --platform android --profile preview
```

EAS will prepare the project and run the Android build on Expo's cloud infrastructure.

If prompted, allow EAS to create or manage the Android signing credentials.

## 19.5 Download the APK

After the build succeeds:

1. Open the build URL displayed in the terminal.
2. Navigate to the completed build.
3. Locate the application artifact.
4. Download the APK.
5. Transfer the APK to an Android device.
6. Install and test the application.

The current preview profile uses:

```json
{
  "distribution": "internal",
  "android": {
    "buildType": "apk"
  },
  "env": {
    "EXPO_PUBLIC_API_URL": "https://tech-quest-rpg.onrender.com/api"
  }
}
```

The Android package identifier is:

```text
lk.ijse.techquestrpg
```

---

# 20. Deployment

The project uses separate deployment arrangements for the mobile frontend and backend.

## 20.1 Backend Deployment

The Express backend is deployed using Render.

The backend starts through:

```bash
npm start
```

The server reads its environment variables, loads and validates the learning content, connects to MongoDB, and starts listening on the configured port.

Deployed API base URL:

```text
https://tech-quest-rpg.onrender.com/api
```

Health check:

```text
https://tech-quest-rpg.onrender.com/api/health
```

## 20.2 Database Deployment

MongoDB is used for persistent application data.

The backend connects using the `MONGODB_URI` environment variable.

When using MongoDB Atlas, configure the database user, network access, and connection string in the Atlas dashboard.

## 20.3 Email Delivery

Password-reset emails are sent using Nodemailer and the configured SMTP provider.

Required configuration:

```env
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
MAIL_FROM=
```

The configured sender address must be accepted by the SMTP provider.

## 20.4 Mobile Application Distribution

The mobile application is packaged using Expo EAS Build.

The preview build generates an Android APK suitable for installation and testing.

The mobile application communicates with the deployed backend through HTTPS.

---

# 21. Troubleshooting

## 21.1 Cannot Connect to the Backend

Possible causes:

- Incorrect API URL.
- Backend service is unavailable.
- Internet connection problems.
- Incorrect CORS configuration.
- Backend database connection failure.

Check:

```text
https://tech-quest-rpg.onrender.com/api/health
```

Confirm that the endpoint returns:

```json
{
  "status": "ok"
}
```

## 21.2 MongoDB Connection Error

Check:

- The `MONGODB_URI` value.
- Database credentials.
- MongoDB network access rules.
- Database service availability.

Restart the backend after changing environment variables.

## 21.3 Password Reset Email Not Received

Check:

- SMTP host.
- SMTP port.
- SMTP username.
- SMTP password.
- Verified sender address.
- SMTP provider delivery logs.
- Render service logs.

Also check the recipient's spam folder.

## 21.4 APK Build Failure

Check:

- Whether EAS CLI is installed.
- Whether you are logged in to Expo.
- Whether the mobile dependencies are installed.
- Whether `app.json` is valid.
- Whether `eas.json` is valid.
- Whether the required application assets exist.

For more detailed information, inspect the failed build logs on the Expo dashboard.

## 21.5 Application Opens but Login Does Not Work

Check:

- The configured API base URL.
- Whether the Render backend is responding.
- Whether the MongoDB connection is successful.
- Whether the account credentials are valid.
- Whether the mobile build contains the correct API environment variable.

---

# 22. Future Improvements

Possible future improvements include:

- Expanding the programming curriculum with additional languages.
- Introducing more advanced programming challenges.
- Adding additional learning realms.
- Improving the achievement and reward system.
- Introducing more interactive learning activities.
- Adding richer learning analytics and progress reports.
- Expanding notification functionality.
- Introducing additional customization options.
- Improving accessibility and localization.
- Adding more automated integration tests.

These are potential enhancements and are not claims about functionality already implemented.

---

# 23. Author

**Project:** Tech Quest RPG

**Developer:** Malindu Jayasinghe

**GitHub:**
[https://github.com/MalinduJayasinghe](https://github.com/MalinduJayasinghe)

**Repository:**
[https://github.com/MalinduJayasinghe/Tech_Quest_RPG](https://github.com/MalinduJayasinghe/Tech_Quest_RPG)

---

## Acknowledgements

Tech Quest RPG was developed as a mobile application development project to demonstrate practical skills in cross-platform application development, backend API development, database integration, authentication, state management, and cloud deployment.

Special thanks to the developers and communities behind React Native, Expo, Redux Toolkit, Node.js, Express, MongoDB, and the other technologies used in this project.

---

\<p align="center">
&#x20; \<strong>Tech Quest RPG — Learn. Practise. Level Up.\</strong>
\</p>
