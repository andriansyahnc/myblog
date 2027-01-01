/** What a system said, on green, with what was true under it. Home and post headers share it. */
export default function ClaimBlock({
  said,
  claim,
  truth,
  className = '',
  claimClassName = '',
  children,
}: {
  said?: string
  claim: string
  truth?: string
  className?: string
  claimClassName?: string
  children?: React.ReactNode
}) {
  return (
    <div className={className}>
      <div className="bg-cyan-400 px-4 pb-6 pt-8 text-gray-950 sm:px-[5vw] sm:pt-12">
        {said && <p className="text-lg font-semibold">{said}:</p>}
        <p className={`claim ${claimClassName}`}>{claim}</p>
      </div>
      {truth && (
        <div className="bg-gray-950 px-4 pb-8 pt-6 dark:bg-gray-50 sm:px-[5vw]">
          <p className="max-w-[26ch] text-2xl font-extrabold leading-tight text-white group-hover:underline dark:text-gray-950 sm:text-4xl">
            {truth}
          </p>
          {children}
        </div>
      )}
    </div>
  )
}
