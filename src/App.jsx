import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated, selectCurrentUser } from './store/slices/authSlice';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import { PATHS, routesConfig } from './routes/config';
import PermissionGuard from './components/PermissionGuard';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

function App() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);

  const renderRoutes = (routes) => {
    return routes.map((route, index) => {
      const { element: Component, props = {}, children, isPublic, index: isIndexRoute, path, requiredPermission } = route;
      let element = <Component {...props} />;

      if (isPublic && (path === PATHS.LOGIN || path === PATHS.CUSTOMER_LOGIN)) {
        element = !isAuthenticated ? <Component /> : <Navigate to={user?.EmployeeType === 'CUSTOMER' ? PATHS.CUSTOMER_PORTAL : PATHS.WELCOME} state={{ from: 'login' }} replace />;
      } else if (requiredPermission) {
        element = <PermissionGuard requiredPermission={requiredPermission}><Component {...props} /></PermissionGuard>;
      }

      if (isIndexRoute) return <Route key={`index-${index}`} index element={element} />;
      if (children) return <Route key={path || `wrapper-${index}`} path={path} element={element}>{renderRoutes(children)}</Route>;
      return <Route key={path} path={path} element={element} />;
    });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <BrowserRouter>
        <div className="app-root min-h-screen font-sans">
          <Routes>{renderRoutes(routesConfig)}</Routes>
        </div>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme="dark"
          toastStyle={{
            background: 'oklch(0.21 0.04 240)',
            color: 'oklch(0.98 0.008 210)',
            border: '1px solid oklch(1 0 0 / 12%)',
            borderRadius: '1rem',
          }}
        />
      </BrowserRouter>
    </LocalizationProvider>
  );
}

export default App;
