// react component that renders the user pain story section

// Path: components\sections\UserPainStory.tsx
// Compare this snippet from components\sections\PainPoints.tsx:

export default function UserPainStory() {
  return (
    <div className="relative">
      <h2 className="mx-auto max-w-4xl text-2xl font-bold text-gray-900 dark:text-gray-300">
        A note to business leaders.
      </h2>
      <h3 className="mx-auto max-w-4xl text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
        &quot;Half the money I spend on advertising is wasted; the trouble is, I
        don&apos;t know which half.&quot;
      </h3>
      <p className="mx-auto mt-4 max-w-4xl text-end text-lg text-gray-500 dark:text-gray-400">
        -John Wanamaker (1838-1922)
      </p>
      <div className="container prose mx-auto pb-6 pt-4 prose-h4:text-2xl prose-h4:font-bold dark:prose-invert lg:prose-lg">
        <h4>
          Attribution isn&apos;t a new problem, but the solutions should be.
        </h4>
        <p>
          If the pandemic taught us anything, it was that digital is the
          preferred method of communication. Big-box retailers caught on first.
          Overnight they rolled out countless low-contact options, and people
          loved the convenience.
        </p>
        <p>
          Three years later, this is the new normal. The old way of doing
          business has become a hassle. You can&apos;t rely on salespeople to
          smooth over issues because they never get the chance. If customers
          can&apos;t find it on your website, they leave and never return.
          &quot;It&apos;ll be easier somewhere else.&quot;
        </p>
        <p>
          Your marketing efforts need to be informed by what your customers
          want.
        </p>
        <p>
          SMBs and mid-markets have time before they too are forced, but that
          day will come. It&apos;s time to change your marketing strategy or get
          left behind.
        </p>
        <h4>What if you knew the future?</h4>
        <p>
          Five good years and then you were forced to make a massive change? How
          do you want to spend those years, who would you want to be responsible
          for the change, and are they prepared? Would you choose to lose market
          share each year?
        </p>
      </div>
      <h3 className="mx-auto my-5 max-w-4xl text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
        Let us show you how we&apos;ve solved marketing.
      </h3>
    </div>
  )
}
