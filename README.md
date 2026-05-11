# RecipeLens Frontend

Welcome to the frontend application for **RecipeLens**, a comprehensive mobile app built with React Native and Expo. RecipeLens helps users discover, manage, and explore recipes, featuring advanced capabilities like ingredient recognition via camera and IoT dashboard integration.

## 🚀 Features

* **Recipe Discovery & Search:** Search for recipes, view detailed instructions, and explore ingredients using the Spoonacular API.
* **Camera Integration:** Recognize ingredients or recipes directly using the device camera.
* **Smart Kitchen / IoT Dashboard:** Connect and monitor smart kitchen appliances via the IoT Dashboard.
* **User Authentication:** Secure login, registration, and onboarding flows.
* **Personalized Experience:** Save favorite recipes, manage your user profile, and track dietary preferences.
* **Interactive UI:** Smooth navigation with bottom tabs, dynamic animations (Lottie), and a polished design system using NativeBase and React Native Paper.

## 🛠️ Tech Stack

* **Framework:** [React Native](https://reactnative.dev/) & [Expo](https://expo.dev/)
* **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/) with Redux Persist
* **Navigation:** [React Navigation](https://reactnavigation.org/) (Native Stack & Bottom Tabs)
* **UI Components:** [NativeBase](https://nativebase.io/), [React Native Paper](https://reactnativepaper.com/), Styled Components
* **API Integration:** Axios (communicating with Spoonacular and backend services)
* **Other Tools:** Lottie (animations), AsyncStorage, i18n-js (localization)

## 📁 Project Structure

The codebase is modular and organized within the `src/` directory:

* `Components/`: Reusable, generic UI components.
* `Config/`: Application environment and configuration settings.
* `Hooks/`: Custom reusable React hooks.
* `Localization/`: Multi-language and internationalization support.
* `Navigation/`: App routing and navigation stacks.
* `Screens/`: Main application screens (e.g., Home, Login, RecipeDetailAll, Camera, IoTDashboard).
* `Services/`: API calls and external service integrations.
* `Store/`: Redux store configuration, actions, and reducers.
* `Theme/`: Centralized styling, colors, and layout variables.
* `Utils/`: Helper functions, formatters, and generic utilities.

## 🏃‍♂️ Getting Started

### Prerequisites

* Node.js (v18+ recommended)
* Expo CLI
* Expo Go app installed on your iOS or Android device (for physical device testing)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Start the development server:**
   ```bash
   npm start
   # or
   npx expo start
   ```

3. **Run the app:**
   * Press `a` in the terminal to open on an Android emulator.
   * Press `i` in the terminal to open on an iOS simulator.
   * Scan the generated QR code with the Expo Go app to run on a physical device.

## 📜 Available Scripts

* `npm start`: Starts the Expo development server.
* `npm run android`: Runs the app on Android.
* `npm run ios`: Runs the app on iOS.
* `npm run web`: Runs the application in a web browser.