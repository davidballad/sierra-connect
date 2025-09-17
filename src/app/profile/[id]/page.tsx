"use client";

import UserProfile from '@/components/user-profile';
import { users, reviews, trips } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';

export default function ProfilePage({ params }: { params: { id: string } }) {
  const { user: authUser, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !authUser) {
      router.push('/signin');
    }
  }, [authUser, loading, router]);

  const user = users.find((u) => u.id === params.id);
  
  if (loading) {
    return <div className="container flex items-center justify-center py-12">Loading...</div>;
  }
  
  if (!user) {
    notFound();
  }

  // In a real app, you would fetch these from your backend based on the user ID
  const userReviews = reviews.filter(r => r.id !== user.id); 
  const userTrips = trips.filter(t => t.driverId === user.id);

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        <UserProfile user={user} reviews={userReviews} trips={userTrips} />
      </div>
    </div>
  );
}
