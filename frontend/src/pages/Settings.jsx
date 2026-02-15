import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  // Profile state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar ? `http://localhost:5000${user.avatar}` : null);
  const [coverPreview, setCoverPreview] = useState(user?.coverImage ? `http://localhost:5000${user.coverImage}` : null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');

  // Password state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Handle avatar file selection
  const handleAvatarSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setProfileError('Avatar file size must be less than 5MB');
        return;
      }
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle cover file selection
  const handleCoverSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setProfileError('Cover image file size must be less than 10MB');
        return;
      }
      setCoverFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload avatar
  const handleAvatarUpload = async () => {
    if (!avatarFile) return;
    
    setUploadingAvatar(true);
    setProfileError('');
    
    const formData = new FormData();
    formData.append('avatar', avatarFile);

    try {
      const { data } = await api.post('/auth/upload-avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (data.success) {
        updateUser({ ...user, avatar: data.avatar });
        setAvatarPreview(`http://localhost:5000${data.avatar}`);
        setAvatarFile(null);
        setProfileMessage('Avatar uploaded successfully!');
        setTimeout(() => setProfileMessage(''), 3000);
      }
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to upload avatar');
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Upload cover
  const handleCoverUpload = async () => {
    if (!coverFile) return;
    
    setUploadingCover(true);
    setProfileError('');
    
    const formData = new FormData();
    formData.append('coverImage', coverFile);

    try {
      const { data } = await api.post('/auth/upload-cover', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (data.success) {
        updateUser({ ...user, coverImage: data.coverImage });
        setCoverPreview(`http://localhost:5000${data.coverImage}`);
        setCoverFile(null);
        setProfileMessage('Cover image uploaded successfully!');
        setTimeout(() => setProfileMessage(''), 3000);
      }
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to upload cover');
    } finally {
      setUploadingCover(false);
    }
  };

  // Delete avatar
  const handleDeleteAvatar = async () => {
    try {
      const { data } = await api.delete('/auth/avatar');
      if (data.success) {
        updateUser({ ...user, avatar: null });
        setAvatarPreview(null);
        setAvatarFile(null);
        setProfileMessage('Avatar deleted successfully!');
        setTimeout(() => setProfileMessage(''), 3000);
      }
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to delete avatar');
    }
  };

  // Delete cover
  const handleDeleteCover = async () => {
    try {
      const { data } = await api.delete('/auth/cover');
      if (data.success) {
        updateUser({ ...user, coverImage: null });
        setCoverPreview(null);
        setCoverFile(null);
        setProfileMessage('Cover image deleted successfully!');
        setTimeout(() => setProfileMessage(''), 3000);
      }
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to delete cover');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileError('');
    setProfileMessage('');
    setProfileLoading(true);

    try {
      const { data } = await api.put('/auth/profile', { name, email });

      if (data.success) {
        updateUser(data.user);
        setProfileMessage('Profile updated successfully!');
        setTimeout(() => setProfileMessage(''), 3000);
      }
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordMessage('');

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    setPasswordLoading(true);

    try {
      const { data } = await api.put('/auth/change-password', {
        oldPassword,
        newPassword,
      });

      if (data.success) {
        setPasswordMessage('Password changed successfully!');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => setPasswordMessage(''), 3000);
      }
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="settings-page">
      <div className="container-wide">
        {/* Header */}
        <div className="page-header">
          <div className="header-content">
            <button onClick={() => navigate('/profile')} className="back-button">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <div className="header-text">
              <h1 className="page-title">Account Settings</h1>
              <p className="page-subtitle">Manage your profile and preferences</p>
            </div>
          </div>
        </div>

        {/* Success/Error Messages */}
        {(profileMessage || passwordMessage) && (
          <div className="message-banner success">
            <svg className="message-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {profileMessage || passwordMessage}
          </div>
        )}

        {(profileError || passwordError) && (
          <div className="message-banner error">
            <svg className="message-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {profileError || passwordError}
          </div>
        )}

        <div className="settings-layout">
          {/* Left Column - Profile Settings */}
          <div className="settings-column">
            {/* Cover Image Card */}
            <div className="settings-card cover-card">
              <div className="card-header">
                <h2 className="card-title">
                  <span className="card-icon">🎨</span>
                  Cover Image
                </h2>
              </div>
              
              <div className="cover-upload-area">
                <div 
                  className="cover-preview"
                  style={{ backgroundImage: coverPreview ? `url(${coverPreview})` : 'none' }}
                >
                  {!coverPreview && (
                    <div className="empty-cover">
                      <svg className="empty-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                      <p>No cover image</p>
                    </div>
                  )}
                </div>
                
                <div className="upload-actions">
                  <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCoverSelect}
                    style={{ display: 'none' }}
                  />
                  <button 
                    onClick={() => coverInputRef.current?.click()}
                    className="btn-select-image"
                    disabled={uploadingCover}
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                    Select Image
                  </button>
                  
                  {coverFile && (
                    <button 
                      onClick={handleCoverUpload}
                      className="btn-upload"
                      disabled={uploadingCover}
                    >
                      {uploadingCover ? (
                        <>
                          <span className="spinner"></span>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                          Upload
                        </>
                      )}
                    </button>
                  )}
                  
                  {coverPreview && !coverFile && (
                    <button 
                      onClick={handleDeleteCover}
                      className="btn-delete"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Avatar Card */}
            <div className="settings-card avatar-card">
              <div className="card-header">
                <h2 className="card-title">
                  <span className="card-icon">👤</span>
                  Profile Picture
                </h2>
              </div>
              
              <div className="avatar-upload-area">
                <div className="avatar-preview-wrapper">
                  <div className="avatar-preview">
                    {avatarPreview ? (
                      <img src={avatarPreview} alt="Avatar" />
                    ) : (
                      <div className="avatar-placeholder">
                        {name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => avatarInputRef.current?.click()}
                    className="avatar-edit-button"
                    disabled={uploadingAvatar}
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                </div>

                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarSelect}
                  style={{ display: 'none' }}
                />

                <div className="avatar-actions">
                  {avatarFile && (
                    <button 
                      onClick={handleAvatarUpload}
                      className="btn-upload full"
                      disabled={uploadingAvatar}
                    >
                      {uploadingAvatar ? (
                        <>
                          <span className="spinner"></span>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                          Upload Avatar
                        </>
                      )}
                    </button>
                  )}
                  
                  {avatarPreview && !avatarFile && (
                    <button 
                      onClick={handleDeleteAvatar}
                      className="btn-delete full"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Remove Avatar
                    </button>
                  )}
                </div>

                <p className="upload-hint">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Max file size: 5MB. Accepted formats: JPG, PNG, GIF, WebP
                </p>
              </div>
            </div>

            {/* Profile Info Card */}
            <div className="settings-card">
              <div className="card-header">
                <h2 className="card-title">
                  <span className="card-icon">📝</span>
                  Profile Information
                </h2>
              </div>

              <form onSubmit={handleProfileUpdate} className="settings-form">
                <div className="form-group">
                  <label htmlFor="name">Display Name</label>
                  <div className="input-wrapper">
                    <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Your display name"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <div className="input-wrapper">
                    <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                  <p className="field-hint">Used for login and notifications</p>
                </div>

                <button type="submit" className="btn-save" disabled={profileLoading}>
                  {profileLoading ? (
                    <>
                      <span className="spinner"></span>
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path d="M7.707 10.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V6h5a2 2 0 012 2v7a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h5v5.586l-1.293-1.293zM9 4a1 1 0 012 0v2H9V4z" />
                      </svg>
                      Save Changes
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Security Settings */}
          <div className="settings-column">
            {/* Password Card */}
            <div className="settings-card security-card">
              <div className="card-header">
                <h2 className="card-title">
                  <span className="card-icon">🔒</span>
                  Change Password
                </h2>
                <p className="card-subtitle">Keep your account secure</p>
              </div>

              <form onSubmit={handlePasswordChange} className="settings-form">
                <div className="form-group">
                  <label htmlFor="oldPassword">Current Password</label>
                  <div className="input-wrapper password-wrapper">
                    <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v2H2v-4l4.257-4.257A6 6 0 1118 8zm-6-4a1 1 0 100 2 2 2 0 012 2 1 1 0 102 0 4 4 0 00-4-4z" clipRule="evenodd" />
                    </svg>
                    <input
                      id="oldPassword"
                      type={showOldPassword ? 'text' : 'password'}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      required
                      placeholder="Enter current password"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowOldPassword(!showOldPassword)}
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        {showOldPassword ? (
                          <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        ) : (
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        )}
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="newPassword">New Password</label>
                  <div className="input-wrapper password-wrapper">
                    <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <input
                      id="newPassword"
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      minLength={6}
                      placeholder="Enter new password"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        {showNewPassword ? (
                          <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        ) : (
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        )}
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm New Password</label>
                  <div className="input-wrapper password-wrapper">
                    <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={6}
                      placeholder="Re-enter new password"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        {showConfirmPassword ? (
                          <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        ) : (
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        )}
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="password-requirements">
                  <h4>Password Requirements:</h4>
                  <ul>
                    <li className={newPassword.length >= 6 ? 'valid' : ''}>
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      At least 6 characters
                    </li>
                    <li className={newPassword === confirmPassword && newPassword ? 'valid' : ''}>
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Passwords match
                    </li>
                  </ul>
                </div>

                <button type="submit" className="btn-save" disabled={passwordLoading}>
                  {passwordLoading ? (
                    <>
                      <span className="spinner"></span>
                      Changing Password...
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                      Change Password
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Account Info */}
            <div className="settings-card info-card">
              <div className="card-header">
                <h2 className="card-title">
                  <span className="card-icon">ℹ️</span>
                  Account Information
                </h2>
              </div>

              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">User ID</span>
                  <span className="info-value">{user?.id}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Account Level</span>
                  <span className="info-value">Level {user?.level}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Total Games</span>
                  <span className="info-value">{(user?.wins || 0) + (user?.losses || 0) + (user?.draws || 0)}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Member Since</span>
                  <span className="info-value">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .settings-page {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--color-bg) 0%, rgba(var(--color-sage-rgb), 0.05) 100%);
          padding: var(--space-8) 0 var(--space-12);
        }

        .container-wide {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 var(--space-4);
        }

        /* Header */
        .page-header {
          margin-bottom: var(--space-8);
        }

        .header-content {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .back-button {
          width: 48px;
          height: 48px;
          background: var(--color-bg-elevated);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition);
          flex-shrink: 0;
        }

        .back-button svg {
          width: 24px;
          height: 24px;
          color: var(--color-forest);
        }

        .back-button:hover {
          border-color: var(--color-sage);
          transform: translateX(-4px);
          box-shadow: var(--shadow);
        }

        .header-text {
          flex: 1;
        }

        .page-title {
          font-size: clamp(1.75rem, 3vw, 2.5rem);
          font-weight: var(--font-bold);
          margin: 0 0 var(--space-2);
          color: var(--color-slate);
        }

        .page-subtitle {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
          margin: 0;
        }

        /* Messages */
        .message-banner {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4) var(--space-6);
          border-radius: var(--radius-xl);
          margin-bottom: var(--space-6);
          font-weight: var(--font-semibold);
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .message-banner.success {
          background: rgba(34, 197, 94, 0.1);
          border: 2px solid rgba(34, 197, 94, 0.3);
          color: #16a34a;
        }

        .message-banner.error {
          background: rgba(239, 68, 68, 0.1);
          border: 2px solid rgba(239, 68, 68, 0.3);
          color: #dc2626;
        }

        .message-icon {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }

        /* Layout */
        .settings-layout {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-8);
        }

        .settings-column {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        /* Cards */
        .settings-card {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 2px solid var(--color-border);
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: all var(--transition);
        }

        .settings-card:hover {
          box-shadow: var(--shadow-md);
        }

        .card-header {
          padding: var(--space-6);
          border-bottom: 2px solid var(--color-border);
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.08), transparent);
        }

        .card-title {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          color: var(--color-slate);
          margin: 0;
        }

        .card-icon {
          font-size: 1.5rem;
        }

        .card-subtitle {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin: var(--space-2) 0 0;
        }

        /* Cover Upload */
        .cover-upload-area {
          padding: var(--space-6);
        }

        .cover-preview {
          height: 200px;
          background: var(--color-bg);
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin-bottom: var(--space-4);
          background-size: cover;
          background-position: center;
          border: 2px dashed var(--color-border);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition);
        }

        .cover-preview:hover {
          border-color: var(--color-sage);
        }

        .empty-cover {
          text-align: center;
          color: var(--color-text-muted);
        }

        .empty-icon {
          width: 48px;
          height: 48px;
          margin: 0 auto var(--space-3);
          opacity: 0.5;
        }

        .upload-actions {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        /* Avatar Upload */
        .avatar-upload-area {
          padding: var(--space-8);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-6);
        }

        .avatar-preview-wrapper {
          position: relative;
        }

        .avatar-preview {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid var(--color-border);
          box-shadow: var(--shadow-lg);
          transition: all var(--transition);
        }

        .avatar-preview:hover {
          border-color: var(--color-sage);
          transform: scale(1.05);
        }

        .avatar-preview img,
        .avatar-placeholder {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-placeholder {
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.3), rgba(var(--color-forest-rgb), 0.3));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .avatar-edit-button {
          position: absolute;
          bottom: 8px;
          right: 8px;
          width: 40px;
          height: 40px;
          background: var(--color-forest);
          border: 3px solid var(--color-bg-elevated);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition);
          box-shadow: var(--shadow-md);
        }

        .avatar-edit-button svg {
          width: 18px;
          height: 18px;
          color: white;
        }

        .avatar-edit-button:hover {
          background: var(--color-primary-hover);
          transform: scale(1.1);
        }

        .avatar-actions {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          width: 100%;
        }

        .upload-hint {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          text-align: center;
        }

        .upload-hint svg {
          width: 16px;
          height: 16px;
          flex-shrink: 0;
        }

        /* Buttons */
        .btn-select-image,
        .btn-upload,
        .btn-delete,
        .btn-save {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-5);
          border-radius: var(--radius-lg);
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          cursor: pointer;
          transition: all var(--transition);
          border: none;
        }

        .btn-select-image {
          background: var(--color-bg);
          color: var(--color-text);
          border: 2px solid var(--color-border);
        }

        .btn-select-image:hover {
          border-color: var(--color-sage);
          background: var(--color-bg-soft);
        }

        .btn-upload {
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          color: white;
          box-shadow: var(--shadow);
        }

        .btn-upload:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .btn-upload.full {
          width: 100%;
        }

        .btn-delete {
          background: #fee2e2;
          color: #dc2626;
          border: 2px solid #fca5a5;
        }

        .btn-delete:hover {
          background: #fecaca;
          border-color: #f87171;
        }

        .btn-delete.full {
          width: 100%;
        }

        .btn-save {
          width: 100%;
          padding: var(--space-4) var(--space-6);
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          color: white;
          font-size: var(--text-lg);
          box-shadow: var(--shadow-md);
        }

        .btn-save:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-select-image svg,
        .btn-upload svg,
        .btn-delete svg,
        .btn-save svg {
          width: 20px;
          height: 20px;
        }

        .btn-select-image:disabled,
        .btn-upload:disabled,
        .btn-save:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Forms */
        .settings-form {
          padding: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .form-group label {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: var(--space-4);
          width: 20px;
          height: 20px;
          color: var(--color-text-muted);
          pointer-events: none;
        }

        .input-wrapper input {
          width: 100%;
          padding: var(--space-4) var(--space-4) var(--space-4) calc(var(--space-4) + 20px + var(--space-3));
          background: var(--color-bg);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-size: var(--text-base);
          color: var(--color-text);
          transition: all var(--transition);
          font-family: var(--font-sans);
        }

        .password-wrapper input {
          padding-right: calc(var(--space-4) + 40px);
        }

        .input-wrapper input:focus {
          outline: none;
          border-color: var(--color-forest);
          box-shadow: 0 0 0 3px rgba(var(--color-forest-rgb), 0.1);
        }

        .password-toggle {
          position: absolute;
          right: var(--space-3);
          width: 36px;
          height: 36px;
          background: transparent;
          border: none;
          border-radius: var(--radius);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--color-text-muted);
          transition: all var(--transition);
        }

        .password-toggle:hover {
          background: var(--color-bg-soft);
          color: var(--color-forest);
        }

        .password-toggle svg {
          width: 20px;
          height: 20px;
        }

        .field-hint {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin: 0;
        }

        /* Password Requirements */
        .password-requirements {
          background: rgba(var(--color-sage-rgb), 0.08);
          padding: var(--space-5);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(var(--color-sage-rgb), 0.2);
        }

        .password-requirements h4 {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          margin: 0 0 var(--space-3);
          color: var(--color-forest);
        }

        .password-requirements ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .password-requirements li {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          transition: color var(--transition);
        }

        .password-requirements li.valid {
          color: #16a34a;
          font-weight: var(--font-semibold);
        }

        .password-requirements li svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .password-requirements li:not(.valid) svg {
          opacity: 0.3;
        }

        /* Info Card */
        .info-list {
          padding: var(--space-6);
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-4);
          background: var(--color-bg);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
        }

        .info-label {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          font-weight: var(--font-medium);
        }

        .info-value {
          font-size: var(--text-base);
          color: var(--color-slate);
          font-weight: var(--font-semibold);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .settings-layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .settings-page {
            padding: var(--space-6) 0;
          }

          .header-content {
            flex-direction: column;
            align-items: flex-start;
          }

          .back-button {
            align-self: flex-start;
          }

          .cover-preview {
            height: 150px;
          }

          .avatar-preview {
            width: 120px;
            height: 120px;
          }

          .upload-actions {
            flex-direction: column;
          }

          .btn-select-image,
          .btn-upload:not(.full),
          .btn-delete:not(.full) {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
