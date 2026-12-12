import { getImageUrl } from "../common/utils";
import { getVideo, type MovieResult } from "../common/api";
import { useState, useRef, useEffect } from "react";
import Modal from "./movie-preview";
import YouTube from "react-youtube";
import type { YouTubeProps } from 'react-youtube';
import type { VideoResponse, VideoResult } from "../common/api";
import { ENDPOINT } from "../common/requests";
type MovieCardProps = {
    data: MovieResult;
}

export default function MovieCard({ data }: MovieCardProps) {
    const { poster_path, title, release_date } = data;
    // console.log(data);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const movieCardRef = useRef<HTMLElement>(null);
    const [videoInfo, setVideoInfo] = useState<VideoResult | null>(null);
    const isClose = (value: boolean) => {
        setIsOpen(value);
    };
    const onMouseEnter = (): void => {
        console.log("mouse enter ")
        setIsOpen(true);
    };
    // const onMouseLeave=():void=>{
    //     console.log("mouse close")
    //     setIsOpen(false);
    // }
    const fetchVideoData = async (movieId: number) => {
        // https://api.themoviedb.org/3/movie/550/videos?api_key=2939deef6219c51aaf098ec5c3e1ae37;
        const videoUrl = `movie/${movieId}/videos`;
        const video = await getVideo<VideoResponse<VideoResult>>(videoUrl);
        const trailer = video?.results.find(
            (item) => item.type === "Trailer" && item.official
        );
        console.log("trailer", trailer)
        setVideoInfo(trailer ?? null);
    }

    const opts: YouTubeProps['opts'] = {
        width: "100%",
        playerVars: {
            // https://developers.google.com/youtube/player_parameters
            autoplay: 1,
        },
    };

    useEffect(() => {
        const { id } = data;
        fetchVideoData(id);
    }, [data])

    useEffect(() => {
        const movieCard = movieCardRef.current;
        if (!movieCard) return
        if (movieCardRef.current) {
            movieCard.addEventListener("mouseenter", onMouseEnter);
            // movieCard.addEventListener("mouseleave",onMouseLeave);
        }
        return () => {
            movieCard?.removeEventListener("mouseenter", onMouseEnter);
            // movieCard?.removeEventListener("mouseleave",onMouseLeave);
        }

    }, [onMouseEnter]);

    console.log("videotrailer", videoInfo ? videoInfo : null)
    return <>
        <section className="shrink-0 w-50 " ref={movieCardRef} >
            <section className="w-full aspect-2/3 rounded-md overflow-hidden" >
                <img src={getImageUrl(poster_path)} className="size-full object-cover hover:scale-105 transition-transform duration-300" />
            </section>
            <h3 className="line-clamp-1 md:line-clamp-2 mt-1">{title}</h3>
            <p className="text-shadow-2xs font-sans text-amber-300 mt-1">{release_date}</p>
        </section>
        <Modal isOpen={isOpen} isClose={isClose} title={title} >
            <YouTube videoId={videoInfo?.key} opts={opts}></YouTube>
        </Modal>
    </>
}