import { useSolana } from '@/components/solana/use-solana'
import { useMemo } from 'react'
import { getCrudProgramId } from '@project/anchor'

export function useCrudProgramId() {
  const { cluster } = useSolana()

  return useMemo(() => getCrudProgramId(cluster.id), [cluster])
}
