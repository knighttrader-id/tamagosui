import {
  useCurrentAccount,
  useSuiClient,
  useSignAndExecuteTransaction,
} from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { queryKeyOwnedPet } from "./useQueryOwnedPet";
import { CLOCK_ID, MODULE_NAME, PACKAGE_ID } from "@/constants/contract";

const mutateKeyPetComboActions = ["mutate", "pet-combo-actions"];

type UseMutatePetComboActionsParams = {
  petId: string;
  actions: ("feed" | "play" | "work" | "level_up" | "sleep" | "wake_up")[];
  sleepDuration?: number; // For sleep action, specify duration in milliseconds
};

export function useMutatePetComboActions() {
  const currentAccount = useCurrentAccount();
  const { mutateAsync: signAndExecute } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: mutateKeyPetComboActions,
    mutationFn: async ({ petId, actions }: UseMutatePetComboActionsParams) => {
      if (!currentAccount) throw new Error("No connected account");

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
          case "work":
            tx.moveCall({
              target: `${PACKAGE_ID}::${MODULE_NAME}::work_for_coins`,
              arguments: [tx.object(petId)],
            });
            break;
          case "level_up":
            tx.moveCall({
              target: `${PACKAGE_ID}::${MODULE_NAME}::check_and_level_up`,
              arguments: [tx.object(petId)],
            });
            break;
          case "sleep":
            tx.moveCall({
              target: `${PACKAGE_ID}::${MODULE_NAME}::let_pet_sleep`,
              arguments: [tx.object(petId), tx.object(CLOCK_ID)],
            });
            break;
          case "wake_up":
            tx.moveCall({
              target: `${PACKAGE_ID}::${MODULE_NAME}::wake_up_pet`,
              arguments: [tx.object(petId), tx.object(CLOCK_ID)],
            });
            break;
        }
      }

      const { digest } = await signAndExecute({ transaction: tx });
      const response = await suiClient.waitForTransaction({
        digest,
        options: { showEffects: true, showEvents: true },
      });

      if (response?.effects?.status.status === "failure")
        throw new Error(response.effects.status.error);

      return response;
    },
    onSuccess: (response) => {
      toast.success(
        `Combo actions executed successfully! Tx: ${response.digest}`
      );
      queryClient.invalidateQueries({ queryKey: queryKeyOwnedPet() });
    },
    onError: (error) => {
      console.error("Error executing combo actions:", error);
      toast.error(`Error executing combo actions: ${error.message}`);
    },
  });
}