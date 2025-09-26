import { headerLogo } from '../assets/images'
import { hamburger } from '../assets/icons'

import { navLinks } from '../constants/index.js'

const Nav = () => {

  return (

    <header className='padding-x py-8 absolute z-10 w-full'>

        <nav className='flex justify-between items-center max-container'>

            <a href="/"> 
                <img src={headerLogo} alt="logo" width={130} height={29} /> 
            </a>

            <ul className='flex-1 flex justify-center items-center gap-16 max-lg:hidden'>

                { navLinks.map((item, index) => (

                    <li key={item.label} className=''>

                        <a 
                            href={item.href}
                            className='font-montserratc font-semibold leading-normal text-xl 
                             text-slate-gray hover:text-red-500 !important '
                        >
                            {item.label}

                        </a>

                    </li>
                    
                ))}

            </ul>

            <div className="hidden max-lg:block ">

                <img src={hamburger} alt="hamburger" height={25} width={25}/>

            </div>

        </nav>

    </header>

  )
}

export default Nav