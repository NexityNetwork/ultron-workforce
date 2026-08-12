import Image from 'next/image'
import Link from 'next/link'
import { FooterCTA } from '@/app/(home)/components/footer/footer-cta'
import { getBrandConfig } from '@/ee/whitelabeling'

const LINK_CLASS =
  'text-sm text-[var(--landing-text-muted)] transition-colors hover:text-[var(--landing-text)]'

interface FooterItem {
  label: string
  href: string
  external?: boolean
}

const PRODUCT_LINKS: FooterItem[] = [
  { label: 'Pricing', href: '/#pricing' },
]

const RESOURCES_LINKS: FooterItem[] = [
  { label: 'Blog', href: '/blog' },
  // { label: 'Templates', href: '/templates' },
  { label: 'Models', href: '/models' },
  // { label: 'Academy', href: '/academy' },
  { label: 'Partners', href: '/partners' },
  { label: 'Changelog', href: '/changelog' },
]

const LEGAL_LINKS: FooterItem[] = [
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
]

function FooterColumn({ title, items }: { title: string; items: FooterItem[] }) {
  return (
    <div>
      <h3 className='mb-4 font-medium text-[var(--landing-text)] text-sm'>{title}</h3>
      <div className='flex flex-col gap-2.5'>
        {items.map(({ label, href, external }) =>
          external ? (
            <a
              key={label}
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              className={LINK_CLASS}
            >
              {label}
            </a>
          ) : (
            <Link key={label} href={href} className={LINK_CLASS}>
              {label}
            </Link>
          )
        )}
      </div>
    </div>
  )
}

interface FooterProps {
  hideCTA?: boolean
}

export default function Footer({ hideCTA }: FooterProps) {
  const brand = getBrandConfig()

  return (
    <footer
      role='contentinfo'
      className={`bg-[var(--landing-bg-section)] pb-10 font-[430] font-season text-sm${hideCTA ? ' pt-10' : ''}`}
    >
      {!hideCTA && <FooterCTA />}
      <div className='px-4 sm:px-8 md:px-20'>
        <div className='relative overflow-hidden rounded-lg bg-[var(--landing-bg)] px-6 pt-10 pb-8 sm:px-10 sm:pt-12 sm:pb-10'>
          <nav
            aria-label='Footer navigation'
            className='relative z-[1] grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-4'
          >
            <div className='col-span-2 flex flex-col gap-6 sm:col-span-1'>
              <Link href='/' aria-label={`${brand.name} home`}>
                {brand.logoUrl ? (
                  <Image
                    src={brand.logoUrl}
                    alt={brand.name}
                    width={85}
                    height={26}
                    className='h-[26.4px] w-auto object-contain'
                    unoptimized
                  />
                ) : (
                  <span className='font-medium text-[var(--landing-text)] text-lg'>
                    {brand.name}
                  </span>
                )}
              </Link>
            </div>

            <FooterColumn title='Product' items={PRODUCT_LINKS} />
            <FooterColumn title='Resources' items={RESOURCES_LINKS} />
            <FooterColumn title='Legal' items={LEGAL_LINKS} />
          </nav>

          {/* <svg
            aria-hidden='true'
            className='pointer-events-none absolute bottom-0 left-[-60px] hidden w-[85%] sm:block'
            viewBox='0 0 1800 316'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M18.3562 305V48.95A30.594 30.594 0 0 1 48.95 18.356H917.05A30.594 30.594 0 0 1 947.644 48.95V273H1768C1777.11 273 1784.5 280.387 1784.5 289.5C1784.5 298.613 1777.11 306 1768 306H96.8603C78.635 306 63.8604 310 63.8604 305H18.3562'
              stroke='#2A2A2A'
              strokeWidth='2'
            />
            <rect
              x='58'
              y='58'
              width='849.288'
              height='199.288'
              rx='14'
              stroke='#2A2A2A'
              strokeWidth='2'
            />
          </svg> */}
        </div>
      </div>
    </footer>
  )
}
