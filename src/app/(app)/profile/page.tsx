
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Car, Hash } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { useTranslation } from "@/context/translation-context";

const profileSchema = z.object({
  carName: z.string().min(1, "Car name is required."),
  modelName: z.string().min(1, "Model name is required."),
  numberPlate: z.string().min(1, "Number plate is required."),
});

export default function ProfilePage() {
  const { t } = useTranslation();
  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      carName: "",
      modelName: "",
      numberPlate: "",
    },
  });

  useEffect(() => {
    // Load saved data from local storage on component mount
    const savedCarName = localStorage.getItem("carName") || "My EV";
    const savedModelName = localStorage.getItem("modelName") || "Tesla Model 3";
    const savedNumberPlate = localStorage.getItem("numberPlate") || "ELDRV 01";
    
    form.reset({
      carName: savedCarName,
      modelName: savedModelName,
      numberPlate: savedNumberPlate,
    });
  }, [form]);


  function onSubmit(values: z.infer<typeof profileSchema>) {
    // Save the data to local storage
    localStorage.setItem("carName", values.carName);
    localStorage.setItem("modelName", values.modelName);
    localStorage.setItem("numberPlate", values.numberPlate);
    
    toast({
      title: t('profile_saved'),
      description: t('your_vehicle_details_have_been_updated'),
    });
  }

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <User className="w-8 h-8 text-primary" />
          {t('my_profile')}
        </h1>
        <p className="text-muted-foreground">{t('manage_your_vehicle_and_personal_details')}</p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>{t('vehicle_details')}</CardTitle>
          <CardDescription>{t('keep_your_car_information_up_to_date')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="carName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><Car className="w-4 h-4"/>{t('car_name')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., My Speedy EV" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="modelName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><Car className="w-4 h-4" />{t('vehicle_model')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Tesla Model Y" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="numberPlate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2"><Hash className="w-4 h-4" />{t('number_plate')}</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., EV-12345" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                {t('save_changes')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
