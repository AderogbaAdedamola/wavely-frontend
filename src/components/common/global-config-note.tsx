import { UsersIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

/**
 * Command permissions are server-wide; personal reply settings are account-specific.
 */
export function GlobalConfigNote({ className }: { className?: string }) {
  return (
    <Alert
      className={cn(
        "border-warn/30 bg-warn/8 text-foreground [&>svg]:text-warn",
        className,
      )}
    >
      <UsersIcon />
      <AlertTitle>Shared command access</AlertTitle>
      <AlertDescription className="text-muted-foreground">
        Command access rules apply across the service. Changes here can affect
        commands used by every connected account.
      </AlertDescription>
    </Alert>
  );
}
