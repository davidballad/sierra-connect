import { ArrowRight, Calendar, Car, Clock, Star, Users } from 'lucide-react';
import Image from 'next/image';
import { format } from 'date-fns';

import { Trip, User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type TripCardProps = {
  trip: Trip;
  driver: User;
};

const InfoPill = ({
  icon: Icon,
  text,
}: {
  icon: React.ElementType;
  text: string;
}) => (
  <div className="flex items-center text-sm text-muted-foreground">
    <Icon className="w-4 h-4 mr-2" />
    <span>{text}</span>
  </div>
);

export default function TripCard({ trip, driver }: TripCardProps) {
  const departureDate = format(new Date(trip.departureTime), 'EEE, MMM d');
  const departureTime = format(new Date(trip.departureTime), 'h:mm a');
  const arrivalTime = format(new Date(trip.arrivalTime), 'h:mm a');

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="p-4 sm:p-6">
        <div className="flex items-center space-x-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={driver.avatarUrl} alt={driver.name} data-ai-hint="person portrait" />
            <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{driver.name}</p>
            <div className="flex items-center text-sm text-muted-foreground">
              <Star className="w-4 h-4 mr-1 text-yellow-400 fill-yellow-400" />
              {driver.rating.toFixed(1)}
              <span className="mx-1">·</span>
              {driver.reviewsCount} reviews
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6 pt-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
          <div className="flex items-center space-x-2 text-lg font-semibold">
            <span>{trip.from}</span>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
            <span>{trip.to}</span>
          </div>
          <Badge variant="secondary" className="mt-2 sm:mt-0 bg-accent/50 text-accent-foreground">
            <Car className="w-4 h-4 mr-2" />
            Comfort
          </Badge>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <InfoPill icon={Calendar} text={departureDate} />
          <InfoPill icon={Clock} text={`${departureTime} - ${arrivalTime}`} />
          <InfoPill icon={Users} text={`${trip.seatsAvailable} seats left`} />
        </div>
      </CardContent>
      <Separator />
      <CardFooter className="p-4 sm:p-6 flex justify-between items-center">
        <div>
          <p className="text-2xl font-bold">${trip.price.toFixed(2)}</p>
          <p className="text-sm text-muted-foreground -mt-1">per seat</p>
        </div>
        <Button size="lg" className="bg-primary hover:bg-primary/90">
          Book Seat
        </Button>
      </CardFooter>
    </Card>
  );
}
