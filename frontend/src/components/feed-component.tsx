import { GetFeedsBodyRes } from "@/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import placeholder from "@/assets/user.png";
import { formatDateTime, cn } from "@/lib/utils";

export default function FeedComponent({
  userFullName,
  userUsername,
  userProfile,
  content,
  updatedAt,
  createdAt,
}: GetFeedsBodyRes["body"]["data"][0]) {
  return (
    <div className={cn("border-b-2", "py-4", "w-full")}>
      <div className={cn("flex items-center", "gap-3", "mb-2")}>
        <Avatar>
          <AvatarImage src={userProfile || placeholder} alt="foto-profile" />
          <AvatarFallback>
            {userUsername?.slice(2).toUpperCase() || "UN"}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className={cn("font-semibold")}>{userFullName}</h3>
          <p className={cn("text-sm", "text-gray-500")}>
            {!updatedAt ? formatDateTime(createdAt!) : formatDateTime(updatedAt)}
          </p>
        </div>
      </div>
      <p className={cn("text-gray-800", "mb-2")}>{content}</p>
    </div>
  );
}
