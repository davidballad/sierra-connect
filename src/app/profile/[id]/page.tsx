import UserProfile from '@/components/user-profile';
import { users, reviews, trips } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function ProfilePage({ params }: { params: { id: string } }) {
  const user = users.find((u) => u.id === params.id);
  
  if (!user) {
    notFound();
  }

  const userReviews = reviews.filter(r => r.id !== user.id); // Mocking reviews about the user
  const userTrips = trips.filter(t => t.driverId === user.id);

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        <UserProfile user={user} reviews={userReviews} trips={userTrips} />
      </div>
    </div>
  );
}
