// Here we export some useful types and functions for interacting with the Anchor program.
import { address } from 'gill'
import { SolanaClusterId } from '@wallet-ui/react'
import { CRUD_PROGRAM_ADDRESS } from './client/js'
import CrudIDL from '../target/idl/crud.json'

// Re-export the generated IDL and type
export { CrudIDL }

// This is a helper function to get the program ID for the Crud program depending on the cluster.
export function getCrudProgramId(cluster: SolanaClusterId) {
  switch (cluster) {
    case 'solana:devnet':
    case 'solana:testnet':
      // This is the program ID for the Crud program on devnet and testnet.
      return address('6z68wfurCMYkZG51s1Et9BJEd9nJGUusjHXNt4dGbNNF')
    case 'solana:mainnet':
    default:
      return CRUD_PROGRAM_ADDRESS
  }
}

export * from './client/js'
