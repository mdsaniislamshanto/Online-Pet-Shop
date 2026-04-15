import React from 'react';

const NewsletterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
  };

  return (
    <div className='text-center px-4'>
      <div className='text-2xl font-semibold text-gray-800'>
        <div className='inline text-orange-500'>SUBSCRIBE</div> NOW & GET <div className='inline text-orange-500'>20% OFF</div>
      </div>
      <p className='text-gray-500 mt-3'>
        Enter your email address to receive exclusive promotions and updates.
      </p>

      <form
        onSubmit={onSubmitHandler}
        className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border border-gray-300 rounded-md py-3 px-4 bg-white shadow-sm'
      >
        <input
          className='w-full outline-none text-sm text-gray-700 placeholder-gray-400'
          type='email'
          placeholder='Enter your email'
          required
        />
        <button
          type='submit'
          className='bg-black text-white text-xs px-6 py-3 rounded hover:bg-gray-800 transition duration-200'
        >
          SUBSCRIBE
        </button>
      </form>
    </div>
  );
};

export default NewsletterBox;
