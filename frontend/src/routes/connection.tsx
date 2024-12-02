import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface FeedItemProps {
  name: string;
  avatarSrc?: string;
  onMessage: () => void;
}

function FeedItem({ name, avatarSrc, onMessage }: FeedItemProps) {
  return (
    <div className="border-b pb-2 last:border-b-0">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={avatarSrc || ""} alt={name} />
            <AvatarFallback>
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-sm">{name}</h3>
          </div>
        </div>
        <div>
          <button
            onClick={onMessage}
            className="text-linkedinBlue border border-linkedinBlue py-1 px-4 rounded-2xl hover:bg-linkedinBlue hover:text-white transition font-medium"
          >
            Message
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  // Dummy
  const userDummy = [
    { name: "User1", avatarSrc: "" },
    { name: "User2", avatarSrc: "" },
    { name: "User3", avatarSrc: "" },
    { name: "User4", avatarSrc: "" },
  ];

  const handleMessage = (name: string) => {
    console.log(`Starting a message with ${name}!`);
  };

  return (
    <div>
      <div className="p-4 pt-20">
        <div className="mx-auto max-w-6xl flex gap-4">
          <div className="flex-1">
            <Card>
              <CardHeader>
                <div className="">
                  <span className="text-xl font-semibold">500</span>
                  <span className="text-xl font-semibold">  Connections</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userDummy.map((item, index) => (
                    <FeedItem
                      key={index}
                      {...item}
                      onMessage={() => handleMessage(item.name)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
