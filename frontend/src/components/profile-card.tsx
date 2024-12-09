import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { User } from "@/hooks/useAuth";
import { NavLink} from "react-router";
import { cn } from "@/lib/utils";
import placeholder from "@/assets/user.png"
import linkedinBG from "@/assets/linkedinBG.svg";

export default function ProfileCard({
  email,
  fullName,
  profilePhotoPath,
  username,
  id,
}: User) {
  return (
    <Card className="w-full md:w-[270px] h-fit">
      <CardHeader className="relative pb-0">
        <div
          className={cn(
            "absolute inset-x-0 top-0",
            "h-[70%] rounded-t-lg"
          )}
          style={{ backgroundImage: `url(${linkedinBG})`, backgroundSize: 'cover' , backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
        />
        <Avatar
          className={cn(
            "w-16 h-16",
            "bg-gray-300 rounded-full border-2 border-white mx-auto mt-6"
          )}
        >
          <AvatarImage src={profilePhotoPath || placeholder} alt="user photo" />
          <AvatarFallback>
            {username.slice(0, 2).toUpperCase() || "UN"}
          </AvatarFallback>
        </Avatar>
      </CardHeader>
      <CardContent className={cn("text-center", "pt-3")}>
        <NavLink
          to={`/profile/${id}`}
          className="font-semibold text-lg cursor-pointer hover:text-linkedinBlue hover:underline"
        >
          {fullName}
        </NavLink>
        <p className={cn("text-sm", "text-gray-600")}>{username}</p>
        <p className={cn("text-sm", "text-gray-600")}>{email}</p>
      </CardContent>
    </Card>
  );
}