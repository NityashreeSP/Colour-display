import React from 'react'
import colorNames from 'colornames'

const Input = ({colorVlaue,setColorValue,setHexValue,isDarkText,setIsDarkText}) => {
  return (
    <form onSubmit = {(e) => 
      e.preventDefault()}>
<label>Add colour name:</label>
<input
autoFocus
type= "text"
placeholder='add colour name' 
required
value={colorVlaue}
onChange={(e) =>{setColorValue(e.target.value)
  setHexValue(colorNames(e.target.value))}

}/>
<button
type="button"
onClick={() => setIsDarkText(!isDarkText)}>
  toggle text color
</button>
    </form>
  )
}

export default Input



