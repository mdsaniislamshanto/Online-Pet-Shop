import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsletterBox from '../components/NewsletterBox';

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <h2 className='font-bold text-gray-800'>
          CONTACT <span className='text-orange-500'>US</span>
        </h2>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 px-4'>
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="Contact Us" />

        <div className='flex flex-col justify-center items-start gap-6 text-gray-600'>
          <p className='font-semibold text-xl text-gray-800'>Visit Our Store</p>
          <p>
            Borobari <br />
            Gacha, Gaipur Sadar, Gazipur
          </p>
          <p>
            Tel: (+880) 1853940222 <br />
            Email: oliviapetshop@gmail.com
          </p>

          <p className='font-semibold text-xl text-gray-800'>Join Our Team</p>
          <p>
            We’re always looking for passionate and caring individuals who love pets—explore our opportunities and become a valued part of the Olivia Pet Shop family. 🐾

          </p>

          <button className='border border-black bg-white px-8 py-4 text-sm font-medium text-gray-800 rounded-md hover:bg-black hover:text-white transition-all duration-300'>
            Explore Jobs
          </button>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default Contact;
