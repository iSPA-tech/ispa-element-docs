'use client'

import dynamic from 'next/dynamic'

/** A chunk of its own. The server still writes the list, so nothing moves when the script arrives. */
export const LiveListLoader = dynamic(() => import('./LiveList'))
