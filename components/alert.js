import Container from './container';
import cn from 'classnames';
import Link from 'next/link';

export default function Alert({preview}) {
  return (
    <div
      className={cn('dark:bg-black dark:text-white dark:border-gray-900 border-b', {
        'bg-accent-7 border-accent-7 text-white': preview,
        'bg-accent-1 border-accent-2': !preview,
      })}
    >
      <Container>
        <div className="py-2 text-center text-sm">
          {preview ? (
            <>
              This page is a preview.{' '}
              <Link
                href="/api/exit-preview"
                className="underline hover:text-cyan duration-200 transition-colors"
              >
                Click here
              </Link>{' '}
              to exit preview mode.
            </>
          ) : (
            <>
              We&apos;re rebranding! www.themastermindvision.com is now tmvsocial.com -{' '}
              <Link
                href={`https://codywtucker.com/tmv-social-rebranding-write-up/`}
                className="underline hover:text-success duration-200 transition-colors">
                
                  read more here
                
              </Link>
              .
            </>
          )}
        </div>
      </Container>
    </div>
  );
}
