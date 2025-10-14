import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export default function StationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <MapPin className="w-8 h-8 text-primary" />
          Nearby Stations
        </h1>
        <p className="text-muted-foreground">Find the nearest charging stations on your route.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm h-[60vh]">
        <CardContent className="p-0 h-full flex items-center justify-center">
           <div className="text-center text-muted-foreground">
             <MapPin className="mx-auto h-16 w-16" />
             <p className="mt-4 font-headline text-lg">Map integration coming soon...</p>
             <p className="text-sm">You will see nearby charging stations here.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
