import { useState, useCallback } from "react"
import { UseFormReturn } from "react-hook-form"

type FormSubmitHandler<T> = (data: T) => Promise<any>

interface UseFormSubmitOptions<T> {
  onSuccess?: (data: any) => void
  onError?: (error: any) => void
  successMessage?: string
  errorMessage?: string
  form: UseFormReturn<T>
}

export function useFormSubmit<T>(
  submitFn: FormSubmitHandler<T>,
  options: UseFormSubmitOptions<T>
) {
  const { onSuccess, onError, successMessage, errorMessage, form } = options
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const onSubmit = useCallback(
    async (data: T) => {
      try {
        setIsSubmitting(true)
        setSubmitError(null)
        
        const result = await submitFn(data)
        
        if (successMessage && typeof window !== 'undefined' && window.showSuccess) {
          window.showSuccess(successMessage)
        }
        
        if (onSuccess) {
          onSuccess(result)
        }
        
        return result
      } catch (error: any) {
        console.error('Form submission error:', error)
        
        const errorMessageToShow = errorMessage || 
          error.message || 
          'An error occurred while submitting the form.'
        
        setSubmitError(errorMessageToShow)
        
        if (typeof window !== 'undefined' && window.showError) {
          window.showError('Error', errorMessageToShow)
        }
        
        if (onError) {
          onError(error)
        }
        
        // If there are validation errors, set them on the form
        if (error?.response?.data?.errors) {
          const { errors } = error.response.data
          
          Object.keys(errors).forEach((fieldName: string) => {
            // @ts-ignore - Dynamic field access
            form.setError(fieldName, {
              type: 'manual',
              message: Array.isArray(errors[fieldName]) 
                ? errors[fieldName][0] 
                : errors[fieldName]
            })
          })
        }
        
        throw error
      } finally {
        setIsSubmitting(false)
      }
    },
    [submitFn, onSuccess, onError, successMessage, errorMessage, form]
  )

  return {
    handleSubmit: form.handleSubmit(onSubmit),
    isSubmitting,
    submitError,
    resetError: () => setSubmitError(null)
  }
}

export default useFormSubmit
