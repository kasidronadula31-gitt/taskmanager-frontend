import { useEffect, useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography,
  Chip, CircularProgress, Alert
} from '@mui/material';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const [data, setData]   = useState(null);
  const [error, setError] = useState('');
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    api.get('/tasks/dashboard')
      .then(r => setData(r.data))
      .catch(() => setError('Failed to load dashboard'));
  }, []);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!data)  return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

  const stats = [
    { label: 'To Do',       value: data.todo,        color: '#6c63ff', bg: '#ede9ff' },
    { label: 'In Progress', value: data.inProgress,  color: '#ff9800', bg: '#fff3e0' },
    { label: 'Done',        value: data.done,         color: '#4caf50', bg: '#e8f5e9' },
    { label: 'Overdue',     value: data.overdue,      color: '#f44336', bg: '#fdecea' },
  ];

  return (
    // ── outer box centers everything horizontally ──
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100%',
        bgcolor: '#12101f',
        p: 7,
      }}
    >
      {/* ── content column, max width so it doesn't stretch too wide ── */}
      <Box sx={{ width: '100%', maxWidth: 860 }}>

        {/* Header */}
        <Typography variant="h4" fontWeight={700} mb={0.5} sx={{ color: '#fff', marginBottom:'6px'}}>
          Welcome, {user?.name} 👋
        </Typography>
        <Chip
          label={isAdmin ? '👑 Admin' : '👤 Member'}
          sx={{ mb: 4, bgcolor: isAdmin ? '#6c63ff' : '#2e2b4a', color: '#fff' }}
        />

        {/* Stats */}
        <Grid container spacing={2} mb={4}>
          {stats.map(s => (
            <Grid item xs={6} md={3} key={s.label}>
              <Card sx={{ borderRadius: 3, bgcolor: '#1a1830', border: '1px solid #2e2b4a' }}>
                <CardContent>
                  <Typography variant="h3" fontWeight={700} sx={{ color: s.color }}>
                    {s.value}
                  </Typography>
                  <Typography sx={{ color: '#888', fontSize: 14 }}>{s.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* My Projects */}
        <Typography variant="h5" fontWeight={600} mb={2} sx={{ color: '#fff' ,margin:'15px '}}>
          My Projects
        </Typography>
        <Grid container spacing={2} mb={4}>
          {data.projectRoles?.length === 0 ? (
            <Grid item xs={12}>
              <Typography sx={{ color: '#555' }}>
                {isAdmin
                  ? 'No projects yet. Go to Projects to create one.'
                  : 'You have not been added to any project yet.'}
              </Typography>
            </Grid>
          ) : (
            data.projectRoles?.map(p => (
              <Grid item xs={12} sm={6} md={4} key={p.projectId}>
                <Card sx={{ borderRadius: 3, bgcolor: '#1a1830', border: '1px solid #2e2b4a' }}>
                  <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography fontWeight={600} sx={{ color: '#fff' }}>{p.projectName}</Typography>
                    <Chip
                      label={p.role}
                      size="small"
                      sx={{ bgcolor: p.role === 'ADMIN' ? '#6c63ff' : '#2e2b4a', color: '#fff' }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>

        {/* My Tasks */}
        <Typography variant="h5" fontWeight={600} mb={2} sx={{ color: '#fff' ,margin:'15px'}}>
          My Assigned Tasks
        </Typography>
        {data.tasks?.length === 0 ? (
          <Typography sx={{ color: '#555' }}>No tasks assigned to you yet.</Typography>
        ) : (
          data.tasks?.map(task => (
            <Card key={task.id} sx={{ mb: 1.5, borderRadius: 3, bgcolor: '#1a1830', border: '1px solid #2e2b4a' }}>
              <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography fontWeight={600} sx={{ color: '#fff' }}>{task.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#888' }}>
                    {task.project?.name} &nbsp;•&nbsp; Due: {task.dueDate ?? 'No date'}
                  </Typography>
                </Box>
                <Chip
                  label={task.status?.replace('_', ' ')}
                  size="small"
                  color={task.status === 'DONE' ? 'success' : task.status === 'IN_PROGRESS' ? 'warning' : 'default'}
                />
              </CardContent>
            </Card>
          ))
        )}

      </Box>
    </Box>
  );
}