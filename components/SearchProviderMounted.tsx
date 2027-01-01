'use client'

import { useEffect } from 'react'
import { useKBar } from 'kbar'
import { SearchProvider, SearchConfig } from 'pliny/search'
import siteMetadata from '@/data/siteMetadata'

function ToggleOnRequest({ requests }: { requests: number }) {
  const { query } = useKBar()
  useEffect(() => {
    query.toggle()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requests])
  return null
}

export default function SearchProviderMounted({ requests }: { requests: number }) {
  return (
    <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
      <ToggleOnRequest requests={requests} />
    </SearchProvider>
  )
}
