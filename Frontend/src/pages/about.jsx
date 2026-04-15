import React from 'react';
import { assets } from '../assets/assets';
import NewsletterBox from '../components/NewsletterBox';

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <h2 className='font-bold'>
          ABOUT <div className='inline text-orange-500'>US</div>
        </h2>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="About Us" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4'>
          <b className='text-2xl text-gray-800'>Introduction</b>
          <p>
            Olivia Pet Shop is a trusted pet care brand built with love and passion for animals. Our journey started with a simple goal: to provide high-quality products that ensure the happiness, health, and comfort of every pet.
            <br />
            Since our beginning, we’ve focused on offering carefully selected items that meet the daily needs of pets while making life easier for pet owners.
          </p>
          <div>
            <b className='text-2xl text-gray-800'>Our Mission</b>
            <p className='text-gray-600 mt-2'>
              Our mission is to bring joy, care, and convenience to pet lovers by providing reliable products and excellent service. We aim to create a place where every pet owner can find everything their furry friend needs-quickly and confidently.
            </p>
          </div>
        </div>
      </div>

      <div className='text-xl text-center py-6'>
        <h2 className='font-bold'>
          WHY <div className='inline text-orange-500'>CHOOSE US</div>
        </h2>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20 gap-6 md:gap-8 px-4 md:px-16'>
        <div className='border p-6 sm:p-10 flex flex-col gap-4 rounded-md shadow-sm bg-white'>
          <b>Quality Assurance</b>
          <p className='text-gray-600'>
            We carefully select and test our products to ensure they meet high standards of safety, durability, and comfort for your beloved pets.
          </p>
        </div>
        <div className='border p-6 sm:p-10 flex flex-col gap-4 rounded-md shadow-sm bg-white'>
          <b>Convenience</b>
          <p className='text-gray-600'>
            Enjoy a smooth and hassle-free shopping experience with our easy-to-use platform, fast ordering process, and reliable delivery service.
          </p>
        </div>
        <div className='border p-6 sm:p-10 flex flex-col gap-4 rounded-md shadow-sm bg-white'>
          <b>Exceptional Customer Service</b>
          <p className='text-gray-600'>
            Our dedicated team is always ready to assist you at every step, ensuring a friendly, supportive, and satisfying shopping experience.
          </p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;
