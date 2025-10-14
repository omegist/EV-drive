import { Card, CardContent } from "@/components/ui/card";
import { Wallet } from "lucide-react";

export default function WalletPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Wallet className="w-8 h-8 text-primary" />
          My Wallet
        </h1>
        <p className="text-muted-foreground">Manage your balance, payments, and loyalty points.</p>
      </div>

       <Card className="bg-card/50 backdrop-blur-sm h-[60vh]">
        <CardContent className="p-0 h-full flex items-center justify-center">
           <div className="text-center text-muted-foreground">
             <Wallet className="mx-auto h-16 w-16" />
             <p className="mt-4 font-headline text-lg">Wallet features are powering up.</p>
             <p className="text-sm">Soon you'll see your balance and transactions here.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
