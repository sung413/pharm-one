import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import { HandoverMain } from '@/features/handover/handover.main';
import { ManualMain } from '@/features/manual/manual.main';
import { NoticeMain } from '@/features/notice/notice.main';
import { OrderMain } from '@/features/order/order.main';
import { SoldoutMain } from '@/features/soldout/soldout.main';
import { DefaultLayout } from '@/layouts/DefaultLayout';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter([
  // {
  //   path: '/auth',
  //   element: <Login />,
  // },
  {
    path: '/',
    element: <Navigate to="/order" replace />,
  },
  {
    element: <DefaultLayout />,
    children: [
      { path: 'order', element: <OrderMain /> },
      { path: 'notice', element: <NoticeMain /> },
      { path: 'manual', element: <ManualMain /> },
      { path: 'soldout', element: <SoldoutMain /> },
      { path: 'handover', element: <HandoverMain /> },
    ],
  },
], { basename });

export const RouteContainer = () => {
  return <RouterProvider router={router} />;
};
