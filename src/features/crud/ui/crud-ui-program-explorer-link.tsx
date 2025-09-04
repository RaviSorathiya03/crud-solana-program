import { useCrudProgramId } from '@/features/crud/data-access/use-crud-program-id'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

export function CrudUiProgramExplorerLink() {
  const programId = useCrudProgramId()

  return <AppExplorerLink address={programId.toString()} label={ellipsify(programId.toString())} />
}
