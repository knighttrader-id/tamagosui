# Tamagosui Smart Contract

This directory contains the Move smart contract code for the Tamagosui virtual pet game on the Sui blockchain.

## Overview

The Tamagosui contract implements a virtual pet simulation game where players can adopt pets and interact with them through various actions. The contract handles all game logic on-chain, including pet stats management, accessory system, and leveling mechanics.

This contract is designed to work with PTB (Programmable Transaction Blocks) features in the frontend application, allowing multiple actions to be executed in a single transaction without requiring any modifications to the smart contract code.

## Modules

### `tamagosui.move`

The main module containing all game logic:

- **Data Structures**:
  - `Pet`: Main pet object with stats (energy, happiness, hunger) and game data (coins, experience, level)
  - `PetAccessory`: Accessory objects that can be equipped to pets
  - `GameBalance`: Configuration struct that defines game parameters

- **Core Functions**:
  - `adopt_pet`: Allows users to adopt a new pet
  - `feed_pet`: Increases pet hunger and experience, costs coins
  - `play_with_pet`: Increases pet happiness and experience, decreases energy and hunger
  - `work_for_coins`: Earns coins and experience, decreases energy, happiness, and hunger
  - `let_pet_sleep`: Puts pet to sleep to restore energy over time
  - `wake_up_pet`: Wakes up pet and calculates stat changes during sleep
  - `check_and_level_up`: Levels up pet when enough experience is accumulated
  - `mint_accessory`: Creates new accessories for pets
  - `equip_accessory`: Equips an accessory on a pet
  - `unequip_accessory`: Removes an accessory from a pet

- **Helper Functions**:
  - `update_pet_image`: Updates pet's image URL based on level and equipped accessories
  - `is_sleeping`: Checks if a pet is currently sleeping
  - Various getter functions for pet stats and data

## Game Mechanics

### Pet Stats
- **Energy**: Required for playing and working, restored during sleep
- **Happiness**: Increased by playing, decreased by working and sleeping
- **Hunger**: Increased by feeding, decreased by playing and working

### Actions
1. **Feeding**: Costs coins but increases hunger and experience
2. **Playing**: Requires energy and hunger, increases happiness and experience
3. **Working**: Requires energy, happiness, and hunger, earns coins and experience
4. **Sleeping**: Restores energy over time but decreases happiness and hunger

### Leveling
Pets level up when they have enough experience points. Each level requires an amount of experience equal to the current level multiplied by a constant value.

### Accessories
Pets can equip accessories that change their appearance. Accessories are separate NFTs that can be transferred between users.

## Dynamic Fields

The contract uses Sui's dynamic fields to:
- Track equipped accessories on pets
- Store sleep start timestamps for calculating energy restoration

## Events

The contract emits events for tracking:
- Pet adoption
- All pet actions (feed, play, work, sleep, wake up, level up, equip, unequip)

## Building and Deployment

To build the contract:
```bash
sui move build
```

To test the contract:
```bash
sui move test
```

To deploy the contract:
```bash
sui client publish --gas-budget 1000000000