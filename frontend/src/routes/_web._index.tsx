// import { NavLink } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import FeedComponent from "@/components/ui/feed-component";
import ProfileCard from "@/components/ui/profile-card";

export default function HomePage() {
  // Dummy 
  const profileData = {
    name: "User1",
    email: "user1@gmail.com",
    avatarSrc: "/placeholder.svg"
  };

  const feedItems = [
    {
      name: "User2",
      avatarSrc: "/placeholder.svg",
      time: "1h ago",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    },
    {
      name: "User3",
      avatarSrc: "/placeholder.svg",
      time: "3h ago",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
    }
  ];

  return (
    <div>
      <div className="p-4">
        <div className="mx-auto max-w-6xl flex gap-4">
          <ProfileCard {...profileData} />
    
          <div className="flex-1">
            <Card>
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

      {/* <NavLink to="/profile">Profile</NavLink>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/register">Register</NavLink> */}
    </div>
  );
}
