import Modal from '../../components/common/Modal/Modal'
import { Notes } from '../../components/common/Notes/Notes'
import { OfflineIndicator } from '../../components/common/OfflineIndicator/OfflineIndicator'

export const Main = () => {
  return (
    <>
      <OfflineIndicator />
      <Notes />
      <Modal />
    </>
  )
}
