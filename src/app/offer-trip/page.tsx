import OfferTripForm from '@/components/offer-trip-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function OfferTripPage() {
  return (
    <div className="container py-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-headline">Offer a Trip</CardTitle>
            <CardDescription>
              Fill out the details below to publish your trip and start getting passengers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OfferTripForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
