import { useQuery } from "@tanstack/react-query";
import { getArtistDetail } from "../apis/artistApi";

const useGetArtistDetail = (id: string) => {
  return useQuery({
    queryKey: ["artistDetail", id],
    queryFn: () => getArtistDetail(id),
    enabled: !!id,
  });
};

export default useGetArtistDetail;
