import { createBrowserRouter, RouterProvider } from 'react-router';
import { GuideMain } from '@/features/guide/guide.main';
import { LocationMain } from '@/features/location/location.main';
import { HandoverMain } from '@/features/handover/handover.main';
import { HomeMain } from '@/features/home/home.main';
import { ManualMain } from '@/features/manual/manual.main';
import { NoticeMain } from '@/features/notice/notice.main';
import { OrderMain } from '@/features/order/order.main';
import { ScheduleMain } from '@/features/schedule/schedule.main';
import { SoldoutMain } from '@/features/soldout/soldout.main';
import { TodoMain } from '@/features/todo/todo.main';
import { StaffMain } from '@/features/auth/staff.main';
import { AuthProvider } from '@/features/auth/auth';
import { DefaultLayout } from '@/layouts/DefaultLayout';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const startAtHome = () => {
  const started = window as Window & { __pharmOneStarted?: boolean }
  if (started.__pharmOneStarted) return
  started.__pharmOneStarted = true

  const base = basename === '/' ? '' : basename
  const { pathname, search, hash } = window.location
  const inApp = pathname === base || pathname.startsWith(`${base}/`)
  if (!inApp) return

  const routePath = pathname.slice(base.length) || '/'
  if (routePath === '/') return

  window.history.replaceState(null, '', `${base}/${search}${hash}`)
}

startAtHome()

const router = createBrowserRouter([
  {
    element: <DefaultLayout />,
    children: [
      { index: true, element: <HomeMain /> },
      { path: 'order', element: <OrderMain /> },
      { path: 'handover', element: <HandoverMain /> },
      { path: 'soldout', element: <SoldoutMain /> },
      { path: 'guide', element: <GuideMain /> },
      { path: 'notice', element: <NoticeMain /> },
      { path: 'schedule', element: <ScheduleMain /> },
      { path: 'manual', element: <ManualMain /> },
      { path: 'location', element: <LocationMain /> },
      { path: 'todo', element: <TodoMain /> },
      { path: 'staff', element: <StaffMain /> },
    ],
  },
], { basename });

export const RouteContainer = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
};
