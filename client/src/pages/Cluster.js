import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/navBar';
import SideBar from '../components/sideBar';
import { Pencil, Plus, RotateCcw, Search, Trash2, Upload, X } from 'lucide-react';
import { TextField, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Checkbox, Pagination } from '@mui/material';
import ClipLoader from 'react-spinners/ClipLoader';
import { toast } from 'react-toastify';
import { jwtDecode } from 'jwt-decode';
import GetVolInsAPI from '../API/GetVolInsAPI';
import {
  GetClustersAPI,
  GetClusterTutorsAPI,
  CreateClusterAPI,
  UpdateClusterAPI,
  DeleteClusterAPI,
  GetClusterRecordingCountsAPI,
  GetClusterRecordingsAPI,
  DownloadClusterRecordingAPI,
  TransformClusterVolumeAPI,
  UploadClusterRecordingDirectAPI,
  ReplaceClusterRecordingAPI,
} from '../API/ClusterAPI';
import { MEASUREMENT_OPTIONS, PLANE_OPTIONS } from '../constants/clusterMetadataOptions';

const STORAGE_KEY = 'project_anu_cluster_list';
const COUNTS_STORAGE_KEY = 'project_anu_cluster_rec_counts';
const isHticTeam = (value) => /htic/i.test(String(value || ''));
const measurementLabel = (measurement) => measurement === 'FL' ? 'Femur Length' : measurement;
const splitMetadata = (value) => {
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
  } catch (_) { /* Older clusters may not have array metadata. */ }
  return value ? [String(value)] : [];
};

const extractFileName = (ref, fallback = 'file') => {
  if (!ref || typeof ref !== 'string') return fallback;
  try {
    const withoutQuery = ref.split('?')[0];
    const parts = withoutQuery.split('/');
    const last = parts[parts.length - 1];
    return decodeURIComponent(last) || fallback;
  } catch {
    return fallback;
  }
};

const safeParseFileList = (files) => {
  if (!files) return [];
  if (Array.isArray(files)) return files;
  if (typeof files === 'string') {
    try {
      const parsed = JSON.parse(files);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return [files];
    }
  }
  return [];
};

function ClusterMetadataFields({ form, setForm, volumes }) {
  const selectedVolumes = volumes.filter((volume) => form.selected_volume_ids?.includes(volume.volume_id));
  const isOtherPlaneSelected = (form.planes || []).includes('Others');
  const isOtherMeasurementSelected = (form.measurements || []).includes('Others');

  return (
    <>
      <div className="rounded border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
        <div className="font-semibold mb-2">Selected volume metadata</div>
        {selectedVolumes.length === 0 ? <div>Select a volume to view its metadata.</div> : selectedVolumes.map((volume) => (
          <div key={volume.volume_id} className="py-1 border-t first:border-t-0">
            <span className="font-medium">{volume.volume_name || 'Unnamed volume'}</span>
            {' · '}{volume.volume_type || 'Anatomy not set'}
            {' · '}{volume.volume_fetal_presentation || 'Presentation not set'}
            {' · '}{volume.trimester || 'Trimester not set'}
            {' · GA '}{volume.volume_ga || 'Not set'}
          </div>
        ))}
      </div>
      <div>
        <TextField select fullWidth size="small" label="Planes" value={form.planes || []}
          onChange={(event) => {
            const val = event.target.value;
            const hasOthers = Array.isArray(val) && val.includes('Others');
            setForm((previous) => ({
              ...previous,
              planes: val,
              other_plane: hasOthers ? previous.other_plane : '',
            }));
          }}
          SelectProps={{ multiple: true, renderValue: (selected) => selected.join(', ') }} required>
          {PLANE_OPTIONS.map((plane) => <MenuItem key={plane} value={plane}><Checkbox checked={(form.planes || []).includes(plane)} size="small" />{plane}</MenuItem>)}
        </TextField>
      </div>
      {isOtherPlaneSelected && (
        <div>
          <TextField
            fullWidth
            size="small"
            label="Other Plane"
            placeholder="Type plane name manually"
            value={form.other_plane || ''}
            onChange={(e) => setForm((previous) => ({ ...previous, other_plane: e.target.value }))}
            required
          />
        </div>
      )}
      <div>
        <TextField select fullWidth size="small" label="Measurements" value={form.measurements || []}
          onChange={(event) => {
            const val = event.target.value;
            const hasOthers = Array.isArray(val) && val.includes('Others');
            setForm((previous) => ({
              ...previous,
              measurements: val,
              other_measurement: hasOthers ? previous.other_measurement : '',
            }));
          }}
          SelectProps={{ multiple: true, renderValue: (selected) => selected.map(measurementLabel).join(', ') }}>
          {MEASUREMENT_OPTIONS.map((measurement) => <MenuItem key={measurement} value={measurement}><Checkbox checked={(form.measurements || []).includes(measurement)} size="small" />{measurementLabel(measurement)}</MenuItem>)}
        </TextField>
      </div>
      {isOtherMeasurementSelected && (
        <div>
          <TextField
            fullWidth
            size="small"
            label="Other Measurement"
            placeholder="Type measurement name manually"
            value={form.other_measurement || ''}
            onChange={(e) => setForm((previous) => ({ ...previous, other_measurement: e.target.value }))}
            required
          />
        </div>
      )}
    </>
  );
}

function TutorAccessField({ form, setForm, tutors }) {
  return <TextField select fullWidth size="small" label="Tutor access" value={form.tutor_emails || []}
    SelectProps={{ multiple: true, renderValue: (emails) => emails.map((email) => tutors.find((t) => t.user_email === email)?.user_name || email).join(', ') }}
    onChange={(e) => setForm((previous) => ({ ...previous, tutor_emails: typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value }))}>
    {tutors.map((tutor) => <MenuItem key={tutor.user_email} value={tutor.user_email}>
      <Checkbox size="small" checked={(form.tutor_emails || []).includes(tutor.user_email)} />
      {tutor.user_name || tutor.user_email}
    </MenuItem>)}
  </TextField>;
}

