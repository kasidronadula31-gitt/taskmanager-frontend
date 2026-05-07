import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Grid,
  Alert,
  CircularProgress,
} from '@mui/material';

import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const dark = {
  bg: '#12101f',
  card: '#1a1830',
  border: '#2e2b4a',
  text: '#ffffff',
  muted: '#888',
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

const selectSx = {
  bgcolor: dark.bg,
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

const purpleBtn = {
  background:
    'linear-gradient(90deg, #a78bfa, #7c3aed)',
  color: '#fff',
  fontWeight: 700,
  textTransform: 'none',
  boxShadow: 'none',
  borderRadius: 2,

  '&:hover': {
    background:
      'linear-gradient(90deg, #9270f5, #6d28d9)',
  },
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [createOpen, setCreateOpen] =
    useState(false);

  const [memberOpen, setMemberOpen] =
    useState(false);

  const [selectedProject, setSelectedProject] =
    useState(null);

  const [memberEmail, setMemberEmail] =
    useState('');

  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    description: '',
    memberEmails: [],
  });

  const { isAdmin } = useAuth();

  const load = () => {
    api.get('/projects').then((r) => {
      setProjects(r.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    load();

    api
      .get('/users')
      .then((r) => setAllUsers(r.data));
  }, []);

  const createProject = async () => {
    if (!form.name) {
      setError('Project name required');
      return;
    }

    try {
      await api.post('/projects', form);

      setCreateOpen(false);

      setForm({
        name: '',
        description: '',
        memberEmails: [],
      });

      setError('');

      load();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to create project'
      );
    }
  };

  const addMember = async () => {
    try {
      await api.post(
        `/projects/${selectedProject.id}/members`,
        { email: memberEmail }
      );

      setMemberEmail('');
      setMemberOpen(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to add member'
      );
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Delete this project?'))
      return;

    await api.delete(`/projects/${id}`);

    load();
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        sx={{
          bgcolor: dark.bg,
          minHeight: '100vh',
        }}
      >
        <CircularProgress
          sx={{ color: '#a78bfa' }}
        />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: {
          xs: 2,
          sm: 3,
        },
        bgcolor: dark.bg,
        minHeight: '100vh',
      }}
    >
      {/* HEADER */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
        mb={3}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          sx={{
            color: dark.text,
          }}
        >
          Projects
        </Typography>

        {isAdmin && (
          <Button
            variant="contained"
            onClick={() =>
              setCreateOpen(true)
            }
            sx={{purpleBtn , margin:'25px'}}
          >
            + New Project
          </Button>
        )}
      </Box>

      {/* EMPTY */}
      {projects.length === 0 && (
        <Alert
          severity="info"
          sx={{
            bgcolor: dark.card,
            color: '#a78bfa',
            border: `1px solid ${dark.border}`,
            borderRadius: 2,
            mb: 3,

            '& .MuiAlert-icon': {
              color: '#a78bfa',
            },
          }}
        >
          {isAdmin
            ? 'No projects yet. Create your first project!'
            : 'You have not been added to any project yet.'}
        </Alert>
      )}

      {/* PROJECT CARDS */}
      <Grid container spacing={2}>
        {projects.map((p) => (
          <Grid
            item
            xs={12}
            md={6}
            lg={4}
            key={p.id}
          >
            <Card
              sx={{
                height: '100%',
                borderRadius: 3,
                bgcolor: dark.card,
                border: `1px solid ${dark.border}`,
                boxShadow: 'none',
                transition: '0.25s',

                '&:hover': {
                  borderColor: '#7c3aed',
                  transform:
                    'translateY(-3px)',
                },
              }}
            >
              <CardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  gap={2}
                >
                  <Box flex={1}>
                    <Typography
                      variant="h6"
                      fontWeight={700}
                      sx={{
                        color: dark.text,
                        wordBreak:
                          'break-word',
                      }}
                    >
                      {p.name}
                    </Typography>

                    <Typography
                      fontSize={14}
                      sx={{
                        color: dark.muted,
                        mt: 1,
                        lineHeight: 1.7,
                      }}
                    >
                      {p.description ||
                        'No description provided'}
                    </Typography>

                    <Typography
                      fontSize={12}
                      sx={{
                        color: '#a78bfa',
                        mt: 2,
                      }}
                    >
                      Owner:{' '}
                      {p.owner?.name ||
                        'Unknown'}
                    </Typography>
                  </Box>

                  {isAdmin && (
                    <Box
                      display="flex"
                      flexDirection="column"
                      gap={1}
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => {
                          setSelectedProject(
                            p
                          );

                          setMemberOpen(
                            true
                          );
                        }}
                        sx={{
                          borderColor:
                            '#a78bfa',
                          color: '#a78bfa',
                          textTransform:
                            'none',
                            margin:'10px',
                          borderRadius: 2,

                          '&:hover': {
                            borderColor:
                              '#7c3aed',
                            color:
                              '#7c3aed',
                            bgcolor:
                              'transparent',
                          },
                        }}
                      >
                        + Member
                      </Button>

                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() =>
                          deleteProject(
                            p.id
                          )
                        }
                        sx={{
                          borderColor:
                            '#f87171',
                          color: '#f87171',
                          textTransform:
                            'none',
                          borderRadius: 2,

                          '&:hover': {
                            borderColor:
                              '#ef4444',
                            color:
                              '#ef4444',
                            bgcolor:
                              'transparent',
                          },
                        }}
                      >
                        Delete
                      </Button>
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* CREATE PROJECT DIALOG */}
      <Dialog
        open={createOpen}
        onClose={() =>
          setCreateOpen(false)
        }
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
          Create New Project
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
            label="Project Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            sx={inputSx}
          />

          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description:
                  e.target.value,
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
              Assign Members
            </InputLabel>

            <Select
              multiple
              value={form.memberEmails}
              label="Assign Members"
              onChange={(e) =>
                setForm({
                  ...form,
                  memberEmails:
                    e.target.value,
                })
              }
              sx={selectSx}
              renderValue={(selected) => (
                <Box
                  sx={{
                    display: 'flex',
                    gap: 0.5,
                    flexWrap: 'wrap',
                  }}
                >
                  {selected.map((v) => (
                    <Chip
                      key={v}
                      label={v}
                      size="small"
                      sx={{
                        bgcolor:
                          dark.border,
                        color:
                          dark.text,
                      }}
                    />
                  ))}
                </Box>
              )}
            >
              {allUsers
                .filter(
                  (u) =>
                    u.role ===
                    'MEMBER'
                )
                .map((u) => (
                  <MenuItem
                    key={u.id}
                    value={u.email}
                    sx={{
                      bgcolor:
                        dark.card,
                      color:
                        dark.text,

                      '&:hover': {
                        bgcolor:
                          dark.border,
                      },
                    }}
                  >
                    {u.name} —{' '}
                    {u.email}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 3,
          }}
        >
          <Button
            onClick={() =>
              setCreateOpen(false)
            }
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
            onClick={createProject}
            sx={purpleBtn}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* ADD MEMBER DIALOG */}
      <Dialog
        open={memberOpen}
        onClose={() =>
          setMemberOpen(false)
        }
        fullWidth
        maxWidth="xs"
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
          Add Member —{' '}
          {selectedProject?.name}
        </DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Member Email"
            value={memberEmail}
            onChange={(e) =>
              setMemberEmail(
                e.target.value
              )
            }
            sx={{
              mt: 1,
              ...inputSx,
            }}
          />
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 3,
          }}
        >
          <Button
            onClick={() =>
              setMemberOpen(false)
            }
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
            onClick={addMember}
            sx={purpleBtn}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}