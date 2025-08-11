import { useInfiniteQuery } from "@tanstack/react-query";
import { SEARCH_TYPE, SearchRequestParams } from "../models/search";
import useClientCredentialToken from "./useClientCredentialToken";
import { searchItemsByKeyword } from "../apis/searchApi";

const useHomePageSearchItems = () => {
  const clientCredentialToken = useClientCredentialToken();

  const fixedParams: SearchRequestParams = {
    q: "k-pop",
    type: [SEARCH_TYPE.Track, SEARCH_TYPE.Album, SEARCH_TYPE.Artist],
    limit: 40,
  };

  return useInfiniteQuery({
    queryKey: ["HomeSearch", fixedParams.q],
    queryFn: ({ pageParam = 0 }) => {
      if (!clientCredentialToken) {
        throw new Error("no token");
      }
      return searchItemsByKeyword(clientCredentialToken, {
        ...fixedParams,
        offset: pageParam,
      });
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextPageUrl =
        lastPage.tracks?.next ||
        lastPage.albums?.next ||
        lastPage.artists?.next;
      if (nextPageUrl) {
        const offset = new URL(nextPageUrl).searchParams.get("offset");
        return offset ? parseInt(offset) : undefined;
      }
      return undefined;
    },
    enabled: !!clientCredentialToken,
  });
};

export default useHomePageSearchItems;
