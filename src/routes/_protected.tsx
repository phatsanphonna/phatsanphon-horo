import { createFileRoute, redirect, Outlet } from '@tanstack/react-router'
import { ensureSession } from '@/lib/auth.functions'

export const Route = createFileRoute('/_protected')({
  beforeLoad: async ({ location }) => {
    try {
      const session = await ensureSession();
      return { user: session.user };
    } catch (error) {
      throw redirect({
        to: "/signin",
        search: { redirect: location.href },
      });
    }
  },
  component: () => <Outlet />,
})