<<<<<<< HEAD
# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
=======
# SignBridge – Multilingual Speech, Text and Sign Language Translator

**SignBridge** is a multilingual translation application designed to make communication easier between people who communicate through different languages and sign language.

The application supports bidirectional translation between **text**, **speech**, and **sign language**. Users can enter text, speak through a microphone, or perform hand gestures in front of a camera and receive translations in their preferred output format.

---

## Features

* **Text-to-Text Translation:** Translate text between multiple languages.
* **Speech-to-Text Translation:** Convert spoken words into text and translate them into the selected language.
* **Sign-to-Text Translation:** Detect predefined hand gestures using a webcam and convert them into text.
* **Text-to-Speech Translation:** Convert translated text into audible speech.
* **Text-to-Sign Translation:** Display corresponding sign language videos based on translated phrases.
* **Multilingual Support:** Supports 15 languages.
* **Offline Translation:** Provides dictionary-based translations for selected common words and phrases when the translation API is unavailable.

---

## Supported Languages

| | | |
| :--- | :--- | :--- |
| 🇺🇸 English | 🇪🇸 Spanish | 🇫🇷 French |
| 🇩🇪 German | 🇮🇳 Hindi | 🇸🇦 Arabic |
| 🇵🇹 Portuguese | 🇷🇺 Russian | 🇯🇵 Japanese |
| 🇰🇷 Korean | 🇮🇹 Italian | 🇳🇱 Dutch |
| 🇹🇷 Turkish | 🇨🇳 Chinese | 🇮🇩 Indonesian |

> **Note:** Sign language video output is currently based on the available predefined sign videos. It does not provide independent sign language translation for all 15 languages.

---

## Technologies Used

### Frontend
* React.js
* TypeScript
* Vite
* Tailwind CSS
* Framer Motion
* Lucide React

### APIs and Libraries
* **MediaPipe Hands** – Hand landmark detection
* **Web Speech Recognition API** – Speech-to-text conversion
* **Web Speech Synthesis API** – Text-to-speech conversion
* **Translation API** – Multilingual text translation

### Backend
* Node.js
* Express.js

---

## Working of the Project

The application follows a simple translation pipeline:

1. **Input Selection:** The user selects an input mode (`Text`, `Speech`, or `Sign`) and an output mode (`Text`, `Speech`, or `Sign`).
2. **Input Processing:**
   * **Text** input is directly processed.
   * **Speech** input is converted into text using Speech Recognition.
   * **Sign** input is captured through a webcam and processed using MediaPipe Hands.
3. **Language Translation:** The input text is translated using the translation API. If API translation fails, the application attempts to use its local translation dictionary.
4. **Output Generation:**
   * **Text** output displays the translated sentence.
   * **Speech** output converts translated text into audio.
   * **Sign** output matches the translated phrase with a predefined sign video and plays it.

---

## Algorithms and Techniques Used

| Algorithm / Technique | Application |
| :--- | :--- |
| **Hand Landmark Detection** | Detects hand landmarks using MediaPipe Hands. |
| **Rule-Based Gesture Classification** | Identifies predefined gestures based on finger positions. |
| **Dictionary Lookup** | Provides offline translations for predefined phrases. |
| **Neural Machine Translation (API-dependent)** | Performs online language translation through the translation service. |
| **Phrase Matching** | Matches translated phrases with corresponding sign language videos. |
| **Speech Recognition** | Converts spoken input into text. |
| **Speech Synthesis** | Generates audio from translated text. |

---

## Project Structure

```text
SignBridge/
│
├── backend/
│   ├── server.js
│   └── ...
│
├── public/
│   └── signs/
│       ├── hello.mp4
│       ├── thank_you.mp4
│       ├── good_morning.mp4
│       └── ...
│
├── src/
│   ├── components/
│   ├── pages/
│   │   └── Demo.tsx
│   ├── utils/
│   │   └── translate.ts
│   └── ...
│
├── .env
├── package.json
├── vite.config.ts
└── README.md
```

## Installation and Setup

# 1. Clone the repository and enter the directory
git clone [https://github.com/your-username/SignBridge.git](https://github.com/your-username/SignBridge.git)
cd SignBridge

# 2. Install frontend dependencies and configure environment variables
npm install
echo "VITE_BACKEND_URL=http://localhost:5000" > .env

# 3. Install backend dependencies and start the server (Terminal 1)
cd backend
npm install
npm start

# 4. Start the frontend development server (Terminal 2 - from project root)
cd ..
npm run dev
>>>>>>> 05d1b620a0cd96170b6401794b3669796387a926
