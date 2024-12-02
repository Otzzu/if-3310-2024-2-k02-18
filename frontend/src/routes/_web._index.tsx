import { Card, CardContent, CardHeader } from "@/components/ui/card";
import FeedComponent from "@/components/ui/feed-component";
import ProfileCard from "@/components/ui/profile-card";
import Footer from "@/components/ui/footer";


export default function HomePage() {
  // Dummy
  const profileData = {
    name: "User1",
    email: "user1@gmail.com",
    avatarSrc: "/placeholder.svg",
  };

  const feedItems = [
    {
      id: 5,
      content: "Lorem!",
      createdAt: "2023-11-23T14:35:42.123Z",
      updatedAt: "2023-11-23T14:35:42.123Z",
      userId: 2,
      userFullName: "Mesach",
      userUsername: "Otzzu",
      userEmail: "tes@gmail.com",
      userProfile: "",
    },
    {
      id: 6,
      content: "ini contoh",
      createdAt: "2023-11-23T14:35:42.123Z",
      updatedAt: "2023-11-23T14:35:42.123Z",
      userId: 3,
      userFullName: "John Doe",
      userUsername: "johnd",
      userEmail: "john@gmail.com",
      userProfile: "/placeholder.svg",
    },
  ];

  return (
    <div className="p-4">
      <div className="mx-auto max-w-6xl flex gap-5">
        <div>
          <ProfileCard {...profileData} />
          <Footer></Footer>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <Card className="rounded-xl border bg-card text-card-foreground shadow w-[800px]">
            <div className="p-4 flex items-center gap-4 overflow-y-auto">
            <textarea
            
              placeholder="Start a post..."
              className="flex-1 rounded-md border border-gray-300 p-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 overflow-y-auto overflow-hidden disabled:resize-none"
            />

              <button className="text-white bg-blue-600 py-1 px-4 rounded-lg hover:bg-blue-700 transition font-medium" >
                Post
              </button>
            </div>

          </Card>

          <Card className="rounded-xl border bg-card text-card-foreground shadow w-[800px] h-auto">
            <CardHeader>
              <h2 className="text-xl font-semibold">All Feed</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {feedItems.map((feed, index) => (
                  <FeedComponent key={index} {...feed} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
