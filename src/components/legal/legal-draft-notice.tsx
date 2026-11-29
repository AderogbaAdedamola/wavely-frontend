import Link from "next/link";
import { TriangleAlertIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function LegalDraftNotice() {
  return (
    <Alert className="border-warn/30 bg-warn/8 text-foreground [&>svg]:text-warn">
      <TriangleAlertIcon />
      <AlertTitle>Draft document — review before launch</AlertTitle>
      <AlertDescription className="text-muted-foreground">
        This plain-language draft is provided for product review, not legal
        advice. Have qualified counsel review it, fill in the service owner and
        contact details, and publish the approved version before accepting
        registrations. Questions?{" "}
        <Link href="/welcome" className="font-medium text-foreground">
          Return to Wavely
        </Link>
        .
      </AlertDescription>
    </Alert>
  );
}
