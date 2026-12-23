import clsx from 'clsx';
import { FiArrowUpRight } from 'react-icons/fi';
import type { ExperienceData } from '../../content/profile';
import useT from '../../i18n/useT';

interface CompanyLinksProps {
  links: ExperienceData['links'];
  /** `glass` uses the --g-* tokens; `classic` is for the original page. */
  variant?: 'glass' | 'classic';
  className?: string;
}

/** Websites of the company or of the clients served in a job. */
export default function CompanyLinks({
  links,
  variant = 'glass',
  className,
}: CompanyLinksProps) {
  const t = useT();
  if (!links?.length) return null;

  return (
    <ul
      aria-label={t.experience.links}
      className={clsx('mt-4 flex flex-wrap gap-2', className)}
    >
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              'inline-flex min-h-8 items-center gap-1.5 rounded-md border px-3 py-1 text-xs transition focus-visible:outline-2 focus-visible:outline-offset-2',
              variant === 'glass'
                ? 'border-(--g-accent-2)/50 font-mono text-(--g-text) hover:border-(--g-accent-2) hover:bg-(--g-accent-2) hover:text-white focus-visible:outline-(--g-accent-3)'
                : 'border-slate-400 font-bold hover:border-cyan-500 hover:text-cyan-700 focus-visible:outline-cyan-400 dark:border-cyan-800 dark:hover:border-cyan-400 dark:hover:text-cyan-300',
            )}
          >
            {link.label}
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
