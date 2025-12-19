'use client';

import { useState } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Card,
  CardContent,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
} from '@mui/material';
import GroupIcon from '@mui/icons-material/Group';
import BlockIcon from '@mui/icons-material/Block';
import CasinoIcon from '@mui/icons-material/Casino';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import { useTranslations } from '@/context/LocaleContext';
import type { Event, Participant, Exclusion } from '@prisma/client';

type ParticipantWithRelations = Participant & {
  assignedTo: Participant | null;
  wishlistItems: { id: string; title: string }[];
};

type ExclusionWithRelations = Exclusion & {
  participant: Participant;
  excludedParticipant: Participant;
};

type EventWithRelations = Event & {
  participants: ParticipantWithRelations[];
  exclusions: ExclusionWithRelations[];
};

interface AdminDashboardProps {
  event: EventWithRelations;
  currentParticipant: Participant;
  locale: string;
}

/**
 * AdminDashboard - Interface d'administration de l'événement
 *
 * Créé avec Material-UI :
 * - MUI Tabs pour navigation
 * - MUI Table pour participants
 * - MUI Dialog pour formulaires
 * - Gestion participants, exclusions, tirage
 * - Thème Saint-Sylvestre
 */
export function AdminDashboard({ event, currentParticipant, locale }: AdminDashboardProps) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState(0);
  const [participants, setParticipants] = useState(event.participants);
  const [exclusions, setExclusions] = useState(event.exclusions);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Header info */}
      <Card>
        <CardContent>
          <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', color: '#F8FAFC', mb: 1 }}>
            {event.name}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip
              label={`${participants.length} participant${participants.length > 1 ? 's' : ''}`}
              sx={{ backgroundColor: 'rgba(212, 175, 55, 0.2)', color: '#D4AF37' }}
            />
            {event.giftDate && (
              <Chip
                label={`Date: ${new Date(event.giftDate).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US')}`}
                sx={{ backgroundColor: 'rgba(212, 175, 55, 0.2)', color: '#D4AF37' }}
              />
            )}
            <Chip
              label={event.drawCompleted ? 'Tirage effectué ✅' : 'En attente du tirage'}
              sx={{
                backgroundColor: event.drawCompleted ? 'rgba(16, 185, 129, 0.2)' : 'rgba(251, 191, 36, 0.2)',
                color: event.drawCompleted ? '#10B981' : '#FBBF24',
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'rgba(212, 175, 55, 0.2)' }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: '#D4AF37',
              height: 3,
            },
            '& .MuiTab-root': {
              color: 'rgba(248, 250, 252, 0.7)',
              textTransform: 'none',
              fontWeight: 500,
              '&.Mui-selected': { color: '#D4AF37' },
            },
          }}
        >
          <Tab icon={<GroupIcon />} iconPosition="start" label={t('admin.participants')} />
          <Tab icon={<BlockIcon />} iconPosition="start" label={t('admin.exclusions')} />
          <Tab icon={<CasinoIcon />} iconPosition="start" label={t('admin.draw')} />
        </Tabs>
      </Box>

      {/* Content */}
      {activeTab === 0 && (
        <ParticipantsTab
          eventId={event.id}
          participants={participants}
          setParticipants={setParticipants}
          drawCompleted={event.drawCompleted}
          locale={locale}
        />
      )}
      {activeTab === 1 && (
        <ExclusionsTab
          eventId={event.id}
          participants={participants}
          exclusions={exclusions}
          setExclusions={setExclusions}
          drawCompleted={event.drawCompleted}
        />
      )}
      {activeTab === 2 && (
        <DrawTab eventId={event.id} drawCompleted={event.drawCompleted} participants={participants} locale={locale} />
      )}
    </Box>
  );
}

/**
 * ParticipantsTab - Gestion des participants
 */
