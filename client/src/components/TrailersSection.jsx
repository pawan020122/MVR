
import { useEffect, useState } from 'react'
import { Play } from 'lucide-react'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const TrailersSection = () => {

    const [trailers, setTrailers] = useState([])
    const [selectedTrailer, setSelectedTrailer] = useState(null)
    const [playing, setPlaying] = useState(false)

    useEffect(() => {

        const fetchTrailers = async () => {
            try {
                // Fetch popular movies
                const movieResponse = await fetch(
                    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
                )

                const movieData = await movieResponse.json()

                // Fetch videos for each movie
                const trailerPromises = movieData.results.slice(0, 10).map(
                    async (movie) => {

                        const videoResponse = await fetch(
                            `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`
                        )

                        const videoData = await videoResponse.json()

                        const trailer = videoData.results.find(
                            (video) =>
                                video.site === 'YouTube' &&
                                video.type === 'Trailer'
                        )

                        if (trailer) {
                            return {
                                ...movie,
                                videoKey: trailer.key
                            }
                        }

                        return null
                    }
                )

                const trailerResults = await Promise.all(trailerPromises)

                const validTrailers = trailerResults.filter(Boolean)

                setTrailers(validTrailers)
                setSelectedTrailer(validTrailers[0] || null)

            } catch (error) {
                console.error('Error fetching trailers:', error)
            }
        }

        fetchTrailers()

    }, [])

    if (!selectedTrailer) {
        return <p>Loading trailers...</p>
    }

    return (
        <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-12'>

            <h2 className='text-xl font-semibold mb-6'>
                Trailers
            </h2>

            {/* Main Trailer */}
            <div className='relative max-w-5xl mx-auto aspect-video rounded-lg overflow-hidden'>

                {playing ? (
                    <iframe
                        className='w-full h-full'
                        src={`https://www.youtube.com/embed/${selectedTrailer.videoKey}?autoplay=1`}
                        allow='autoplay; encrypted-media; picture-in-picture'
                        allowFullScreen
                        title={selectedTrailer.title}
                    />
                ) : (
                    <>
                        <img
                            src={`https://image.tmdb.org/t/p/w1280${selectedTrailer.backdrop_path}`}
                            className='w-full h-full object-cover'
                            alt={selectedTrailer.title}
                        />

                        <button
                            onClick={() => setPlaying(true)}
                            className='absolute inset-0 flex items-center justify-center bg-black/30'
                        >
                            <Play
                                size={55}
                                className='text-white border-2 border-white rounded-full p-3'
                                fill='white'
                            />
                        </button>
                    </>
                )}

            </div>

            {/* Trailer Thumbnails */}
            <div className='flex justify-center flex-wrap gap-4 mt-8'>

                {trailers.slice(0, 5).map((trailer) => (

                    <div
                        key={trailer.id}
                        onClick={() => {
                            setSelectedTrailer(trailer)
                            setPlaying(false)
                        }}
                        className={`w-24 sm:w-28 aspect-video rounded-lg overflow-hidden cursor-pointer transition
                        ${selectedTrailer.id === trailer.id
                            ? 'border-2 border-white'
                            : 'opacity-60 hover:opacity-100'
                        }`}
                    >

                        <img
                            src={`https://image.tmdb.org/t/p/w300${trailer.backdrop_path}`}
                            alt={trailer.title}
                            className='w-full h-full object-cover'
                        />

                    </div>

                ))}

            </div>

        </div>
    )
}

export default TrailersSection
