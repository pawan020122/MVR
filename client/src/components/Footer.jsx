import {
    Film,
    Camera,
    MessageCircle,
    Share2,
    Mail,
    MapPin,
    Phone
} from 'lucide-react'

const Footer = () => {

    return (
        <footer className='bg-[#0f0f0f] text-gray-400 px-6 md:px-16 lg:px-24 xl:px-44 pt-12'>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10'>

                {/* Logo and Description */}
                <div>
                    <div className='flex items-center gap-2 text-white mb-4'>
                        <Film size={30} className='text-primary' />
                        <h2 className='text-2xl font-bold'>
                            MVR
                        </h2>
                    </div>

                    <p className='text-sm leading-6'>
                        Your one-stop destination for booking movie tickets.
                        Discover the latest movies and enjoy the big screen
                        experience with us.
                    </p>

                    <div className='flex gap-4 mt-5'>
                        <Camera className='cursor-pointer hover:text-white transition' />
                        <MessageCircle className='cursor-pointer hover:text-white transition' />
                        <Share2 className='cursor-pointer hover:text-white transition' />
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className='text-white font-semibold mb-5'>
                        Quick Links
                    </h3>

                    <ul className='flex flex-col gap-3 text-sm'>
                        <li><a href='/' className='hover:text-white'>Home</a></li>
                        <li><a href='/movies' className='hover:text-white'>Movies</a></li>
                        <li><a href='/my-bookings' className='hover:text-white'>My Bookings</a></li>
                        <li><a href='/about' className='hover:text-white'>About Us</a></li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className='text-white font-semibold mb-5'>
                        Support
                    </h3>

                    <ul className='flex flex-col gap-3 text-sm'>
                        <li><a href='/contact' className='hover:text-white'>Contact Us</a></li>
                        <li><a href='/faq' className='hover:text-white'>FAQs</a></li>
                        <li><a href='/privacy' className='hover:text-white'>Privacy Policy</a></li>
                        <li><a href='/terms' className='hover:text-white'>Terms & Conditions</a></li>
                    </ul>
                </div>

                {/* Contact Information */}
                <div>
                    <h3 className='text-white font-semibold mb-5'>
                        Contact Us
                    </h3>

                    <div className='flex flex-col gap-4 text-sm'>

                        <div className='flex items-center gap-3'>
                            <Mail size={18} />
                            <span>support@moviebook.com</span>
                        </div>

                        <div className='flex items-center gap-3'>
                            <Phone size={18} />
                            <span>+91 98765 43210</span>
                        </div>

                        <div className='flex items-center gap-3'>
                            <MapPin size={18} />
                            <span>India</span>
                        </div>

                    </div>
                </div>

            </div>

            {/* Copyright */}
            <div className='border-t border-gray-800 py-6 text-center text-sm'>
                © {new Date().getFullYear()} MovieBook. All rights reserved.
            </div>

        </footer>
    )
}

export default Footer
