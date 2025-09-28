import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(input: string | number | Date): string {
  const date = new Date(input)
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

export function formatNumber(
  number: number,
  options: Intl.NumberFormatOptions = {}
): string {
  return new Intl.NumberFormat("en-US", {
    style: "decimal",
    ...options,
  }).format(number)
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return `${str.slice(0, length)}...`
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // Remove non-word characters
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/--+/g, "-") // Replace multiple - with single -
    .trim()
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function getFileExtension(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() || ""
}

export function isImageFile(filename: string): boolean {
  const ext = getFileExtension(filename)
  return ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext)
}

export function isVideoFile(filename: string): boolean {
  const ext = getFileExtension(filename)
  return ["mp4", "webm", "ogg"].includes(ext)
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes"

  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

export function debounce<T extends (...args: any[]) => any>(
  callback: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  return function (...args: Parameters<T>) {
    if (timeoutId !== null) {
      clearTimeout(timeoutId)
    }

    timeoutId = setTimeout(() => {
      callback(...args)
    }, wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  callback: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false
  let lastCall = 0

  return function (...args: Parameters<T>) {
    const now = Date.now()

    if (!inThrottle) {
      callback(...args)
      inThrottle = true
      lastCall = now
      setTimeout(() => (inThrottle = false), limit)
    } else if (now - lastCall >= limit) {
      callback(...args)
      lastCall = now
    }
  }
}

export function generateRandomString(length: number): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let result = ""
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function isMobile(): boolean {
  if (typeof window === "undefined") return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
}

export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    // @ts-ignore
    navigator.msMaxTouchPoints > 0
  )
}

export function getOS() {
  if (typeof window === "undefined") return ""
  
  const userAgent = window.navigator.userAgent.toLowerCase()
  const macosPlatforms = /(macintosh|macintel|macppc|mac68k|macos)/i
  const windowsPlatforms = /(win32|win64|windows|wince)/i
  const iosPlatforms = /(iphone|ipad|ipod)/i

  if (macosPlatforms.test(userAgent)) {
    return "macos"
  } else if (iosPlatforms.test(userAgent)) {
    return "ios"
  } else if (windowsPlatforms.test(userAgent)) {
    return "windows"
  } else if (/android/.test(userAgent)) {
    return "android"
  } else if (/linux/.test(userAgent)) {
    return "linux"
  }

  return ""
}

export function getBrowser() {
  if (typeof window === "undefined") return ""
  
  const userAgent = window.navigator.userAgent.toLowerCase()
  
  if (userAgent.indexOf("edg") > -1) return "edge"
  if (userAgent.indexOf("opr") > -1 && !!(<any>window).opr) return "opera"
  if (userAgent.indexOf("chrome") > -1 && !!(<any>window).chrome) return "chrome"
  if (userAgent.indexOf("trident") > -1) return "ie"
  if (userAgent.indexOf("firefox") > -1) return "firefox"
  if (userAgent.indexOf("safari") > -1) return "safari"
  
  return ""
}

export function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text)
  }
  
  // Fallback for older browsers
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.style.position = "fixed" // Prevent scrolling to bottom
  document.body.appendChild(textarea)
  textarea.select()
  
  try {
    document.execCommand("copy")
    return Promise.resolve()
  } catch (err) {
    return Promise.reject(err)
  } finally {
    document.body.removeChild(textarea)
  }
}

export function getUrlParameter(name: string): string | null {
  if (typeof window === "undefined") return null
  
  name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]")
  const regex = new RegExp("[\\?&]" + name + "=([^&#]*)")
  const results = regex.exec(window.location.search)
  return results === null
    ? null
    : decodeURIComponent(results[1].replace(/\+/g, " "))
}

export function scrollToTop(behavior: ScrollBehavior = "smooth") {
  if (typeof window !== "undefined") {
    window.scrollTo({
      top: 0,
      behavior,
    })
  }
}

export function isInViewport(element: HTMLElement): boolean {
  if (typeof window === "undefined") return false
  
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}

export function isElementInViewport(element: HTMLElement): boolean {
  if (typeof window === "undefined") return false
  
  const rect = element.getBoundingClientRect()
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom >= 0 &&
    rect.left <= (window.innerWidth || document.documentElement.clientWidth) &&
    rect.right >= 0
  )
}

export function toggleFullScreen(): void {
  if (typeof document === "undefined") return
  
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch((err) => {
      console.error(
        `Error attempting to enable fullscreen: ${err.message} (${err.name})`
      )
    })
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    }
  }
}

export function isFullScreen(): boolean {
  if (typeof document === "undefined") return false
  
  return !!(document.fullscreenElement || document.webkitFullscreenElement)
}

export function formatPhoneNumber(phoneNumber: string): string {
  // Remove all non-digit characters
  const cleaned = ("" + phoneNumber).replace(/\D/g, "")
  
  // Check if the number is valid
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
  
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`
  }
  
  return phoneNumber
}

export function validateEmail(email: string): boolean {
  const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  return re.test(String(email).toLowerCase())
}

export function getBaseUrl() {
  if (typeof window !== "undefined") return ""
  // reference for vercel.com
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  // reference for render.com
  if (process.env.RENDER_INTERNAL_HOSTNAME)
    return `http://${process.env.RENDER_INTERNAL_HOSTNAME}:${process.env.PORT}`
  // assume localhost
  return `http://localhost:${process.env.PORT ?? 3000}`
}
