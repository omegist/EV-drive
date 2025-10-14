import { Card, CardContent } from "@/components/ui/card";
import { CalendarClock } from "lucide-react";

export default function BookingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <CalendarClock className="w-8 h-8 text-primary" />
          Slot Booking
        </h1>
        <p className="text-muted-foreground">Reserve your charging slot in advance.</p>
      </div>

       <Card className="bg-card/50 backdrop-blur-sm h-[60vh]">
        <CardContent className="p-0 h-full flex items-center justify-center">
           <div className="text-center text-muted-foreground">
             <CalendarClock className="mx-auto h-16 w-16" />
             <p className="mt-4 font-headline text-lg">Booking system is under development.</p>
             <p className="text-sm">You will be able to book charging slots here.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
