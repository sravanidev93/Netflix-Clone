export type MovieResult= {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  title: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  softcore: boolean;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MovieResponse<T> {
  page: number;
  results: T;
  total_pages: number;
  total_results: number;
}
export async function fetchData<T>(endpoint:string){
    const url=new URL(endpoint,import.meta.env.VITE_BASE_API);
    url.searchParams.append("api_key",import.meta.env.VITE_API_KEY);
    const response=await fetch(url);
    return response.json() as Promise<T>;
}