import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Icons } from "@/components/icons"

type NavItem = {
  title: string
  href: string
  icon: keyof typeof Icons
  roles?: string[]
  disabled?: boolean
}

const adminNavItems: NavItem[] = [
  {
    title: "Overview",
    href: "/dashboard/admin",
    icon: "dashboard",
    roles: ["admin"],
  },
  {
    title: "Users",
    href: "/dashboard/admin/users",
    icon: "users",
    roles: ["admin"],
  },
  {
    title: "Stores",
    href: "/dashboard/admin/stores",
    icon: "store",
    roles: ["admin", "store_owner"],
  },
  {
    title: "Ratings",
    href: "/dashboard/admin/ratings",
    icon: "star",
    roles: ["admin"],
  },
  {
    title: "Settings",
    href: "/dashboard/admin/settings",
    icon: "settings",
    roles: ["admin"],
  },
]

const storeOwnerNavItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard/store-owner",
    icon: "dashboard",
    roles: ["store_owner"],
  },
  {
    title: "My Stores",
    href: "/dashboard/store-owner/stores",
    icon: "store",
    roles: ["store_owner"],
  },
  {
    title: "Reviews",
    href: "/dashboard/store-owner/reviews",
    icon: "star",
    roles: ["store_owner"],
  },
  {
    title: "Analytics",
    href: "/dashboard/store-owner/analytics",
    icon: "barChart",
    roles: ["store_owner"],
  },
]

const userNavItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard/user",
    icon: "dashboard",
    roles: ["user"],
  },
  {
    title: "My Reviews",
    href: "/dashboard/user/reviews",
    icon: "star",
    roles: ["user"],
  },
  {
    title: "Saved Stores",
    href: "/dashboard/user/saved",
    icon: "bookmark",
    roles: ["user"],
  },
  {
    title: "Settings",
    href: "/dashboard/user/settings",
    icon: "settings",
    roles: ["user"],
  },
]

interface DashboardNavProps {
  userRole?: string
  className?: string
}

export function DashboardNav({ userRole, className, ...props }: DashboardNavProps) {
  const pathname = usePathname()
  
  // Get the appropriate nav items based on user role
  const getNavItems = () => {
    if (userRole === 'admin') return adminNavItems
    if (userRole === 'store_owner') return storeOwnerNavItems
    return userNavItems
  }
  
  const items = getNavItems()
  
  // Filter items based on user role if needed
  const filteredItems = items.filter((item) => {
    if (!item.roles) return true
    return item.roles.includes(userRole || '')
  })

  if (!filteredItems?.length) {
    return null
  }

  return (
    <nav className={cn("flex items-start space-y-2 px-2 py-4", className)} {...props}>
      <div className="w-full">
        {filteredItems.map((item, index) => {
          const Icon = Icons[item.icon as keyof typeof Icons] || Icons["arrowRight"]
          const isActive = pathname === item.href
          
          return (
            <Link
              key={index}
              href={item.disabled ? "#" : item.href}
              className={cn(
                "group flex w-full items-center rounded-md border border-transparent px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                item.disabled && "cursor-not-allowed opacity-60"
              )}
            >
              <Icon className="mr-3 h-4 w-4" />
              <span>{item.title}</span>
              {item.disabled && (
                <span className="ml-auto text-xs text-muted-foreground">Soon</span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
