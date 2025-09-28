import React from 'react'

const Input = ({ 
  as = 'input',
  className = '',
  ...props 
}) => {
  const Component = as
  const classes = `input-field ${className}`

  return (
    <Component
      className={classes}
      {...props}
    />
  )
}

export default Input