import React from 'react'

const Greetings = (props) => {
  return (
    <div>
        <h1>Myself {props.name}</h1>
        <h2>Age: {props.age}</h2>
        <h2>Age: {props.location}</h2>
    </div>
  )
}

export default Greetings