import { useState } from 'react';
import {
  Box, Typography, TextField, Button,
  ToggleButton, ToggleButtonGroup, Alert
} from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Signup() {
  const [form, setForm]       = useState({ name: '', email: '', password: '', role: 'MEMBER' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) {
      setError('All fields are required'); return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/signup', form);
      login(data.token, data.role, data.name, data.userId);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        minHeight: '100vh',
        bgcolor: '#12101f',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Box
        sx={{
          width: 420,
          bgcolor: '#1a1830',
          borderRadius: 3,
          px: 5,
          py: 5,
        }}
      >
        <Typography sx={{ color: '#fff', fontSize: '1.6rem', fontWeight: 700, mb: 0.5 }}>
          Create account
        </Typography>
        <Typography sx={{ color: '#888', fontSize: 14, mb: 3 }}>
          Join TaskManager to collaborate on projects
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {/* Role selector */}
        <Typography sx={{ color: '#ccc', fontSize: 13, fontWeight: 500, mb: 1 }}>
          I am joining as
        </Typography>
        <ToggleButtonGroup
          value={form.role}
          exclusive
          onChange={(e, val) => val && setForm({ ...form, role: val })}
          fullWidth
          sx={{ mb: 3 }}
        >
          <ToggleButton
            value="ADMIN"
            sx={{
              fontWeight: 600,
              fontSize: 13,
              color: '#888',
              borderColor: '#2e2b4a',
              bgcolor: '#0e0c1e',
              '&.Mui-selected': {
                bgcolor: '#3b1fa8',
                color: '#fff',
                borderColor: '#a78bfa',
              },
              '&.Mui-selected:hover': { bgcolor: '#4a28c4' },
              '&:hover': { bgcolor: '#1a1535' },
            }}
          >
            👑 Admin
          </ToggleButton>
          <ToggleButton
            value="MEMBER"
            sx={{
              fontWeight: 600,
              fontSize: 13,
              color: '#888',
              borderColor: '#2e2b4a',
              bgcolor: '#0e0c1e',
              '&.Mui-selected': {
                bgcolor: '#3b1fa8',
                color: '#fff',
                borderColor: '#a78bfa',
              },
              '&.Mui-selected:hover': { bgcolor: '#4a28c4' },
              '&:hover': { bgcolor: '#1a1535' },
            }}
          >
            👤 Member
          </ToggleButton>
        </ToggleButtonGroup>

        {/* Full Name */}
        <Typography sx={{ color: '#ccc', fontSize: 13, fontWeight: 500, mb: 0.8 }}>
          Full Name
        </Typography>
        <TextField
          fullWidth
          placeholder="John Doe"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          sx={{ mb: 2.5, ...inputStyle }}
        />

        {/* Email */}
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

        {/* Password */}
        <Typography sx={{ color: '#ccc', fontSize: 13, fontWeight: 500, mb: 0.8 }}>
          Password
        </Typography>
        <TextField
          fullWidth
          type="password"
          placeholder="min. 6 characters"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          sx={{ mb: 3, ...inputStyle }}
        />

        {/* Submit */}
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
          {loading ? 'Creating account...' : 'Create account'}
        </Button>

        <Typography align="center" sx={{ color: '#888', fontSize: 13 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#a78bfa', textDecoration: 'none', fontWeight: 600 }}>
            Sign in
          </Link>
        </Typography>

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