function ParticipantsTab({
  eventId,
  participants,
  setParticipants,
  drawCompleted,
  locale,
}: {
  eventId: string;
  participants: ParticipantWithRelations[];
  setParticipants: (p: ParticipantWithRelations[]) => void;
  drawCompleted: boolean;
  locale: string;
}) {
  const t = useTranslations();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', role: 'PARTICIPANT' });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/event/${eventId}/participants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, locale }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || t('common.error'));
        setIsLoading(false);
        return;
      }

      setParticipants([...participants, { ...data, assignedTo: null, wishlistItems: [] }]);
      setFormData({ name: '', email: '', role: 'PARTICIPANT' });
      setIsDialogOpen(false);
    } catch {
      setError(t('common.error'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (participantId: string) => {
    if (!confirm(t('admin.confirmDelete'))) return;

    try {
      const res = await fetch(`/api/event/${eventId}/participants/${participantId}`, { method: 'DELETE' });
      if (res.ok) {
        setParticipants(participants.filter((p) => p.id !== participantId));
      }
    } catch (error) {
      console.error('Error deleting participant:', error);
    }
  };

  const handleResend = async (participantId: string) => {
    try {
      await fetch(`/api/event/${eventId}/participants/${participantId}/resend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale }),
      });
      alert(t('admin.inviteSent'));
    } catch (error) {
      console.error('Error resending invite:', error);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ color: '#F8FAFC' }}>
          {t('admin.participantsList')}
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setIsDialogOpen(true)}
          disabled={drawCompleted}
          sx={{ textTransform: 'none' }}
        >
          {t('admin.addParticipant')}
        </Button>
      </Box>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ '& th': { color: '#D4AF37', fontWeight: 600 } }}>
                <TableCell>{t('participants.name')}</TableCell>
                <TableCell>{t('participants.email')}</TableCell>
                <TableCell>Rôle</TableCell>
                <TableCell>Wishlist</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {participants.map((p) => (
                <TableRow key={p.id} sx={{ '& td': { color: '#F8FAFC' } }}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell sx={{ fontSize: '0.875rem', color: 'rgba(248, 250, 252, 0.7)' }}>{p.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={p.role === 'SUPER_ADMIN' ? 'Super Admin' : p.role === 'ADMIN' ? 'Admin' : 'Participant'}
                      size="small"
                      sx={{
                        backgroundColor:
                          p.role === 'SUPER_ADMIN' ? 'rgba(212, 175, 55, 0.3)' : 'rgba(100, 116, 139, 0.3)',
                        color: '#F8FAFC',
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: '0.875rem' }}>
                    {p.wishlistItems.length} item{p.wishlistItems.length > 1 ? 's' : ''}
                  </TableCell>
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                      <IconButton
                        size="small"
                        onClick={() => handleResend(p.id)}
                        sx={{ color: '#D4AF37' }}
                        title={t('admin.resendInvite')}
                      >
                        <SendIcon fontSize="small" />
                      </IconButton>
                      {p.role !== 'SUPER_ADMIN' && (
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(p.id)}
                          disabled={drawCompleted}
                          sx={{ color: 'rgba(239, 68, 68, 0.8)' }}
                          title={t('common.delete')}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Add Dialog */}
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ color: '#F8FAFC' }}>{t('admin.addParticipant')}</DialogTitle>
        <Box component="form" onSubmit={handleAdd}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label={t('participants.name')}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              fullWidth
            />
            <TextField
              label={t('participants.email')}
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel sx={{ color: '#D4AF37' }}>Rôle</InputLabel>
              <Select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                label="Rôle"
              >
                <MenuItem value="PARTICIPANT">Participant</MenuItem>
                <MenuItem value="ADMIN">Admin</MenuItem>
              </Select>
            </FormControl>
            {error && <Alert severity="error">{error}</Alert>}
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setIsDialogOpen(false)} sx={{ textTransform: 'none' }}>
              {t('common.cancel')}
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
              startIcon={isLoading ? <CircularProgress size={16} /> : <AddIcon />}
              sx={{ textTransform: 'none' }}
            >
              {isLoading ? '...' : t('common.add')}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}

/**
 * ExclusionsTab - Gestion des exclusions
 */
function ExclusionsTab({
  eventId,
  participants,
  exclusions,
  setExclusions,
  drawCompleted,
}: {
  eventId: string;
  participants: ParticipantWithRelations[];
  exclusions: ExclusionWithRelations[];
  setExclusions: (e: ExclusionWithRelations[]) => void;
  drawCompleted: boolean;
}) {
  const t = useTranslations();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ participantId: '', excludedParticipantId: '' });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(`/api/event/${eventId}/exclusions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const newExclusion = await res.json();
        setExclusions([...exclusions, newExclusion]);
        setFormData({ participantId: '', excludedParticipantId: '' });
        setIsDialogOpen(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (exclusionId: string) => {
    try {
      const res = await fetch(`/api/event/${eventId}/exclusions/${exclusionId}`, { method: 'DELETE' });
      if (res.ok) {
        setExclusions(exclusions.filter((e) => e.id !== exclusionId));
      }
    } catch (error) {
      console.error('Error deleting exclusion:', error);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ color: '#F8FAFC' }}>
          {t('admin.exclusionsList')}
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setIsDialogOpen(true)}
          disabled={drawCompleted}
          sx={{ textTransform: 'none' }}
        >
          {t('admin.addExclusion')}
        </Button>
      </Box>

      {exclusions.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography sx={{ color: 'rgba(248, 250, 252, 0.6)' }}>{t('admin.noExclusions')}</Typography>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ '& th': { color: '#D4AF37', fontWeight: 600 } }}>
                  <TableCell>Participant</TableCell>
                  <TableCell>Ne peut pas offrir à</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {exclusions.map((excl) => (
                  <TableRow key={excl.id} sx={{ '& td': { color: '#F8FAFC' } }}>
                    <TableCell>{excl.participant.name}</TableCell>
                    <TableCell>{excl.excludedParticipant.name}</TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={() => handleDelete(excl.id)}
                        disabled={drawCompleted}
                        sx={{ color: 'rgba(239, 68, 68, 0.8)' }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}

      {/* Add Dialog */}
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ color: '#F8FAFC' }}>{t('admin.addExclusion')}</DialogTitle>
        <Box component="form" onSubmit={handleAdd}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <FormControl fullWidth required>
              <InputLabel sx={{ color: '#D4AF37' }}>Participant</InputLabel>
              <Select
                value={formData.participantId}
                onChange={(e) => setFormData({ ...formData, participantId: e.target.value })}
                label="Participant"
              >
                {participants.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth required>
              <InputLabel sx={{ color: '#D4AF37' }}>Ne peut pas offrir à</InputLabel>
              <Select
                value={formData.excludedParticipantId}
                onChange={(e) => setFormData({ ...formData, excludedParticipantId: e.target.value })}
                label="Ne peut pas offrir à"
              >
                {participants
                  .filter((p) => p.id !== formData.participantId)
                  .map((p) => (
                    <MenuItem key={p.id} value={p.id}>
                      {p.name}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setIsDialogOpen(false)} sx={{ textTransform: 'none' }}>
              {t('common.cancel')}
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading || !formData.participantId || !formData.excludedParticipantId}
              sx={{ textTransform: 'none' }}
            >
              {t('common.add')}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}

/**
 * DrawTab - Lancer le tirage au sort
 */
function DrawTab({
  eventId,
  drawCompleted,
  participants,
  locale,
}: {
  eventId: string;
  drawCompleted: boolean;
  participants: ParticipantWithRelations[];
  locale: string;
}) {
  const t = useTranslations();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDraw = async () => {
    if (!confirm(t('admin.confirmDraw'))) return;

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/event/${eventId}/draw`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || t('common.error'));
        setIsLoading(false);
        return;
      }

      alert(t('admin.drawSuccess'));
      window.location.reload();
    } catch {
      setError(t('common.error'));
      setIsLoading(false);
    }
  };

  if (drawCompleted) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 8 }}>
          <Typography sx={{ fontSize: '4rem', mb: 2 }}>🎉</Typography>
          <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', color: '#F8FAFC', mb: 2 }}>
            {t('admin.drawAlreadyDone')}
          </Typography>
          <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)' }}>{t('admin.drawAlreadyDoneDesc')}</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ color: '#F8FAFC', mb: 2 }}>
            {t('admin.readyToDraw')}
          </Typography>
          <Typography sx={{ color: 'rgba(248, 250, 252, 0.7)', mb: 3 }}>
            {participants.length} participants {t('admin.drawInfo').toLowerCase()}
          </Typography>

          {participants.length < 3 && (
            <Alert severity="warning" sx={{ mb: 3 }}>
              {t('admin.notEnoughParticipants')}
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <Button
            variant="contained"
            size="large"
            startIcon={isLoading ? <CircularProgress size={20} sx={{ color: '#1E293B' }} /> : <CasinoIcon />}
            onClick={handleDraw}
            disabled={isLoading || participants.length < 3}
            sx={{
              py: 1.5,
              px: 4,
              fontSize: '1rem',
              textTransform: 'none',
              background: 'linear-gradient(135deg, #D4AF37 0%, #F4E4BA 50%, #D4AF37 100%)',
              backgroundSize: '200% 100%',
              boxShadow: '0 4px 20px rgba(212, 175, 55, 0.4)',
            }}
          >
            {isLoading ? t('admin.drawing') : t('admin.launchDraw')}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
