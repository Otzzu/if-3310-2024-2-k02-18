import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface FeedComponentProps {
  content: string;
  createdAt: string;
  updatedAt: string;
  userUsername: string;
  userProfile: string;
}

export default function FeedComponent({
  content,
  createdAt,
  updatedAt,
  userUsername,
  userProfile
}: FeedComponentProps) {
  return (
    <div className="border-b pb-4 w-6x1">
      <div className="flex items-center gap-3 mb-2 w-6x1">
        <Avatar className="h-12 w-12">
          <AvatarImage src={userProfile || "/placeholder.svg"} alt={userUsername} />
          <AvatarFallback>{userUsername.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold text-base">{userUsername}</h3>
          <p className="text-sm text-gray-500">Created at: {new Date(createdAt).toLocaleString()}</p>
          <p className="text-sm text-gray-500">Updated at: {new Date(updatedAt).toLocaleString()}</p>
        </div>
      </div>
      <p className="text-gray-800 text-sm">{content}</p>
    </div>
  );
}