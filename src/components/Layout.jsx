import {
  Box, Drawer, List, ListItemButton, ListItemIcon,
  ListItemText, Toolbar, Typography, Button, Chip, Divider
} from '@mui/material';
import DashboardIcon  from '@mui/icons-material/Dashboard';
import FolderIcon     from '@mui/icons-material/Folder';
import TaskIcon       from '@mui/icons-material/Task';
import LogoutIcon     from '@mui/icons-material/Logout';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DRAWER_WIDTH = 240;

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> },
  { label: 'Projects',  path: '/projects',  icon: <FolderIcon /> },
  { label: 'Tasks',     path: '/tasks',     icon: <TaskIcon /> },
];

export default function Layout() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { user, logout, isAdmin } = useAuth();

  return (
    <Box sx={{ display: 'flex' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            bgcolor: '#1e1e2e',
            color: '#fff',
          },
        }}
      >
        <Toolbar sx={{ flexDirection: 'column', alignItems: 'flex-start', pt: 2, pb: 1 }}>
          <Typography fontWeight={700} fontSize={20} color="#fff">
            TaskManager
          </Typography>
          <Typography fontSize={12} color="#aaa" mt={0.5}>{user?.name}</Typography>
          <Chip
            label={isAdmin ? 'Admin' : 'Member'}
            size="small"
            sx={{
              mt: 0.5,
              bgcolor: isAdmin ? '#6c63ff' : '#444',
              color: '#fff',
              fontSize: 11
            }}
          />
        </Toolbar>

        <Divider sx={{ borderColor: '#333' }} />

        <List sx={{ mt: 1 }}>
          {navItems.map(item => (
            <ListItemButton
              key={item.path}
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                mx: 1, borderRadius: 2, mb: 0.5,
                '&.Mui-selected': { bgcolor: '#6c63ff33' },
                '&:hover': { bgcolor: '#6c63ff22' },
                color: '#ddd',
              }}
            >
              <ListItemIcon sx={{ color: '#aaa', minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14 }} />
            </ListItemButton>
          ))}
        </List>

        <Box mt="auto" p={2}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<LogoutIcon />}
            onClick={logout}
            sx={{ borderColor: '#555', color: '#aaa', '&:hover': { borderColor: '#fff', color: '#fff' } }}
          >
            Logout
          </Button>
        </Box>
      </Drawer>

      <Box component="main" sx={{     flexGrow: 1,
    bgcolor: '#12101f',
    minHeight: '100vh',
    overflow: 'auto',
    p: 3, }}>
        <Outlet />
      </Box>
    </Box>
  );
}