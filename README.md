# Quiz App - React Native CLI

A personal quiz app built with React Native CLI (no Expo) featuring multiple categories, timed questions, and score tracking.

## Features

- **Home Screen**: Displays your current score and available quiz categories
- **Quiz Screen**:
  - 10-second timer per question
  - Multiple choice questions
  - Real-time answer validation
  - No repeated questions (tracks right/wrong answers)
- **Score System**: Score equals the number of correctly answered questions
- **No Authentication**: Simple, personal use app

## Project Structure

```
QuizApp/
├── src/
│   ├── context/
│   │   └── QuizContext.tsx      # State management for quiz data
│   ├── screens/
│   │   ├── HomeScreen.tsx       # Main screen with categories
│   │   └── QuizScreen.tsx       # Quiz playing screen
│   ├── types/
│   │   ├── index.ts             # Quiz data types
│   │   └── navigation.ts        # Navigation types
│   └── data/
│       └── quizzes.json         # Quiz questions (1000 unique)
├── App.tsx                      # Main app entry with navigation setup
└── package.json
```

## How It Works

1. **Category Selection**: User selects a quiz category from the home screen
2. **Quiz Logic**:
   - Questions are filtered by selected category
   - Already answered questions (right or wrong) are excluded
   - Timer starts at 10 seconds for each question
   - If time runs out, question is marked as wrong
   - After answering, the correct answer is shown
   - User proceeds to next question
3. **Scoring**: Score increments only for correct answers

## Tech Stack

- **React Native 0.81.4** (CLI)
- **React Navigation** (Native Stack)
- **Context API** for state management
- **TypeScript** for type safety

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
