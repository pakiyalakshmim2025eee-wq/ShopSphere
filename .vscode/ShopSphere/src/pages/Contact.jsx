import NameContext from '../Hooks/NameContext'
import React,{useContext} from 'react'

const Contact = () => {
  const {name} = useContext(NameContext)
  return (
    <div>
      Name : {data}
    </div>
  )
}

export default Contact