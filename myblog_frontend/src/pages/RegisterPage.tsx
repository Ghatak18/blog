import { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
} from '@mui/material';
import { Visibility, VisibilityOff, Person, Email, Lock } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../store';
import { register } from '../store/authSlice';

const RegisterPage = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '', displayName: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {user, token, loading, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (token && user) {
        if(user.role === 'admin'){
            navigate('/admin', { replace: true });
        }
        else {
      navigate('/', { replace: true });
    }
    }
  }, [token, user,navigate]);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!form.username || form.username.length < 3) errors.username = 'Min 3 characters';
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Valid email required';
    if (!form.password || form.password.length < 6) errors.password = 'Min 6 characters';
    if (!form.displayName) errors.displayName = 'Display name is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (validate()) dispatch(register(form));
//   };
  const handleSubmit = (e: React.SyntheticEvent) => {
  e.preventDefault();
  if (validate()) dispatch(register(form));
    };

  return (
    <Box sx={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2 }}>
      <Card sx={{ maxWidth: 440, width: '100%', p: { xs: 2, sm: 4 }, borderRadius: '20px' }}>
        <CardContent sx={{ p: '0 !important' }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontSize: { xs: '1.5rem', sm: '1.75rem' } }}>
              Create account
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Start your blogging journey
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: '12px' }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField label="Display Name" fullWidth value={form.displayName} onChange={handleChange('displayName')} error={!!formErrors.displayName} helperText={formErrors.displayName} sx={{ mb: 2.5 }}
              slotProps={{ input: { startAdornment: (<InputAdornment position="start"><Person sx={{ color: 'text.secondary', fontSize: 20 }} /></InputAdornment>) } }} />
            <TextField label="Username" fullWidth value={form.username} onChange={handleChange('username')} error={!!formErrors.username} helperText={formErrors.username} sx={{ mb: 2.5 }}
              slotProps={{ input: { startAdornment: (<InputAdornment position="start"><Person sx={{ color: 'text.secondary', fontSize: 20 }} /></InputAdornment>) } }} />
            <TextField label="Email" type="email" fullWidth value={form.email} onChange={handleChange('email')} error={!!formErrors.email} helperText={formErrors.email} sx={{ mb: 2.5 }}
              slotProps={{ input: { startAdornment: (<InputAdornment position="start"><Email sx={{ color: 'text.secondary', fontSize: 20 }} /></InputAdornment>) } }} />
            <TextField label="Password" type={showPassword ? 'text' : 'password'} fullWidth value={form.password} onChange={handleChange('password')} error={!!formErrors.password} helperText={formErrors.password} sx={{ mb: 3 }}
              slotProps={{ input: {
                startAdornment: (<InputAdornment position="start"><Lock sx={{ color: 'text.secondary', fontSize: 20 }} /></InputAdornment>),
                endAdornment: (<InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment>),
              }}} />

            <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}
              sx={{ py: 1.5, borderRadius: '12px', fontWeight: 700, fontSize: '1rem', textTransform: 'none' }}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
            </Button>
          </Box>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Already have an account?{' '}
              <Box component={RouterLink} to="/login" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                Sign in
              </Box>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterPage;