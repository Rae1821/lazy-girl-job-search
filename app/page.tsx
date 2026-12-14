import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react';

const Home = async () => {
  const session = await auth();

  if (session?.user) {
    redirect('/dashboard');
  }

  return (
    <div className="bg-muted flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Welcome to the Lazy Girl Job Tracker
      </h1>

      <Button asChild>
        <Link href="/login">Login</Link>
      </Button>
    </div>
  );
};

export default Home;
