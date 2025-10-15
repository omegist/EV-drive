
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Wallet } from "lucide-react";
import { useTranslation } from "@/context/translation-context";

export default function WalletPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Wallet className="w-8 h-8 text-primary" />
          {t('my_wallet')}
        </h1>
        <p className="text-muted-foreground">{t('manage_your_balance')}</p>
      </div>

       <Card className="bg-card/50 backdrop-blur-sm h-[60vh]">
        <CardContent className="p-0 h-full flex items-center justify-center">
           <div className="text-center text-muted-foreground">
             <Wallet className="mx-auto h-16 w-16" />
             <p className="mt-4 font-headline text-lg">{t('wallet_features_powering_up')}</p>
             <p className="text-sm">{t('soon_you_will_see_balance')}</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
