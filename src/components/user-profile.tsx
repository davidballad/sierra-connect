import Image from 'next/image';
import { ShieldCheck, Star, MapPin, Calendar, Users, Car } from 'lucide-react';
import { User, Review, Trip } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { format } from 'date-fns';
import Link from 'next/link';
import { Button } from './ui/button';

type UserProfileProps = {
  user: User;
  reviews: Review[];
  trips: Trip[];
};

const StarRating = ({ rating, totalStars = 5 }: { rating: number, totalStars?: number }) => (
    <div className="flex items-center">
        {[...Array(totalStars)].map((_, i) => (
            <Star key={i} className={`h-5 w-5 ${i < Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
        ))}
    </div>
);


export default function UserProfile({ user, reviews, trips }: UserProfileProps) {
  return (
    <Card>
      <CardHeader className="bg-muted/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <Avatar className="h-28 w-28 border-4 border-background">
            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="person portrait" />
            <AvatarFallback className="text-4xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
              {user.isVerified && (
                <Badge className="bg-primary hover:bg-primary/90">
                  <ShieldCheck className="w-4 h-4 mr-1" />
                  Verified
                </Badge>
              )}
            </div>
            <div className="flex items-center mt-2 gap-2">
              <StarRating rating={user.rating} />
              <p className="text-muted-foreground ml-2 text-sm">
                {user.rating.toFixed(1)} ({user.reviewsCount} reviews)
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="reviews" className="w-full">
          <TabsList className="grid w-full grid-cols-2 rounded-none border-b">
            <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
            <TabsTrigger value="trips">Listed Trips ({trips.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="reviews" className="p-6">
            <div className="space-y-6">
              {reviews.map(review => {
                  const author = users.find(u => u.id === review.authorId);
                  return (
                    <div key={review.id} className="flex gap-4">
                        <Avatar>
                            <AvatarImage src={author?.avatarUrl} alt={author?.name} data-ai-hint="person portrait" />
                            <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="font-semibold">{author?.name}</p>
                                <span className="text-xs text-muted-foreground">{review.createdAt}</span>
                            </div>
                             <StarRating rating={review.rating} />
                            <p className="text-sm mt-1">{review.content}</p>
                        </div>
                    </div>
                  )
              })}
               {reviews.length === 0 && <p className="text-muted-foreground text-center py-8">No reviews yet.</p>}
            </div>
          </TabsContent>
          <TabsContent value="trips" className="p-6">
             <div className="space-y-4">
                {trips.map(trip => (
                    <Card key={trip.id} className="overflow-hidden">
                        <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 font-semibold">
                                    <p>{trip.from}</p> &rarr; <p>{trip.to}</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                                    <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5"/>{format(new Date(trip.departureTime), "MMM d, yyyy")}</span>
                                    <span className="flex items-center"><Users className="w-4 h-4 mr-1.5"/>{trip.seatsAvailable}/{trip.seatsTotal} seats</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <p className="text-xl font-bold">${trip.price.toFixed(2)}</p>
                                <Button variant="outline" size="sm">View</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {trips.length === 0 && <p className="text-muted-foreground text-center py-8">No trips listed yet.</p>}
             </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
