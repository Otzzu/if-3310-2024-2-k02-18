import FeedComponent from "@/components/feed-component";
import { client } from "@/lib/client";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import FadeLoader from "react-spinners/FadeLoader";

export default function FeedDetail() {
  const param = useParams();
  const getFeed = useQuery({
    queryKey: ["feed", { id: Number.parseInt(param.feedId!) }],
    queryFn: async () => {
      return await client.feed.getFeed({
        postId: Number.parseInt(param.feedId!),
      });
    },
    enabled: !!param.feedId,
  });
  return (
    <div className="w-full bg-white shadow-md rounded-lg p-6 pb-0">
      {getFeed.isPending && (
        <div className="w-full h-56 flex justify-center items-center bg-white round-md shadow-md">
          <FadeLoader />
        </div>
      )}

      {!getFeed.isPending && getFeed.isSuccess && getFeed.data && (
        <FeedComponent isClickable={false} {...getFeed.data.body} />
      )}
    </div>
  );
}
