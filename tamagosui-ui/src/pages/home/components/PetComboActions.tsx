import { useState } from "react";
import {
  MoonIcon,
  StarIcon,
  Loader2Icon,
  GamepadIcon,
  ZapIcon,
  SunIcon,
  BriefcaseIcon,
  DrumstickIcon,
  HeartIcon
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { useMutatePetComboActions } from "@/hooks/useMutatePetComboActions";

type PetComboActionsProps = {
  petId: string;
};

export function PetComboActions({ petId }: PetComboActionsProps) {
  const [selectedCombo, setSelectedCombo] = useState<string | null>(null);
  const { mutate: executeCombo, isPending } = useMutatePetComboActions();

  const handleMorningRoutine = () => {
    setSelectedCombo("morning");
    executeCombo({
      petId,
      actions: ["wake_up", "feed", "play"]
    });
  };

  const handleEveningCare = () => {
    setSelectedCombo("evening");
    executeCombo({
      petId,
      actions: ["work", "feed", "sleep"]
    });
  };

  const handleLevelUpParty = () => {
    setSelectedCombo("levelup");
    executeCombo({
      petId,
      actions: ["level_up"]
    });
  };

  const handleFullCare = () => {
    setSelectedCombo("fullcare");
    executeCombo({
      petId,
      actions: ["feed", "play", "work", "level_up"]
    });
  };

  return (
    <Card className="w-full shadow-hard border border-primary">
      <CardHeader className="py-2">
        <CardTitle className="text-sm flex items-center gap-1.5">
          <StarIcon className="w-4 h-4" />
          PTB Combo Actions
        </CardTitle>
        <CardDescription className="text-[0.6rem]">
          Execute multiple actions in a single transaction
        </CardDescription>
      </CardHeader>
      <CardContent className="py-2">
        <div className="grid grid-cols-2 gap-2">
          <Button
            size="sm"
            onClick={handleMorningRoutine}
            disabled={isPending}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-xs h-8"
          >
            {selectedCombo === "morning" && isPending ? (
              <Loader2Icon className="mr-1 h-3 w-3 animate-spin" />
            ) : (
              <SunIcon className="mr-1 h-3 w-3" />
            )}
            <div className="flex flex-col items-start">
              <span>Morning</span>
              <span className="text-[0.6rem] opacity-80 flex items-center gap-0.5">
                <ZapIcon className="w-2 h-2" /> <DrumstickIcon className="w-2 h-2" /> <HeartIcon className="w-2 h-2" />
              </span>
            </div>
          </Button>
          
          <Button
            size="sm"
            onClick={handleEveningCare}
            disabled={isPending}
            className="w-full bg-blue-500 hover:bg-blue-600 text-xs h-8"
          >
            {selectedCombo === "evening" && isPending ? (
              <Loader2Icon className="mr-1 h-3 w-3 animate-spin" />
            ) : (
              <MoonIcon className="mr-1 h-3 w-3" />
            )}
            <div className="flex flex-col items-start">
              <span>Evening</span>
              <span className="text-[0.6rem] opacity-80 flex items-center gap-0.5">
                <BriefcaseIcon className="w-2 h-2" /> <DrumstickIcon className="w-2 h-2" /> <ZapIcon className="w-2 h-2" />
              </span>
            </div>
          </Button>
          
          <Button
            size="sm"
            onClick={handleFullCare}
            disabled={isPending}
            className="w-full bg-green-500 hover:bg-green-600 text-xs h-8"
          >
            {selectedCombo === "fullcare" && isPending ? (
              <Loader2Icon className="mr-1 h-3 w-3 animate-spin" />
            ) : (
              <GamepadIcon className="mr-1 h-3 w-3" />
            )}
            <div className="flex flex-col items-start">
              <span>Full Care</span>
              <span className="text-[0.6rem] opacity-80">All Actions</span>
            </div>
          </Button>
          
          <Button
            size="sm"
            onClick={handleLevelUpParty}
            disabled={isPending}
            className="w-full bg-purple-500 hover:bg-purple-600 text-xs h-8"
          >
            {selectedCombo === "levelup" && isPending ? (
              <Loader2Icon className="mr-1 h-3 w-3 animate-spin" />
            ) : (
              <StarIcon className="mr-1 h-3 w-3" />
            )}
            <div className="flex flex-col items-start">
              <span>Level Up</span>
              <span className="text-[0.6rem] opacity-80">Check & Level</span>
            </div>
          </Button>
        </div>
        
        <div className="pt-2 text-[0.6rem] text-muted-foreground text-center">
          <p>Save up to 50% on gas fees!</p>
        </div>
      </CardContent>
    </Card>
  );
}