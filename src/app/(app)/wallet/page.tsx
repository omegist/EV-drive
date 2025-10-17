
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Wallet, Landmark, Plus, IndianRupee } from "lucide-react";
import { useTranslation } from "@/context/translation-context";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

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
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
        >
            <Card className="bg-card/50 backdrop-blur-sm h-full">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between text-primary">
                        <span>{t('current_balance')}</span>
                        <Landmark />
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-5xl font-bold font-headline">
                        ₹0.00
                    </p>
                    <Button className="w-full mt-6" disabled>
                        <Plus className="mr-2"/> {t('add_money')}
                    </Button>
                     <p className="text-xs mt-4 text-muted-foreground">{t('max_limit_50k')}</p>
                </CardContent>
            </Card>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
        >
            <Card className="bg-card/50 backdrop-blur-sm min-h-[40vh] h-full">
                <CardHeader>
                    <CardTitle>{t('transaction_history')}</CardTitle>
                    <CardDescription>{t('your_recent_transactions')}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 h-full flex items-center justify-center">
                <div className="text-center text-muted-foreground p-8">
                    <IndianRupee className="mx-auto h-16 w-16" />
                    <p className="mt-4 font-headline text-lg">{t('wallet_features_powering_up')}</p>
                    <p className="text-sm">{t('soon_you_will_see_balance')}</p>
                     <p className="text-xs mt-4 text-muted-foreground/80">{t('real_world_integration_note_wallet')}</p>
                </div>
                </CardContent>
            </Card>
        </motion.div>
      </div>
    </div>
  );
}
