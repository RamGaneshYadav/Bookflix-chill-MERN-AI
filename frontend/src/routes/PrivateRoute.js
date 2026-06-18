import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ children, adminOnly = false }) => {
  const auth = useSelector((state) => state.auth);
  if (!auth.user) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && auth.user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default PrivateRoute;
