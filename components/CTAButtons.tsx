import CalendlyButton from './Calendly'

export default function CTAButtons({
  links,
  calendlyClassName,
  externalClassName,
}) {
  const calendlyLink = links.find((link) => link._type === 'calendlyLink')
  const externalLink = links.find((link) => link._type === 'externalLink')

  return (
    <>
      <div>
        <CalendlyButton
          buttontext={calendlyLink.buttonText}
          className={`rounded-md shadow ${calendlyClassName}`}
          url={calendlyLink.Url}
        />
      </div>
      <div className="">
        <a
          href={externalLink.href}
          className={`rounded-md shadow ${externalClassName}`}
        >
          {externalLink.linkText}
        </a>
      </div>
    </>
  )
}
