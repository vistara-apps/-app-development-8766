import React from 'react'
import { clsx } from 'clsx'

const Card = React.forwardRef(({ 
  className, 
  variant = 'default',
  children, 
  ...props 
}, ref) => {
  const variants = {
    default: 'bg-surface border border-gray-200 shadow-card',
    elevated: 'bg-surface border border-gray-200 shadow-modal'
  }

  return (
    <div
      ref={ref}
      className={clsx(
        'rounded-lg',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})

Card.displayName = 'Card'

export default Card