'use client'

import siteMetadata from '@/data/siteMetadata'
import { UMAMI_EVENTS } from '@/data/umamiEvents'
import { useSearchGate } from '@/components/SearchGate'
import SearchIcon from '@/components/SearchIcon'

const SearchButton = () => {
  const { activate } = useSearchGate()

  if (
    !siteMetadata.search ||
    (siteMetadata.search.provider !== 'algolia' && siteMetadata.search.provider !== 'kbar')
  ) {
    return null
  }

  return (
    <span data-umami-event={UMAMI_EVENTS.SEARCH_OPEN}>
      <button
        type="button"
        aria-label="Search"
        onClick={activate}
        className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg"
      >
        <SearchIcon />
      </button>
    </span>
  )
}

export default SearchButton
