import React from 'react'
import BannerImg from '../assests/banner.png'
import '../sytles/Contact.css'

export const Contact = () => {
  return (
    <div className='contact'>
      <div className='leftSide' style={{ backgroundImage:`url(${BannerImg}) `}}>

      </div>

      <div className='rightSide'>
        <h1>Bizimle İletişime Geçin</h1>
        <form>
          <label>Ad Soyad</label>
          <input type='text' 
          name='name' 
          placeholder='Lütfen Ad Soyad giriniz...'
          />
          <label>Email</label>
          <input type='email' 
          name='email' 
          placeholder='Lütfen Email giriniz...'
          />
          <label>Mesaj</label>
          <textarea 
          rows="6"
          name='message' 
          placeholder='Lütfen Mesajınızı giriniz...'
          ></textarea>
        </form>
      </div> 
          
    </div>
  )
}
