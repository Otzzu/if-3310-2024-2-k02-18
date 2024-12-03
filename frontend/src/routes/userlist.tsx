import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import ProfileCard from "@/components/profile-card";

interface FeedItemProps {
  name: string;
  avatarSrc?: string;
}

function FeedItem({ name, avatarSrc }: FeedItemProps) {
  return (
    <div className="border-b pb-2 last:border-b-0">
      <div className="flex items-center gap-3 mb-2">
        <Avatar>
          <AvatarImage src={avatarSrc || "/placeholder.svg"} alt={name} />
          <AvatarFallback>
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold">{name}</h3>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");

  // Dummy
  const userDummy = [
    { name: "User1", avatarSrc: "/placeholder.svg" },
    { name: "User2", avatarSrc: "/placeholder.svg" },
    { name: "User3", avatarSrc: "/placeholder.svg" },
    { name: "User4", avatarSrc: "/placeholder.svg" },
  ];

  const profileDummy = {
    name: "User1",
    email: "user1@gmail.com",
    avatarSrc: "/placeholder.svg",
  };

  const filteredUserDummy = userDummy.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="p-4 pt-20">
        <div className="mx-auto max-w-6xl flex gap-4">
          <ProfileCard
            name={profileDummy.name}
            email={profileDummy.email}
            avatarSrc={profileDummy.avatarSrc}
          />
          <div className="flex-1">
            <div className="pb-4 relative">
              <input
                type="text"
                placeholder="Search for user..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border rounded-lg p-2 pl-10 pr-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">Users</h2>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUserDummy.map((item, index) => (
                    <FeedItem key={index} {...item} />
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
