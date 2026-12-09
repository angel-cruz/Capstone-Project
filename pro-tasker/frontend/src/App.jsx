import { Routes, Route } from 'react-router-dom';

import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import PublicRoute from './components/PublicRoute.jsx';

import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreateProject from './pages/CreateProject.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import EditProject from './pages/EditProject.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Available to everyone */}
        <Route index element={<Home />} />

        {/* Available to unauthenticated users */}
        <Route element={<PublicRoute />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Authentication required */}
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<Dashboard />} />

          <Route path="projects/new" element={<CreateProject />} />

          <Route path="projects/:id" element={<ProjectDetails />} />

          <Route path="projects/:id/edit" element={<EditProject />} />
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
