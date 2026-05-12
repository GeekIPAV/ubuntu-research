import { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth, AppRole } from "@/hooks/use-auth";
import { useComponentAccess } from "@/hooks/use-component-access";

interface AccessControlProps {
  /** Component permission key (looked up in `component_permissions` table). */
  componentKey?: string;
  /** Static role gate fallback when no DB key is provided. */
  roles?: AppRole[];
  /** Element shown while permissions are loading. Defaults to a Skeleton. */
  loadingFallback?: ReactNode;
  /** Element shown when access is denied. Defaults to null. */
  fallback?: ReactNode;
  children: ReactNode;
}

export function AccessControl({
  componentKey,
  roles,
  loadingFallback,
  fallback = null,
  children,
}: AccessControlProps) {
  const { role, isAdmin, loading } = useAuth();
  const { isVisible, isLoading } = useComponentAccess();

  if (loading || (componentKey && isLoading)) {
    return <>{loadingFallback ?? <Skeleton className="h-32 w-full rounded-xl" />}</>;
  }

  if (isAdmin) return <>{children}</>;

  if (roles && role && !roles.includes(role)) return <>{fallback}</>;
  if (componentKey && !isVisible(componentKey)) return <>{fallback}</>;

  return <>{children}</>;
}

export function useHasAccess(componentKey?: string, roles?: AppRole[]) {
  const { role, isAdmin } = useAuth();
  const { isVisible } = useComponentAccess();
  if (isAdmin) return true;
  if (roles && role && !roles.includes(role)) return false;
  if (componentKey && !isVisible(componentKey)) return false;
  return true;
}
