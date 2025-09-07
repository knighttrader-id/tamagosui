# Tamagosui Frontend

This directory contains the React frontend application for the Tamagosui virtual pet game.

## Overview

The frontend application provides a user interface for interacting with the Tamagosui smart contract on the Sui blockchain. It allows players to adopt pets, feed them, play with them, let them work, put them to sleep, and manage accessories.

## Technology Stack

- **Framework**: React + TypeScript + Vite
- **Blockchain Integration**: Sui dApp Kit
- **State Management**: React Query
- **Routing**: React Router DOM
- **UI Components**: shadcn/ui components built with Tailwind CSS
- **Notifications**: Sonner toast notifications

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── components/            # Shared UI components
│   └── Header.tsx         # Application header with wallet connection
├── constants/             # Contract addresses and constants
│   └── contract.ts        # Contract package ID, module name, and clock ID
├── hooks/                 # Custom hooks for blockchain interactions
│   ├── useMutateAdoptPet.ts
│   ├── useMutateCheckLevel.ts
│   ├── useMutateEquipAccessory.ts
│   ├── useMutateFeedPet.ts
│   ├── useMutateLetPetSleep.ts
│   ├── useMutateMintAccessory.ts
│   ├── useMutatePlayWithPet.ts
│   ├── useMutateUnequipAccessory.ts
│   ├── useMutateWakeUpPet.ts
│   ├── useMutateWorkForCoins.ts
│   ├── useQueryEquippedAccessory.ts
│   ├── useQueryGameBalance.ts
│   ├── useQueryOwnedAccessories.ts
│   └── useQueryOwnedPet.ts
├── lib/                   # Utility functions
│   └── utils.ts           # Helper functions for UI and data processing
├── pages/                 # Page components
│   └── home/              # Home page components
│       ├── AdoptComponent.tsx
│       ├── PetComponent.tsx
│       ├── components/
│       │   ├── ActionButton.tsx
│       │   ├── StatDisplay.tsx
│       │   └── Wardrobe.tsx
│       └── index.tsx
├── providers/             # React context providers
└── types/                 # TypeScript type definitions
```

## Features

### Pet Dashboard
- Displays pet stats (energy, happiness, hunger) with progress bars
- Shows game data (coins, experience, level)
- Provides action buttons for all pet interactions

### Game Actions
1. **Adopt**: Create a new pet with a custom name
2. **Feed**: Spend coins to increase pet hunger and experience
3. **Play**: Spend energy and hunger to increase pet happiness and experience
4. **Work**: Spend energy, happiness, and hunger to earn coins and experience
5. **Sleep/Wake Up**: Put pet to sleep to restore energy or wake it up
6. **Level Up**: Increase pet level when enough experience is accumulated

### Wardrobe System
- Mint new accessories (like cool glasses)
- Equip accessories on pets to change their appearance
- Unequip accessories from pets

### PTB Combo Actions
- Execute multiple actions in a single transaction
- Morning Routine (Wake + Feed + Play)
- Evening Care (Work + Feed + Sleep)
- Full Care (Feed + Play + Work + Level Up Check)
- Level Up Party (Level Up Check)

### Real-time Updates
- Sleep stat changes are simulated in real-time on the frontend
- Button states are dynamically updated based on pet stats and game rules
- Automatic data refetching after successful transactions

## Environment Variables

The application requires the following environment variables in a `.env` file:

- `VITE_PACKAGE_ID` - The package ID of the deployed Tamagosui contract
- `VITE_NETWORK` - The Sui network to connect to (e.g., "testnet")

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file with the required variables:
```
VITE_PACKAGE_ID=0x...
VITE_NETWORK=testnet
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## UI Components

### Main Components
- `HomePage`: Main page that conditionally renders adoption or pet dashboard
- `AdoptComponent`: Pet adoption interface
- `PetComponent`: Main pet dashboard with all interaction options

### Helper Components
- `ActionButton`: Reusable button component for pet actions with loading states
- `StatDisplay`: Progress bar component for visualizing pet stats
- `Wardrobe`: Accessory management component

## Hooks System

The application uses a comprehensive hooks system for interacting with the blockchain:

### Mutation Hooks
- Handle all transaction signing and execution
- Provide loading states and error handling
- Automatically invalidate relevant queries on success

### Query Hooks
- Fetch pet data, game balance, and accessory information
- Handle data normalization from Sui's object format
- Provide efficient caching and refetching strategies

## Utility Functions

- `normalizeSuiPetObject`: Converts Sui object response to application data structure
- `getSuiObjectFields`: Extracts fields from Sui object responses
- `getTimeSinceAdoption`: Calculates time elapsed since pet adoption
- `getSuiExplorerUrl`: Generates URLs for Sui explorer transactions and objects
