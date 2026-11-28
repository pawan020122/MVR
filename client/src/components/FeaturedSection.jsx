
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import BlurCircle from './BlurCircle'
import MovieCard from './MovieCard'
import TrailersSection from './TrailersSection'

const FeaturedSection = () => {

    const navigate = useNavigate()

    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

        const fetchMovies = async () => {
            try {
                const apiKey = import.meta.env.VITE_TMDB_API_KEY

                const [movieResponse, genreResponse] = await Promise.all([

                    fetch(
                        `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`
                    ),

                    fetch(
                        `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`
                    )

                ])

                if (!movieResponse.ok || !genreResponse.ok) {
                    throw new Error('Failed to fetch movies')
                }

                const movieData = await movieResponse.json()
                const genreData = await genreResponse.json()

                const genreMap = {}

                genreData.genres.forEach((genre) => {
                    genreMap[genre.id] = genre.name
                })

                const updatedMovies = movieData.results.map((movie) => ({
                    ...movie,
                    genres: movie.genre_ids.map((id) => ({
                        name: genreMap[id]
                    }))
                }))

                setMovies(updatedMovies)

            } catch (error) {
                console.error(error)
                setError('Unable to load movies. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchMovies()

    }, [])

    return (
        <div className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden'>

            <div className='relative isolate flex items-center justify-between pt-20 pb-10'>

                <BlurCircle top='0px' right='0px' />

                <p className='relative z-10 text-gray-300 font-medium text-lg'>
                    Now Showing
                </p>

                <button
                    onClick={() => navigate('/movies')}
                    className='relative z-10 group flex items-center gap-2 text-sm text-gray-300 cursor-pointer'
                >
                    View All
                    <ArrowRight className='group-hover:translate-x-1 transition w-4 h-4' />
                </button>

            </div>

            {loading && (
                <p className='text-center text-gray-400'>
                    Loading movies...
                </p>
            )}

            {error && (
                <p className='text-center text-red-400'>
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className='flex flex-wrap justify-center gap-8 mt-8'>

    {movies.slice(0, 4).map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
    ))}

</div>
            )}

            <TrailersSection/>

            <div className='flex justify-center mt-20'>
                <button
                    onClick={() => {
                        navigate('/movies')
                        scrollTo(0, 0)
                    }}
                    className='px-10 py-3 text-sm bg-red-500 hover:bg-primary-dull transition rounded-xl font-medium cursor-pointer'
                >
                    Show More
                </button>
            </div>

        </div>
    )
}

export default FeaturedSection
