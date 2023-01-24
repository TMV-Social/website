import cn from 'classnames'
import Link from 'next/link'

import Container from '../container'

export default function Alert({ preview }) {
  return (
    <aside
      className={cn(
        'border-b dark:border-gray-900 dark:bg-black dark:text-white',
        {
          'bg-accent-7 border-accent-7 text-white': preview,
          'bg-accent-1 border-accent-2': !preview,
        }
      )}
    >
      <Container>
        <div className="py-2 text-center text-sm">
          {preview ? (
            <>
              This page is a preview.{' '}
              <Link
                href="/api/exit-preview"
                className="hover:text-cyan underline transition-colors duration-200"
              >
                Click here
              </Link>{' '}
              to exit preview mode.
            </>
          ) : (
            <>
              We&apos;re rebranding! www.themastermindvision.com is now
              tmvsocial.com -{' '}
              <Link
                href={'https://codywtucker.com/tmv-social-rebranding-write-up/'}
                className="hover:text-success underline transition-colors duration-200"
              >
                read more here
              </Link>
              .
            </>
          )}
        </div>
      </Container>
    </aside>
  )
}
