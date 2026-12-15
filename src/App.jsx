import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Curriculum from './pages/Curriculum';
import Instructor from './pages/Instructor';
import Reviews from './pages/Reviews';
import Pricing from './pages/Pricing';
import Apply from './pages/Apply';
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/curriculum', element: <Curriculum /> },
      { path: '/instructor', element: <Instructor /> },
      { path: '/reviews', element: <Reviews /> },
      { path: '/pricing', element: <Pricing /> },
      { path: '/apply', element: <Apply /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
