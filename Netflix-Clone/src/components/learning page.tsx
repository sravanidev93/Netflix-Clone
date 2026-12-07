
import { useState, useEffect, useRef } from "react";

import { fetchData } from "../common/api";
import type { MovieResponse, MovieResult } from "../common/api";

import { getImageUrl } from "../common/utils";

type RowProp = {
    endpoint: string;
    title: string;
};

export default function ContentRows({ endpoint, title }: RowProp) {

    // 1. Store movie API data
    const [movieData, setMovieData] = useState<MovieResult[]>([]);

    // 2. Store the current slider position
    const [translateX, setTranslateX] = useState(0);

    // 3. Store the maximum distance the slider can move
    const [maxTranslate, setMaxTranslate] = useState(0);

    // 4. Reference to the visible slider container
    const viewportRef = useRef<HTMLDivElement>(null);

    // 5. Reference to the moving slider
    const sliderRef = useRef<HTMLDivElement>(null);


    // 6. Fetch movie data
    useEffect(() => {

        async function fetchMovieData() {

            try {
                const response = await fetchData<
                    MovieResponse<MovieResult[]>
                >(endpoint);

                setMovieData(response.results);

                // Reset slider position when endpoint changes
                setTranslateX(0);

            } catch (error) {
                console.error("Error fetching movies:", error);
            }
        }

        fetchMovieData();

    }, [endpoint]);


    // 7. Calculate available slider movement
    useEffect(() => {

        function updateSliderDimensions() {

            const viewport = viewportRef.current;
            const slider = sliderRef.current;

            if (!viewport || !slider) return;

            const maxMovement =
                slider.scrollWidth - viewport.clientWidth;

            const safeMaxMovement = Math.max(0, maxMovement);

            setMaxTranslate(safeMaxMovement);

            // Keep the slider within its new boundaries
            setTranslateX(current =>
                Math.min(current, safeMaxMovement)
            );
        }

        updateSliderDimensions();

        window.addEventListener("resize", updateSliderDimensions);

        return () => {
            window.removeEventListener(
                "resize",
                updateSliderDimensions
            );
        };

    }, [movieData]);


    // 8. Next button function
    function onNextClick() {

        const viewport = viewportRef.current;
        const slider = sliderRef.current;

        if (viewport && slider) {

            const maxMovement =
                Math.max(
                    0,
                    slider.scrollWidth - viewport.clientWidth
                );

            setTranslateX(current => {
                return Math.min(
                    current + viewport.clientWidth,
                    maxMovement
                );
            });
        }
    }


    // 9. Previous button function
    function onPrevClick() {

        const viewport = viewportRef.current;

        if (viewport) {

            setTranslateX(current => {
                return Math.max(
                    0,
                    current - viewport.clientWidth
                );
            });
        }
    }
    // 10. Render UI
    return (
        <section className="m-2">
            <h2 className="font-bold mb-3 text-xl">
                {title}
            </h2>
            {/* Visible slider container */}
            <div
                ref={viewportRef}
                className="relative overflow-hidden"
            >
                {/* Previous button */}
                <button
                    onClick={onPrevClick}
                    disabled={translateX <= 0}
                    className="absolute left-0 top-0 z-10 h-full
                    bg-black/60 px-3 text-white
                    disabled:opacity-30"
                >
                    Prev
                </button>
                {/* Next button */}
                <button
                    onClick={onNextClick}
                    disabled={translateX >= maxTranslate}
                    className="absolute right-0 top-0 z-10 h-full
                    bg-black/60 px-3 text-white
                    disabled:opacity-30"
                >
                    Next
                </button>
                {/* Moving slider */}
                <div
                    ref={sliderRef}
                    style={{
                        transform: `translateX(-${translateX}px)`
                    }}
                    className="flex w-max gap-4
                    transition-transform duration-700 ease-linear"
                >
                    {movieData.map((movie) => {
                        const {
                            id,
                            title,
                            poster_path,
                            release_date
                        } = movie;
                        return (
                            <section
                                key={id}
                                className="flex-none w-[200px] overflow-hidden"
                            >
                                {/* Movie poster */}
                                <div className="aspect-[2/3] overflow-hidden rounded-md">
                                    <img
                                        src={getImageUrl(poster_path)}
                                        alt={title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {/* Movie title */}
                                <h3 className="font-semibold mt-2 line-clamp-2">
                                    {title}
                                </h3>
                                {/* Release date */}
                                <p className="text-amber-300 text-sm mt-1">
                                    {release_date}
                                </p>
                            </section>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
