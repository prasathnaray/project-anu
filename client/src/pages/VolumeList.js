import React, { useState } from 'react';
import NavBar from '../components/navBar';
import SideBar from '../components/sideBar';
import { jwtDecode } from 'jwt-decode';
import { Navigate, useNavigate } from 'react-router-dom';
import { MoreVertical, Upload, X } from 'lucide-react';
import UploadVol from '../components/Instructors/UploadVol';
import { TextField, Menu, MenuItem, TablePagination, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import VolumeUploadAPI from '../API/volumeUpload';
import ClipLoader from 'react-spinners/ClipLoader';
import GetVolInsAPI from '../API/GetVolInsAPI';
import volumeConvAPI from '../API/volumeConvAPI';
import volumeEnhanceAPI from '../API/volumeEnhanceAPI';
import getEnhancedFilesAPI from '../API/getEnhancedFilesAPI';
import GetShadowRecordingCountsAPI from '../API/GetShadowRecordingCountsAPI';
import CustomCloseButton from '../utils/CustomCloseButton';
import UpdateVolumeAPI from '../API/UpdateVolumeAPI';
import volumeDownloadAPI from '../API/volumeDownloadAPI';
import VolumeRecordingDownloads from '../components/Instructors/VolumeRecordingDownloads';
import { uploadVolumePlacementAPI, getVolumePlacementsAPI } from '../API/VolumePlacementAPI';

const MAX_VOLUME_UPLOAD_SIZE_MB = 100;
const MAX_VOLUME_UPLOAD_SIZE_BYTES = MAX_VOLUME_UPLOAD_SIZE_MB * 1024 * 1024;
const OTHER_OPTION = '__other__';
const DEFAULT_ROWS_PER_PAGE = 10;
const ANATOMY_TYPE_OPTIONS = [
  'Spine',
  'Head',
  'Thorax',
  'Abdomen',
  'Pelvis',
  'Limbs',
  'Face',
  '6 - Step Approach',
];
function VolumeList() {
  const navigate = useNavigate();
  const token = localStorage.getItem('user_token');
  const decoded = jwtDecode(token);
  const userRole = Number(decoded.role);
  const isTutor = userRole === 102;
  const currentUserEmail = String(decoded?.user_mail || decoded?.email || '').trim().toLowerCase();
  const fileInputRef = React.useRef(null);
  const [volumeFiles, setVolumeFiles] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedVolume, setSelectedVolume] = useState(null);
  const [converting, setConverting] = useState(false);
  const [downloadingKey, setDownloadingKey] = useState(null);
  const [recordingsVolume, setRecordingsVolume] = useState(null);
  const [enhancedFilesVolume, setEnhancedFilesVolume] = useState(null);
  const [enhancedFiles, setEnhancedFiles] = useState([]);
  const [enhancedFilesLoading, setEnhancedFilesLoading] = useState(false);
  const [enhancedFilesError, setEnhancedFilesError] = useState('');

  const isVolFile = (file) => {
    if (!file || !file.name) return false;
    return file.name.toLowerCase().endsWith('.vol');
  };

  const handleFilesSelect = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length === 0) return;

    const validFiles = [];
    for (const file of selectedFiles) {
      if (!isVolFile(file)) {
        toast.error(`${file.name}: Only .vol files are allowed.`);
        continue;
      }
      if (file.size > MAX_VOLUME_UPLOAD_SIZE_BYTES) {
        toast.error(`${file.name} is too large. Maximum allowed size is ${MAX_VOLUME_UPLOAD_SIZE_MB}MB.`);
        continue;
      }
      validFiles.push(file);
    }

    if (validFiles.length === 0) {
      e.target.value = '';
      return;
    }

    setVolumeFiles((prev) => {
      const existingKeys = new Set(prev.map((f) => `${f.name}_${f.size}`));
      const newFiles = validFiles.filter((f) => !existingKeys.has(`${f.name}_${f.size}`));
      const combined = [...prev, ...newFiles];
      if (combined.length > 10) {
        toast.warn('You can upload up to 10 volume files. Only the first 10 files were kept.');
        return combined.slice(0, 10);
      }
      return combined;
    });

    e.target.value = '';
  };

  const handleRemoveFile = (indexToRemove) => {
    setVolumeFiles((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const [buttonOpen, setButtonOpen] = useState(true);
  const [openUploadVol, setOpenUploadVol] = useState(false);
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [anatomyFilter, setAnatomyFilter] = useState('all');
  const [approvalFilter, setApprovalFilter] = useState('all');
  const [conversionFilter, setConversionFilter] = useState('all');
  const [uploaderFilter, setUploaderFilter] = useState('all');
  const [timeSort, setTimeSort] = useState('latest');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);
  const [formData, setFormData] = useState({
    volume_name: '',
    volume_type: '',
    maternal_age: '',
    volume_fetal_presentation: '',
    trimester: '',
    volume_ga: '',
    animated_volume: '',
    file: null,
  });
  const [otherValues, setOtherValues] = useState({
    volume_type: '',
    volume_fetal_presentation: '',
    trimester: '',
  });
  const [volumesDatumm, setVolumesDatumm] = useState([]);
  const [volumeRecordingCounts, setVolumeRecordingCounts] = useState({});
  const [volumePlacements, setVolumePlacements] = useState({});
  const [uploadingJsonVolumeId, setUploadingJsonVolumeId] = useState(null);

  const [openEditVol, setOpenEditVol] = useState(false);
  const [editingVolume, setEditingVolume] = useState(null);
  const [editFormData, setEditFormData] = useState({
    volume_id: '',
    volume_name: '',
    volume_type: '',
    volume_fetal_presentation: '',
    trimester: '',
    volume_ga: '',
    maternal_age: '',
    animated_volume: '',
  });
  const [editLoading, setEditLoading] = useState(false);

  const [animatedVolumeKeys, setAnimatedVolumeKeys] = useState(() => {
    try {
      const saved = localStorage.getItem('animated_volume_keys');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const isAnimatedVolume = React.useCallback((volume) => {
    if (!volume) return false;
    if (volume.animated_volume === true) return true;
    const val = String(volume.animated_volume || volume.is_animated || '').toLowerCase().trim();
    if (val === 'yes' || val === 'true' || val === '1') return true;
    if (animatedVolumeKeys[volume.volume_id] !== undefined) {
      return Boolean(animatedVolumeKeys[volume.volume_id]);
    }
    if (volume.volume_name && animatedVolumeKeys[volume.volume_name] !== undefined) {
      return Boolean(animatedVolumeKeys[volume.volume_name]);
    }
    if (volume.animated_volume === false) return false;
    return false;
  }, [animatedVolumeKeys]);

  const [enhancing, setEnhancing] = useState(false);

  const isVolumeEnhanced = React.useCallback((volume) => {
    return volume?.enhancement_status === 'completed';
  }, []);

  const handleOpenEdit = (volume) => {
    if (!volume) return;
    setEditingVolume(volume);
    setEditFormData({
      volume_id: volume.volume_id,
      volume_name: volume.volume_name || '',
      volume_type: volume.volume_type || '',
      volume_fetal_presentation: volume.volume_fetal_presentation || '',
      trimester: volume.trimester || '',
      volume_ga: volume.volume_ga || '',
      maternal_age: volume.maternal_age || '',
      animated_volume: isAnimatedVolume(volume) ? 'Yes' : 'No',
    });
    setOpenEditVol(true);
    setAnchorEl(null);
  };

  const handleCloseEdit = () => {
    setOpenEditVol(false);
    setEditingVolume(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const { volume_name, volume_type, volume_fetal_presentation, trimester, volume_ga, maternal_age } = editFormData;
    if (!volume_name || !volume_type || !volume_fetal_presentation || !trimester || !volume_ga || !maternal_age) {
      toast.error('Please fill all fields.');
      return;
    }
    try {
      setEditLoading(true);
      const isAnimated = String(editFormData.animated_volume).toLowerCase() === 'yes';
      if (editFormData.volume_id || editFormData.volume_name) {
        setAnimatedVolumeKeys((prev) => {
          const next = { ...prev };
          if (editFormData.volume_id) next[editFormData.volume_id] = isAnimated;
          if (editFormData.volume_name) next[editFormData.volume_name] = isAnimated;
          try {
            localStorage.setItem('animated_volume_keys', JSON.stringify(next));
          } catch {}
          return next;
        });
      }
      const response = await UpdateVolumeAPI(token, editFormData);
      if (response.code === 200 || response.status === 200 || response.message) {
        toast.success('Volume updated successfully!');
        setOpenEditVol(false);
        handleAPICall({ showLoading: false });
      } else {
        toast.error(response.error || response.message || 'Failed to update volume.');
      }
    } catch (err) {
      console.error('Update Error:', err);
      toast.error(err.response?.data?.error || err.message || 'Something went wrong while updating.');
    } finally {
      setEditLoading(false);
    }
  };

  const handleAPICall = React.useCallback(async ({ showLoading = true } = {}) => {
    if (showLoading) {
      setListLoading(true);
    }
    try {
      const [volumeResult, shadowCountResult, placementsResult] = await Promise.allSettled([
        GetVolInsAPI(),
        GetShadowRecordingCountsAPI(),
        getVolumePlacementsAPI()
      ]);

      if (volumeResult.status === 'rejected') {
        throw volumeResult.reason;
      }

      const result = volumeResult.value;
      const volumes = Array.isArray(result?.data) ? result.data : [];
      const counts = shadowCountResult.status === 'fulfilled' && Array.isArray(shadowCountResult.value?.data)
        ? shadowCountResult.value.data
        : [];
      const placements = placementsResult.status === 'fulfilled' && Array.isArray(placementsResult.value?.data)
        ? placementsResult.value.data
        : [];

      if (shadowCountResult.status === 'rejected') {
        console.error('Failed to load volume recording counts:', shadowCountResult.reason);
      }

      setVolumesDatumm(volumes);
      setVolumeRecordingCounts(
        counts.reduce((acc, item) => ({
          ...acc,
          [item.volume_id]: {
            shadow: Number(item.shadow_recording_count) || 0,
            stepFiles: Array.isArray(item.step_recording_images)
              ? item.step_recording_images
              : (Array.isArray(item.step_recording_files) ? item.step_recording_files : [])
          }
        }), {})
      );
      setVolumePlacements(
        placements.reduce((acc, item) => ({
          ...acc,
          [item.volume_id]: item
        }), {})
      );
    } catch (err) {
      console.log(err);
      if (showLoading) {
        toast.error('Failed to load volumes.');
        setVolumesDatumm([]);
      }
    } finally {
      if (showLoading) {
        setListLoading(false);
      }
    }
  }, []);

  React.useEffect(() => {
    handleAPICall();
  }, [handleAPICall]);

  const getConversionStatus = React.useCallback((volume) => {
    if (volume?.conversion_completion) return 'completed';
    if (volume?.conversion_process_status) return 'converting';
    return 'pending';
  }, []);

  const hasActiveConversion = React.useMemo(
    () => volumesDatumm.some((volume) => getConversionStatus(volume) === 'converting' || volume.enhancement_status === 'running'),
    [getConversionStatus, volumesDatumm]
  );

  const isImageFile = React.useCallback((fileUrl) => (
    /\.(png|jpe?g|gif|webp|bmp|svg)(\?.*)?$/i.test(fileUrl || '')
  ), []);

  const handleJsonFileUpload = async (volumeId, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.json')) {
      toast.error('Only .json files are allowed.');
      event.target.value = '';
      return;
    }

    try {
      const content = await file.text();
      JSON.parse(content);
    } catch {
      toast.error('Invalid JSON content. File contains malformed JSON.');
      event.target.value = '';
      return;
    }

    try {
      setUploadingJsonVolumeId(volumeId);
      const data = new FormData();
      data.append('volume_id', volumeId);
      data.append('placed_file', file);

      const response = await uploadVolumePlacementAPI(data);
      if (response.status === 200 || response.status === 201) {
        toast.success('JSON file added successfully!');
        const assetUrl = response.data?.assetUrl || response.data?.fileUrl;
        if (assetUrl) {
          setVolumePlacements((prev) => ({
            ...prev,
            [volumeId]: {
              ...(prev[volumeId] || {}),
              volume_id: volumeId,
              placed_url: assetUrl,
            },
          }));
        } else {
          handleAPICall({ showLoading: false });
        }
      } else {
        toast.error(response.data?.message || 'Failed to add JSON file.');
      }
    } catch (err) {
      console.error('JSON Upload Error:', err);
      const errorMsg =
        typeof err.response?.data === 'string'
          ? err.response.data
          : err.response?.data?.message || err.response?.data?.error || 'Something went wrong while adding JSON file.';
      toast.error(errorMsg);
    } finally {
      setUploadingJsonVolumeId(null);
      event.target.value = '';
    }
  };

  React.useEffect(() => {
    if (!hasActiveConversion) return undefined;

    const pollId = window.setInterval(() => {
      handleAPICall({ showLoading: false });
    }, 5000);

    return () => window.clearInterval(pollId);
  }, [handleAPICall, hasActiveConversion]);

  const anatomyOptions = React.useMemo(() => (
    [...new Set(
      volumesDatumm
        .map((volume) => volume.volume_type)
        .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b))
  ), [volumesDatumm]);

  if (![99, 101, 102].includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  const filteredVolumes = volumesDatumm.filter((volume) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesSearch =
      normalizedQuery === '' ||
      volume.volume_name?.toLowerCase().includes(normalizedQuery) ||
      volume.volume_id?.toLowerCase().includes(normalizedQuery) ||
      volume.volume_fetal_presentation?.toLowerCase().includes(normalizedQuery) ||
      volume.volume_type?.toLowerCase().includes(normalizedQuery);

    const matchesApproval =
      approvalFilter === 'all' ||
      (approvalFilter === 'approved' && volume.status) ||
      (approvalFilter === 'pending' && !volume.status);

    const matchesAnatomy =
      anatomyFilter === 'all' ||
      volume.volume_type === anatomyFilter;

    const conversionStatus = isAnimatedVolume(volume) ? 'not_applicable' : getConversionStatus(volume);
    const matchesConversion =
      conversionFilter === 'all' ||
      conversionFilter === conversionStatus;

    const matchesUploader =
      uploaderFilter === 'all' ||
      (uploaderFilter === 'me' && Boolean(currentUserEmail) && String(volume.added_by || '').trim().toLowerCase() === currentUserEmail) ||
      (uploaderFilter === 'instructor' && Number(volume.uploader_role) === 102) ||
      (uploaderFilter === 'admin' && Number(volume.uploader_role) !== 102);

    return matchesSearch && matchesAnatomy && matchesApproval && matchesConversion && matchesUploader;
  }).sort((a, b) => {
    const first = Date.parse(a.created_at);
    const second = Date.parse(b.created_at);
    if (!Number.isFinite(first)) return Number.isFinite(second) ? 1 : 0;
    if (!Number.isFinite(second)) return -1;
    return timeSort === 'latest' ? second - first : first - second;
  });
  const currentPage = Math.min(page, Math.max(0, Math.ceil(filteredVolumes.length / rowsPerPage) - 1));
  const visibleVolumes = filteredVolumes.slice(
    currentPage * rowsPerPage,
    (currentPage + 1) * rowsPerPage
  );

  const handleButtonOpen = () => setButtonOpen(!buttonOpen);

  const handleClose = () => {
    setOpenUploadVol(!openUploadVol);
    setFormData({
      volume_name: '',
      volume_type: '',
      maternal_age: '',
      volume_fetal_presentation: '',
      trimester: '',
      volume_ga: '',
      animated_volume: '',
      file: null,
    });
    setOtherValues({
      volume_type: '',
      volume_fetal_presentation: '',
      trimester: '',
    });
    setVolumeFiles([]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      volume_name,
      volume_ga,
      maternal_age,
    } = formData;

    const validFiles = volumeFiles.filter(Boolean);
    const resolvedValue = (field) => {
      if (Array.isArray(formData[field])) {
        return formData[field]
          .map((value) => value === OTHER_OPTION ? otherValues[field].trim() : value)
          .filter(Boolean)
          .join(', ');
      }
      return formData[field] === OTHER_OPTION ? otherValues[field].trim() : formData[field];
    };
    const resolvedVolumeType = resolvedValue('volume_type');
    const resolvedFetalPresentation = resolvedValue('volume_fetal_presentation');
    const resolvedTrimester = resolvedValue('trimester');

    if (!volume_name || !resolvedVolumeType || !resolvedFetalPresentation || !resolvedTrimester || !volume_ga || !maternal_age || !formData.animated_volume) {
      toast.error('Please fill all required fields.');
      return;
    }

    if (validFiles.length === 0) {
      toast.error('Please upload at least one volume file.');
      return;
    }

    try {
      setLoading(true);

      let successCount = 0;
      let failureCount = 0;
      const uploadFailures = [];
      const conversionFailures = [];

      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i];
        const data = new FormData();
        const currentName = validFiles.length === 1 ? volume_name : `${volume_name} (${i + 1})`;
        data.append('volume_name', currentName);
        data.append('volume_type', resolvedVolumeType);
        data.append('volume_fetal_presentation', resolvedFetalPresentation);
        data.append('trimester', resolvedTrimester);
        data.append('volume_ga', volume_ga);
        data.append('maternal_age', formData.maternal_age);
        if (formData.animated_volume) {
          data.append('animated_volume', formData.animated_volume);
        }
        data.append('file', file);

        try {
          const response = await VolumeUploadAPI(token, data);
          if (response.status === 200 || response.status === 201) {
            successCount++;
            if (response.data?.conversion_status === 'FAILED') {
              conversionFailures.push(currentName);
            }
          } else {
            failureCount++;
          }
        } catch (uploadErr) {
          console.error(`Error uploading volume ${i + 1}:`, uploadErr);
          failureCount++;
          uploadFailures.push(`${file.name}: ${uploadErr.message}`);
        }
      }

      if (uploadFailures.length) {
        toast.error(`${uploadFailures[0]}${uploadFailures.length > 1 ? ` (${uploadFailures.length - 1} more failed)` : ''}`);
      }

      if (successCount > 0) {
        const isAnimated = String(formData.animated_volume).toLowerCase() === 'yes';
        if (isAnimated) {
          setAnimatedVolumeKeys((prev) => {
            const next = { ...prev };
            for (let i = 0; i < validFiles.length; i++) {
              const currentName = validFiles.length === 1 ? volume_name : `${volume_name} (${i + 1})`;
              next[currentName] = true;
            }
            try {
              localStorage.setItem('animated_volume_keys', JSON.stringify(next));
            } catch {}
            return next;
          });
        }
        toast.success(
          validFiles.length === 1
            ? (isAnimated || conversionFailures.length > 0 ? 'Volume uploaded successfully!' : 'Volume uploaded. Conversion started!')
            : `${successCount} volume(s) uploaded successfully!${failureCount > 0 ? ` (${failureCount} failed)` : ''}`
        );
        if (conversionFailures.length > 0) {
          toast.warning(`Conversion could not start for ${conversionFailures.join(', ')}. Please retry from the volume list.`);
        }
        setOpenUploadVol(false);
        setFormData({
          volume_name: '',
          volume_type: '',
          maternal_age: '',
          volume_fetal_presentation: '',
          trimester: '',
          volume_ga: '',
          animated_volume: '',
          file: null,
        });
        setOtherValues({
          volume_type: '',
          volume_fetal_presentation: '',
          trimester: '',
        });
        setVolumeFiles([]);
        handleAPICall();
      }
    } catch (err) {
      console.error('Upload Error:', err);
      toast.error(err.response?.data?.error || 'Something went wrong while uploading.');
    } finally {
      setLoading(false);
    }
  };

  const handleMenuOpen = (event, volume) => {
    setAnchorEl(event.currentTarget);
    setSelectedVolume(volume);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedVolume(null);
  };

  const handleDownload = async (volume, fileType) => {
    const key = `${volume.volume_id}:${fileType}`;
    setDownloadingKey(key);
    try {
      const response = await volumeDownloadAPI(volume.volume_id, fileType);
      const { url, filename } = response.data;
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to download volume file.');
    } finally {
      setDownloadingKey(null);
    }
  };

  const handleDownloadJson = async (volume) => {
    const key = `${volume.volume_id}:json`;
    setDownloadingKey(key);
    try {
      const response = await volumeDownloadAPI(volume.volume_id, 'json');
      const { url, filename } = response.data;
      const link = document.createElement('a');
      link.href = url;
      link.download = filename || `${volume.volume_name || 'placement'}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      const fallbackUrl = volumePlacements[volume.volume_id]?.placed_url;
      if (fallbackUrl) {
        try {
          const res = await fetch(fallbackUrl);
          if (!res.ok) throw new Error('Fetch failed');
          const blob = await res.blob();
          const blobUrl = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = `${(volume.volume_name || 'placement').replace(/[^a-zA-Z0-9_-]/g, '_')}.json`;
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.URL.revokeObjectURL(blobUrl);
        } catch {
          const link = document.createElement('a');
          link.href = fallbackUrl;
          link.target = '_blank';
          link.download = `${volume.volume_name || 'placement'}.json`;
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
      } else {
        toast.error('Unable to download JSON file.');
      }
    } finally {
      setDownloadingKey(null);
    }
  };

  const handleRequestEnhance = async () => {
    if (!selectedVolume) return;
    const vol = selectedVolume;
    handleMenuClose();
    try {
      setEnhancing(true);
      await volumeEnhanceAPI(vol.volume_id);
      setVolumesDatumm((previousVolumes) =>
        previousVolumes.map((v) =>
          v.volume_id === vol.volume_id
            ? { ...v, enhancement_status: 'running', enhancement_error: null }
            : v
        )
      );
      toast.info('Volume enhancement started. Its status will update here.', {
        autoClose: 3000,
        toastId: 'enhance-started',
        icon: false,
        closeButton: CustomCloseButton,
      });
    } catch (err) {
      console.error('Enhance Error:', err);
      toast.error(err.response?.data?.message || 'Failed to start volume enhancement.');
    } finally {
      setEnhancing(false);
    }
  };

  const handleOpenEnhancedFiles = async (volume) => {
    handleMenuClose();
    setEnhancedFilesVolume(volume);
    setEnhancedFiles([]);
    setEnhancedFilesError('');
    setEnhancedFilesLoading(true);
    try {
      const result = await getEnhancedFilesAPI(volume.volume_id);
      setEnhancedFiles(result.files || []);
    } catch (error) {
      setEnhancedFilesError(error.response?.data?.message || 'Unable to load enhanced files.');
    } finally {
      setEnhancedFilesLoading(false);
    }
  };

  const handleRequestConversion = async () => {
    if (!selectedVolume) return;

    if (isAnimatedVolume(selectedVolume)) return;

    if (isAnimatedVolume(selectedVolume) && !isVolumeEnhanced(selectedVolume)) {
      toast.warning('Please enhance this animated volume before converting.');
      return;
    }

    try {
      setConverting(true);
      //toast.info(`Requesting conversion for ${selectedVolume.volume_name}...`);
      
      const response = await volumeConvAPI(selectedVolume.volume_id);
      
      if (response.status === 200 || response.status === 201) {
        const volumeId = selectedVolume.volume_id;
        setVolumesDatumm((previousVolumes) => previousVolumes.map((volume) => (
          volume.volume_id === volumeId
            ? { ...volume, conversion_process_status: true, conversion_completion: false }
            : volume
        )));
        toast.success(`Conversion Started!`, {
          autoClose: 3000,
          toastId: 'convert-success',
          icon: false,
          closeButton: CustomCloseButton
        });
        handleAPICall({ showLoading: false }); // Refresh the list to show updated status
      } else {
        //toast.error(response.data?.error || 'Conversion failed. Please try again.');
        toast.error("Conversion failed. Please try again." , {
              autoClose: 3000,
              toastId: 'convert-again',
              icon: false,
              closeButton: CustomCloseButton
        });
      }
    } catch (err) {
      console.error('Conversion Error:', err);
      toast.error(err.response?.data?.error || 'Something went wrong during conversion.');
    } finally {
      setConverting(false);
      handleMenuClose();
    }
  };
  console.log("token", jwtDecode(token).role);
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
          } flex-grow overflow-y-auto bg-gray-100 h-[calc(100vh-3rem)]`}
        >
          <div className="p-2 flex justify-between items-center border-b bg-white">
            <div>Volume List</div>
            <div className="flex gap-2 text-sm">
              <div className="text-[#8DC63F]">
                <button onClick={() => navigate('/dashboard')}>Home</button>
              </div>
              <div>/</div>
              <div>Volume Management</div>
            </div>
          </div>
          <div className="m-5 bg-white border-b">
            <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3 xl:grid-cols-6 md:flex-1">
                <TextField
                  fullWidth
                  size="small"
                  label="Search volumes"
                  placeholder="Search by ID, name, or anatomy type"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Upload time"
                  value={timeSort}
                  onChange={(e) => setTimeSort(e.target.value)}
                >
                  <MenuItem value="latest">Latest first</MenuItem>
                  <MenuItem value="oldest">Oldest first</MenuItem>
                </TextField>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Anatomy Type"
                  value={anatomyFilter}
                  onChange={(e) => setAnatomyFilter(e.target.value)}
                >
                  <MenuItem value="all">All</MenuItem>
                  {anatomyOptions.map((anatomyType) => (
                    <MenuItem key={anatomyType} value={anatomyType}>
                      {anatomyType}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Approval Status"
                  value={approvalFilter}
                  onChange={(e) => setApprovalFilter(e.target.value)}
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="approved">Approved</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                </TextField>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Conversion Status"
                  value={conversionFilter}
                  onChange={(e) => setConversionFilter(e.target.value)}
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="converting">Converting</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                </TextField>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Uploaded by"
                  value={uploaderFilter}
                  onChange={(e) => {
                    setUploaderFilter(e.target.value);
                    setPage(0);
                  }}
                >
                  <MenuItem value="all">All Volumes</MenuItem>
                  <MenuItem value="admin">Uploaded by Admin</MenuItem>
                  {isTutor ? (
                    <MenuItem value="me">Uploaded by Me</MenuItem>
                  ) : (
                    <MenuItem value="instructor">Uploaded by Instructor</MenuItem>
                  )}
                </TextField>
              </div>
              <button
                className="px-2 p-1 bg-[#8DC63F] text-white rounded text-sm"
                onClick={() => setOpenUploadVol(true)}
              >
                Upload Volume
              </button>
            </div>
            <div className="m-5 bg-white border rounded shadow-sm overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="bg-gray-100 text-sm text-gray-600 border-b">
                  <tr>
                    <th className="py-2 px-4 font-semibold">Volume ID</th>
                    <th className="py-2 px-4 font-semibold">Volume Name</th>
                    <th className="py-2 px-4 font-semibold">Fetal Presentation</th>
                    <th className="py-2 px-4 font-semibold">Animated</th>
                    <th className="py-2 px-4 font-semibold">Enhancement</th>
                    {userRole !== 99 && (
                      <th className="py-2 px-4 font-semibold">Approval Status</th>
                    )}
                    <th className="py-2 px-4 font-semibold">Conversion Status</th>
                    <th className="py-2 px-4 font-semibold">JSON File</th>
                    <th className="py-2 px-4 font-semibold">Download</th>
                    <th className="py-2 px-4 font-semibold"></th>
                  </tr>
                </thead>
                <tbody>
                  {listLoading ? (
                    <tr>
                      <td colSpan={userRole === 99 ? 9 : 10} className="py-4 text-center text-gray-500">
                        <ClipLoader
                          color="#8DC63F"
                          size={24}
                          cssOverride={{ borderWidth: '4px' }}
                        />
                      </td>
                    </tr>
                  ) : filteredVolumes.length === 0 ? (
                    <tr>
                      <td colSpan={userRole === 99 ? 9 : 10} className="py-4 text-center text-gray-500">
                        No volumes found
                      </td>
                    </tr>
                  ) : (
                    visibleVolumes.map((volume) => {
                      const conversionStatus = isAnimatedVolume(volume) ? 'not_applicable' : getConversionStatus(volume);
                      const volumeProcessing = conversionStatus === 'converting';
                      return (
                      <tr key={volume.volume_id} className={`text-sm text-gray-700 border-b hover:bg-gray-50 ${volumeProcessing ? 'bg-yellow-50' : ''}`}>
                        <td className="py-2 px-4 font-medium text-[#8DC63F]">
                          {volume.volume_id.slice(0, 8).toUpperCase()}
                        </td>
                        <td className="py-2 px-4 font-medium">{volume.volume_name}</td>
                        <td className="py-2 px-4">
                          {volume.volume_fetal_presentation || volume.fetal_presentation ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                              {volume.volume_fetal_presentation || volume.fetal_presentation}
                            </span>
                          ) : (
                            <span className="text-gray-400 text-xs">—</span>
                          )}
                        </td>
                        <td className="py-2 px-4">
                          <span className={`px-2 py-1 rounded text-xs ${
                            isAnimatedVolume(volume)
                              ? 'bg-purple-100 text-purple-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {isAnimatedVolume(volume) ? 'Yes' : 'No'}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          {isAnimatedVolume(volume) ? (
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                volume.enhancement_status === 'completed' ? 'bg-green-100 text-green-700'
                                  : volume.enhancement_status === 'running' ? 'bg-yellow-100 text-yellow-700'
                                    : volume.enhancement_status === 'failed' ? 'bg-red-100 text-red-700'
                                      : 'bg-gray-100 text-gray-700'
                              }`}
                              title={volume.enhancement_error || undefined}
                            >
                              {volume.enhancement_status === 'completed' ? 'Completed'
                                : volume.enhancement_status === 'running' ? 'Enhancing...'
                                  : volume.enhancement_status === 'failed' ? 'Failed' : 'Pending'}
                            </span>
                          ) : <span className="text-gray-400 text-xs">—</span>}
                        </td>
                        {userRole !== 99 && (
                          <td className="py-2 px-4">
                          <span className={`px-2 py-1 rounded text-xs ${
                            volume.status 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {volume.status ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                        )}
                        <td className="py-2 px-4">
                          <span className={`px-2 py-1 rounded text-xs ${
                            conversionStatus === 'not_applicable'
                              ? 'bg-gray-100 text-gray-500'
                              : conversionStatus === 'completed'
                              ? 'bg-green-100 text-green-700' 
                              : conversionStatus === 'converting'
                                ? 'bg-yellow-100 text-yellow-700 animate-pulse'
                                : 'bg-red-100 text-red-700'
                          }`}>
                            {conversionStatus === 'not_applicable' ? (
                              '—'
                            ) : conversionStatus === 'completed' ? (
                              'Completed'
                            ) : conversionStatus === 'converting' ? (
                              <span className="inline-flex items-center gap-2">
                                <ClipLoader
                                  color="#A16207"
                                  size={12}
                                  cssOverride={{ borderWidth: '2px' }}
                                />
                                Converting...
                              </span>
                            ) : (
                              'Pending'
                            )}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          <div className="flex flex-wrap items-center gap-2">
                            {volumePlacements[volume.volume_id]?.placed_url && (
                              <button
                                type="button"
                                onClick={() => handleDownloadJson(volume)}
                                disabled={downloadingKey === `${volume.volume_id}:json`}
                                className="px-2 py-1 rounded text-xs bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 disabled:opacity-50"
                                title="Download JSON file"
                              >
                                {downloadingKey === `${volume.volume_id}:json` ? 'Downloading…' : 'Download JSON'}
                              </button>
                            )}
                            <label className={`cursor-pointer px-2 py-1 rounded text-xs inline-flex items-center gap-1.5 transition-colors ${
                              uploadingJsonVolumeId === volume.volume_id
                                ? 'opacity-60 cursor-not-allowed bg-gray-100 text-gray-500'
                                : volumePlacements[volume.volume_id]?.placed_url
                                  ? 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-300'
                                  : 'bg-[#8DC63F] text-white hover:bg-[#7cb336]'
                            }`}>
                              <input
                                type="file"
                                accept=".json,application/json"
                                className="hidden"
                                disabled={uploadingJsonVolumeId === volume.volume_id}
                                onChange={(e) => handleJsonFileUpload(volume.volume_id, e)}
                              />
                              {uploadingJsonVolumeId === volume.volume_id ? (
                                <>
                                  <ClipLoader color="#6B7280" size={10} cssOverride={{ borderWidth: '2px' }} />
                                  <span>Uploading...</span>
                                </>
                              ) : (
                                <span>{volumePlacements[volume.volume_id]?.placed_url ? 'Replace JSON' : '+ Add JSON'}</span>
                              )}
                            </label>
                          </div>
                        </td>
                        <td className="py-2 px-4">
                          <div className="flex flex-wrap gap-2">
                            {volume.volume_file && (
                              <button type="button" onClick={() => handleDownload(volume, 'source')}
                                disabled={Boolean(downloadingKey)}
                                className="px-2 py-1 rounded text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 disabled:opacity-50">
                                {downloadingKey === `${volume.volume_id}:source` ? 'Preparing…' : 'Source file'}
                              </button>
                            )}
                            {!isAnimatedVolume(volume) && volume.conversion_completion && volume.output_file && (
                              <button type="button" onClick={() => handleDownload(volume, 'converted')}
                                disabled={Boolean(downloadingKey)}
                                className="px-2 py-1 rounded text-xs bg-green-50 text-green-700 hover:bg-green-100 disabled:opacity-50">
                                {downloadingKey === `${volume.volume_id}:converted` ? 'Preparing…' : 'Converted file'}
                              </button>
                            )}
                            <button type="button" onClick={() => setRecordingsVolume(volume)}
                              className="px-2 py-1 rounded text-xs bg-purple-50 text-purple-700 hover:bg-purple-100">
                              Recording files
                            </button>
                          </div>
                        </td>
                        <td className="py-2 px-4 font-medium">
                          <button 
                            className="text-[#8DC63F] hover:bg-gray-100 rounded p-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={(e) => handleMenuOpen(e, volume)}
                            disabled={converting || volumeProcessing}
                          >
                            <MoreVertical size={20} />
                          </button>
                        </td>
                      </tr>
                    )})
                  )}
                </tbody>
              </table>
              {!listLoading && filteredVolumes.length > 0 && (
                <TablePagination
                  component="div"
                  count={filteredVolumes.length}
                  page={currentPage}
                  onPageChange={(_, nextPage) => setPage(nextPage)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(event) => {
                    setRowsPerPage(Number(event.target.value));
                    setPage(0);
                  }}
                  rowsPerPageOptions={[10, 25, 50]}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MUI Menu Component */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {isAnimatedVolume(selectedVolume) && (
          <MenuItem 
            onClick={handleRequestEnhance}
            disabled={enhancing || selectedVolume?.enhancement_status === 'running' || isVolumeEnhanced(selectedVolume) || getConversionStatus(selectedVolume) === 'completed'}
          >
            {enhancing 
              ? 'Enhancing...' 
              : selectedVolume?.enhancement_status === 'running'
                ? 'Enhancing...'
                : isVolumeEnhanced(selectedVolume)
                ? 'Enhanced' 
                : 'Enhance'}
          </MenuItem>
        )}
        {isAnimatedVolume(selectedVolume) && isVolumeEnhanced(selectedVolume) && (
          <MenuItem onClick={() => handleOpenEnhancedFiles(selectedVolume)}>
            View enhanced files
          </MenuItem>
        )}
        {!isAnimatedVolume(selectedVolume) && <MenuItem
          onClick={handleRequestConversion}
          disabled={converting || getConversionStatus(selectedVolume) !== 'pending'}
        >
          {/* {converting ? 'Converting...' : 'Convert'} */}
          {converting || getConversionStatus(selectedVolume) === 'converting' ? 'Converting...' : getConversionStatus(selectedVolume) === 'completed' ? 'Already Converted' : 'Convert'}
        </MenuItem>}
        <MenuItem onClick={() => handleOpenEdit(selectedVolume)}>
            Edit
        </MenuItem>
      </Menu>
      <Dialog open={Boolean(enhancedFilesVolume)} onClose={() => setEnhancedFilesVolume(null)} fullWidth maxWidth="sm">
        <DialogTitle>Enhanced files — {enhancedFilesVolume?.volume_name}</DialogTitle>
        <DialogContent dividers>
          {enhancedFilesLoading ? (
            <div className="flex justify-center py-5"><ClipLoader color="#8DC63F" size={24} /></div>
          ) : enhancedFilesError ? (
            <p className="text-sm text-red-700">{enhancedFilesError}</p>
          ) : enhancedFiles.length === 0 ? (
            <p className="text-sm text-gray-600">No enhanced NRRD files found.</p>
          ) : (
            <>
              <p className="mb-3 text-sm text-gray-600">{enhancedFiles.length} NRRD files</p>
              <div className="max-h-80 overflow-y-auto divide-y">
                {enhancedFiles.map((file) => (
                  <div key={file.name} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <span>{file.name}</span>
                    <a href={file.url} className="text-[#568b16] hover:underline" target="_blank" rel="noopener noreferrer">
                      Download
                    </a>
                  </div>
                ))}
              </div>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <button type="button" className="px-3 py-1 text-sm text-gray-700" onClick={() => setEnhancedFilesVolume(null)}>
            Close
          </button>
        </DialogActions>
      </Dialog>
      <VolumeRecordingDownloads volume={recordingsVolume} onClose={() => setRecordingsVolume(null)} />
      <UploadVol isVisible={openUploadVol} onClose={handleClose}>
        <>
          <div className="flex justify-between items-center">
            <div className="font-medium">Upload Volume</div>
            <button
              className="text-red-400 hover:bg-red-100 hover:rounded p-1 transition-all"
              onClick={handleClose}
            >
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-2 gap-5 mt-3">
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label="Volume Name"
                name="volume_name"
                value={formData.volume_name}
                onChange={handleChange}
              />
              <TextField
                select
                fullWidth
                variant="outlined"
                size="small"
                label="Anatomy Type"
                name="volume_type"
                value={formData.volume_type}
                onChange={handleChange}
              >
                <MenuItem value="">Select Anatomy Type</MenuItem>
                {[...new Set([...ANATOMY_TYPE_OPTIONS, ...anatomyOptions])].map((anatomyType) => (
                  <MenuItem key={anatomyType} value={anatomyType}>{anatomyType}</MenuItem>
                ))}
                <MenuItem value={OTHER_OPTION}>Others</MenuItem>
              </TextField>
              {formData.volume_type === OTHER_OPTION && (
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  label="Enter Anatomy Type"
                  value={otherValues.volume_type}
                  onChange={(e) => setOtherValues((prev) => ({ ...prev, volume_type: e.target.value }))}
                />
              )}
              <TextField
                select
                fullWidth
                variant="outlined"
                size="small"
                label="Fetal Presentation"
                name="volume_fetal_presentation"
                value={formData.volume_fetal_presentation}
                onChange={handleChange}
              >
                <MenuItem value="">Select Fetal Presentation</MenuItem>
                <MenuItem value="Cephalic_left">Cephalic_left</MenuItem>
                <MenuItem value="Cephalic_right">Cephalic_right</MenuItem>
                <MenuItem value="Breech_left">Breech_left</MenuItem>
                <MenuItem value="Breech_right">Breech_right</MenuItem>
                <MenuItem value={OTHER_OPTION}>Others</MenuItem>
              </TextField>
              {formData.volume_fetal_presentation === OTHER_OPTION && (
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  label="Enter Fetal Presentation"
                  value={otherValues.volume_fetal_presentation}
                  onChange={(e) => setOtherValues((prev) => ({ ...prev, volume_fetal_presentation: e.target.value }))}
                />
              )}
              <TextField
                select
                fullWidth
                variant="outlined"
                size="small"
                label="Trimester"
                name="trimester"
                value={formData.trimester}
                onChange={handleChange}
              >
                <MenuItem value="">Select Trimester</MenuItem>
                <MenuItem value="First Trimester">First Trimester</MenuItem>
                <MenuItem value="Second Trimester">Second Trimester</MenuItem>
                <MenuItem value="Third Trimester">Third Trimester</MenuItem>
              </TextField>
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label="Gestational Age"
                name="volume_ga"
                type="number"
                value={formData.volume_ga}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label="Maternal Age (years)"
                name="maternal_age"
                type="number"
                inputProps={{ min: 1, max: 120, step: 1 }}
                value={formData.maternal_age}
                onChange={handleChange}
              />
              <TextField
                select
                fullWidth
                variant="outlined"
                size="small"
                label="Animated Volume"
                name="animated_volume"
                value={formData.animated_volume}
                onChange={handleChange}
              >
                <MenuItem value="">Select Animated Volume</MenuItem>
                <MenuItem value="Yes">Yes</MenuItem>
                <MenuItem value="No">No</MenuItem>
              </TextField>
            </div>

            <div className="mt-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFilesSelect}
                accept=".vol"
                multiple
                style={{ display: 'none' }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-[#8DC63F] bg-[#8DC63F]/10 hover:bg-[#8DC63F]/15 text-[#527a1f] py-3 px-4 rounded-lg transition-colors cursor-pointer"
              >
                <Upload size={18} />
                <span className="text-sm font-semibold">
                  {volumeFiles.length === 0
                    ? 'Upload Volume (Add up to 10 .vol files)'
                    : `Add More Volume Files (${volumeFiles.length}/10 selected)`}
                </span>
              </button>

              {volumeFiles.length > 0 && (
                <div className="mt-2.5 max-h-[140px] overflow-y-auto space-y-1.5 pr-1">
                  {volumeFiles.map((file, idx) => (
                    <div
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded px-2.5 py-1 text-xs text-gray-700"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className="font-semibold text-gray-500">{idx + 1}.</span>
                        <span className="truncate" title={file.name}>{file.name}</span>
                        <span className="text-gray-400 text-[10px] shrink-0">
                          ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx)}
                        className="text-gray-400 hover:text-red-500 p-0.5 ml-2 transition-colors cursor-pointer"
                        title="Remove file"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 flex justify-end items-center">
              <button
                type="submit"
                className="bg-[#8DC63F] p-1 px-3 text-white rounded disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </form>
        </>
      </UploadVol>

      {/* Edit Volume Modal */}
      <UploadVol isVisible={openEditVol} onClose={handleCloseEdit}>
        <>
          <div className="flex justify-between items-center">
            <div className="font-medium">Edit Volume</div>
            <button
              className="text-red-400 hover:bg-red-100 hover:rounded p-1 transition-all"
              onClick={handleCloseEdit}
            >
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleEditSubmit}>
            <div className="grid grid-cols-2 gap-5 mt-3">
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label="Volume Name"
                name="volume_name"
                value={editFormData.volume_name}
                onChange={handleEditChange}
              />
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label="Anatomy Type"
                name="volume_type"
                value={editFormData.volume_type}
                onChange={handleEditChange}
              />
              <TextField
                select
                fullWidth
                variant="outlined"
                size="small"
                label="Fetal Presentation"
                name="volume_fetal_presentation"
                value={editFormData.volume_fetal_presentation}
                onChange={handleEditChange}
              >
                <MenuItem value="">Select Fetal Presentation</MenuItem>
                <MenuItem value="Cephalic_left">Cephalic_left</MenuItem>
                <MenuItem value="Cephalic_right">Cephalic_right</MenuItem>
                <MenuItem value="Breech_left">Breech_left</MenuItem>
                <MenuItem value="Breech_right">Breech_right</MenuItem>
              </TextField>
              <TextField
                select
                fullWidth
                variant="outlined"
                size="small"
                label="Trimester"
                name="trimester"
                value={editFormData.trimester}
                onChange={handleEditChange}
              >
                <MenuItem value="">Select Trimester</MenuItem>
                <MenuItem value="First Trimester">First Trimester</MenuItem>
                <MenuItem value="Second Trimester">Second Trimester</MenuItem>
                <MenuItem value="Third Trimester">Third Trimester</MenuItem>
              </TextField>
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label="Gestational Age"
                name="volume_ga"
                type="number"
                value={editFormData.volume_ga}
                onChange={handleEditChange}
              />
              <TextField
                fullWidth
                variant="outlined"
                size="small"
                label="Maternal Age (years)"
                name="maternal_age"
                type="number"
                inputProps={{ min: 1, max: 120, step: 1 }}
                value={editFormData.maternal_age}
                onChange={handleEditChange}
              />
              <TextField
                select
                fullWidth
                variant="outlined"
                size="small"
                label="Animated Volume"
                name="animated_volume"
                value={editFormData.animated_volume}
                onChange={handleEditChange}
              >
                <MenuItem value="">Select Animated Volume</MenuItem>
                <MenuItem value="Yes">Yes</MenuItem>
                <MenuItem value="No">No</MenuItem>
              </TextField>
            </div>

            <div className="mt-4 flex justify-end items-center gap-2">
              <button
                type="button"
                className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50"
                onClick={handleCloseEdit}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#8DC63F] p-1 px-3 text-white rounded text-sm disabled:opacity-50"
                disabled={editLoading}
              >
                {editLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </>
      </UploadVol>
    </div>
  );
}

export default VolumeList;
