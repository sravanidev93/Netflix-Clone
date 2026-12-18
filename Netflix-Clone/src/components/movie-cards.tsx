import { getImageUrl } from "../common/utils";
import { getVideo, type MovieResult } from "../common/api";
import { useState, useRef, useEffect } from "react";
import Modal from "./movie-preview";
import YouTube from "react-youtube";
import type { YouTubeProps } from 'react-youtube';
import type { VideoResponse, VideoResult } from "../common/api";
import type { Position } from "../common/types";

type MovieCardProps = {
    data: MovieResult;
}

export default function MovieCard({ data }: MovieCardProps) {
    const { poster_path, title, release_date } = data;
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const movieCardRef = useRef<HTMLElement>(null);
    const [videoInfo, setVideoInfo] = useState<VideoResult | null>(null);
    const [position,setPosition]=useState<Position |null>(null);

    const isClose = (value: boolean) => {
        console.log("is Close happened ",title);
        setIsOpen(value);
    };
    const onMouseEnter = (): void => {
        console.log("mouse enter happened ",title);
        let calculatedPosition=movieCardRef.current?.getBoundingClientRect();
        let top=calculatedPosition?.top??0-100;
        let left=calculatedPosition?.left??0-100;
        //if left exceeds containers left move>>
        if(left<0){
            left=calculatedPosition?.left??0;
        }
        let rightEdge=left+470;
        //to move the container leftside << to make the right edge come inside container
        if(rightEdge>document.body.clientWidth){
            left=left-(rightEdge-document.body.clientWidth);
        }
        setPosition({top,left});
        setIsOpen(true);
    };
    const fetchVideoData = async (movieId: number) => {
        const videoUrl = `movie/${movieId}/videos`;
        const video = await getVideo<VideoResponse<VideoResult>>(videoUrl);
        const trailer = video?.results.find(
            (item) => item.type === "Trailer" && item.official
        );
        setVideoInfo(trailer ?? null);
    }

    const opts: YouTubeProps['opts'] = {
        width: "100%",
        playerVars: {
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

    return <>
        <section className="shrink-0 w-50 " ref={movieCardRef} key={data?.id??"null"} >
            <section className="w-full aspect-2/3 rounded-md overflow-hidden" >
                <img src={getImageUrl(poster_path)} className="size-full object-cover hover:scale-105 transition-transform duration-300" />
            </section>
            <h3 className="line-clamp-1 md:line-clamp-2 mt-1">{title}</h3>
            <p className="text-shadow-2xs font-sans text-amber-300 mt-1">{release_date}</p>
        </section>
        <section>
            <ul>

            </ul>
        </section>
        <Modal isOpen={isOpen} isClose={isClose} title={title} position={position} >
            <YouTube videoId={videoInfo?.key} opts={opts}></YouTube>
        </Modal>
    </>
}