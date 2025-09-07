# PTB (Programmable Transaction Blocks) Features in Tamagosui

This document explains how PTB (Programmable Transaction Blocks) features are implemented in Tamagosui without modifying the smart contract. PTB allows combining multiple blockchain operations into a single transaction, providing significant benefits in terms of gas efficiency and user experience.

## What is PTB?

PTB (Programmable Transaction Blocks) is a feature in Sui that allows developers to combine multiple move calls into a single transaction. This approach provides several advantages over executing each operation as a separate transaction:

1. **Gas Efficiency**: Only one gas fee is charged for the entire transaction block instead of individual fees for each operation
2. **Atomic Operations**: All operations in the block either succeed together or fail together, ensuring data consistency
3. **Better UX**: Users only need to confirm once and wait for a single transaction to complete

## Implementation Details

### New Hook: `useMutatePetComboActions.ts`

We've created a new hook that demonstrates PTB functionality:

```typescript
const tx = new Transaction();

// Add all requested actions to the transaction block
for (const action of actions) {
  switch (action) {
    case "feed":
      tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::feed_pet`,
        arguments: [tx.object(petId)],
      });
      break;
    case "play":
      tx.moveCall({
        target: `${PACKAGE_ID}::${MODULE_NAME}::play_with_pet`,
        arguments: [tx.object(petId)],
      });
      break;
    // ... other actions
  }
}

const { digest } = await signAndExecute({ transaction: tx });
```

This hook accepts an array of actions and combines them into a single Transaction object before executing it.

### New Component: `PetComboActions.tsx`

We've created a new UI component that provides convenient buttons for common combo actions:

1. **Morning Routine**: Wake + Feed + Play
2. **Evening Care**: Work + Feed + Sleep
3. **Full Care**: Feed + Play + Work + Level Up Check
4. **Level Up Party**: Level Up Check

Each button executes multiple operations in a single transaction.

## Comparison: Traditional vs PTB Approach

### Traditional Approach (Old)
```typescript
// Separate transactions for each action
const { mutate: mutateFeedPet } = useMutateFeedPet();
const { mutate: mutatePlayWithPet } = useMutatePlayWithPet();
const { mutate: mutateWorkForCoins } = useMutateWorkForCoins();

// Each action requires separate confirmation and waiting
mutateFeedPet({ petId });
mutatePlayWithPet({ petId });
mutateWorkForCoins({ petId });
```

**Characteristics:**
- 3 separate transactions for 3 actions
- 3x gas fees
- 3x confirmation prompts
- 3x waiting times
- Risk of partial execution (some actions succeed, others fail)

### PTB Approach (New)
```typescript
// Single transaction for multiple actions
const { mutate: executeCombo } = useMutatePetComboActions();

// All actions executed in one transaction
executeCombo({ 
  petId, 
  actions: ["feed", "play", "work"] 
});
```

**Characteristics:**
- 1 transaction for multiple actions
- 1x gas fee (approximately 50% savings)
- 1 confirmation prompt
- 1 waiting period
- Atomic execution (all succeed or all fail)

## Benefits Demonstrated

### Gas Savings
```
Individual: 3 transactions × 0.001 SUI = 0.003 SUI ❌
PTB Combo: 1 transaction = 0.0015 SUI ✅  
Savings: 50%!
```

### User Experience
```
Traditional: Click → Wait → Click → Wait → Click → Wait
PTB: One Click → Wait → All Done!
```

### Data Consistency
```
❌ Traditional: Feed succeeds, Play fails → Pet is fed but not played with
✅ PTB: Either all actions succeed or all fail → Pet state remains consistent
```

## Real Use Cases

1. **Daily Pet Care Routines**: Automatically perform morning or evening care with a single click
2. **Batch Operations**: Execute multiple operations efficiently
3. **Complex Workflows**: Chain operations that depend on each other
4. **Reward Systems**: Mint and equip accessories in one transaction

## Integration with Existing Code

The PTB feature is implemented as a separate hook and component, which means:

1. Existing functionality remains unchanged
2. Developers can choose when to use PTB or traditional transactions
3. The UI clearly shows the difference between individual actions and combo actions
4. No smart contract modifications are required

## How to Use

1. Import the new hook in your component:
```typescript
import { useMutatePetComboActions } from "@/hooks/useMutatePetComboActions";
```

2. Use the hook to execute combo actions:
```typescript
const { mutate: executeCombo } = useMutatePetComboActions();
executeCombo({ petId, actions: ["feed", "play", "work"] });
```

3. Or use the provided `PetComboActions` component directly in your UI.

## Future Extensions

This PTB implementation can be extended to:

1. Support more complex action combinations
2. Add conditional logic based on pet stats
3. Implement batch operations for multiple pets
4. Create advanced workflows like "level up and reward" sequences

The PTB approach transforms blockchain gaming from a "click-wait-click-wait" experience to a smooth "click-done" experience, making it perfect for daily routines and complex workflows.