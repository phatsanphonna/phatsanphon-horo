import { createFileRoute, redirect, Outlet } from '@tanstack/react-router'
import { getSession } from '@/lib/functions/auth'

export const Route = createFileRoute('/_protected')({
  beforeLoad: async ({ location }) => {
    const session = await getSession();
    if (!session) {
      throw redirect({
        to: "/signin",
        search: { redirect: location.href },
      });
    }
    return { user: session.user };
  },
  component: () => <Outlet />,
})