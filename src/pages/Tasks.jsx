import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  CircularProgress,
  Alert,
} from '@mui/material';

import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const STATUS_LIST = ['TODO', 'IN_PROGRESS', 'DONE'];

const STATUS_LABEL = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};

const STATUS_COLOR = {
  TODO: '#a78bfa',
  IN_PROGRESS: '#f59e0b',
  DONE: '#34d399',
};

const dark = {
  bg: '#12101f',
  card: '#1a1830',
  border: '#2e2b4a',
  text: '#ffffff',
  muted: '#888',
};

const selectSx = {
  bgcolor: dark.card,
  borderRadius: 2,

  '& .MuiSelect-select': {
    color: dark.text,
  },

  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: dark.border,
  },

  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: '#a78bfa',
  },

  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#a78bfa',
  },

  '& .MuiSvgIcon-root': {
    color: dark.muted,
  },
};

const inputSx = {
  '& .MuiOutlinedInput-root': {
    bgcolor: dark.bg,
    borderRadius: 2,

    '& fieldset': {
      borderColor: dark.border,
    },

    '&:hover fieldset': {
      borderColor: '#a78bfa',
    },

    '&.Mui-focused fieldset': {
      borderColor: '#a78bfa',
    },
  },

  '& .MuiInputBase-input': {
    color: dark.text,
  },

  '& .MuiInputLabel-root': {
    color: dark.muted,
  },

  '& .MuiInputLabel-root.Mui-focused': {
    color: '#a78bfa',
  },

  '& textarea': {
    color: dark.text,
  },
};

const purpleBtn = {
  background: 'linear-gradient(90deg, #a78bfa, #7c3aed)',
  color: '#fff',
  fontWeight: 700,
  textTransform: 'none',
  boxShadow: 'none',
  borderRadius: 2,

  '&:hover': {
    background: 'linear-gradient(90deg, #9270f5, #6d28d9)',
  },
};

