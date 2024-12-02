// import { NavLink } from "react-router-dom";
import { GetFeedsBodyRes } from "@/api";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import FeedComponent from "@/components/feed-component";
import ProfileCard from "@/components/ui/profile-card";
import { client } from "@/lib/client";
import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
const profileData = {
  name: "User1",
  email: "user1@gmail.com",
  avatarSrc: "/placeholder.svg",
};

const feedItems = [
  {
    name: "User2",
    avatarSrc: "/placeholder.svg",
    time: "1h ago",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    name: "User3",
    avatarSrc: "/placeholder.svg",
    time: "3h ago",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];

export default function HomePage() {
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const { user } = useAuth();

  const getFeed = useInfiniteQuery<
    GetFeedsBodyRes,
    Error,
    InfiniteData<GetFeedsBodyRes, number | null>,
    string[],
    number | null
  >({
    queryKey: ["feeds"],
    queryFn: async ({ pageParam }) => {
      return await client.feed.getFeeds({
        limit: 10,
        cursor: pageParam ?? undefined,
      });
    },
    initialPageParam: null,
    getNextPageParam: (lastPage, _) => lastPage.body.nextCursor,
    enabled: !!user,
  });

  useEffect(() => {
    // console.log(getFeed.isLoading, getFeed.isFetchingNextPage);
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (
          entry.isIntersecting &&
          !getFeed.isFetchingNextPage &&
          !getFeed.isLoading
        ) {
          await getFeed.fetchNextPage();
        }
      },
      {
        rootMargin: "100px",
      }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [getFeed.isLoading, getFeed.isFetchingNextPage]);

  return (
    <div className="w-full">
      <div className="w-full flex flex-row gap-5">
        {user && <ProfileCard {...user} />}

        <Card className="w-full flex-1">
          <CardHeader className="border-b-2">
            <h2 className="text-xl font-semibold">All Feed</h2>
          </CardHeader>
          <CardContent className="w-full flex flex-col gap-4 pb-0">
            {getFeed.isSuccess &&
              getFeed.data &&
              getFeed.data.pages
                .map((d) => d.body.data)
                .flat()
                .map((feed, i) => <FeedComponent key={i} {...feed} />)}
            {getFeed.isSuccess &&
              getFeed.data &&
              getFeed.data.pages.map((d) => d.body.data).flat().length > 0 && (
                <div ref={loaderRef} className="text-center p-4">
                  <span className="text-gray-500">Scroll to load more</span>
                </div>
              )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
