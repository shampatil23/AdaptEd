import { forwardRef } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

const Input = forwardRef(({
    label,
    error,
    hint,
    success,
    icon: Icon,
    className = '',
    wrapperClassName = '',
    type = 'text',
    required,
    ...props
}, ref) => {
    const inputClass = `input-field ${error ? 'error' : ''} ${success ? 'success' : ''} ${Icon ? 'pl-10' : ''} ${className}`

    return (
        <div className={`flex flex-col ${wrapperClassName}`}>
            {label && (
                <label className="input-label">
                    {label}
                    {required && <span className="text-accent-red ml-1">*</span>}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                        <Icon className="w-4 h-4" />
                    </div>
                )}
                <input
                    ref={ref}
                    type={type}
                    className={inputClass}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${props.id}-error` : hint ? `${props.id}-hint` : undefined}
                    {...props}
                />
                {error && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-accent-red">
                        <AlertCircle className="w-4 h-4" />
                    </div>
                )}
                {success && !error && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-500">
                        <CheckCircle className="w-4 h-4" />
                    </div>
                )}
            </div>
            {error && <p id={`${props.id}-error`} className="input-error flex items-center gap-1"><AlertCircle className="w-3 h-3" />{error}</p>}
            {hint && !error && <p id={`${props.id}-hint`} className="input-hint">{hint}</p>}
        </div>
    )
})

Input.displayName = 'Input'
export default Input
