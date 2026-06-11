import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Provider } from 'react-redux';
import theme from './theme';
import { store } from './store';
import Layout from './components/layout/Layout';
import AdminLayout from './components/layout/AdminLayout';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminPosts from './pages/AdminPosts';
import AdminPostEdit from './pages/AdminPostEdit';
import AdminCategories from './pages/AdminCategories';
import ProtectedRoute from './components/common/ProtectedRoute';
import CreatePostPage from './pages/CreatePostPage';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Routes>
            {/* Public routes with main Layout */}
            <Route
              path="/*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/blog/:slug" element={<BlogPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="*" element={<HomePage />} />
                    <Route path="/create-post" element={<CreatePostPage />} />
                  </Routes>
                </Layout>
              }
            />

            {/* Admin routes with AdminLayout */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <AdminLayout>
                    <Routes>
                      <Route path="/" element={<AdminDashboard />} />
                      <Route path="/posts" element={<AdminPosts />} />
                      <Route path="/posts/new" element={<AdminPostEdit />} />
                      <Route path="/posts/:id/edit" element={<AdminPostEdit />} />
                      <Route path="/categories" element={<AdminCategories />} />
                    </Routes>
                  </AdminLayout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;