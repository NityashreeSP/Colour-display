import React from 'react'

const Square = ({colorValue,hexValue,isDarkText}) => {
  return (
    <section
      className="square"
      style={{ 
        backgroundColor: colorValue,
         color:isDarkText?'#000':'#fff'}}>
          
        <p>{colorValue ?  colorValue: "no colour"}</p>
<p>{hexValue ? hexValue :null}</p>
    </section>
    
  )
}


Square.defaultProps = {  colorValue: "no colour value"
}
export default Square;
