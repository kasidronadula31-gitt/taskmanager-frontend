import { useState } from 'react';
import { Box, Typography, TextField, Button, Alert } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Login() {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.role, data.name, data.userId);
      navigate('/dashboard');
    } catch {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    'Role-based access (Admin / Member)',
    'Real-time task tracking',
    'Overdue alerts at a glance',
  ];

  return (
    <Box
      sx={{
    display: 'flex',
    width: '90%',
    minHeight: '100vh',
    bgcolor: '#12101f',
    justifyContent: 'center',
    alignItems: 'center',    // ← centers everything vertically
      }}
    >
      {/* ── Left branding panel ── */}
      <Box
        sx={{
      width: 820,
      flexShrink: 0,
      display: { xs: 'none', md: 'flex' },
      flexDirection: 'column',
      justifyContent: 'center',
      px: 5,
      py: 6,
        }}
      >
        <Typography
          component={Link}
          to="/signup"
          sx={{
            color: '#888',
            fontSize: 14,
            textDecoration: 'none',
            mb: 6,        // ← reduced from 8
            display: 'block',
            '&:hover': { color: '#fff' },
          }}
        >
          ← Back
        </Typography>

        <Typography
          sx={{
            color: '#fff',
            fontSize: '3rem',
            fontWeight: 800,
            lineHeight: 1.15,
            mb: 0.5,
          }}
        >
          Ship work,
        </Typography>

        <Typography
          sx={{
            fontSize: '3rem',
            fontWeight: 800,
            lineHeight: 1.15,
            mb: 3,
            background: 'linear-gradient(90deg, #a78bfa, #7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          not status meetings.
        </Typography>

        <Typography sx={{ color: '#888', fontSize: 15, mb: 4, maxWidth: 400, lineHeight: 1.7 }}>
          TaskManager is the team task manager built for focus.
          Projects, assignments, and progress — all in one place.
        </Typography>

        {features.map(f => (
          <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.8 }}>
            <Box
              sx={{
                width: 22, height: 22,
                borderRadius: '50%',
                border: '1.5px solid #a78bfa',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Typography sx={{ color: '#a78bfa', fontSize: 12, lineHeight: 1 }}>✓</Typography>
            </Box>
            <Typography sx={{ color: '#ccc', fontSize: 15 }}>{f}</Typography>
          </Box>
        ))}
      </Box>

      {/* ── Right form panel ── */}
      <Box
        sx={{
      width: 420,
      flexShrink: 0,
      bgcolor: '#1a1830',
      borderRadius: 3,        // ← gives it a card feel when centered
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      px: 5,
      py: 6,
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 360 }}>  {/* ← reduced from 380 */}

          <Typography sx={{ color: '#fff', fontSize: '1.6rem', fontWeight: 700, mb: 0.5 }}>
            Sign in
          </Typography>
          <Typography sx={{ color: '#888', fontSize: 14, mb: 4 }}>
            Welcome back to TaskManager.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Typography sx={{ color: '#ccc', fontSize: 13, fontWeight: 500, mb: 0.8 }}>
            Email
          </Typography>
          <TextField
            fullWidth
            placeholder="you@example.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            sx={{ mb: 2.5, ...inputStyle }}
          />

          <Typography sx={{ color: '#ccc', fontSize: 13, fontWeight: 500, mb: 0.8 }}>
            Password
          </Typography>
          <TextField
            fullWidth
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            sx={{ mb: 3.5, ...inputStyle }}
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              background: 'linear-gradient(90deg, #a78bfa, #7c3aed)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 15,
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              boxShadow: 'none',
              mb: 2.5,
              '&:hover': {
                background: 'linear-gradient(90deg, #9270f5, #6d28d9)',
                boxShadow: '0 0 20px #7c3aed55',
              },
              '&:disabled': { opacity: 0.6 },
            }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>

          <Typography align="center" sx={{ color: '#888', fontSize: 13 }}>
            No account?{' '}
            <Link to="/signup" style={{ color: '#a78bfa', textDecoration: 'none', fontWeight: 600 }}>
              Sign up
            </Link>
          </Typography>
          <Typography align="center" sx={{ color: '#444', fontSize: 12, mt: 1.5 }}>
            First user becomes Admin automatically.
          </Typography>

        </Box>
      </Box>
    </Box>
  );
}

const inputStyle = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#0e0c1e',
    borderRadius: 1.5,
    '& fieldset': { borderColor: '#2e2b4a' },
    '&:hover fieldset': { borderColor: '#6d4aff' },
    '&.Mui-focused fieldset': { borderColor: '#a78bfa', borderWidth: 1.5 },
    input: {
      color: '#fff',
      fontSize: 14,
      py: 1.5,
      '&::placeholder': { color: '#555', opacity: 1 },
    },
  },
};