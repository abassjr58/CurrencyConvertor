import React from 'react'

const Test = () => {

    const name = "Abass"

    const handleClick = () => {
        alert(Date())
    }

  return (
    <div>
       <h1>Hello, {name}!</h1>

        <button onClick={handleClick}>get date and time</button>
    </div>
  )
}

export default Test