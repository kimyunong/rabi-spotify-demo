import { SimplifiedPlaylist } from "../../models/playlist";
import { useNavigate } from "react-router-dom";
import PlaylistItem from "../../common/components/PlaylistItem";
import { useState } from "react";

interface PlaylistProps {
  playlists: SimplifiedPlaylist[];
}

const MyPlaylists = ({ playlists }: PlaylistProps) => {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleItemClick = (id: string) => {
    setSelectedId(id);
    navigate(`/playlist/${id}`);
  };

  return (
    <div>
      {playlists.map((item) => (
        <PlaylistItem
          key={item.id}
          id={item.id ?? ""}
          name={item.name ?? ""}
          image={item.images?.[0].url ?? ""}
          displayName={item.owner?.display_name ?? ""}
          onClick={handleItemClick}
          selected={selectedId === item.id}
        />
      ))}
    </div>
  );
};

export default MyPlaylists;