export default function Tasks() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const [tasks, setTasks] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    description: '',
    assigneeEmail: '',
    dueDate: '',
  });

  const { isAdmin } = useAuth();

  useEffect(() => {
    api.get('/projects').then((r) => setProjects(r.data));
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    setLoading(true);

    Promise.all([
      api.get(`/tasks/project/${selectedProject}`),
      api.get(`/projects/${selectedProject}/members`),
    ])
      .then(([t, m]) => {
        setTasks(t.data);
        setMembers(m.data);
      })
      .finally(() => setLoading(false));
  }, [selectedProject]);

  const updateStatus = async (taskId, status) => {
    await api.put(`/tasks/${taskId}/status?status=${status}`);

    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status } : t
      )
    );
  };

  const createTask = async () => {
    if (!form.title || !form.assigneeEmail) {
      setError('Title and assignee required');
      return;
    }

    try {
      await api.post('/tasks', {
        ...form,
        projectId: selectedProject,
      });

      setOpen(false);

      setForm({
        title: '',
        description: '',
        assigneeEmail: '',
        dueDate: '',
      });

      setError('');

      api
        .get(`/tasks/project/${selectedProject}`)
        .then((r) => setTasks(r.data));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to create task'
      );
    }
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);

    setTasks((prev) =>
      prev.filter((t) => t.id !== id)
    );
  };

  return (
    <Box
      sx={{
        p: 3,
        bgcolor: dark.bg,
        minHeight: '100vh',
      }}
    >
      {/* HEADER */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          sx={{ color: dark.text , margin:'5px' }}
        >
          Tasks
        </Typography>

        {isAdmin && selectedProject && (
          <Button
            variant="contained"
            onClick={() => setOpen(true)}
            sx={{purpleBtn , margin:'20px'}}
          >
            + New Task
          </Button>
        )}
      </Box>

      {/* PROJECT SELECT */}
      <FormControl sx={{ minWidth: 260, mb: 3 }}>
        <InputLabel
          sx={{
            color: dark.muted,

            '&.Mui-focused': {
              color: '#a78bfa',
            },
          }}
        >
          Select Project
        </InputLabel>

        <Select
          value={selectedProject}
          label="Select Project"
          onChange={(e) =>
            setSelectedProject(e.target.value)
          }
          sx={selectSx}
        >
          {projects.map((p) => (
            <MenuItem
              key={p.id}
              value={p.id}
              sx={{
                bgcolor: dark.card,
                color: dark.text,

                '&:hover': {
                  bgcolor: dark.border,
                },
              }}
            >
              {p.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* EMPTY */}
      {!selectedProject && (
        <Alert
          severity="info"
          sx={{
            bgcolor: dark.card,
            color: '#a78bfa',
            border: `1px solid ${dark.border}`,
            borderRadius: 2,

            '& .MuiAlert-icon': {
              color: '#a78bfa',
            },
          }}
        >
          Select a project to view its tasks.
        </Alert>
      )}

      {/* LOADING */}
      {!selectedProject ? null : loading ? (
        <Box
          display="flex"
          justifyContent="center"
          mt={6}
        >
          <CircularProgress
            sx={{ color: '#a78bfa' }}
          />
        </Box>
      ) : (
        <Grid container spacing={2}>
          {STATUS_LIST.map((status) => {
            const filtered = tasks.filter(
              (t) => t.status === status
            );

            return (
              <Grid
                item
                xs={12}
                md={4}
                key={status}
              >
                <Box
                  sx={{
                    bgcolor: dark.card,
                    borderRadius: 3,
                    p: 2,
                    minHeight: 300,
                    border: `1px solid ${dark.border}`,
                  }}
                >
                  {/* COLUMN HEADER */}
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                    mb={2}
                  >
                    <Typography
                      fontWeight={700}
                      fontSize={14}
                      sx={{
                        color:
                          STATUS_COLOR[status],
                      }}
                    >
                      {STATUS_LABEL[status]}
                    </Typography>

                    <Chip
                      label={filtered.length}
                      size="small"
                      sx={{
                        bgcolor: dark.border,
                        color:
                          STATUS_COLOR[status],
                        fontWeight: 700,
                      }}
                    />
                  </Box>

                  {/* TASKS */}
                  {filtered.map((task) => (
                    <Card
                      key={task.id}
                      sx={{
                        mb: 1.5,
                        borderRadius: 2,
                        bgcolor: dark.bg,
                        border: `1px solid ${dark.border}`,
                        boxShadow: 'none',
                      }}
                    >
                      <CardContent
                        sx={{
                          pb: '12px !important',
                        }}
                      >
                        <Typography
                          fontWeight={600}
                          fontSize={14}
                          sx={{
                            color: dark.text,
                          }}
                          mb={0.5}
                        >
                          {task.title}
                        </Typography>

                        {task.description && (
                          <Typography
                            fontSize={13}
                            sx={{
                              color: dark.muted,
                            }}
                            mb={1}
                          >
                            {task.description}
                          </Typography>
                        )}

                        <Typography
                          fontSize={12}
                          sx={{
                            color: dark.muted,
                          }}
                          mb={1.5}
                        >
                          👤{' '}
                          {task.assignee?.name ??
                            'Unassigned'}
                          &nbsp;|&nbsp; 📅{' '}
                          {task.dueDate ??
                            'No date'}
                        </Typography>

                        <Select
                          size="small"
                          fullWidth
                          value={task.status}
                          onChange={(e) =>
                            updateStatus(
                              task.id,
                              e.target.value
                            )
                          }
                          sx={{
                            ...selectSx,
                            fontSize: 13,
                            mb: 1,
                          }}
                        >
                          {STATUS_LIST.map((s) => (
                            <MenuItem
                              key={s}
                              value={s}
                              sx={{
                                bgcolor:
                                  dark.card,
                                color: dark.text,

                                '&:hover': {
                                  bgcolor:
                                    dark.border,
                                },
                              }}
                            >
                              {STATUS_LABEL[s]}
                            </MenuItem>
                          ))}
                        </Select>

                        {isAdmin && (
                          <Button
                            size="small"
                            onClick={() =>
                              deleteTask(task.id)
                            }
                            sx={{
                              color: '#f87171',
                              textTransform:
                                'none',
                              p: 0,
                              minWidth: 0,
                              fontSize: 12,

                              '&:hover': {
                                color:
                                  '#ef4444',
                                bgcolor:
                                  'transparent',
                              },
                            }}
                          >
                            Delete
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}

                  {filtered.length === 0 && (
                    <Typography
                      fontSize={13}
                      sx={{
                        color: dark.muted,
                      }}
                      textAlign="center"
                      mt={4}
                    >
                      No tasks
                    </Typography>
                  )}
                </Box>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* DIALOG */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            bgcolor: dark.card,
            borderRadius: 3,
            border: `1px solid ${dark.border}`,
          },
        }}
      >
        <DialogTitle
          sx={{
            color: dark.text,
            fontWeight: 700,
          }}
        >
          Create New Task
        </DialogTitle>

        <DialogContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            pt: 1,
          }}
        >
          {error && (
            <Alert severity="error">
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            sx={inputSx}
          />

          <TextField
            fullWidth
            label="Description"
            multiline
            rows={2}
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            sx={inputSx}
          />

          <FormControl fullWidth>
            <InputLabel
              sx={{
                color: dark.muted,

                '&.Mui-focused': {
                  color: '#a78bfa',
                },
              }}
            >
              Assign To
            </InputLabel>

            <Select
              value={form.assigneeEmail}
              label="Assign To"
              onChange={(e) =>
                setForm({
                  ...form,
                  assigneeEmail:
                    e.target.value,
                })
              }
              sx={selectSx}
            >
              {members.map((m) => (
                <MenuItem
                  key={m.id}
                  value={m.email}
                  sx={{
                    bgcolor: dark.card,
                    color: dark.text,

                    '&:hover': {
                      bgcolor: dark.border,
                    },
                  }}
                >
                  {m.name} — {m.email}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Due Date"
            type="date"
            value={form.dueDate}
            onChange={(e) =>
              setForm({
                ...form,
                dueDate: e.target.value,
              })
            }
            InputLabelProps={{
              shrink: true,
            }}
            sx={inputSx}
          />
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 3,
          }}
        >
          <Button
            onClick={() => setOpen(false)}
            sx={{
              color: dark.muted,
              textTransform: 'none',

              '&:hover': {
                color: dark.text,
              },
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={createTask}
            sx={purpleBtn}
          >
            Create Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}