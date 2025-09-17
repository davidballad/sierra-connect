
"use client";

import VerificationForm from "@/components/verification-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";

export default function VerifyPage() {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="container flex items-center justify-center py-12">Loading...</div>;
    }
    
    return (
        <div className="container py-8">
            <div className="max-w-2xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-3xl font-headline flex items-center gap-2">
                            <ShieldCheck className="w-8 h-8 text-primary" />
                            Account Verification
                        </CardTitle>
                        <CardDescription>
                            To ensure the safety of our community, we require all users to verify their identity.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!user ? (
                            <Alert variant="destructive">
                                <ShieldAlert className="h-4 w-4" />
                                <AlertTitle>Authentication Required</AlertTitle>
                                <AlertDescription>
                                You must be signed in to verify your account.
                                <Button asChild className="mt-4 w-full">
                                    <Link href="/signin">Sign In</Link>
                                </Button>
                                </AlertDescription>
                            </Alert>
                        ) : user.isVerified ? (
                             <Alert className="border-green-500 text-green-700">
                                <ShieldCheck className="h-4 w-4 text-green-500" />
                                <AlertTitle className="text-green-700">You are verified!</AlertTitle>
                                <AlertDescription>
                                    Your account has been successfully verified. You can now offer and book trips.
                                    <Button asChild className="mt-4 w-full" variant="outline">
                                        <Link href="/">Back to Home</Link>
                                    </Button>
                                </AlertDescription>
                            </Alert>
                        ) : (
                            <VerificationForm />
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
