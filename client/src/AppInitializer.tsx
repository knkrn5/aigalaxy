import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { globalAxios } from './api/axios';
import { setUserInfo, clearUserInfo } from './stores/slices/userSlice';
import BrandLoadingPage from './components/BrandLoadingPage';

export default function AppInitializer({ children }: { children: React.ReactNode }) {
  const [isInitializing, setIsInitializing] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Just calling a cheap endpoint that checks if the cookie is valid
        // Your globalAxios interceptor already catches header flags and sets Redux!
        await globalAxios.get('/auth/is-authenticated'); 
      } catch (err) {
        // If it fails, they aren't logged in. Clear store just in case.
        dispatch(clearUserInfo());
      } finally {
        // Once the check is done, reveal the app
        setIsInitializing(false);
      }
    };

    initAuth();
  }, [dispatch]);

  if (isInitializing) {
    return <BrandLoadingPage />; // Show a full screen loader here
  }

  // Once initialized, render React Router. 
  // By now, Redux is populated safely and routeGuards can run instantly.
  return <>{children}</>; 
}