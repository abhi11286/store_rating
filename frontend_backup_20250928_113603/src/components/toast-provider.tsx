"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { toast as sonnerToast } from "sonner"
import { Icons } from "@/components/icons"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"
import { useToast } from "@/components/ui/use-toast"

export function ToastProviderWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const { toast } = useToast()
  const router = useRouter()

  // Set up global toast function that can be used anywhere in the app
  React.useEffect(() => {
    // @ts-ignore - Adding to window for global access
    window.showToast = (
      title: string,
      description?: string,
      variant: "default" | "destructive" | "success" | "warning" | "info" = "default"
    ) => {
      toast({
        title,
        description,
        variant,
      })
    }

    // @ts-ignore - Adding to window for global access
    window.showSuccess = (title: string, description?: string) => {
      toast({
        title,
        description,
        variant: "success",
      })
    }

    // @ts-ignore - Adding to window for global access
    window.showError = (title: string, description?: string) => {
      toast({
        title,
        description,
        variant: "destructive",
      })
    }

    // @ts-ignore - Adding to window for global access
    window.showWarning = (title: string, description?: string) => {
      toast({
        title,
        description,
        variant: "warning",
      })
    }

    // @ts-ignore - Adding to window for global access
    window.showInfo = (title: string, description?: string) => {
      toast({
        title,
        description,
        variant: "info",
      })
    }

    // @ts-ignore - Adding to window for global access
    window.showLoading = (message: string) => {
      return sonnerToast.loading(message)
    }

    // @ts-ignore - Adding to window for global access
    window.dismissToast = (toastId?: string) => {
      if (toastId) {
        sonnerToast.dismiss(toastId)
      } else {
        sonnerToast.dismiss()
      }
    }

    // @ts-ignore - Adding to window for global access
    window.showSuccessWithAction = (
      title: string,
      description: string,
      actionText: string,
      actionPath: string
    ) => {
      const toastId = toast({
        title,
        description,
        variant: "success",
        action: (
          <button
            onClick={() => {
              router.push(actionPath)
              sonnerToast.dismiss(toastId.id)
            }}
            className="inline-flex h-8 items-center justify-center rounded-md bg-green-600 px-3 text-sm font-medium text-white transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {actionText}
          </button>
        ),
      })
    }
  }, [toast, router])

  return (
    <ToastProvider>
      {children}
      <ToastViewport />
    </ToastProvider>
  )
}

declare global {
  interface Window {
    showToast: (
      title: string,
      description?: string,
      variant?: "default" | "destructive" | "success" | "warning" | "info"
    ) => void
    showSuccess: (title: string, description?: string) => void
    showError: (title: string, description?: string) => void
    showWarning: (title: string, description?: string) => void
    showInfo: (title: string, description?: string) => void
    showLoading: (message: string) => string | number
    dismissToast: (toastId?: string | number) => void
    showSuccessWithAction: (
      title: string,
      description: string,
      actionText: string,
      actionPath: string
    ) => void
  }
}
