
"use client";

import { useState } from "react";
import { Upload, Camera, CheckCircle } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "./ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { useAuth } from "@/context/auth-context";

export default function VerificationForm() {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 5MB.",
        });
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please upload a photo of your ID.",
      });
      return;
    }
     if (!user) {
      toast({
        variant: "destructive",
        title: "Not authenticated",
        description: "You must be signed in to submit verification.",
      });
      return;
    }


    setIsSubmitting(true);
    // In a real app, you would upload the file to a storage service (like Firebase Storage)
    // and then update the user's status in your database.
    console.log(`Submitting verification for user: ${user.id} with file: ${file.name}`);
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Submission successful!",
      description: "Your document is under review. This usually takes 1-2 business days.",
    });
  };

  if (isSubmitted) {
    return (
        <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertTitle>Verification Pending</AlertTitle>
            <AlertDescription>
                Your ID has been submitted for review. We'll notify you once the process is complete. This can take up to 2 business days.
            </AlertDescription>
        </Alert>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="id-photo">Cédula Photo</Label>
        <p className="text-sm text-muted-foreground">
          Please upload a clear photo of yourself holding your Cédula next to your face.
        </p>
      </div>
      
      <Card className="border-2 border-dashed">
        <CardContent className="p-6 flex flex-col items-center justify-center text-center">
          {previewUrl ? (
            <div className="relative w-full max-w-sm">
              <Image src={previewUrl} alt="ID Preview" width={400} height={250} className="rounded-md object-contain" />
              <Button variant="outline" size="sm" className="mt-4" onClick={() => { setFile(null); setPreviewUrl(null); }}>
                Remove Photo
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Camera className="w-12 h-12" />
              <Label htmlFor="id-photo" className="cursor-pointer text-primary hover:underline">
                Click to upload
                <Input
                  id="id-photo"
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  className="sr-only"
                  onChange={handleFileChange}
                />
              </Label>
              <p className="text-xs">PNG, JPG, or WEBP (Max 5MB)</p>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Button type="submit" size="lg" className="w-full" disabled={!file || isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit for Verification"}
      </Button>
    </form>
  );
}