function Cluster() {
  const navigate = useNavigate();
  const role = useMemo(() => {
    try { return Number(jwtDecode(localStorage.getItem('user_token')).role); }
    catch { return 0; }
  }, []);
  const currentUserEmail = useMemo(() => {
    try {
      const decoded = jwtDecode(localStorage.getItem('user_token'));
      return String(decoded?.user_mail || decoded?.email || '').trim().toLowerCase();
    } catch {
      return '';
    }
  }, []);
  const isTutor = role === 102;
  const canAssignTutors = role === 101;
  const [uploaderFilter, setUploaderFilter] = useState('all');
  const [tutors, setTutors] = useState([]);
  const [assignmentCluster, setAssignmentCluster] = useState(null);
  const [assignmentEmails, setAssignmentEmails] = useState([]);
  const [assignmentLoading, setAssignmentLoading] = useState(false);
  const [assignmentLoadFailed, setAssignmentLoadFailed] = useState(false);
  const [assignmentSaving, setAssignmentSaving] = useState(false);
  const [assignmentError, setAssignmentError] = useState('');
  const [activityCluster, setActivityCluster] = useState(null);
  const [activityRecordings, setActivityRecordings] = useState([]);
  const [activityLoading, setActivityLoading] = useState(false);
  const [downloadingActivityKey, setDownloadingActivityKey] = useState('');
  const [transformingVolume, setTransformingVolume] = useState('');
  const [buttonOpen, setButtonOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [volumes, setVolumes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);

  // Clusters state
  const [clusters, setClusters] = useState([]);
  const [editingCluster, setEditingCluster] = useState(null);

  // Form state for Add Cluster modal
  const [clusterForm, setClusterForm] = useState({
    cluster_name: '',
    selected_volume_ids: [],
    fetal_presentation: '',
    planes: [],
    measurements: [],
    other_plane: '',
    other_measurement: '',
    tutor_emails: [],
  });

  // Form state for Edit Cluster modal
  const [editClusterForm, setEditClusterForm] = useState({
    cluster_name: '',
    selected_volume_ids: [],
    fetal_presentation: '',
    planes: [],
    measurements: [],
    other_plane: '',
    other_measurement: '',
    tutor_emails: [],
  });

  // Recording counts per cluster: { [cluster_id]: { step: number, shadow: number } }
  const [recordingCounts, setRecordingCounts] = useState(() => {
    try {
      const saved = localStorage.getItem(COUNTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Upload Recording Modal state
  const [openUploadModal, setOpenUploadModal] = useState(false);
  const [uploadType, setUploadType] = useState('step'); // 'step' | 'shadow'
  const [modalMode, setModalMode] = useState('add'); // 'add' | 'replace'
  const [clusterRecordings, setClusterRecordings] = useState([]);
  const [selectedRecordingId, setSelectedRecordingId] = useState('');
  const [loadingRecordings, setLoadingRecordings] = useState(false);
  const [selectedUploadCluster, setSelectedUploadCluster] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    recording_name: '',
    volume_id: '',
    recording_files: [],
    audio_files: [],
    image_files: [],
    manifest_file: null,
  });

  const handleButtonOpen = () => {
    setButtonOpen((prev) => !prev);
  };

  const openTutorAssignment = async (cluster) => {
    setAssignmentCluster(cluster);
    setAssignmentEmails(cluster.tutor_emails || []);
    setAssignmentError('');
    setAssignmentLoadFailed(false);
    setAssignmentLoading(true);
    try {
      const response = await GetClusterTutorsAPI();
      setTutors(Array.isArray(response.data?.data) ? response.data.data : []);
    } catch (error) {
      setAssignmentLoadFailed(true);
      setAssignmentError(error.response?.data?.message || 'Could not load tutors for this center.');
    } finally {
      setAssignmentLoading(false);
    }
  };

  const saveTutorAssignment = async () => {
    if (!assignmentCluster || assignmentSaving) return;
    setAssignmentSaving(true);
    setAssignmentError('');
    try {
      await UpdateClusterAPI(assignmentCluster.cluster_id, { tutor_emails: assignmentEmails });
      setClusters((previous) => {
        const updated = previous.map((cluster) => cluster.cluster_id === assignmentCluster.cluster_id
          ? { ...cluster, tutor_emails: assignmentEmails } : cluster);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
      setAssignmentCluster(null);
      toast.success('Tutor access updated.');
    } catch (error) {
      setAssignmentError(error.response?.data?.message || 'Could not save tutor access.');
    } finally {
      setAssignmentSaving(false);
    }
  };

  const openActivity = async (cluster) => {
    setActivityCluster(cluster);
    setActivityRecordings([]);
    setActivityLoading(true);
    try {
      const response = await GetClusterRecordingsAPI(cluster.cluster_id);
      setActivityRecordings(response.data?.data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to load cluster recordings.');
    } finally {
      setActivityLoading(false);
    }
  };

  const handleDownloadClusterRecording = async (recording, fileType, index = null) => {
    if (!activityCluster) return;
    const key = `${recording.recording_id}:${fileType}:${index}`;
    setDownloadingActivityKey(key);
    try {
      const response = await DownloadClusterRecordingAPI(
        activityCluster.cluster_id,
        recording.recording_id,
        fileType,
        index
      );
      const { url, filename } = response.data || {};
      if (!url) throw new Error('Download link unavailable.');
      const link = document.createElement('a');
      link.href = url;
      link.download = filename || `${recording.recording_id}_${fileType}.bin`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to download recording file.');
    } finally {
      setDownloadingActivityKey('');
    }
  };

  const fetchRecordingCounts = useCallback(async () => {
    try {
      const res = await GetClusterRecordingCountsAPI();
      const d = res?.data?.data || res?.data;
      const countList = Array.isArray(d) ? d : [];
      setRecordingCounts((prev) => {
        const updated = { ...prev };
        countList.forEach((item) => {
          if (item?.cluster_id) {
            updated[item.cluster_id] = {
              step: Number(item.step_recording_count) || 0,
              shadow: Number(item.shadow_recording_count) || 0,
            };
          }
        });
        localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      console.warn('Could not load cluster recording counts from API:', err?.message);
    }
  }, []);

  const isFetchingRef = useRef(false);
  const fetchData = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    setLoading(true);
    try {
      const [volumeResult, clusterResult, countsResult, tutorsResult] = await Promise.allSettled([
        GetVolInsAPI(),
        GetClustersAPI(),
        GetClusterRecordingCountsAPI(),
        canAssignTutors ? GetClusterTutorsAPI() : Promise.resolve(null),
      ]);
      if (tutorsResult.status === 'fulfilled' && tutorsResult.value) setTutors(tutorsResult.value?.data?.data || []);

      if (countsResult.status === 'fulfilled' && countsResult.value?.data) {
        const d = countsResult.value.data?.data || countsResult.value.data;
        const countList = Array.isArray(d) ? d : [];
        setRecordingCounts((prev) => {
          const updated = { ...prev };
          countList.forEach((item) => {
            if (item?.cluster_id) {
              updated[item.cluster_id] = {
                step: Number(item.step_recording_count) || 0,
                shadow: Number(item.shadow_recording_count) || 0,
              };
            }
          });
          localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(updated));
          return updated;
        });
      }

      if (volumeResult.status === 'rejected' && !isTutor) {
        throw volumeResult.reason;
      }
      if (clusterResult.status === 'rejected') {
        throw clusterResult.reason;
      }

      const allVolumes = volumeResult.status === 'fulfilled' && Array.isArray(volumeResult.value?.data) ? volumeResult.value.data : [];

      let fetchedClusters = [];
      if (clusterResult.status === 'fulfilled' && clusterResult.value?.data) {
        const d = clusterResult.value.data;
        fetchedClusters = Array.isArray(d) ? d : (Array.isArray(d?.data) ? d.data : []);
      }
      const linkedVolumes = fetchedClusters.flatMap((cluster) => cluster.volumes || []);
      const uniqueVolumes = new Map();
      for (const volume of [...allVolumes, ...linkedVolumes]) {
        if (!volume?.volume_id) continue;
        const existing = uniqueVolumes.get(volume.volume_id) || {};
        uniqueVolumes.set(volume.volume_id, {
          ...existing,
          ...volume,
          maternal_age: volume.maternal_age ?? existing.maternal_age,
          conversion_completion: Boolean(existing.conversion_completion || volume.conversion_completion),
        });
      }
      setVolumes(Array.from(uniqueVolumes.values()));

      if (fetchedClusters.length > 0) {
        const mapped = fetchedClusters.map((c) => ({
          cluster_id: c.cluster_id,
          cluster_name: c.cluster_name,
          fetal_presentation: c.fetal_presentation || '',
          planes: splitMetadata(c.planes),
          measurements: splitMetadata(c.measurements),
          volume_ids: Array.isArray(c.volumes) ? c.volumes.map((v) => v.volume_id) : (c.volume_ids || []),
          volume_id: Array.isArray(c.volumes) && c.volumes[0] ? c.volumes[0].volume_id : (c.volume_id || ''),
          volume_name: Array.isArray(c.volumes) && c.volumes.length > 0
            ? c.volumes.map((v) => v.volume_name).filter(Boolean).join(', ')
            : (c.volume_name || ''),
          volumes: c.volumes || [],
          tutor_emails: c.tutor_emails || [],
          owner_scope: c.owner_scope || 'institution',
          created_by: c.created_by || null,
          created_by_name: c.created_by_name || null,
          created_by_role: c.created_by_role || null,
          updated_by: c.updated_by || null,
          updated_by_role: c.updated_by_role || null,
          updated_by_name: c.updated_by_name || null,
          updated_at: c.updated_at || null,
          created_at: c.created_at,
        }));
        setClusters(mapped);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
      } else {
        setClusters([]);
      }
    } catch (err) {
      console.error('Failed to load cluster data:', err);
      toast.error(err.response?.data?.message || 'Failed to load cluster data.');
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
    }
  }, [isTutor, canAssignTutors]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const transformVolume = async (cluster, volume) => {
    const key = `${cluster.cluster_id}:${volume.volume_id}`;
    setTransformingVolume(key);
    try {
      const response = await TransformClusterVolumeAPI(cluster.cluster_id, volume.volume_id);
      if (response.data?.data?.status === 'FAILED') toast.error(response.data.data.message || 'The copy was saved, but conversion could not start.');
      else toast.success('A separate tutor volume transform has started.');
      await fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to transform this volume.');
    } finally {
      setTransformingVolume('');
    }
  };

  // Clusters use converted volumes independently from volume recordings.
  const convertedVolumes = useMemo(() => {
    return volumes
      .filter((vol) => Boolean(vol.conversion_completion))
      .sort((a, b) =>
        (a.volume_name || '').localeCompare(b.volume_name || '', undefined, {
          sensitivity: 'base',
          numeric: true,
        })
      );
  }, [volumes]);

  // Filtered clusters based on uploader filter and search
  const filteredClusters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return clusters.filter((c) => {
      if (uploaderFilter === 'me') {
        const creatorEmail = String(c.created_by || '').trim().toLowerCase();
        if (!currentUserEmail || creatorEmail !== currentUserEmail) return false;
      } else if (uploaderFilter === 'instructor') {
        if (Number(c.created_by_role) !== 102) return false;
      } else if (uploaderFilter === 'admin') {
        if (Number(c.created_by_role) === 102) return false;
      }
      if (!q) return true;
      return (
        (c.cluster_id || '').toLowerCase().includes(q) ||
        (c.cluster_name || '').toLowerCase().includes(q) ||
        (c.fetal_presentation || '').toLowerCase().includes(q) ||
        (c.volume_name || '').toLowerCase().includes(q)
      );
    });
  }, [clusters, searchQuery, uploaderFilter, currentUserEmail]);

  const pageCount = Math.max(1, Math.ceil(filteredClusters.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageStart = (currentPage - 1) * pageSize;
  const visibleClusters = filteredClusters.slice(pageStart, pageStart + pageSize);

  // Keep the selected page valid after deleting or updating a matching cluster.
  useEffect(() => {
    setPage((previous) => Math.min(previous, pageCount));
  }, [pageCount]);

  const handleOpenAddModal = () => {
    setClusterForm({
      cluster_name: '',
      selected_volume_ids: [],
      fetal_presentation: '',
      planes: [],
      measurements: [],
      other_plane: '',
      other_measurement: '',
      tutor_emails: [],
    });
    setOpenAddModal(true);
  };

  const handleCloseAddModal = () => {
    setOpenAddModal(false);
  };

  const handleSaveCluster = async (e) => {
    e.preventDefault();
    if (!clusterForm.cluster_name.trim()) {
      toast.error('Please enter a cluster name.');
      return;
    }
    if (!clusterForm.selected_volume_ids || clusterForm.selected_volume_ids.length === 0) {
      toast.error('Please select at least one volume.');
      return;
    }
    if (!clusterForm.fetal_presentation) {
      toast.error('Please select fetal presentation.');
      return;
    }
    if (!clusterForm.planes.length) {
      toast.error('Please select planes.');
      return;
    }
    if (clusterForm.planes.includes('Others') && !clusterForm.other_plane?.trim()) {
      toast.error('Please specify other plane.');
      return;
    }
    if (clusterForm.measurements.includes('Others') && !clusterForm.other_measurement?.trim()) {
      toast.error('Please specify other measurement.');
      return;
    }

    const finalPlanes = clusterForm.planes.map((p) =>
      p === 'Others' ? (clusterForm.other_plane?.trim() || 'Others') : p
    );
    const finalMeasurements = clusterForm.measurements.map((m) =>
      m === 'Others' ? (clusterForm.other_measurement?.trim() || 'Others') : m
    );

    const matchedVolumes = volumes.filter((v) => clusterForm.selected_volume_ids.includes(v.volume_id));
    const matchedNames = matchedVolumes.map((v) => v.volume_name || 'Volume');

    try {
      const res = await CreateClusterAPI({
        cluster_name: clusterForm.cluster_name.trim(),
        fetal_presentation: clusterForm.fetal_presentation,
        planes: finalPlanes,
        measurements: finalMeasurements,
        volume_ids: clusterForm.selected_volume_ids,
        ...(isTutor ? {} : { tutor_emails: clusterForm.tutor_emails }),
      });

      const serverData = res?.data?.data || res?.data;
      const createdId = serverData?.cluster_id;
      if (!createdId) throw new Error('Cluster API did not return an ID.');

      const newCluster = {
        cluster_id: createdId,
        cluster_name: clusterForm.cluster_name.trim(),
        volume_ids: clusterForm.selected_volume_ids,
        volume_id: clusterForm.selected_volume_ids[0] || '',
        volume_name: matchedNames.join(', '),
        fetal_presentation: clusterForm.fetal_presentation,
        planes: finalPlanes,
        measurements: finalMeasurements,
        tutor_emails: isTutor ? [] : clusterForm.tutor_emails,
        created_by: serverData?.created_by || currentUserEmail || null,
        created_by_name: serverData?.created_by_name || null,
        created_by_role: serverData?.created_by_role || role,
        is_new: true,
      };

      const updated = [newCluster, ...clusters];
      setClusters(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setRecordingCounts((prev) => {
        const updatedCounts = {
          ...prev,
          [createdId]: { step: 0, shadow: 0 },
        };
        localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(updatedCounts));
        return updatedCounts;
      });
      setOpenAddModal(false);
      toast.success('Cluster added successfully!');
      fetchData();
    } catch (apiErr) {
      console.error('API create cluster failed:', apiErr);
      toast.error(apiErr.response?.data?.message || 'Failed to create cluster.');
    }
  };

  const handleDeleteCluster = async (clusterId) => {
    try {
      await DeleteClusterAPI(clusterId);
    } catch (err) {
      console.warn('API delete cluster:', err.message);
      toast.error(err.response?.data?.message || 'Failed to delete cluster.');
      return;
    }
    const updated = clusters.filter((c) => c.cluster_id !== clusterId);
    setClusters(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setRecordingCounts((prev) => {
      const nextCounts = { ...prev };
      delete nextCounts[clusterId];
      localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(nextCounts));
      return nextCounts;
    });
    toast.info('Cluster removed.');
  };

  const handleOpenEditModal = (cluster) => {
    const initialIds = Array.isArray(cluster.volume_ids)
      ? cluster.volume_ids
      : (cluster.volume_id ? [cluster.volume_id] : []);

    const rawPlanes = splitMetadata(cluster.planes);
    const rawMeasurements = splitMetadata(cluster.measurements);

    const standardPlanes = PLANE_OPTIONS.filter((p) => p !== 'Others');
    const selectedPlanes = [];
    const customPlanes = [];
    rawPlanes.forEach((p) => {
      const match = standardPlanes.find((sp) => sp === p || sp.toLowerCase().endsWith(p.toLowerCase()) || sp.toLowerCase().includes(p.toLowerCase()));
      if (match) {
        if (!selectedPlanes.includes(match)) selectedPlanes.push(match);
      } else {
        if (!selectedPlanes.includes('Others')) selectedPlanes.push('Others');
        if (p !== 'Others') customPlanes.push(p);
      }
    });

    const standardMeasurements = MEASUREMENT_OPTIONS.filter((m) => m !== 'Others');
    const selectedMeasurements = [];
    const customMeasurements = [];
    rawMeasurements.forEach((m) => {
      if (standardMeasurements.includes(m)) {
        selectedMeasurements.push(m);
      } else {
        if (!selectedMeasurements.includes('Others')) selectedMeasurements.push('Others');
        if (m !== 'Others') customMeasurements.push(m);
      }
    });

    setEditingCluster(cluster);
    setEditClusterForm({
      cluster_name: cluster.cluster_name,
      selected_volume_ids: initialIds,
      fetal_presentation: cluster.fetal_presentation || '',
      planes: selectedPlanes,
      measurements: selectedMeasurements,
      other_plane: customPlanes.join(', '),
      other_measurement: customMeasurements.join(', '),
      tutor_emails: cluster.tutor_emails || [],
    });
    setOpenEditModal(true);
  };

  const handleCloseEditModal = () => {
    setOpenEditModal(false);
    setEditingCluster(null);
  };

  const handleUpdateCluster = async (e) => {
    e.preventDefault();
    if (!editClusterForm.cluster_name.trim()) {
      toast.error('Please enter a cluster name.');
      return;
    }
    if (!editClusterForm.selected_volume_ids || editClusterForm.selected_volume_ids.length === 0) {
      toast.error('Please select at least one volume.');
      return;
    }
    if (!editClusterForm.planes.length) {
      toast.error('Please select planes.');
      return;
    }
    if (editClusterForm.planes.includes('Others') && !editClusterForm.other_plane?.trim()) {
      toast.error('Please specify other plane.');
      return;
    }
    if (editClusterForm.measurements.includes('Others') && !editClusterForm.other_measurement?.trim()) {
      toast.error('Please specify other measurement.');
      return;
    }

    const finalPlanes = editClusterForm.planes.map((p) =>
      p === 'Others' ? (editClusterForm.other_plane?.trim() || 'Others') : p
    );
    const finalMeasurements = editClusterForm.measurements.map((m) =>
      m === 'Others' ? (editClusterForm.other_measurement?.trim() || 'Others') : m
    );

    const matchedVolumes = volumes.filter((v) => editClusterForm.selected_volume_ids.includes(v.volume_id));
    try {
      await UpdateClusterAPI(editingCluster.cluster_id, {
        cluster_name: editClusterForm.cluster_name.trim(),
        fetal_presentation: matchedVolumes[0]?.volume_fetal_presentation || '',
        planes: finalPlanes,
        measurements: finalMeasurements,
        volume_ids: editClusterForm.selected_volume_ids,
        ...(isTutor ? {} : { tutor_emails: editClusterForm.tutor_emails }),
      });
    } catch (err) {
      console.warn('API update cluster:', err.message);
      toast.error(err.response?.data?.message || 'Failed to update cluster.');
      return;
    }

    const matchedNames = matchedVolumes.map((v) => v.volume_name || 'Volume');
    const updated = clusters.map((c) => {
      if (c.cluster_id === editingCluster.cluster_id) {
        return {
          ...c,
          cluster_name: editClusterForm.cluster_name.trim(),
          volume_ids: editClusterForm.selected_volume_ids,
          volume_id: editClusterForm.selected_volume_ids[0] || '',
          tutor_emails: editClusterForm.tutor_emails,
          volume_name: matchedNames.join(', '),
          fetal_presentation: matchedVolumes[0]?.volume_fetal_presentation || '',
          planes: finalPlanes,
          measurements: finalMeasurements,
          is_new: true,
        };
      }
      return c;
    });

    setClusters(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setOpenEditModal(false);
    setEditingCluster(null);
    toast.success('Cluster updated successfully!');
    fetchData();
  };

  const clusterVolumesForUpload = useMemo(() => {
    if (!selectedUploadCluster) return [];
    const ids = Array.isArray(selectedUploadCluster.volume_ids)
      ? selectedUploadCluster.volume_ids
      : (selectedUploadCluster.volume_id ? [selectedUploadCluster.volume_id] : []);
    return ids.map((id) => {
      const vol = volumes.find((v) => v.volume_id === id);
      return vol || { volume_id: id, volume_name: id, volume_type: '' };
    });
  }, [selectedUploadCluster, volumes]);

  const activeExistingRecording = useMemo(() => {
    if (modalMode !== 'replace') return null;
    return (
      clusterRecordings.find((r) => r.recording_id === selectedRecordingId) ||
      clusterRecordings[0] ||
      null
    );
  }, [modalMode, clusterRecordings, selectedRecordingId]);

  const existingJsonFiles = useMemo(() => {
    return safeParseFileList(activeExistingRecording?.rec_files);
  }, [activeExistingRecording]);

  const existingAudioFiles = useMemo(() => {
    return safeParseFileList(activeExistingRecording?.audio_files);
  }, [activeExistingRecording]);

  const existingImageFiles = useMemo(() => {
    return safeParseFileList(activeExistingRecording?.image_files);
  }, [activeExistingRecording]);

  const existingManifestFile = useMemo(() => {
    const m = activeExistingRecording?.manifest_file;
    if (!m || m === '-') return null;
    if (Array.isArray(m)) return m[0] || null;
    return m;
  }, [activeExistingRecording]);

  const handleOpenUploadModal = async (cluster, type, initialMode = 'add') => {
    const ids = Array.isArray(cluster.volume_ids)
      ? cluster.volume_ids
      : (cluster.volume_id ? [cluster.volume_id] : []);
    const defaultVolId = ids[0] || cluster.volume_id || '';
    const typeLabel = type === 'step' ? 'Step' : 'Shadow';

    setSelectedUploadCluster(cluster);
    setUploadType(type);
    setModalMode(initialMode);
    setSelectedRecordingId('');
    setClusterRecordings([]);
    setUploadForm({
      recording_name: `${cluster.cluster_name || 'Cluster'} ${typeLabel} Recording`,
      volume_id: defaultVolId,
      recording_files: [],
      audio_files: [],
      image_files: [],
      manifest_file: null,
    });
    setOpenUploadModal(true);

    setLoadingRecordings(true);
    try {
      const res = await GetClusterRecordingsAPI(cluster.cluster_id);
      const d = res?.data?.data || res?.data?.recordings || res?.data;
      const list = Array.isArray(d) ? d : [];
      const matching = list.filter((r) => {
        const t = (r.recording_type || '').toLowerCase().trim();
        return t === type || t.includes(type);
      });
      setClusterRecordings(matching);
      if (matching.length > 0) {
        setSelectedRecordingId(matching[0].recording_id);
        if (initialMode === 'replace') {
          setUploadForm((prev) => ({
            ...prev,
            recording_name: matching[0].recording_name || prev.recording_name,
            volume_id: matching[0].volume_id || prev.volume_id,
          }));
        }
      } else if (initialMode === 'replace') {
        setModalMode('add');
      }
    } catch (err) {
      console.warn('Could not fetch cluster recordings:', err?.message);
    } finally {
      setLoadingRecordings(false);
    }
  };

  const handleCloseUploadModal = () => {
    if (uploading) return;
    setOpenUploadModal(false);
    setSelectedUploadCluster(null);
    setClusterRecordings([]);
    setSelectedRecordingId('');
    setModalMode('add');
    setUploadForm({
      recording_name: '',
      volume_id: '',
      recording_files: [],
      audio_files: [],
      image_files: [],
      manifest_file: null,
    });
  };

  const handleSwitchModalMode = (mode) => {
    setModalMode(mode);
    if (mode === 'replace' && clusterRecordings.length > 0) {
      const current = clusterRecordings.find((r) => r.recording_id === selectedRecordingId) || clusterRecordings[0];
      if (current) {
        setSelectedRecordingId(current.recording_id);
        setUploadForm((prev) => ({
          ...prev,
          recording_name: current.recording_name || prev.recording_name,
          volume_id: current.volume_id || prev.volume_id,
        }));
      }
    }
  };

  const handleSelectRecordingToReplace = (recId) => {
    setSelectedRecordingId(recId);
    const rec = clusterRecordings.find((r) => r.recording_id === recId);
    if (rec) {
      setUploadForm((prev) => ({
        ...prev,
        recording_name: rec.recording_name || prev.recording_name,
        volume_id: rec.volume_id || prev.volume_id,
      }));
    }
  };

  const handleJsonFilesChange = (e) => {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter((file) => file.name.toLowerCase().endsWith('.json'));
    if (valid.length !== selected.length) {
      toast.warn('Only .json files are accepted for JSON recordings.');
    }
    setUploadForm((prev) => ({ ...prev, recording_files: valid }));
  };

  const handleAudioFilesChange = (e) => {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter((file) => file.name.toLowerCase().endsWith('.wav'));
    if (valid.length !== selected.length) {
      toast.warn('Only .wav files are accepted for audio recordings.');
    }
    setUploadForm((prev) => ({ ...prev, audio_files: valid }));
  };

  const handleImageFilesChange = (e) => {
    const selected = Array.from(e.target.files || []);
    const allowed = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp'];
    const valid = selected.filter((file) => {
      const ext = file.name.split('.').pop()?.toLowerCase();
      return allowed.includes(ext);
    });
    if (valid.length !== selected.length) {
      toast.warn('Only image files (PNG, JPG, JPEG, WEBP, GIF, BMP) are accepted.');
    }
    setUploadForm((prev) => ({ ...prev, image_files: valid }));
  };

  const handleManifestFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setUploadForm((prev) => ({ ...prev, manifest_file: null }));
      return;
    }
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'json' && ext !== 'manifest') {
      toast.warn('Manifest file must be a .json or .manifest file.');
      e.target.value = '';
      return;
    }
    setUploadForm((prev) => ({ ...prev, manifest_file: file }));
  };

  const handleUploadRecordingSubmit = async (e) => {
    e.preventDefault();
    if (!uploadForm.volume_id) {
      toast.error('Please select a volume.');
      return;
    }

    if (modalMode === 'replace') {
      const hasReplacementFile = uploadForm.recording_files.length > 0
        || uploadForm.audio_files.length > 0
        || uploadForm.image_files.length > 0
        || Boolean(uploadForm.manifest_file)
        || Boolean(uploadForm.recording_name.trim());

      if (!hasReplacementFile) {
        toast.error('Please select at least 1 file to replace (JSON, Audio, Image, or Manifest).');
        return;
      }

      setUploading(true);
      try {
        const data = new FormData();
        data.append('volume_id', uploadForm.volume_id);
        data.append('cluster_id', selectedUploadCluster.cluster_id);
        data.append('recording_type', uploadType);
        if (selectedRecordingId) {
          data.append('recording_id', selectedRecordingId);
        }
        if (uploadForm.recording_name.trim()) {
          data.append('recording_name', uploadForm.recording_name.trim());
        }

        uploadForm.recording_files.forEach((file) => {
          data.append('recording_file', file);
        });
        uploadForm.audio_files.forEach((file) => {
          data.append('audio_file', file);
        });
        uploadForm.image_files.forEach((file) => {
          data.append('images', file);
        });
        if (uploadForm.manifest_file) {
          data.append('manifest_file', uploadForm.manifest_file);
        }

        await ReplaceClusterRecordingAPI(
          selectedUploadCluster.cluster_id,
          selectedRecordingId,
          data
        );

        toast.success(
          `${uploadType === 'step' ? 'Step' : 'Shadow'} recording file(s) replaced successfully!`
        );

        handleCloseUploadModal();
        fetchRecordingCounts();
      } catch (err) {
        console.error('Failed to replace recording files:', err);
        const errMsg = err.response?.data?.error
          || err.response?.data?.message
          || 'Failed to replace recording files. Please check file formats and try again.';
        toast.error(errMsg);
      } finally {
        setUploading(false);
      }
      return;
    }

    // Modal mode === 'add' (requires all 4 files)
    if (!uploadForm.recording_name.trim()) {
      toast.error('Please enter a recording name.');
      return;
    }
    if (uploadForm.recording_files.length === 0) {
      toast.error('Please upload at least 1 JSON file (.json).');
      return;
    }
    if (uploadForm.audio_files.length === 0) {
      toast.error('Please upload at least 1 audio file (.wav).');
      return;
    }
    if (uploadForm.image_files.length === 0) {
      toast.error('Please upload at least 1 image file.');
      return;
    }
    if (!uploadForm.manifest_file) {
      toast.error('Please upload 1 manifest file (.json or .manifest).');
      return;
    }

    setUploading(true);
    try {
      await UploadClusterRecordingDirectAPI(selectedUploadCluster.cluster_id, {
        ...uploadForm,
        recording_name: uploadForm.recording_name.trim(),
        recording_type: uploadType,
      });

      toast.success(`${uploadType === 'step' ? 'Step' : 'Shadow'} recording uploaded successfully!`);

      // Update local count immediately
      setRecordingCounts((prev) => {
        const cur = prev[selectedUploadCluster.cluster_id] || { step: 0, shadow: 0 };
        const updated = {
          ...prev,
          [selectedUploadCluster.cluster_id]: {
            ...cur,
            [uploadType]: (cur[uploadType] || 0) + 1,
          },
        };
        localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });

      handleCloseUploadModal();
      fetchRecordingCounts();
    } catch (err) {
      console.error('Failed to upload recording:', err);
      const errMsg = err.response?.data?.error
        || err.response?.data?.message
        || err.message
        || 'Failed to upload recording files. Please check file formats and try again.';
      toast.error(errMsg);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="fixed top-0 left-0 w-full z-10 h-12 shadow bg-white">
        <NavBar />
      </div>
      <div className="flex flex-grow pt-12">
        <SideBar handleButtonOpen={handleButtonOpen} buttonOpen={buttonOpen} />
        <div
          className={`${
            buttonOpen ? 'ms-[221px]' : 'ms-[55.5px]'
          } flex-grow overflow-y-auto bg-gray-100 min-h-[calc(100vh-3rem)] transition-all`}
        >
          {/* Top Header */}
          <div className="p-3 px-6 flex justify-between items-center border-b bg-white">
            <div className="font-semibold text-gray-800 text-base">Cluster List</div>
            <div className="flex gap-2 text-xs text-gray-400">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="text-[#8DC63F] hover:underline cursor-pointer"
              >
                Home
              </button>
              <span>/</span>
              <span className="text-gray-600">Cluster</span>
            </div>
          </div>

          {/* Search bar and Add Cluster button */}
          <div className="m-5 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                <div className="w-full sm:w-80">
                  <TextField
                    fullWidth
                    size="small"
                    label="Search clusters"
                    placeholder="Search by ID, name, or volume"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setPage(1);
                    }}
                    InputProps={{
                      startAdornment: <Search size={16} className="text-gray-400 mr-2" />,
                    }}
                  />
                </div>
                <TextField
                  select
                  size="small"
                  label="Uploaded by"
                  value={uploaderFilter}
                  onChange={(e) => {
                    setUploaderFilter(e.target.value);
                    setPage(1);
                  }}
                  className="w-full sm:w-56"
                >
                  <MenuItem value="all">All Clusters</MenuItem>
                  <MenuItem value="admin">Uploaded by Admin</MenuItem>
                  {isTutor ? (
                    <MenuItem value="me">Uploaded by Me</MenuItem>
                  ) : (
                    <MenuItem value="instructor">Uploaded by Instructor</MenuItem>
                  )}
                </TextField>
              </div>
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#8DC63F] px-4 py-2.5 text-xs font-semibold text-gray-900 shadow-sm transition-colors hover:bg-[#7cb336] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F] focus-visible:ring-offset-2"
              >
                <Plus size={16} aria-hidden="true" />
                {isTutor ? 'Create Cluster' : 'Add Cluster'}
              </button>
            </div>

            {/* Clusters Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[1500px]">
                <thead className="bg-[#f8faf6] border-b border-gray-200 text-gray-700 font-semibold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[170px]">Cluster ID</th>
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[160px]">Cluster Name</th>
                    {!isTutor && <th className="py-3.5 px-4 whitespace-nowrap min-w-[150px]">Tutor access</th>}
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[150px]">Anatomy Type</th>
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[160px]">Fetal Presentation</th>
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[120px]">Trimester</th>
                    <th className="py-3.5 px-4 whitespace-nowrap text-center min-w-[70px]">GA</th>
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[220px]">Planes</th>
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[120px]">Measurements</th>
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[180px]">Volumes</th>
                    <th className="py-3.5 px-3 whitespace-nowrap text-center min-w-[110px]">Step Recording</th>
                    <th className="py-3.5 px-3 whitespace-nowrap text-center min-w-[125px]">Shadow Recording</th>
                    <th className="py-3.5 px-3 whitespace-nowrap text-center min-w-[90px]">Recordings</th>
                    <th className="py-3.5 px-3 whitespace-nowrap text-center min-w-[90px]">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {loading ? (
                    <tr>
                      <td colSpan={isTutor ? 13 : 14} className="py-10 text-center text-gray-500">
                        <ClipLoader color="#8DC63F" size={24} />
                        <p className="mt-2 text-xs text-gray-400">Loading clusters…</p>
                      </td>
                    </tr>
                  ) : filteredClusters.length === 0 ? (
                    <tr>
                      <td colSpan={isTutor ? 13 : 14} className="py-10 text-center text-gray-400">
                        {isTutor ? 'No clusters found.' : 'No clusters found. Click "Add Cluster" to create one.'}
                      </td>
                    </tr>
                  ) : (
                    visibleClusters.map((cluster) => {
                      const volumeIds = Array.isArray(cluster.volume_ids)
                        ? cluster.volume_ids
                        : (cluster.volume_id ? [cluster.volume_id] : []);
                      const selectedVolumes = volumes.filter((v) => volumeIds.includes(v.volume_id));
                      const metadataValues = (field) => [...new Set(selectedVolumes.map((v) => v[field]).filter(Boolean))].join(', ') || '—';
                      const metadataList = (field) => [...new Set(selectedVolumes.map((v) => v[field]).filter(Boolean))];

                      return (
                        <tr key={cluster.cluster_id} className="hover:bg-gray-50/80 transition-colors">
                          {/* 1. Cluster ID */}
                          <td className="py-3.5 px-4 font-mono font-medium text-gray-800 align-top whitespace-nowrap min-w-[170px]">
                            <span className="bg-gray-100 border border-gray-200 px-2 py-1 rounded text-[11px] text-gray-700 tracking-tight font-semibold inline-block">
                              {cluster.cluster_id}
                            </span>
                          </td>

                          {/* 2. Cluster Name */}
                          <td className="py-3.5 px-4 font-semibold text-gray-900 align-top min-w-[160px]">
                            <div>{cluster.cluster_name}</div>
                            {(cluster.created_by_name || cluster.created_by) && !isHticTeam(cluster.created_by_name || cluster.created_by) && (
                              <div className="mt-1 text-[11px] font-normal text-gray-500">
                                Uploaded by {cluster.created_by_name || cluster.created_by}
                              </div>
                            )}
                            {!isTutor && cluster.updated_by && (
                              <div className="mt-0.5 text-[11px] font-normal text-amber-700">
                                {Number(cluster.updated_by_role) === 102 ? 'Edited by instructor ' : 'Edited by '}
                                {cluster.updated_by_name || cluster.updated_by}
                              </div>
                            )}
                          </td>
                          {!isTutor && <td className="py-3.5 px-4 align-top text-gray-700">
                            <div>{cluster.tutor_emails?.length ? cluster.tutor_emails.map((email) => tutors.find((t) => t.user_email === email)?.user_name || email).join(', ') : 'No tutor assigned'}</div>
                            {canAssignTutors && <button type="button" onClick={() => openTutorAssignment(cluster)} className="mt-1 font-semibold text-blue-700 underline cursor-pointer">
                              {cluster.tutor_emails?.length ? 'Manage tutors' : 'Assign tutors'}
                            </button>}
                          </td>}

                          {/* 3. Anatomy Type */}
                          <td className="py-3.5 px-4 align-top min-w-[150px]">
                            <div className="flex flex-wrap gap-1">
                              {metadataList('volume_type').length > 0 ? (
                                metadataList('volume_type').map((type, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap"
                                  >
                                    {type}
                                  </span>
                                ))
                              ) : (
                                <span className="text-gray-400 text-xs">—</span>
                              )}
                            </div>
                          </td>

                          {/* 4. Fetal Presentation */}
                          <td className="py-3.5 px-4 align-top min-w-[160px]">
                            <div className="flex flex-wrap gap-1">
                              {metadataList('volume_fetal_presentation').length > 0 ? (
                                metadataList('volume_fetal_presentation').map((fp, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200 whitespace-nowrap"
                                  >
                                    {fp}
                                  </span>
                                ))
                              ) : (
                                <span className="text-gray-400 text-xs">—</span>
                              )}
                            </div>
                          </td>

                          {/* 5. Trimester */}
                          <td className="py-3.5 px-4 align-top whitespace-nowrap text-gray-700 font-medium min-w-[120px]">
                            {metadataValues('trimester')}
                          </td>

                          {/* 6. GA */}
                          <td className="py-3.5 px-4 align-top text-center whitespace-nowrap text-gray-700 font-medium min-w-[70px]">
                            {metadataValues('volume_ga')}
                          </td>

                          {/* 7. Planes */}
                          <td className="py-3.5 px-4 align-top min-w-[220px] max-w-[280px]">
                            <div className="flex flex-col gap-1">
                              {splitMetadata(cluster.planes).length > 0 ? (
                                splitMetadata(cluster.planes).map((plane, pIdx) => (
                                  <span
                                    key={pIdx}
                                    className="inline-block px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-700 text-[11px] leading-tight"
                                  >
                                    {plane}
                                  </span>
                                ))
                              ) : (
                                <span className="text-gray-400 text-xs">—</span>
                              )}
                            </div>
                          </td>

                          {/* 8. Measurements */}
                          <td className="py-3.5 px-4 align-top min-w-[120px]">
                            <div className="flex flex-wrap gap-1">
                              {splitMetadata(cluster.measurements).length > 0 ? (
                                splitMetadata(cluster.measurements).map((m, mIdx) => (
                                  <span
                                    key={mIdx}
                                    className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap"
                                  >
                                    {m}
                                  </span>
                                ))
                              ) : (
                                <span className="text-gray-400 text-xs">—</span>
                              )}
                            </div>
                          </td>

                          {/* 9. Volumes */}
                          <td className="py-3.5 px-4 align-top min-w-[180px] max-w-[240px]">
                            <div className="flex flex-col gap-1">
                              {volumeIds.length > 0 ? (
                                volumeIds.map((vId) => {
                                  const vol = (cluster.volumes || []).find((v) => v.volume_id === vId) || volumes.find((v) => v.volume_id === vId);
                                  const name = vol?.volume_name || vId;
                                  return (
                                    <div key={vId} className="flex flex-col gap-1">
                                    <span
                                      className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-white border border-gray-200 text-gray-800 shadow-2xs whitespace-nowrap"
                                      title={name}
                                    >
                                      {name}
                                    </span>
                                    {vol?.transformed_by ? (
                                      <span className="text-[11px] text-gray-600">Tutor transform by {vol.transformed_by} · {vol.conversion_completion ? 'Complete' : vol.conversion_process_status ? 'Processing' : 'Pending'}</span>
                                    ) : (vol?.added_by_name || vol?.added_by) && !isHticTeam(vol?.added_by_name || vol?.added_by) ? (
                                      <span className="text-[11px] text-gray-500">Uploaded by {vol.added_by_name || vol.added_by}</span>
                                    ) : null}
                                    {isTutor && <button type="button" disabled={Boolean(transformingVolume)} onClick={() => transformVolume(cluster, vol || { volume_id: vId })} className="text-left text-green-700 underline cursor-pointer disabled:opacity-50">{transformingVolume === `${cluster.cluster_id}:${vId}` ? 'Starting…' : 'Transform copy'}</button>}
                                    </div>
                                  );
                                })
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-white border border-gray-200 text-gray-800 shadow-2xs whitespace-nowrap">
                                  {cluster.volume_name || 'Volume'}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* 10. Step Recording */}
                          <td className="py-3.5 px-3 align-top text-center min-w-[110px]">
                            <span
                              className={`inline-flex items-center justify-center min-w-[24px] px-2 py-0.5 rounded-full text-xs font-semibold border ${
                                (recordingCounts[cluster.cluster_id]?.step || 0) > 0
                                  ? 'bg-green-50 text-green-700 border-green-200'
                                  : 'bg-gray-50 text-gray-500 border-gray-200'
                              }`}
                            >
                              {recordingCounts[cluster.cluster_id]?.step || 0}
                            </span>
                          </td>

                          {/* 11. Shadow Recording */}
                          <td className="py-3.5 px-3 align-top text-center min-w-[125px]">
                            <span
                              className={`inline-flex items-center justify-center min-w-[24px] px-2 py-0.5 rounded-full text-xs font-semibold border ${
                                (recordingCounts[cluster.cluster_id]?.shadow || 0) > 0
                                  ? 'bg-green-50 text-green-700 border-green-200'
                                  : 'bg-gray-50 text-gray-500 border-gray-200'
                              }`}
                            >
                              {recordingCounts[cluster.cluster_id]?.shadow || 0}
                            </span>
                          </td>

                          <td className="py-3.5 px-3 align-top text-center">
                            <div className="flex flex-col gap-1 items-center">
                              <button type="button" onClick={() => openActivity(cluster)} className="text-blue-700 underline cursor-pointer">View work</button>
                              <button type="button" onClick={() => handleOpenUploadModal(cluster, 'step')} className="text-green-700 underline cursor-pointer">Add step</button>
                              <button type="button" onClick={() => handleOpenUploadModal(cluster, 'shadow')} className="text-green-700 underline cursor-pointer">Add shadow</button>
                            </div>
                          </td>
                          {/* Action (Edit & Delete) */}
                          <td className="py-3.5 px-3 align-top text-center min-w-[90px]">
                            <div className="inline-flex items-center justify-center gap-2">
                              {(!isTutor || cluster.owner_scope !== 'super_admin') && (
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditModal(cluster)}
                                  className="text-gray-400 hover:text-blue-600 p-1.5 rounded hover:bg-blue-50 transition-colors cursor-pointer"
                                  title="Edit Cluster"
                                >
                                  <Pencil size={15} />
                                </button>
                              )}
                              {!isTutor && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCluster(cluster.cluster_id)}
                                  className="text-gray-400 hover:text-red-600 p-1.5 rounded hover:bg-red-50 transition-colors cursor-pointer"
                                  title="Delete Cluster"
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            {!loading && (
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 bg-gray-50/50 px-4 py-4 rounded-b-lg">
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <p role="status" aria-live="polite">
                    Showing <span className="font-semibold text-gray-800">{filteredClusters.length ? pageStart + 1 : 0}–{Math.min(pageStart + pageSize, filteredClusters.length)}</span> of{' '}
                    <span className="font-semibold text-gray-800">{filteredClusters.length}</span> clusters
                  </p>
                  <label className="flex items-center gap-2">
                    Rows per page
                    <select
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setPage(1);
                      }}
                      className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#8DC63F]"
                    >
                      {[5, 10, 25, 50].map((size) => <option key={size} value={size}>{size}</option>)}
                    </select>
                  </label>
                </div>
                <Pagination
                  aria-label="Cluster list pagination"
                  count={pageCount}
                  page={currentPage}
                  onChange={(_, nextPage) => setPage(nextPage)}
                  disabled={filteredClusters.length === 0}
                  shape="rounded"
                  size="small"
                  siblingCount={0}
                  sx={{
                    '& .MuiPaginationItem-root': { border: '1px solid #e5e7eb', backgroundColor: '#fff', fontWeight: 500, borderRadius: '8px' },
                    '& .MuiPaginationItem-root.Mui-selected': { backgroundColor: '#8DC63F', color: '#1f340e', borderColor: '#8DC63F' },
                    '& .MuiPaginationItem-root.Mui-selected:hover': { backgroundColor: '#7cb336' },
                    '& .MuiPaginationItem-ellipsis': { border: 0, backgroundColor: 'transparent' },
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={Boolean(assignmentCluster)} onClose={() => { if (!assignmentSaving) setAssignmentCluster(null); }} maxWidth="sm" fullWidth>
        <DialogTitle>Assign tutors to {assignmentCluster?.cluster_name}</DialogTitle>
        <DialogContent dividers>
          <p className="mb-3 text-sm text-gray-600">Select tutors from this center. Saved changes control which tutors can open this cluster and add their work.</p>
          {assignmentLoading && <p className="text-sm text-gray-600">Loading tutors…</p>}
          {assignmentError && <p role="alert" className="text-sm text-red-700">{assignmentError}</p>}
          {assignmentLoadFailed && <button type="button" onClick={() => openTutorAssignment(assignmentCluster)} className="my-2 text-sm text-blue-700 underline">Retry loading tutors</button>}
          {!assignmentLoading && !assignmentLoadFailed && tutors.length === 0 && <p className="text-sm text-gray-600">No tutors are available in this center.</p>}
          {!assignmentLoading && !assignmentLoadFailed && [...tutors, ...assignmentEmails.filter((email) => !tutors.some((tutor) => tutor.user_email === email)).map((email) => ({ user_email: email, user_name: `${email} (no longer in this center)` }))].map((tutor) => (
            <label key={tutor.user_email} className="flex items-center gap-2 py-1 text-sm text-gray-800">
              <Checkbox checked={assignmentEmails.includes(tutor.user_email)} onChange={(event) => setAssignmentEmails((previous) => event.target.checked
                ? [...previous, tutor.user_email] : previous.filter((email) => email !== tutor.user_email))} size="small" />
              {tutor.user_name || tutor.user_email}
            </label>
          ))}
        </DialogContent>
        <DialogActions>
          <button type="button" disabled={assignmentSaving} onClick={() => setAssignmentCluster(null)} className="px-3 py-1.5 text-sm text-gray-700">Cancel</button>
          <button type="button" disabled={assignmentLoading || assignmentLoadFailed || assignmentSaving} onClick={saveTutorAssignment} className="rounded bg-[#8DC63F] px-3 py-1.5 text-sm font-semibold text-gray-900 disabled:opacity-50">{assignmentSaving ? 'Saving…' : 'Save tutor access'}</button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(activityCluster)} onClose={() => setActivityCluster(null)} maxWidth="sm" fullWidth>
        <DialogTitle>{activityCluster?.cluster_name} recordings &amp; activity</DialogTitle>
        <DialogContent dividers>
          {activityCluster?.updated_by && (
            <div className="mb-3 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              Last cluster update by <strong>{activityCluster.updated_by_name || activityCluster.updated_by}</strong>
              {activityCluster.updated_at ? ` · ${new Date(activityCluster.updated_at).toLocaleString()}` : ''}
            </div>
          )}
          {activityLoading ? <p>Loading recordings…</p> : activityRecordings.length === 0 ? <p>No recordings yet.</p> :
            activityRecordings.map((recording) => <div key={recording.recording_id} className="border-b py-3 text-sm">
              <div className="font-semibold">{recording.recording_name}</div>
              <div className="text-gray-600">{recording.recording_type} · {recording.volume_name || 'Volume'}</div>
              <div className="text-gray-600">By {recording.creator_name || recording.created_by || 'Unknown'} · {recording.created_at ? new Date(recording.created_at).toLocaleString() : 'Date unavailable'}</div>
              <div className="text-gray-500">{recording.recording_count} JSON · {recording.audio_count} audio · {recording.image_count} images</div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                {Array.from({ length: Number(recording.recording_count) || 0 }, (_, idx) => {
                  const key = `${recording.recording_id}:recording:${idx}`;
                  return (
                    <button key={key} type="button" disabled={Boolean(downloadingActivityKey)}
                      onClick={() => handleDownloadClusterRecording(recording, 'recording', idx)}
                      className="px-2 py-0.5 rounded border border-blue-200 text-blue-700 hover:bg-blue-50 disabled:opacity-50">
                      {downloadingActivityKey === key ? 'Preparing…' : `JSON ${idx + 1}`}
                    </button>
                  );
                })}
                {Array.from({ length: Number(recording.audio_count) || 0 }, (_, idx) => {
                  const key = `${recording.recording_id}:audio:${idx}`;
                  return (
                    <button key={key} type="button" disabled={Boolean(downloadingActivityKey)}
                      onClick={() => handleDownloadClusterRecording(recording, 'audio', idx)}
                      className="px-2 py-0.5 rounded border border-blue-200 text-blue-700 hover:bg-blue-50 disabled:opacity-50">
                      {downloadingActivityKey === key ? 'Preparing…' : `Audio ${idx + 1}`}
                    </button>
                  );
                })}
                {Array.from({ length: Number(recording.image_count) || 0 }, (_, idx) => {
                  const key = `${recording.recording_id}:image:${idx}`;
                  return (
                    <button key={key} type="button" disabled={Boolean(downloadingActivityKey)}
                      onClick={() => handleDownloadClusterRecording(recording, 'image', idx)}
                      className="px-2 py-0.5 rounded border border-blue-200 text-blue-700 hover:bg-blue-50 disabled:opacity-50">
                      {downloadingActivityKey === key ? 'Preparing…' : `Image ${idx + 1}`}
                    </button>
                  );
                })}
                {recording.has_manifest && (
                  <button type="button" disabled={Boolean(downloadingActivityKey)}
                    onClick={() => handleDownloadClusterRecording(recording, 'manifest')}
                    className="px-2 py-0.5 rounded border border-green-200 text-green-700 hover:bg-green-50 disabled:opacity-50">
                    {downloadingActivityKey === `${recording.recording_id}:manifest:null` ? 'Preparing…' : 'Manifest'}
                  </button>
                )}
              </div>
            </div>)}
        </DialogContent>
        <DialogActions><button type="button" onClick={() => setActivityCluster(null)}>Close</button></DialogActions>
      </Dialog>

      {/* Add Cluster Modal */}
      <Dialog open={openAddModal} onClose={handleCloseAddModal} maxWidth="sm" fullWidth>
        <DialogTitle className="flex justify-between items-center border-b pb-3">
          <span className="font-bold text-gray-800 text-base">{isTutor ? 'Create Cluster' : 'Add Cluster'}</span>
          <button
            type="button"
            onClick={handleCloseAddModal}
            className="text-gray-400 hover:text-gray-600 p-1 rounded cursor-pointer"
          >
            <X size={18} />
          </button>
        </DialogTitle>
        <form onSubmit={handleSaveCluster}>
          <DialogContent className="pt-4 space-y-4">
            <div>
              <TextField
                fullWidth
                size="small"
                label="Cluster Name"
                placeholder="e.g. Fetal Growth Assessment Cluster"
                value={clusterForm.cluster_name}
                onChange={(e) => setClusterForm({ ...clusterForm, cluster_name: e.target.value })}
                required
              />
            </div>

            <div>
              <TextField
                select
                fullWidth
                size="small"
                label="Fetal Presentation"
                value={clusterForm.fetal_presentation || ''}
                onChange={(e) => setClusterForm({
                  ...clusterForm,
                  fetal_presentation: e.target.value,
                  selected_volume_ids: [],
                })}
                required
              >
                <MenuItem value="">Select Fetal Presentation</MenuItem>
                <MenuItem value="Cephalic_left">Cephalic_left</MenuItem>
                <MenuItem value="Cephalic_right">Cephalic_right</MenuItem>
                <MenuItem value="Breech_left">Breech_left</MenuItem>
                <MenuItem value="Breech_right">Breech_right</MenuItem>
                <MenuItem value="Others">Others</MenuItem>
              </TextField>
            </div>

            <div>
              <TextField
                select
                fullWidth
                size="small"
                label="Volumes"
                SelectProps={{
                  multiple: true,
                  renderValue: (selected) => {
                    if (!selected || selected.length === 0) return 'Select volumes';
                    return selected
                      .map((id) => volumes.find((v) => v.volume_id === id)?.volume_name || convertedVolumes.find((v) => v.volume_id === id)?.volume_name || id)
                      .join(', ');
                  },
                }}
                value={clusterForm.selected_volume_ids || []}
                onChange={(e) => {
                  const val = e.target.value;
                  setClusterForm({
                    ...clusterForm,
                    selected_volume_ids: typeof val === 'string' ? val.split(',') : (val || []),
                  });
                }}
                required
              >
                {!clusterForm.fetal_presentation ? (
                  <MenuItem disabled value="">
                    Select fetal presentation first
                  </MenuItem>
                ) : convertedVolumes.filter((vol) => vol.volume_fetal_presentation === clusterForm.fetal_presentation).length === 0 ? (
                  <MenuItem disabled value="">
                    No volumes available for this fetal presentation
                  </MenuItem>
                ) : (
                  convertedVolumes
                    .filter((vol) => vol.volume_fetal_presentation === clusterForm.fetal_presentation)
                    .map((vol) => (
                      <MenuItem key={vol.volume_id} value={vol.volume_id}>
                        <Checkbox
                          size="small"
                          checked={(clusterForm.selected_volume_ids || []).includes(vol.volume_id)}
                        />
                        <span className="font-medium text-gray-800 ml-1">{vol.volume_name}</span>
                        <span className="text-xs text-gray-400 ml-2">({vol.volume_type || 'Converted'})</span>
                      </MenuItem>
                    ))
                )}
              </TextField>
            </div>

            {!isTutor && <TutorAccessField form={clusterForm} setForm={setClusterForm} tutors={tutors} />}
            <ClusterMetadataFields form={clusterForm} setForm={setClusterForm} volumes={volumes} />
          </DialogContent>
          <DialogActions className="border-t p-3 px-5">
            <button
              type="button"
              onClick={handleCloseAddModal}
              className="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-800 rounded border border-gray-300 hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#8DC63F] hover:bg-[#7cb336] rounded shadow-sm cursor-pointer"
            >
              Add Cluster
            </button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Edit Cluster Modal */}
      <Dialog open={openEditModal} onClose={handleCloseEditModal} maxWidth="sm" fullWidth>
        <DialogTitle className="flex justify-between items-center border-b pb-3">
          <span className="font-bold text-gray-800 text-base">Edit Cluster</span>
          <button
            type="button"
            onClick={handleCloseEditModal}
            className="text-gray-400 hover:text-gray-600 p-1 rounded cursor-pointer"
          >
            <X size={18} />
          </button>
        </DialogTitle>
        <form onSubmit={handleUpdateCluster}>
          <DialogContent className="pt-4 space-y-4">
            <div>
              <TextField
                fullWidth
                size="small"
                label="Cluster Name"
                value={editClusterForm.cluster_name}
                onChange={(e) => setEditClusterForm({ ...editClusterForm, cluster_name: e.target.value })}
                required
              />
            </div>

            <div>
              <TextField
                select
                fullWidth
                size="small"
                label="Volumes"
                SelectProps={{
                  multiple: true,
                  renderValue: (selected) => {
                    if (!selected || selected.length === 0) return 'Select volumes';
                    return selected
                      .map((id) => volumes.find((v) => v.volume_id === id)?.volume_name || convertedVolumes.find((v) => v.volume_id === id)?.volume_name || id)
                      .join(', ');
                  },
                }}
                value={editClusterForm.selected_volume_ids || []}
                onChange={(e) => {
                  const val = e.target.value;
                  setEditClusterForm({
                    ...editClusterForm,
                    selected_volume_ids: typeof val === 'string' ? val.split(',') : (val || []),
                  });
                }}
                required
              >
                {convertedVolumes.length === 0 ? (
                  <MenuItem disabled value="">
                    No converted volumes available
                  </MenuItem>
                ) : (
                  convertedVolumes.map((vol) => (
                    <MenuItem key={vol.volume_id} value={vol.volume_id}>
                      <Checkbox
                        size="small"
                        checked={(editClusterForm.selected_volume_ids || []).includes(vol.volume_id)}
                      />
                      <span className="font-medium text-gray-800 ml-1">{vol.volume_name}</span>
                      <span className="text-xs text-gray-400 ml-2">({vol.volume_type || 'Converted'})</span>
                    </MenuItem>
                  ))
                )}
              </TextField>
            </div>

            {!isTutor && <TutorAccessField form={editClusterForm} setForm={setEditClusterForm} tutors={tutors} />}
            <ClusterMetadataFields form={editClusterForm} setForm={setEditClusterForm} volumes={volumes} />
          </DialogContent>
          <DialogActions className="border-t p-3 px-5">
            <button
              type="button"
              onClick={handleCloseEditModal}
              className="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-800 rounded border border-gray-300 hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#8DC63F] hover:bg-[#7cb336] rounded shadow-sm cursor-pointer"
            >
              Save Changes
            </button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Upload / Replace Recording Modal */}
      <Dialog
        open={openUploadModal}
        onClose={handleCloseUploadModal}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle className="flex justify-between items-center border-b pb-3">
          <div>
            <span className="font-bold text-gray-800 text-base">
              {modalMode === 'replace' ? 'Replace' : 'Upload'} {uploadType === 'step' ? 'Step' : 'Shadow'} Recording
            </span>
            {selectedUploadCluster && (
              <p className="text-xs text-gray-500 font-normal mt-0.5">
                Cluster: <span className="font-medium text-gray-700">{selectedUploadCluster.cluster_name}</span> ({selectedUploadCluster.cluster_id})
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseUploadModal}
            className="text-gray-400 hover:text-gray-600 p-1 rounded cursor-pointer"
          >
            <X size={18} />
          </button>
        </DialogTitle>

        <form onSubmit={handleUploadRecordingSubmit}>
          <DialogContent className="pt-4 space-y-4 text-xs">
            {/* Mode switch tabs if cluster has existing recordings */}
            {!isTutor && clusterRecordings.length > 0 && (
              <div className="flex border-b border-gray-200 -mt-1 mb-2">
                <button
                  type="button"
                  onClick={() => handleSwitchModalMode('replace')}
                  className={`pb-2 px-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    modalMode === 'replace'
                      ? 'border-[#8DC63F] text-[#8DC63F]'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <RotateCcw size={13} />
                  <span>Replace Existing Recording</span>
                </button>
              </div>
            )}

            {/* Instruction banner */}
            {modalMode === 'replace' ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded text-emerald-900 text-[11px] leading-relaxed">
                <strong>Replace Mode:</strong> Every type of file can be replaced (JSON recordings, Audio .wav, Images, Manifest). Already existing files are shown under each section below. Choose new file(s) for any section you wish to replace; unselected sections will keep their existing files intact.
              </div>
            ) : (
              <div className="p-2.5 bg-blue-50 border border-blue-200 rounded text-blue-800 text-[11px] leading-relaxed">
                Please upload all required files: <strong>at least 1 JSON file</strong>, <strong>1 WAV audio file</strong>, <strong>1 image file</strong>, and <strong>1 manifest file</strong>.
              </div>
            )}

            {/* If multiple recordings exist in replace mode, choose which recording to replace */}
            {modalMode === 'replace' && clusterRecordings.length > 1 && (
              <div>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Select Recording to Replace"
                  value={selectedRecordingId}
                  onChange={(e) => handleSelectRecordingToReplace(e.target.value)}
                  helperText="Choose the recording whose files you want to replace"
                >
                  {clusterRecordings.map((rec) => (
                    <MenuItem key={rec.recording_id} value={rec.recording_id}>
                      <span className="font-medium text-gray-800">{rec.recording_name || 'Recording'}</span>
                      <span className="text-xs text-gray-400 ml-2 font-mono">({rec.recording_id})</span>
                    </MenuItem>
                  ))}
                </TextField>
              </div>
            )}

            {/* Recording Name */}
            <div>
              <TextField
                fullWidth
                size="small"
                label="Recording Name"
                placeholder="e.g. Fetal Heart Step Recording"
                value={uploadForm.recording_name}
                onChange={(e) => setUploadForm((prev) => ({ ...prev, recording_name: e.target.value }))}
                required={modalMode === 'add'}
              />
            </div>

            {/* Select Volume (if cluster has multiple volumes, let user pick) */}
            {clusterVolumesForUpload.length > 1 && (
              <div>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Select Volume"
                  value={uploadForm.volume_id}
                  onChange={(e) => setUploadForm((prev) => ({ ...prev, volume_id: e.target.value }))}
                  required
                >
                  {clusterVolumesForUpload.map((vol) => (
                    <MenuItem key={vol.volume_id} value={vol.volume_id}>
                      <span className="font-medium text-gray-800">{vol.volume_name}</span>
                      <span className="text-xs text-gray-400 ml-2">({vol.volume_type || 'Volume'})</span>
                    </MenuItem>
                  ))}
                </TextField>
              </div>
            )}

            {/* 1. JSON Files */}
            <div className={`border rounded-md p-3 ${modalMode === 'replace' ? 'border-gray-200 bg-white' : 'border-gray-200 bg-gray-50/50'}`}>
              <label className="block text-gray-700 font-semibold mb-1">
                JSON Recording Files (.json){' '}
                {modalMode === 'replace' ? (
                  <span className="text-gray-500 font-normal">(Select new file to replace)</span>
                ) : (
                  <span className="text-red-500">*</span>
                )}
              </label>

              {/* Already existing JSON files display */}
              {modalMode === 'replace' && (
                <div className="mb-2 p-2 bg-gray-50 rounded border border-gray-200">
                  <span className="text-[11px] font-semibold text-gray-700 block mb-1">
                    Already existing JSON file(s):
                  </span>
                  {existingJsonFiles.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {existingJsonFiles.map((fileRef, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 bg-white border border-gray-300 text-gray-800 px-2 py-0.5 rounded text-[11px] font-mono shadow-xs"
                          title={fileRef}
                        >
                          <span className="text-gray-400">📄</span>
                          <span>{extractFileName(fileRef, `recording_${idx + 1}.json`)}</span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[11px] text-gray-400 italic">No existing JSON files found</span>
                  )}
                </div>
              )}

              <input
                type="file"
                multiple
                accept=".json,application/json"
                onChange={handleJsonFilesChange}
                className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#8DC63F] file:text-white hover:file:bg-[#7cb336] cursor-pointer"
              />
              {uploadForm.recording_files.length > 0 ? (
                <div className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] text-emerald-700">
                  <span className="font-semibold">{modalMode === 'replace' ? 'Will replace with:' : 'Selected:'}</span>
                  {uploadForm.recording_files.map((f, i) => (
                    <span key={i} className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                      {f.name}
                    </span>
                  ))}
                </div>
              ) : modalMode === 'replace' && existingJsonFiles.length > 0 ? (
                <div className="mt-1 text-[10px] text-gray-400 italic">
                  (No new file selected &mdash; existing JSON file will be kept)
                </div>
              ) : null}
            </div>

            {/* 2. Audio Files */}
            <div className={`border rounded-md p-3 ${modalMode === 'replace' ? 'border-gray-200 bg-white' : 'border-gray-200 bg-gray-50/50'}`}>
              <label className="block text-gray-700 font-semibold mb-1">
                Audio Files (.wav){' '}
                {modalMode === 'replace' ? (
                  <span className="text-gray-500 font-normal">(Select new file to replace)</span>
                ) : (
                  <span className="text-red-500">*</span>
                )}
              </label>

              {/* Already existing Audio files display */}
              {modalMode === 'replace' && (
                <div className="mb-2 p-2 bg-gray-50 rounded border border-gray-200">
                  <span className="text-[11px] font-semibold text-gray-700 block mb-1">
                    Already existing audio file(s):
                  </span>
                  {existingAudioFiles.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {existingAudioFiles.map((fileRef, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 bg-white border border-gray-300 text-gray-800 px-2 py-0.5 rounded text-[11px] font-mono shadow-xs"
                          title={fileRef}
                        >
                          <span className="text-gray-400">🎵</span>
                          <span>{extractFileName(fileRef, `audio_${idx + 1}.wav`)}</span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[11px] text-gray-400 italic">No existing audio files found</span>
                  )}
                </div>
              )}

              <input
                type="file"
                multiple
                accept=".wav,audio/wav,audio/*"
                onChange={handleAudioFilesChange}
                className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#8DC63F] file:text-white hover:file:bg-[#7cb336] cursor-pointer"
              />
              {uploadForm.audio_files.length > 0 ? (
                <div className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] text-emerald-700">
                  <span className="font-semibold">{modalMode === 'replace' ? 'Will replace with:' : 'Selected:'}</span>
                  {uploadForm.audio_files.map((f, i) => (
                    <span key={i} className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                      {f.name}
                    </span>
                  ))}
                </div>
              ) : modalMode === 'replace' && existingAudioFiles.length > 0 ? (
                <div className="mt-1 text-[10px] text-gray-400 italic">
                  (No new file selected &mdash; existing audio file will be kept)
                </div>
              ) : null}
            </div>

            {/* 3. Image Files */}
            <div className={`border rounded-md p-3 ${modalMode === 'replace' ? 'border-gray-200 bg-white' : 'border-gray-200 bg-gray-50/50'}`}>
              <label className="block text-gray-700 font-semibold mb-1">
                Image Files (PNG, JPG, JPEG, WEBP){' '}
                {modalMode === 'replace' ? (
                  <span className="text-gray-500 font-normal">(Select new file to replace)</span>
                ) : (
                  <span className="text-red-500">*</span>
                )}
              </label>

              {/* Already existing Image files display */}
              {modalMode === 'replace' && (
                <div className="mb-2 p-2 bg-gray-50 rounded border border-gray-200">
                  <span className="text-[11px] font-semibold text-gray-700 block mb-1">
                    Already existing image file(s):
                  </span>
                  {existingImageFiles.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {existingImageFiles.map((fileRef, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 bg-white border border-gray-300 text-gray-800 px-2 py-0.5 rounded text-[11px] font-mono shadow-xs"
                          title={fileRef}
                        >
                          <span className="text-gray-400">🖼️</span>
                          <span>{extractFileName(fileRef, `image_${idx + 1}.png`)}</span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[11px] text-gray-400 italic">No existing image files found</span>
                  )}
                </div>
              )}

              <input
                type="file"
                multiple
                accept=".png,.jpg,.jpeg,.webp,.gif,.bmp,image/*"
                onChange={handleImageFilesChange}
                className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#8DC63F] file:text-white hover:file:bg-[#7cb336] cursor-pointer"
              />
              {uploadForm.image_files.length > 0 ? (
                <div className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] text-emerald-700">
                  <span className="font-semibold">{modalMode === 'replace' ? 'Will replace with:' : 'Selected:'}</span>
                  {uploadForm.image_files.map((f, i) => (
                    <span key={i} className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                      {f.name}
                    </span>
                  ))}
                </div>
              ) : modalMode === 'replace' && existingImageFiles.length > 0 ? (
                <div className="mt-1 text-[10px] text-gray-400 italic">
                  (No new file selected &mdash; existing images will be kept)
                </div>
              ) : null}
            </div>

            {/* 4. Manifest File */}
            <div className={`border rounded-md p-3 ${modalMode === 'replace' ? 'border-gray-200 bg-white' : 'border-gray-200 bg-gray-50/50'}`}>
              <label className="block text-gray-700 font-semibold mb-1">
                Manifest File (.json or .manifest){' '}
                {modalMode === 'replace' ? (
                  <span className="text-gray-500 font-normal">(Select new file to replace)</span>
                ) : (
                  <span className="text-red-500">*</span>
                )}
              </label>

              {/* Already existing Manifest file display */}
              {modalMode === 'replace' && (
                <div className="mb-2 p-2 bg-gray-50 rounded border border-gray-200">
                  <span className="text-[11px] font-semibold text-gray-700 block mb-1">
                    Already existing manifest file:
                  </span>
                  {existingManifestFile ? (
                    <span
                      className="inline-flex items-center gap-1 bg-white border border-gray-300 text-gray-800 px-2 py-0.5 rounded text-[11px] font-mono shadow-xs"
                      title={existingManifestFile}
                    >
                      <span className="text-gray-400">📋</span>
                      <span>{extractFileName(existingManifestFile, 'manifest.json')}</span>
                    </span>
                  ) : (
                    <span className="text-[11px] text-gray-400 italic">No existing manifest file found</span>
                  )}
                </div>
              )}

              <input
                type="file"
                accept=".json,.manifest,text/plain,application/json"
                onChange={handleManifestFileChange}
                className="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#8DC63F] file:text-white hover:file:bg-[#7cb336] cursor-pointer"
              />
              {uploadForm.manifest_file ? (
                <div className="mt-1.5 flex items-center gap-1 text-[11px] text-emerald-700">
                  <span className="font-semibold">{modalMode === 'replace' ? 'Will replace with:' : 'Selected:'}</span>
                  <span className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                    {uploadForm.manifest_file.name}
                  </span>
                </div>
              ) : modalMode === 'replace' && existingManifestFile ? (
                <div className="mt-1 text-[10px] text-gray-400 italic">
                  (No new file selected &mdash; existing manifest will be kept)
                </div>
              ) : null}
            </div>
          </DialogContent>

          <DialogActions className="border-t p-3 px-5">
            <button
              type="button"
              onClick={handleCloseUploadModal}
              disabled={uploading}
              className="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-800 rounded border border-gray-300 hover:bg-gray-50 cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#8DC63F] hover:bg-[#7cb336] rounded shadow-sm cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5"
            >
              {uploading ? (
                <>
                  <ClipLoader color="#ffffff" size={12} />
                  <span>{modalMode === 'replace' ? 'Replacing...' : 'Uploading...'}</span>
                </>
              ) : (
                <span>{modalMode === 'replace' ? 'Replace Recording Files' : 'Upload Recording'}</span>
              )}
            </button>
          </DialogActions>
        </form>
      </Dialog>

    </div>
  );
}

export default Cluster;
