import React from 'react'
import { clsx } from 'clsx'

const Input = React.forwardRef(({ 
  className, 
  type = 'text', 
  icon,
  ...props 
}, ref) => {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary">
          {icon}
        </div>
      )}
      <input
        type={type}
        className={clsx(
          'flex w-full rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50',
          icon && 'pl-10',
          className
        )}
        ref={ref}
        {...props}
      />
    </div>
  )
})

Input.displayName = 'Input'

export default Input