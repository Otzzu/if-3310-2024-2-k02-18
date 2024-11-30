import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Pencil, ArrowRight } from 'lucide-react'

interface FeedItemProps {
  name: string;
  avatarSrc?: string;
  time: string;
  content: string;
  subtitle?: string;
}

function FeedItem({ name, avatarSrc, time, content, subtitle }: FeedItemProps) {
  return (
    <div className="border-b pb-2 last:border-b-0">
      <div className="flex items-center gap-3 mb-2">
        <Avatar>
          <AvatarImage src={avatarSrc || ""} alt={name} />
          <AvatarFallback>{name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold">{name}</h3>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          <p className="text-sm text-muted-foreground">{time}</p>
        </div>
      </div>
      <p className="text-gray-800 mb-2">{content}</p>
    </div>
  );
}

// dummy
export default function Profile() {
  const profileData = {
    name: "User1",
    email: "user1@gmail.com",
    avatarSrc: "",
    occupation: "Software Developer at Tech Company",
    connections: "500+"
  };

  const feedItems = [
    {
      name: "Tech Company",
      avatarSrc: "",
      time: "2020 - Present • 3 yrs",
      content: "Software Developer",
      subtitle: "Full-time"
    },
    {
      name: "Tech Company",
      avatarSrc: "",
      time: "2020 - Present • 3 yrs",
      content: "Software Developer",
      subtitle: "Full-time"
    },
    {
      name: "Tech Company",
      avatarSrc: "",
      time: "2020 - Present • 3 yrs",
      content: "Software Developer",
      subtitle: "Full-time"
    }
  ];

  const recentPosts = [
    {
      name: "User1",
      avatarSrc: "",
      time: "2 days ago",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
      name: "User1",
      avatarSrc: "",
      time: "2 days ago",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
      name: "User1",
      avatarSrc: "",
      time: "2 days ago",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <Card>
        <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-50 relative">
          <Avatar className="absolute -bottom-12 left-8 w-24 h-24 border-4 border-white">
            <AvatarImage src={profileData.avatarSrc} alt="Profile picture" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Button size="icon" variant="ghost" className="absolute top-4 right-4">
            <Pencil className="h-4 w-4" />
          </Button>
        </div>

        <CardHeader className="pt-16 pb-4">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">{profileData.name}</h2>
            </div>
            <p className="text-muted-foreground">{profileData.occupation}</p>
          </div>
        </CardHeader>

        <CardContent>
          <div>
            <span className="font-medium text-linkedinBlue">{profileData.connections}</span>
            <span className="text-sm text-linkedinBlue"> Connections</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-xl font-semibold">Work History</h3>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="space-y-4">
            {feedItems.map((item, index) => (
              <FeedItem key={index} {...item} />
            ))}
          </div>
          <div className="border-t -mx-6">
            <button className="w-full py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              Show all 4 work experiences <ArrowRight className="inline-block ml-1 h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-xl font-semibold">Skills</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {['JavaScript', 'React', 'Node.js', 'TypeScript', 'UI/UX Design'].map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
          <div className="border-t -mx-6">
            <button className="w-full py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              Show all 12 skills <ArrowRight className="inline-block ml-1 h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-xl font-semibold">Recent Posts</h3>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="space-y-4">
            {recentPosts.map((post, index) => (
              <FeedItem key={index} {...post} />
            ))}
          </div>
          <div className="border-t -mx-6">
            <button className="w-full py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              Show all 15 posts <ArrowRight className="inline-block ml-1 h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
