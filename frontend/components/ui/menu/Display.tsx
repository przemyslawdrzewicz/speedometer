import { ReactNode } from 'react'

interface DisplayProps {
  children: ReactNode
  value: boolean
}

function Display({ children, value }: DisplayProps) {
  if (!value) return
  return children
}

export default Display
