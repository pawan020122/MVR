import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import BlurCircle from './BlurCircle'

const FeaturedSection = () => {

    const navigate = useNavigate()

    return (
        <div className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden'>

            <div className='relative isolate flex items-center justify-between pt-20 pb-10'>

                <BlurCircle top='0px' right='0px' />

                <p className='relative z-10 text-gray-300 font-medium text-lg'>
                    Now Showing
                </p>

                <button
                    onClick={() => navigate('/movies')}
                    className='relative z-10 group flex items-center gap-2
                    text-sm text-gray-300 cursor-pointer'
                >
                    View All
                    <ArrowRight className='group-hover:translate-x-1 transition w-4 h-4' />
                </button>

            </div>
        </div>
    )
}

export default FeaturedSection