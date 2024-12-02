
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import ProfileCard from "@/components/ui/profile-card";

interface FeedItemProps {
  name: string;
  avatarSrc?: string;
  onAccept: () => void;
  onIgnore: () => void;
}

function FeedItem({ name, avatarSrc, onAccept, onIgnore }: FeedItemProps) {
  return (
    <div className="border-b pb-2 last:border-b-0">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-3">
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
            <h3 className="font-semibold text-sm">{name}</h3>
            <p className="text-gray-500 text-xs">
              Junior Year Student at Institut Teknologi Bandung
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onIgnore}
            className="text-gray-600 py-1 px-4 rounded-lg hover:bg-gray-200 transition font-medium"
          >
            Ignore
          </button>
          <button
            onClick={onAccept}
            className="text-linkedinBlue border border-linkedinBlue py-1 px-4 rounded-2xl hover:bg-linkedinBlue hover:text-white transition font-medium"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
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
    profilePhotoPath: "",
    userName: "sssssssssss",
  };

  const handleAccept = (name: string) => {
    console.log(`${name} has been accepted!`);
  };

  const handleIgnore = (name: string) => {
    console.log(`${name} has been ignored!`);
  };

  return (
    <div>
      <div className="p-4 pt-20">
        <div className="mx-auto max-w-6xl flex gap-4">

          <ProfileCard
            fullName={profileDummy.name}
            email={profileDummy.email}
            profilePhotoPath={profileDummy.profilePhotoPath}
            username={profileDummy.userName}
          />
          <div className="flex-1">

            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold">Connection Requests</h2>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userDummy.map((item, index) => (
                    <FeedItem
                      key={index}
                      {...item}
                      onAccept={() => handleAccept(item.name)}
                      onIgnore={() => handleIgnore(item.name)}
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
