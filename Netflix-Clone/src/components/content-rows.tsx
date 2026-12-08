import { useState, useEffect, useRef } from "react";
import { fetchData } from "../common/api";
import type { MovieResponse, MovieResult } from "../common/api";
import { getImageUrl } from "../common/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/16/solid";
import PaginationIndicator from "./pagination-indicator";

type RowProp = {
    endpoint: string;
    title: string;
}

export default function ContentRows({ endpoint, title }: RowProp) {
    const [movieData, setMovieData] = useState<MovieResult[]>([]);
    const [translateX, setTranslateX] = useState(0);
    const [pagesCount, setPagesCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);
    const cardsPerPage = useRef<number>(0);
    const containerRef = useRef<HTMLElement>(null);
    const sliderRef = useRef<HTMLElement>(null);
    const Card_Width = 200;
    const fetchMovieData = async () => {
        const movies = await fetchData<MovieResponse<MovieResult[]>>(endpoint);
        setMovieData(movies.results);
    }
    useEffect(() => {
        fetchMovieData();
    }, [endpoint]);
    console.log(movieData);

    useEffect(() => {
        const calculatePages = () => {
            if (movieData?.length && containerRef.current) {
                cardsPerPage.current = Math.floor(containerRef.current.clientWidth / Card_Width);
                setPagesCount(Math.ceil(movieData.length / cardsPerPage.current));
                setCurrentPage(0);
            }
        }
        window.addEventListener("resize", calculatePages);
        calculatePages();
        return () => {
            window.removeEventListener("resize", calculatePages);
        }

    }, [movieData]);

    const getTranslateX = () => {
        if (sliderRef.current) {
            let translateX = 0;
            translateX = ((cardsPerPage.current * Card_Width) / sliderRef.current.clientWidth) * 100;
            return translateX;
        }
        return 0;

    }

    const maxTranslate = () => {
        if (sliderRef.current?.clientWidth && containerRef.current?.clientWidth) {
            return Math.max(((sliderRef.current.clientWidth - containerRef.current.clientWidth) / sliderRef.current.clientWidth * 100), 0);
        }
        return 0;
    }

    const handleNext = () => {
        setCurrentPage((prev)=>Math.min(prev+1,pagesCount-1));
        setTranslateX((prev) => {
            return Math.min(prev + getTranslateX(), maxTranslate());
        });
    }

    const handlePrev = () => {
        setCurrentPage((prev)=>Math.max(0,prev-1));
        setTranslateX((prev) => {
            return Math.max(prev - getTranslateX(), 0);
        });
    }

    return (
        <section className="m-2">
            <h2 className="font-bold mb-1">{title}</h2>
            <PaginationIndicator pagesCount={pagesCount} currentPage={currentPage} className="mb-4"/>
            <section ref={containerRef} className="relative m-2">
                <button className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-2xl px-4 py-3 font-semibold bg-black/70 text-white hover:bg-black/90 transition disabled:opacity-30 disabled:cursor-not-allowed" disabled={translateX <= 0} onClick={handlePrev}>
                    <ChevronLeftIcon className="size-10 text-white" />
                </button>
                <button className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-2xl px-4 py-3 font-semibold bg-black/70 text-white hover:bg-black/90 transition disabled:opacity-30 disabled:cursor-not-allowed" disabled={translateX >= maxTranslate()} onClick={handleNext}>
                    <ChevronRightIcon className="size-10 text-white" />
                </button>
                <section ref={sliderRef} style={{
                    transform: `translateX(-${translateX}%)`
                }}
                    className="flex gap-4 w-max transition-transform duration-700 "
                >
                    {
                        movieData.map((movie) => {
                            const { id, title, poster_path, release_date } = movie;
                            return <section key={id} className="shrink-0 w-50 ">
                                <section className="w-full aspect-2/3 rounded-md overflow-hidden">
                                    <img src={getImageUrl(poster_path)} className="size-full object-cover hover:scale-105 transition-transform duration-300" />
                                </section>
                                <h3 className="line-clamp-1 md:line-clamp-2 mt-1">{title}</h3>
                                <p className="text-shadow-2xs font-sans text-amber-300 mt-1">{release_date}</p>
                            </section>
                        })
                    }
                </section>
            </section>

        </section>

    )


}


