import { createBrowserRouter, redirect, type RouteObject } from "react-router";
import type { ComponentType } from "react";

interface RouteMeta {
  path: string;
  auth?: boolean;
  roles?: string[];
}

type RouteComponent = ComponentType<unknown>;

interface PageModule {
  default: RouteComponent;
}

interface MetaModule {
  default: RouteMeta;
}

const pageModules: Record<string, PageModule> = import.meta.glob<PageModule>(
  "@/presentation/views/**/*.page.tsx",
  { eager: true }
);

const metaModules: Record<string, MetaModule> = import.meta.glob<MetaModule>(
  "@/presentation/views/**/*.meta.ts",
  { eager: true }
);

const metaData: Record<string, RouteMeta> = Object.entries(metaModules).reduce(
  (acc, [path, module]) => {
    const key = path.replace(/\.meta\.ts$/, "");
    acc[key] = module.default;
    return acc;
  },
  {} as Record<string, RouteMeta>
);

const routes = Object.entries(pageModules)
  .map(([path, mod]): RouteObject | null => {
    const Component = mod.default;
    const metaKey = path.replace(/\.page\.tsx$/, "");
    const meta = metaData[metaKey];

    if (!meta?.path) return null;

    return {
      path: meta.path,
      element: <Component />,
      loader: meta.auth
        ? async () => {
            const token = localStorage.getItem("token");
            if (!token) throw redirect("/login");

            const user = JSON.parse(localStorage.getItem("user") || "{}");
            if (meta.roles && !meta.roles.includes(user.role)) {
              throw redirect("/403");
            }

            return null;
          }
        : undefined,
    };
  })
  .filter((route): route is RouteObject => route !== null);

export const router = createBrowserRouter(routes);
