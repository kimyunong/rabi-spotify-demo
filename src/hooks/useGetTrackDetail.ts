import { useQuery } from "@tanstack/react-query";
import { getTrackDetail } from "../apis/trackApi";

const useGetTrackDetail = (id: string) => {
  return useQuery({
    queryKey: ["trackDetail", id],
    queryFn: () => getTrackDetail(id),
    enabled: !!id,
  });
};

export default useGetTrackDetail;
