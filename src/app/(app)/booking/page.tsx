
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CalendarClock } from "lucide-react";
import { useTranslation } from "@/context/translation-context";
import ChargingBattery from "@/components/charging-battery";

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

       <Card className="bg-card/50 backdrop-blur-sm min-h-[60vh]">
        <CardContent className="p-0 h-full flex items-center justify-center">
           <div className="text-center text-muted-foreground max-w-md mx-auto p-4">
             <div className="flex justify-center mb-6">
                <ChargingBattery />
             </div>
             <p className="mt-4 font-headline text-2xl text-foreground">{t('booking_system_under_development')}</p>
             <p className="text-sm mt-2">{t('you_will_be_able_to_book_slots_here')}</p>
              <p className="text-xs mt-4 text-muted-foreground/80">{t('real_world_integration_note')}</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
