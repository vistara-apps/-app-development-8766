import React from 'react'
import { clsx } from 'clsx'

const Select = React.forwardRef(({ 
  className, 
  children,
  onChange,
  value,
  ...props 
}, ref) => {
  return (
    <select
      className={clsx(
        'flex w-full rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      {...props}
    >
      {children}
    </select>
  )
})

Select.displayName = 'Select'

export default Select