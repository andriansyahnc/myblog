'use client'

import { usePathname } from 'next/navigation'
import { ComponentProps } from 'react'
import Link from './Link'

const NavLink = ({
  href,
  className = '',
  ...rest
}: ComponentProps<typeof Link> & { href: string }) => {
  const pathname = usePathname()
  let current: 'page' | 'true' | undefined
  if (pathname === href) current = 'page'
  else if (pathname.startsWith(`${href}/`)) current = 'true'

  return (
    <Link
      href={href}
      aria-current={current}
      className={`${className} underline-offset-8 aria-[current]:underline`}
      {...rest}
    />
  )
}

export default NavLink
