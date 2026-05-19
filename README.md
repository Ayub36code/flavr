# 🍽️ Flavr — Restaurant Food Ordering App

A production-ready React Native (Expo) mobile app for a single restaurant food ordering and delivery system.

## ✨ Features

- **Splash screen** with smooth fade-in animation
- **Auth screens** — Login, Signup, Guest checkout with full validation
- **Home screen** — Banner, categories, Today's Special, Featured, Popular
- **Menu screen** — Search, category tabs, full item listings
- **Product Details** — Full image, quantity selector, add-to-cart
- **Cart** — Item management, quantity controls, order summary
- **Checkout** — Address input, Mobile Money / Cash on Delivery
- **Order Tracking** — Live status timeline, rider info, auto-advancing demo
- **Profile** — Order history, reorder, saved addresses, logout
- **Dark mode** — Full system dark mode support
- **State persistence** — Cart + auth survive app restarts

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Framework | React Native + Expo SDK 51 |
| Language | TypeScript (strict) |
| Navigation | React Navigation 6 (Stack + Bottom Tabs) |
| State | Zustand + AsyncStorage persistence |
| Styling | NativeWind (Tailwind for RN) |
| Animations | React Native Reanimated 3 |
| Images | expo-image (lazy loading) |
| Gradients | expo-linear-gradient |
| Icons | @expo/vector-icons (Ionicons) |
| Toasts | react-native-toast-message |

## 📁 Project Structure

```
flavr/
├── App.tsx                    # Entry point
├── app.json                   # Expo config
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
└── src/
    ├── types/index.ts         # All TypeScript types
    ├── constants/mockData.ts  # Mock data, colors, restaurant info
    ├── store/
    │   ├── authStore.ts       # Auth (Zustand + persist)
    │   ├── cartStore.ts       # Cart (Zustand + persist)
    │   └── orderStore.ts      # Orders (Zustand + persist)
    ├── services/api.ts        # API layer (Auth, Menu, Order)
    ├── hooks/index.ts         # useMenu, useCategories, useTheme, etc.
    ├── utils/index.ts         # formatPrice, formatDate, etc.
    ├── navigation/
    │   ├── RootNavigator.tsx  # Root stack + auth gate
    │   ├── AuthNavigator.tsx  # Login/Signup stack
    │   └── MainTabNavigator.tsx # Bottom tabs + cart badge
    ├── components/
    │   ├── ui/
    │   │   ├── Button.tsx     # 4 variants, 3 sizes
    │   │   ├── Input.tsx      # With icons, password toggle
    │   │   ├── Badge.tsx      # + Skeleton loaders
    │   │   └── QuantitySelector.tsx
    │   └── cards/
    │       └── FoodCard.tsx   # FeaturedCard + MenuItemCard
    └── screens/
        ├── SplashScreen.tsx
        ├── LoginScreen.tsx
        ├── SignupScreen.tsx
        ├── HomeScreen.tsx
        ├── MenuScreen.tsx
        ├── ProductDetailsScreen.tsx
        ├── CartScreen.tsx
        ├── CheckoutScreen.tsx
        ├── OrderTrackingScreen.tsx
        └── ProfileScreen.tsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- For iOS: Xcode + iOS Simulator
- For Android: Android Studio + emulator

### Install & Run

```bash
# Install dependencies
npm install

# Start the dev server
npx expo start

# Run on iOS
npx expo start --ios

# Run on Android
npx expo start --android

# Run on Web
npx expo start --web
```

### Demo Login
- **Email:** `demo@flavr.app`
- **Password:** `password`
- Or tap **Continue as Guest**

## 🔌 Backend Integration

Replace mock implementations in `src/services/api.ts`:

```ts
// Example: connect to your real API
export const AuthAPI = {
  login: async (email, password) => {
    const res = await fetch('https://your-api.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },
  // ...
};
```

Update the Zustand stores to call these real endpoints instead of the mock data.

## 🎨 Customization

### Brand Colors
Edit `src/constants/mockData.ts` → `COLORS` object.

### Restaurant Info
Edit `src/constants/mockData.ts` → `RESTAURANT` object.

### Menu Items
Edit `src/constants/mockData.ts` → `MENU_ITEMS` array (or replace with API call).

## 📱 Platform Notes

- **iOS**: Safe area, shadow effects, iOS-style haptics
- **Android**: Material elevation, status bar handling
- **Web**: Responsive layout via React Native Web

## 🔐 Environment Variables

Create a `.env` file for your API base URL:

```env
EXPO_PUBLIC_API_URL=https://your-backend.com/api
```

Then in `src/services/api.ts`:
```ts
const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
```

## 📦 Build for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```
