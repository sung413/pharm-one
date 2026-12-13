import { createBrowserRouter, RouterProvider } from 'react-router';
import { GuideMain } from '@/features/guide/guide.main';
import { LocationMain } from '@/features/location/location.main';
import { HandoverMain } from '@/features/handover/handover.main';
import { HomeMain } from '@/features/home/home.main';
import { ManualMain } from '@/features/manual/manual.main';
import { NoticeMain } from '@/features/notice/notice.main';
import { OrderMain } from '@/features/order/order.main';
import { SoldoutMain } from '@/features/soldout/soldout.main';
import { TodoMain } from '@/features/todo/todo.main';
import { DefaultLayout } from '@/layouts/DefaultLayout';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter([
  // {
  //   path: '/auth',
  //   element: <Login />,
  // },
  {
    element: <DefaultLayout />,
    children: [
      { index: true, element: <HomeMain /> },
      { path: 'order', element: <OrderMain /> },
      { path: 'handover', element: <HandoverMain /> },
      { path: 'soldout', element: <SoldoutMain /> },
      { path: 'guide', element: <GuideMain /> },
      { path: 'notice', element: <NoticeMain /> },
      { path: 'manual', element: <ManualMain /> },
      { path: 'location', element: <LocationMain /> },
      { path: 'todo', element: <TodoMain /> },
    ],
  },
], { basename });

export const RouteContainer = () => {
  return <RouterProvider router={router} />;
};
