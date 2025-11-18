# Invoice App

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Android device with [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) installed (for Android development)

## Project Initialization

### Step 1: Create Project with Expo CLI

If you're starting a new project, create it using Expo CLI:

```bash
npx create-expo-app invoice-app --template
```

Navigate to the project directory:

```bash
cd invoice-app
```

### Step 2: Install Dependencies

Install all project dependencies:

```bash
npm install
```

### Step 3: Start the Development Server

Start the Expo development server:

```bash
npm start
```

This will display a QR code in your terminal

### Step 4: Install Expo Go on Your Android Device

1. Open the **Google Play Store** on your Android device
2. Search for **"Expo Go"**
3. Install the [Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) app
4. Make sure your device and computer are on the same Wi-Fi network

### Step 5: Scan the QR Code

## Getting Started

Once you've completed the initialization steps:

1. The app will automatically reload when you make changes to the code
2. You can shake your device to open the developer menu
3. Press `r` in the terminal to reload the app
4. Press `m` to toggle the developer menu

## Running the App

### Android

```bash
npm start
# Then scan the QR code with Expo Go on your Android device
```

Or directly open on Android:

```bash
npm run android
```

## Project Structure

```
invoice-app/
├── app/                    # Main application screens
│   ├── _layout.tsx        # Root layout configuration
│   ├── login.tsx          # Login screen
│   ├── register.tsx       # Registration screen
│   └── dashboard.tsx      # Dashboard screen
├── components/            # Reusable components
│   ├── Button.tsx         # Button component
│   └── ui/                # UI components
├── constants/             # Constants and configuration
│   └── theme.ts           # Theme configuration (colors, typography, etc.)
├── hooks/                 # Custom React hooks
├── styles/                # Style files
│   └── authStyles.ts      # Authentication screen styles
└── package.json           # Project dependencies
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start the app on Android emulator/device
- `npm run reset-project` - Reset the project to a blank state
