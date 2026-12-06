import { Outlet, useMatches } from 'react-router-dom'
import WorkspaceShell from './WorkspaceShell.jsx'

export default function AppLayout() {
  const fullWidth = useMatches().some(({ handle }) => handle?.fullWidth)
  return fullWidth ? <Outlet /> : <WorkspaceShell />
}
