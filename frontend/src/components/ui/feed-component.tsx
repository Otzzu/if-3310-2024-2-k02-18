import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface FeedComponentProps {
  name: string;
  avatarSrc?: string;
  time: string;
  content: string;
}

export default function FeedComponent({
  name,
  avatarSrc,
  time,
  content,
}: FeedComponentProps) {
  return (
    <div className="border-b pb-4">
      <div className="flex items-center gap-3 mb-2">
        <Avatar>
          <AvatarImage src={avatarSrc || "/placeholder.svg"} alt={name} />
          <AvatarFallback>{name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
      </div>
      <p className="text-gray-800 mb-2">{content}</p>
    </div>
  );
}
