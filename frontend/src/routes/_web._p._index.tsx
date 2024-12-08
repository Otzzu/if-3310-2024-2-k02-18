// import { NavLink } from "react-router-dom";
import { GetFeedsBodyRes } from "@/api";
import FeedComponent from "@/components/feed-component";
import ProfileCard from "@/components/profile-card";
import { client } from "@/lib/client";
import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { AddPostDialog } from "@/components/add-feed-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import placeholder from "@/assets/user.png";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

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
    getNextPageParam: (lastPage, _) => lastPage.body.cursor,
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
        rootMargin: "150px",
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
      {user && <AddPostDialog user={user} open={open} setOpen={setOpen} />}

      <div className="w-full flex flex-col md:flex-row gap-5">
        {user && <ProfileCard {...user} />}

        <div className="flex flex-col w-full gap-4">
          {user && (
            <div className="bg-white flex flex-row gap-4 items-center rounded-lg shadow-md sm:p-8 p-4">
              <Avatar className="h-12 w-12 border">
                <AvatarImage src={user.profilePhotoPath || placeholder} />
                <AvatarFallback>
                  {user.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Button
                onClick={() => setOpen(true)}
                variant="outline"
                className="bg-white w-full flex flex-row items-center justify-start py-6  px-6 text-sm sm:text-base hover:bg-gray-100 rounded-full border border-[#aaaaaa]"
              >
                Start a post
              </Button>
            </div>
          )}

          <div className="w-full flex-1 bg-white py-2 sm:py-4 rounded-lg shadow-md">
            <div className="border-b-2 flex flex-row justify-between items-center py-2 sm:py-4">
              <h2 className="text-xl font-semibold px-4 sm:px-8">All Feed</h2>
            </div>
            <div className="w-full flex flex-col px-4 sm:px-8 gap-4 pb-0">
              {getFeed.isSuccess &&
                getFeed.data &&
                getFeed.data.pages.length > 0 &&
                getFeed.data.pages
                  .map((d) => d.body.data)
                  .flat()
                  .map((feed) => <FeedComponent key={feed.id!} {...feed} />)}
              {getFeed.isSuccess &&
                getFeed.data &&
                getFeed.data.pages.map((d) => d.body.data).flat().length ===
                  0 && (
                  <div className="w-full h-32 text-gray-500 text-lg font-semibold flex justify-center items-center">
                    No post
                  </div>
                )}
              {getFeed.isSuccess &&
                getFeed.data &&
                getFeed.data.pages.map((d) => d.body.data).flat().length >
                  0 && (
                  <div ref={loaderRef} className="text-center p-2 sm:p-4">
                    <span className="text-gray-500">Scroll to load more</span>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
