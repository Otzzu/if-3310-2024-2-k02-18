import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { User } from "@/hooks/useAuth";
import placeholder from "@/assets/user.png";

export default function ProfileCard({
  email,
  fullName,
  profilePhotoPath,
  username,
}: User ) {
  return (
    <Card className="w-64 h-fit">
      <CardHeader className="relative pb-0">
        <div className="absolute inset-x-0 top-0 h-[70%] bg-gray-200 rounded-t-lg" />
        <Avatar className="w-16 h-16 bg-gray-300 rounded-full border-2 border-white mx-auto mt-6">
          <AvatarImage src={profilePhotoPath || placeholder} alt="user photo" />
          <AvatarFallback>{username.slice(2).toUpperCase() || "UN"}</AvatarFallback>
        </Avatar>
      </CardHeader>
      <CardContent className="text-center pt-3">
        <h2 className="font-semibold text-lg">{fullName}</h2>
        <p className="text-sm text-gray-600">{username}</p>
        <p className="text-sm text-gray-600">{email}</p>
      </CardContent>
    </Card>
  );
}
