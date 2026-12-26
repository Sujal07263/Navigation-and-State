# FocusFlow – First Screen

A simple daily task manager mobile screen built with React Native and Expo for the UpStartInterns Task 01 (First Screen).

## Features
- Responsive layout using Flexbox.
- Styled React Native components using `StyleSheet`.
- Interactive task checkboxes built with `Pressable`.
- Daily progress percentage updates when tasks are completed.
- Reset button to clear completed tasks.
- Bottom navigation tab selection.
- Uses standard React Native components and works on Android and iOS through Expo.

## Requirements
- Node.js (LTS)
- npm
- Expo Go on an Android/iOS phone, or an Android/iOS simulator

## Run the project

1. Extract or clone this repository.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start Expo:

   ```bash
   npx expo start
   ```

5. To test on a phone, install Expo Go and scan the QR code shown in the terminal. Your phone and computer should be on the same Wi-Fi network.
6. To open an Android emulator, press `a` in the Expo terminal. To open an iOS simulator on macOS, press `i`.

## Main interaction
Tap the square control beside a task to mark it complete or incomplete. The progress count, percentage, and progress bar update automatically. Tap **Reset** to mark all tasks incomplete again.

## Implementation notes
- `App.js` contains the screen, state, task data, event handlers, and styles.
- `flexDirection`, `justifyContent`, `alignItems`, and `flex` are used for Flexbox layouts.
- `Pressable` is used for task completion, reset, and navigation interactions.
- No external UI library is required.

## Internship submission
Push this project to a **public GitHub repository** and submit the repository URL in the UpStartInterns task submission field. Check the repository in a private/incognito browser window to confirm it is publicly accessible.
