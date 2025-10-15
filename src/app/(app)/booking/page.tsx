
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CalendarClock } from "lucide-react";
import { useTranslation } from "@/context/translation-context";

export default function BookingPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <CalendarClock className="w-8 h-8 text-primary" />
          {t('slot_booking')}
        </h1>
        <p className="text-muted-foreground">{t('reserve_your_charging_slot')}</p>
      </div>

       <Card className="bg-card/50 backdrop-blur-sm h-[60vh]">
        <CardContent className="p-0 h-full flex items-center justify-center">
           <div className="text-center text-muted-foreground">
             <CalendarClock className="mx-auto h-16 w-16" />
             <p className="mt-4 font-headline text-lg">{t('booking_system_under_development')}</p>
             <p className="text-sm">{t('you_will_be_able_to_book_slots_here')}</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
