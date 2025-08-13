import { useState } from "react"

export const useform = (initialForm = {}) => {


  const [formState, setFormState] = useState(initialForm)
  const oninputChange = ({target}) => {
    const {name, value } = target
    setFormState({
      ...formState,
      [name]: value
    }) 
  }

  return {
    ...formState,
    oninputChange
  }
}
