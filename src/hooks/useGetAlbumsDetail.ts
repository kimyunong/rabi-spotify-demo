import { useQuery } from "@tanstack/react-query";
import { getAlbumsDetail } from "../apis/albumApi";

const useGetAlbumsDetail = (id: string) => {
  return useQuery({
    queryKey: ["albumDetail", id],
    queryFn: () => getAlbumsDetail(id),
    enabled: !!id,
  });
};

export default useGetAlbumsDetail;
