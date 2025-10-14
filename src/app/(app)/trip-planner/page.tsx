
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CarFront, Zap, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { aiTripPlanner, type AiTripPlannerOutput } from "@/ai/flows/ai-trip-planner";
import { toast } from "@/hooks/use-toast";

const formSchema = z.object({
  start: z.string().min(2, { message: "Start location is required." }),
  destination: z.string().min(2, { message: "Destination is required." }),
  vehicleModel: z.string().min(1, { message: "Please select a vehicle model." }),
});

export default function TripPlannerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [tripPlan, setTripPlan] = useState<AiTripPlannerOutput | null>(null);

  const startInputRef = useRef<HTMLInputElement>(null);
  const destinationInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      start: "",
      destination: "",
      // This would be fetched from the user's profile
      vehicleModel: "Tesla Model 3",
    },
  });

  useEffect(() => {
    const initAutocomplete = () => {
      if (window.google && startInputRef.current && destinationInputRef.current) {
        const options = {
            types: ['(cities)'],
            componentRestrictions: { country: "us" }
        };

        const startAutocomplete = new window.google.maps.places.Autocomplete(startInputRef.current, options);
        startAutocomplete.addListener('place_changed', () => {
          const place = startAutocomplete.getPlace();
          form.setValue("start", place.formatted_address || place.name || "");
        });

        const destinationAutocomplete = new window.google.maps.places.Autocomplete(destinationInputRef.current, options);
        destinationAutocomplete.addListener('place_changed', () => {
          const place = destinationAutocomplete.getPlace();
          form.setValue("destination", place.formatted_address || place.name || "");
        });
      }
    };

     if (window.google) {
      initAutocomplete();
    } else {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initAutocomplete;
      document.head.appendChild(script);
    }
  }, [form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTripPlan(null);
    try {
      const result = await aiTripPlanner(values);
      setTripPlan(result);
    } catch (error) {
      console.error("Error planning trip:", error);
      toast({
        title: "Error",
        description: "Failed to generate a trip plan. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <CarFront className="w-8 h-8 text-primary" />
          AI Trip Planner
        </h1>
        <p className="text-muted-foreground">Let our AI find the most efficient route for your journey.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Plan Your Next Adventure</CardTitle>
            <CardDescription>Enter your trip details below.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="start"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Starting Point</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Los Angeles, CA" {...field} ref={startInputRef} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destination</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., San Francisco, CA" {...field} ref={destinationInputRef} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="vehicleModel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vehicle Model</FormLabel>
                       <FormControl>
                        <Input {...field} readOnly className="bg-muted/50"/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                  Generate Plan
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="flex items-center justify-center">
            {isLoading && (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4">
                     <Loader2 className="mx-auto h-16 w-16 text-primary animate-spin" />
                     <p className="text-muted-foreground font-headline text-lg">Calculating optimal route...</p>
                 </motion.div>
            )}
            {tripPlan && !isLoading && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
                     <Card className="bg-card/50 backdrop-blur-sm border-primary/30 w-full">
                        <CardHeader>
                            <CardTitle className="font-headline text-primary">Your Optimized Trip Plan</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h3 className="font-semibold text-lg">Route & Charging Stops:</h3>
                                <p className="text-muted-foreground">{tripPlan.routeMap}</p>
                            </div>
                             <div>
                                <h3 className="font-semibold text-lg">Estimated Cost:</h3>
                                <p className="text-muted-foreground">${tripPlan.estimatedCost.toFixed(2)}</p>
                            </div>
                             <div>
                                <h3 className="font-semibold text-lg">Best Charging Times:</h3>
                                <p className="text-muted-foreground">{tripPlan.bestChargingTimes}</p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            )}
            {!isLoading && !tripPlan && (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4 text-muted-foreground">
                    <CarFront className="mx-auto h-16 w-16" />
                    <p>Your trip plan will appear here.</p>
                </motion.div>
            )}
        </div>

      </div>
    </div>
  );
}
