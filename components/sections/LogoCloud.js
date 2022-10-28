import Image from 'next/image'

export default function LogoCloud() {
  return (
    <div className="bg-indigo-700">
      <div className="mx-auto max-w-7xl py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white">
          Trusted by the most innovative companies
        </h2>
        <div className="mt-8 flow-root lg:mt-10">
          <div className="-mt-4 -ml-8 flex flex-wrap justify-between lg:-ml-4">
            <div className="mt-4 ml-8 flex flex-shrink-0 flex-grow lg:ml-4 lg:flex-grow-0">
              <Image
                className="h-12"
                src="https://tailwindui.com/img/logos/tuple-logo-indigo-300.svg"
                alt="Tuple"
                layout="intrinsic"
                width={148}
                height={48}
              ></Image>
            </div>
            <div className="mt-4 ml-8 flex flex-shrink-0 flex-grow lg:ml-4 lg:flex-grow-0">
              <Image
                className="h-12"
                src="https://tailwindui.com/img/logos/mirage-logo-indigo-300.svg"
                alt="Mirage"
                layout="intrinsic"
                width={148}
                height={48}
              ></Image>
            </div>
            <div className="mt-4 ml-8 flex flex-shrink-0 flex-grow lg:ml-4 lg:flex-grow-0">
              <Image
                className="h-12"
                src="https://tailwindui.com/img/logos/statickit-logo-indigo-300.svg"
                alt="StaticKit"
                layout="intrinsic"
                width={148}
                height={48}
              ></Image>
            </div>
            <div className="mt-4 ml-8 flex flex-shrink-0 flex-grow lg:ml-4 lg:flex-grow-0">
              <Image
                className="h-12"
                src="https://tailwindui.com/img/logos/transistor-logo-indigo-300.svg"
                alt="Transistor"
                layout="intrinsic"
                width={148}
                height={48}
              ></Image>
            </div>
            <div className="mt-4 ml-8 flex flex-shrink-0 flex-grow lg:ml-4 lg:flex-grow-0">
              <Image
                className="h-12"
                src="https://tailwindui.com/img/logos/workcation-logo-indigo-300.svg"
                alt="Workcation"
                layout="intrinsic"
                width={148}
                height={48}
              ></Image>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
