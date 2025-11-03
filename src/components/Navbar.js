import React from 'react'
import BurgerLogo from '../assests/burgerlogo.png'
import {Link} from 'react-router-dom'
import '../sytles/Navbar.css'

export const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='main'>
            <img src={BurgerLogo} alt="" />
            <div className='mainLink'>
                <Link to="/" >Anasayfa
                </Link>
                <Link to="/menu" >Menu
                </Link>
                <Link to="/about" >Hakkımızda
                </Link>
                <Link to="/contact" >İletişim
                </Link>

            </div>

        </div>
    </div>
  )
}
