import { RouterProvider } from 'react-router';
import { router } from './routes';
import { MockPlatformProvider } from './state/MockPlatformContext';
import '../styles/fonts.css';
import '../styles/theme.css';

export default function App() {
  return (
    <MockPlatformProvider>
      <RouterProvider router={router} />
    </MockPlatformProvider>
  );
}
