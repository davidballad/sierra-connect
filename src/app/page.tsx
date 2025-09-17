
"use client";

import { useState } from 'react';
import { format } from 'date-fns';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  MapPin,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { trips, users } from '@/lib/data';
import TripCard from '@/components/trip-card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

export default function Home() {
  const availableTrips = trips.slice(0, 6);
  const [date, setDate] = useState<Date | undefined>();

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            Find your next ride in the Sierra
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Reliable, safe, and affordable inter-city travel.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-4 sm:p-6">
            <form className="grid sm:grid-cols-2 gap-4 items-end">
              <div className="grid grid-cols-[1fr,auto,1fr] items-center gap-2">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="From"
                    defaultValue="Cuenca"
                    className="pl-10"
                  />
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input type="text" placeholder="To" defaultValue="Quito" className="pl-10" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={'outline'}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>

                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="Seats"
                    defaultValue="1"
                    min="1"
                    className="pl-10"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full sm:col-span-2">
                Search Trips
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight font-headline mb-6">
            Popular upcoming trips
          </h2>
          <div className="grid gap-6">
            {availableTrips.map((trip) => {
              const driver = users.find((u) => u.id === trip.driverId);
              if (!driver) return null;
              return <TripCard key={trip.id} trip={trip} driver={driver} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
