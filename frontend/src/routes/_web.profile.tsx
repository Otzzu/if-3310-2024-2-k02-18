import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import Footer from "@/components/ui/footer"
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
    id: "0",
    username: "PPPPP",
    fullName: "PPPPP",
    work_history: "Experienced in software development with expertise in web and mobile applications.",
    skills: ["JavaScript", "React", "Node.js", "TypeScript", "UI/UX Design"],
    profile_photo: "",
    connection_count: 0,
    relevant_posts: [
      {
        id: 1,
        time: "1 day ago",
        content: "Excited to share my new project launch!",
        name: "PPPPP",
      },
      {
        id: 2,
        time: "3 days ago",
        content: "Had a great time at the conference last week.",
        name: "PPPPP",
      },
    ],
  };

  return (
    <div className="w-[800px] mx-auto space-y-4 mb-5">
      <Card>
        <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-50 relative">
          <Avatar className="absolute -bottom-12 left-8 w-24 h-24 border-4 border-white">
            <AvatarImage src={profileData.profile_photo} alt="Profile picture" />
            <AvatarFallback>{profileData.fullName.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
          </Avatar>
          <Button size="icon" variant="ghost" className="absolute top-4 right-4">
            <Pencil className="h-4 w-4" />
          </Button>
        </div>

        <CardHeader className="pt-16 pb-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">{profileData.fullName}</h2>
            <p className="text-muted-foreground">{profileData.username}</p>
          </div>
        </CardHeader>

        <CardContent>
          <div>
            <span className="font-medium text-linkedinBlue">{profileData.connection_count}</span>
            <span className="text-linkedinBlue"> Connections</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-xl font-semibold">Recent Posts</h3>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="space-y-4">
            {profileData.relevant_posts.map((post) => (
              <FeedItem key={post.id} {...post} />
            ))}
          </div>
          <div className="border-t -mx-6">
            <button className="w-full py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              Show all 15 posts <ArrowRight className="inline-block ml-1 h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-xl font-semibold">Work History</h3>
        </CardHeader>
        <CardContent>
          <p className="text-gray-800">{profileData.work_history}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-xl font-semibold">Skills</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {profileData.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Footer></Footer>

    </div>
  );
}
