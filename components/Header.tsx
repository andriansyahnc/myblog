import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import NavLink from './NavLink'
import MobileNav from './MobileNav'
import SearchButton from './SearchButton'

const Header = () => {
  return (
    <header className="relative z-40 bg-cyan-400 text-gray-950 dark:bg-dark-bg dark:text-gray-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 xl:max-w-5xl xl:px-0">
        <div className="flex items-center justify-between py-4 sm:py-5">
          {/* Logo */}
          <Link href="/" aria-label={siteMetadata.headerTitle} className="group">
            {typeof siteMetadata.headerTitle === 'string' ? (
              <div className="text-base font-black sm:text-lg">
                <span className="inline-block">{siteMetadata.headerTitle}</span>
              </div>
            ) : (
              siteMetadata.headerTitle
            )}
          </Link>

          {/* Navigation - Desktop */}
          <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
            {headerNavLinks
              .filter((link) => link.href !== '/')
              .map((link) => (
                <NavLink
                  key={link.title}
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-3 py-2 font-semibold decoration-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-current"
                >
                  {link.title}
                </NavLink>
              ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <SearchButton />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
