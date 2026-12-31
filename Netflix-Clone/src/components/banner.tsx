import YouTube from "react-youtube";
import type { YouTubeProps } from "react-youtube";
import {
  fetchData,
  type MovieResponse,
  type MovieResult,
  type VideoResponse,
  type VideoResult,
} from "../common/api";
import { getVideo } from "../common/api";
import { useEffect, useState } from "react";
import { ENDPOINT } from "../common/requests";
import { getImageUrl } from "../common/utils";

export default function Banner() {
  const [randomMovie, setRandomMovie] = useState<MovieResult | null>(null);
  const [randomVideo, setRandomVideo] = useState<VideoResult | null>(null);

  const fetchVideoData = async (movieId: number) => {
    const videoUrl = `movie/${movieId}/videos`;
    const video = await getVideo<VideoResponse<VideoResult>>(videoUrl);
    const trailer = video?.results.find(
      (item) => item.type === "Trailer" && item.official,
    );
    setRandomVideo(trailer ?? null);
  };

  const getPopularMovies = async () => {
    const movies = await fetchData<MovieResponse<MovieResult[]>>(
      ENDPOINT.MOVIES_POPULAR,
    );
    return movies.results;
  };

  const getRandomIndex = (last: number) => {
    return Math.floor(Math.random() * (last - 1));
  };

  const getFilteredMovies = async () => {
    const movies = await getPopularMovies();
    return movies.filter((movie: MovieResult) => movie.backdrop_path);
  };
  const getRandomMovie = async () => {
    const filteredMovies = await getFilteredMovies();
    const randomIndex = getRandomIndex(filteredMovies.length);
    const randomMovie = filteredMovies[randomIndex];
    setRandomMovie(randomMovie);
    fetchVideoData(randomMovie.id);
  };

  const options: YouTubeProps["opts"] = {
    width: "100%",
    playerVars: {
      autoplay: 1,
        playsinline: 1,
        controls:0
    },
  };

  useEffect(() => {
    getRandomMovie();
  }, []);

  return (
    <>
      {randomMovie && (
        <article className=" relative w-full h-[600px] aspect-video ">
          <img
            src={getImageUrl(randomMovie.backdrop_path)}
            className="size-full object-cover "
          />
        </article>
      )}
    </>
  );
}
