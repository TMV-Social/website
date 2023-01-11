import { useRouter } from 'next/router';
import { useState } from 'react';

function Form() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [budget, setBudget] = useState('');
  const [referredBy, setReferredBy] = useState('');
  const router = useRouter();

  const handleSubmit = async(event) => {
    event.preventDefault();
    router.push('/thank-you');

    const lead = {
      firstName,
      lastName,
      email,
      company,
      phone,
      message,
      budget,
      referredBy
    };

    const response = await fetch('/api/db', {
      method: 'POST',
      headers: {
        Accept: 'Content-Type',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(lead)
    });
    const data = await response.json();
    console.log(data);

    // clearing the form
    setFirstName('');
    setLastName('');
    setEmail('');
    setCompany('');
    setPhone('');
    setMessage('');
    setBudget('');
    setReferredBy('');
  };
  return (
    <form
      id='contactForm'
      action='https://tmvsocial.com/thank-you'
      onSubmit={handleSubmit}
      className='mt-9 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8'
    >
      <div>
        <label
          htmlFor='firstName'
          className='block text-lg font-medium text-gray-700 dark:text-gray-400'
        >
          First name
        </label>
        <div className='mt-1'>
          <input
            type='text'
            name='firstName'
            id='firstName'
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            autoComplete='given-name'
            required
            className='mb-3 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-neutral-900 dark:text-gray-300 sm:text-sm'
          />
        </div>
      </div>
      <div>
        <label
          htmlFor='lastName'
          className='block text-lg font-medium text-gray-700 dark:text-gray-400'
        >
          Last name
        </label>
        <div className='mt-1'>
          <input
            type='text'
            name='lastName'
            id='lastName'
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            autoComplete='family-name'
            required
            className='mb-3 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-neutral-900 dark:text-gray-300 sm:text-sm'
          />
        </div>
      </div>
      <div className='sm:col-span-2'>
        <label
          htmlFor='email'
          className='block text-lg font-medium text-gray-700 dark:text-gray-400'
        >
          Email
        </label>
        <div className='mt-1'>
          <input
            type='email'
            name='email'
            id='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete='email'
            required
            className='mb-3 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-neutral-900 dark:text-gray-300 sm:text-sm'
          />
        </div>
      </div>
      <div className='sm:col-span-2'>
        <label
          htmlFor='company'
          className='block text-lg font-medium text-gray-700 dark:text-gray-400'
        >
          Company
        </label>
        <div className='mt-1'>
          <input
            type='text'
            name='company'
            id='company'
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            autoComplete='organization'
            required
            className='mb-3 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-neutral-900 dark:text-gray-300 sm:text-sm'
          />
        </div>
      </div>
      <div className='sm:col-span-2'>
        <div className='flex justify-between'>
          <label
            htmlFor='phone'
            className='block text-lg font-medium text-gray-700 dark:text-gray-400'
          >
            Phone
          </label>
        </div>
        <div className='mt-1'>
          <input
            type='text'
            name='phone'
            id='phone'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete='tel'
            required
            aria-describedby='phone-description'
            className='mb-3 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-neutral-900 dark:text-gray-300 sm:text-sm'
          />
        </div>
      </div>
      <div className='sm:col-span-2'>
        <div className='flex justify-between'>
          <label
            htmlFor='message'
            className='block text-lg font-medium text-gray-700 dark:text-gray-400'
          >
            How can we help?
          </label>
        </div>
        <div className='mt-1'>
          <textarea
            name='message'
            id='message'
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-describedby='how-can-we-help-description'
            rows={4}
            required
            className='mb-3 block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-neutral-900 dark:text-gray-300 sm:text-sm'
          />
        </div>
      </div>
      <fieldset className='mb-3 sm:col-span-2'>
        <legend className='block text-lg font-medium text-gray-700 dark:text-gray-400'>
          Expected budget
        </legend>
        <div className='mt-4 grid grid-cols-1 gap-y-4'>
          <div className='flex items-center'>
            <input
              name='budget'
              id='budget-under-5k'
              onChange={(e) => setBudget(e.target.value)}
              defaultValue='under_5k'
              type='radio'
              className='h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-neutral-600 dark:bg-neutral-900'
            />
            <label htmlFor='budget-under-5k' className='ml-3'>
              <span className='block text-lg text-gray-700 dark:text-gray-400'>
                Less than $5K
              </span>
            </label>
          </div>
          <div className='flex items-center'>
            <input
              name='budget'
              id='budget-5k-10k'
              onChange={(e) => setBudget(e.target.value)}
              defaultValue='5k-10k'
              type='radio'
              className='h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-neutral-600 dark:bg-neutral-900'
            />
            <label htmlFor='budget-5k-10k' className='ml-3'>
              <span className='block text-lg text-gray-700 dark:text-gray-400'>
                $5K – $10K
              </span>
            </label>
          </div>
          <div className='flex items-center'>
            <input
              name='budget'
              id='budget-10k-25k'
              onChange={(e) => setBudget(e.target.value)}
              defaultValue='10k-25k'
              type='radio'
              className='h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-neutral-600 dark:bg-neutral-900'
            />
            <label htmlFor='budget-10k-25k' className='ml-3'>
              <span className='block text-lg text-gray-700 dark:text-gray-400'>
                $10K – $25K
              </span>
            </label>
          </div>
          <div className='flex items-center'>
            <input
              name='budget'
              id='budget-over-25k'
              onChange={(e) => setBudget(e.target.value)}
              defaultValue='over_25k'
              type='radio'
              className='h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-500 dark:border-neutral-600 dark:bg-neutral-900'
            />
            <label htmlFor='budget-over-25k' className='ml-3'>
              <span className='block text-lg text-gray-700 dark:text-gray-400'>
                $25K+
              </span>
            </label>
          </div>
        </div>
      </fieldset>
      <div className='sm:col-span-2'>
        <label
          htmlFor='referredBy'
          className='block text-lg font-medium text-gray-700 dark:text-gray-400'
        >
          How did you hear about us?
        </label>
        <div className='mt-1'>
          <input
            type='text'
            name='referredBy'
            id='referredBy'
            value={referredBy}
            onChange={(e) => setReferredBy(e.target.value)}
            className='block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600 dark:bg-neutral-900 dark:text-gray-300 sm:text-sm'
          />
        </div>
      </div>
      <div className='text-right sm:col-span-2'>
        <button
          type='submit'
          className='inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
        >
          Submit
        </button>
      </div>
    </form>
  );
}
export default Form;
