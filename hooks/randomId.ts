import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const useRandomId = () => {
  const [randomId, setRandomId] = useState('')

  useEffect(() => {
    const generateRandomId = () => {
      const newRandomId = uuidv4()
      setRandomId(newRandomId)
    }

    generateRandomId()
  }, [])

  return randomId
}

export default useRandomId
