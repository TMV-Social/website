export default function Form() {
  return (
    <form
      action="#"
      method="POST"
      className="mt-9 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8"
    >
      <div>
        <label
          htmlFor="first-name"
          className="block text-sm font-medium dark:text-gray-400 text-gray-700"
        >
          First name
        </label>
        <div className="mt-1">
          <input
            type="text"
            name="first-name"
            id="first-name"
            autoComplete="given-name"
            className="block w-full shadow-sm sm:text-sm dark:text-gray-300 dark:bg-neutral-900 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="last-name"
          className="block text-sm font-medium dark:text-gray-400 text-gray-700"
        >
          Last name
        </label>
        <div className="mt-1">
          <input
            type="text"
            name="last-name"
            id="last-name"
            autoComplete="family-name"
            className="block w-full shadow-sm sm:text-sm dark:text-gray-300 dark:bg-neutral-900 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
          />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium dark:text-gray-400 text-gray-700"
        >
          Email
        </label>
        <div className="mt-1">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="block w-full shadow-sm sm:text-sm dark:text-gray-300 dark:bg-neutral-900 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
          />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor="company"
          className="block text-sm font-medium dark:text-gray-400 text-gray-700"
        >
          Company
        </label>
        <div className="mt-1">
          <input
            type="text"
            name="company"
            id="company"
            autoComplete="organization"
            className="block w-full shadow-sm sm:text-sm dark:text-gray-300 dark:bg-neutral-900 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
          />
        </div>
      </div>
      <div className="sm:col-span-2">
        <div className="flex justify-between">
          <label
            htmlFor="phone"
            className="block text-sm font-medium dark:text-gray-400 text-gray-700"
          >
            Phone
          </label>
          <span id="phone-description" className="text-sm text-gray-400">
            Optional
          </span>
        </div>
        <div className="mt-1">
          <input
            type="text"
            name="phone"
            id="phone"
            autoComplete="tel"
            aria-describedby="phone-description"
            className="block w-full shadow-sm sm:text-sm dark:text-gray-300 dark:bg-neutral-900 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
          />
        </div>
      </div>
      <div className="sm:col-span-2">
        <div className="flex justify-between">
          <label
            htmlFor="how-can-we-help"
            className="block text-sm font-medium dark:text-gray-400 text-gray-700"
          >
            How can we help you?
          </label>
          <span id="how-can-we-help-description" className="text-sm text-gray-400">
            Max. 500 characters
          </span>
        </div>
        <div className="mt-1">
          <textarea
            id="how-can-we-help"
            name="how-can-we-help"
            aria-describedby="how-can-we-help-description"
            rows={4}
            className="block w-full shadow-sm sm:text-sm dark:text-gray-300 dark:bg-neutral-900 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 border border-gray-300 rounded-md"
            defaultValue={''}
          />
        </div>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="block text-sm font-medium dark:text-gray-400 text-gray-700">
          Expected budget
        </legend>
        <div className="mt-4 grid grid-cols-1 gap-y-4">
          <div className="flex items-center">
            <input
              id="budget-under-5k"
              name="budget"
              defaultValue="under_5k"
              type="radio"
              className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 dark:border-neutral-600 dark:bg-neutral-900 border-gray-300"
            />
            <label htmlFor="budget-under-25k" className="ml-3">
              <span className="block text-sm dark:text-gray-400 text-gray-700">
                Less than $5K
              </span>
            </label>
          </div>
          <div className="flex items-center">
            <input
              id="budget-5k-10k"
              name="budget"
              defaultValue="5k-10k"
              type="radio"
              className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 dark:border-neutral-600 dark:bg-neutral-900 border-gray-300"
            />
            <label htmlFor="budget-25k-50k" className="ml-3">
              <span className="block text-sm dark:text-gray-400 text-gray-700">$5K – $10K</span>
            </label>
          </div>
          <div className="flex items-center">
            <input
              id="budget-10k-25k"
              name="budget"
              defaultValue="10k-25k"
              type="radio"
              className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 dark:border-neutral-600 dark:bg-neutral-900 border-gray-300"
            />
            <label htmlFor="budget-10k-25k" className="ml-3">
              <span className="block text-sm dark:text-gray-400 text-gray-700">$10K – $25K</span>
            </label>
          </div>
          <div className="flex items-center">
            <input
              id="budget-over-25k"
              name="budget"
              defaultValue="over_25k"
              type="radio"
              className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 dark:border-neutral-600 dark:bg-neutral-900 border-gray-300"
            />
            <label htmlFor="budget-over-25k" className="ml-3">
              <span className="block text-sm dark:text-gray-400 text-gray-700">$25K+</span>
            </label>
          </div>
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label
          htmlFor="how-did-you-hear-about-us"
          className="block text-sm font-medium dark:text-gray-400 text-gray-700"
        >
          How did you hear about us?
        </label>
        <div className="mt-1">
          <input
            type="text"
            name="how-did-you-hear-about-us"
            id="how-did-you-hear-about-us"
            className="shadow-sm dark:text-gray-300 dark:bg-neutral-900 dark:border-gray-600 focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
          />
        </div>
      </div>
      <div className="text-right sm:col-span-2">
        <button
          type="submit"
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
