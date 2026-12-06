import { currentMockJournalistId } from '../../../app/mockWorkspace.js'

export const mockJournalists = [
  {
    id: currentMockJournalistId,
    fullName: 'Eleanor Vance',
    username: 'eleanorvance',
    bio: 'Senior investigative editor covering sovereign energy transitions, climate economics, and cross-border infrastructure policy across European desks.',
    photo: null,
    title: 'Lead Investigative Editor',
    organization: 'Reuters Energy Bureau',
    website: 'https://reuters.com/bureau/energy-climate',
  },
]

export function findMockJournalist(id) {
  return mockJournalists.find((journalist) => journalist.id === id)
}
