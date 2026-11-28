import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react'
import backgroundImage from '../assets/background.png.jpeg'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {


    const navigate = useNavigate()

  return (
    <div
      className='flex flex-col items-start justify-center gap-4 px-6 md:px-16
      lg:px-36 bg-cover bg-center h-screen'
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <img src={logo} alt="Movie logo" className='h-25 mt-20' />

      <h1 className='text-5xl md:text-[70px] md:leading-[1.1] font-semibold
      max-w-[440px]'>
        Guardians <br /> of the Galaxy
      </h1>

      <div className='flex items-center gap-4 text-gray-300'>
        <span>Action | Adventure | Sci-Fi</span>
        <div className='flex items-center gap-1'>
           <CalendarIcon className='w-4.5 h-4.5'/> 2018
        </div>
        <div className='flex items-center gap-1'>
           <ClockIcon className='w-4.5 h-4.5'/> 2h 8m
        </div>
      </div>
      <p className='max w-md text-gray-300'> In a post apocalyptic world where 
        cities ride on wheels and consume each other to survive, two people meet in 
        london and try to stop a conspiracy. </p>
        <button onClick={()=>navigate('/')}className='flex items-center gap-1 px-6
        py-3 text-sm bg-red-900 hover:bg-red-950 transition rounded-full font-medium
        cursor-pointer'>
            Explore Movies
            <ArrowRight className='w-5 h-5'/>
        </button>
    </div>
  )
}

export default HeroSection