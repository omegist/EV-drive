import { Card, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Settings className="w-8 h-8 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground">Manage your account and application preferences.</p>
      </div>

       <Card className="bg-card/50 backdrop-blur-sm h-[60vh]">
        <CardContent className="p-0 h-full flex items-center justify-center">
           <div className="text-center text-muted-foreground">
             <Settings className="mx-auto h-16 w-16" />
             <p className="mt-4 font-headline text-lg">Settings are being configured.</p>
             <p className="text-sm">Your preferences and profile settings will be available here.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
