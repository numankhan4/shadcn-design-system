"use client"

import * as React from "react"
import { MultiStepRoot, MultiStepRootProps } from "./multi-step-root"

export interface MultiStepRouterProps extends Omit<MultiStepRootProps, "activeStep" | "onStepChange"> {
  routes: string[]
  basePath?: string
  onRouteChange?: (route: string, step: number) => void
  getCurrentRoute?: () => string
  navigateToRoute?: (route: string) => void
}

/**
 * MultiStepRouter - Integrates MultiStep with routing (Next.js, React Router, etc.)
 * 
 * @example
 * // Next.js App Router
 * import { useRouter, usePathname } from "next/navigation"
 * 
 * <MultiStepRouter
 *   totalSteps={3}
 *   routes={["/step-1", "/step-2", "/step-3"]}
 *   basePath="/onboarding"
 *   getCurrentRoute={() => usePathname()}
 *   navigateToRoute={(route) => router.push(route)}
 * >
 *   {children}
 * </MultiStepRouter>
 */
export const MultiStepRouter = React.forwardRef<HTMLDivElement, MultiStepRouterProps>(
  (
    {
      routes,
      basePath = "",
      onRouteChange,
      getCurrentRoute,
      navigateToRoute,
      totalSteps,
      children,
      ...props
    },
    ref
  ) => {
    // Validate routes match totalSteps
    if (routes.length !== totalSteps) {
      console.warn(
        `MultiStepRouter: routes.length (${routes.length}) does not match totalSteps (${totalSteps})`
      )
    }

    // Get current route from external source (Next.js, React Router, etc.)
    const currentRoute = getCurrentRoute?.() || ""
    
    // Calculate active step from current route
    const getStepFromRoute = React.useCallback((route: string): number => {
      const cleanRoute = route.replace(basePath, "")
      const stepIndex = routes.findIndex(r => cleanRoute === r || cleanRoute.startsWith(r))
      return stepIndex >= 0 ? stepIndex : 0
    }, [routes, basePath])

    const activeStep = React.useMemo(() => {
      return getStepFromRoute(currentRoute)
    }, [currentRoute, getStepFromRoute])

    // Handle step changes by navigating to routes
    const handleStepChange = React.useCallback((step: number) => {
      if (step < 0 || step >= routes.length) return
      
      const route = routes[step]
      const fullRoute = basePath ? `${basePath}${route}` : route
      
      onRouteChange?.(route, step)
      navigateToRoute?.(fullRoute)
    }, [routes, basePath, onRouteChange, navigateToRoute])

    return (
      <MultiStepRoot
        ref={ref}
        totalSteps={totalSteps}
        activeStep={activeStep}
        onStepChange={handleStepChange}
        {...props}
      >
        {children}
      </MultiStepRoot>
    )
  }
)

MultiStepRouter.displayName = "MultiStepRouter"
