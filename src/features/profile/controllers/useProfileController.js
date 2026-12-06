import { useDispatch, useSelector } from 'react-redux'
import { useDiscoveryPrefix } from '../../../routes/discoveryPaths.js'
import { personalSaved, professionalSaved } from '../models/profileSlice.js'

export function useProfileController() {
  const isVisitor = Boolean(useDiscoveryPrefix())
  const { personal, professional } = useSelector((state) => state.profile)
  const dispatch = useDispatch()

  return {
    isVisitor,
    personal,
    professional,
    savePersonal: (details) => dispatch(personalSaved(details)),
    saveProfessional: (details) => dispatch(professionalSaved(details)),
  }
}
