import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  RiUserLine, 
  RiLockLine, 
  RiNotification3Line, 
  RiLogoutBoxLine, 
  RiDeleteBin6Line, 
  RiEdit2Line,
  RiLinksLine,
  RiInstagramLine,
  RiYoutubeLine,
  RiTwitterXLine,
  RiFacebookCircleLine,
  RiCheckLine
} from '@remixicon/react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser, logout } from '../store/slices/authSlice';

// Custom Toggle Component
const Toggle = ({ checked, onChange, label, description }) => (
  <div className="flex items-center justify-between py-3">
    <div>
      <p className="font-semibold text-white">{label}</p>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
        checked ? 'bg-[#00ff88]' : 'bg-gray-600'
      }`}
      role="switch"
      aria-checked={checked}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);

const Settings = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, token, isAuthenticated } = useSelector((state) => state.auth);
  
  if (!isAuthenticated || !user) {
    return <Navigate to="/signin" replace />;
  }

  const [userData, setUserData] = useState(user);
  const [bio, setBio] = useState(user.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');
  const [username, setUsername] = useState(user.username || '');
  const [settings, setSettings] = useState({
    publicProfile: true,
    showOnlineStatus: true,
    emailNotifications: true
  });
  const [socials, setSocials] = useState(user.socialLinks || { instagram: '', youtube: '', twitter: '', facebook: '' });
  const [loading, setLoading] = useState(true);
  const [bioSaving, setBioSaving] = useState(false);
  const [avatarSaving, setAvatarSaving] = useState(false);
  const [usernameSaving, setUsernameSaving] = useState(false);
  const [socialsSaving, setSocialsSaving] = useState(false);
  const [message, setMessage] = useState({ username: '', bio: '', avatar: '', socials: '' });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/user/me', {
          headers: {
            'x-auth-token': token
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          const fetchedUser = data.user;
          setUserData(fetchedUser);
          setBio(fetchedUser.bio || '');
          setAvatarUrl(fetchedUser.avatarUrl || '');
          setUsername(fetchedUser.username || '');
          setSocials(fetchedUser.socialLinks || { instagram: '', youtube: '', twitter: '', facebook: '' });
          if (fetchedUser.settings) {
            setSettings({
              publicProfile: fetchedUser.settings.publicProfile !== false,
              showOnlineStatus: fetchedUser.settings.showOnlineStatus !== false,
              emailNotifications: fetchedUser.settings.emailNotifications !== false
            });
          }
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [token]);

  const handleUsernameSave = async () => {
    if (!username.trim()) {
      setMessage({ type: 'error', text: 'Username cannot be empty.' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }
    if (username === userData.username) return;

    setUsernameSaving(true);
    setMessage(prev => ({ ...prev, username: '' }));

    try {
      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ username })
      });

      const data = await response.json();

      if (data.success) {
        setUserData(data.user);
        dispatch(updateUser(data.user));
        setMessage(prev => ({ ...prev, username: 'Username updated successfully.' }));
      } else {
        setMessage(prev => ({ ...prev, username: data.message || 'Failed to update username.' }));
      }
    } catch (error) {
      console.error('Error saving username:', error);
      setMessage(prev => ({ ...prev, username: 'An error occurred.' }));
    } finally {
      setUsernameSaving(false);
      setTimeout(() => setMessage(prev => ({ ...prev, username: '' })), 3000);
    }
  };

  const handleBioSave = async () => {
    setBioSaving(true);
    setMessage(prev => ({ ...prev, bio: '' }));
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ bio })
      });
      
      if (response.ok) {
        const data = await response.json();
        // Update local user in localStorage to sync globally
        setUserData(data.user);
        dispatch(updateUser(data.user));
        setMessage(prev => ({ ...prev, bio: 'Bio updated successfully.' }));
      } else {
        setMessage(prev => ({ ...prev, bio: 'Failed to update bio.' }));
      }
    } catch (error) {
      console.error('Error saving bio:', error);
      setMessage(prev => ({ ...prev, bio: 'An error occurred.' }));
    } finally {
      setBioSaving(false);
      setTimeout(() => setMessage(prev => ({ ...prev, bio: '' })), 3000);
    }
  };

  const handleAvatarSave = async () => {
    setAvatarSaving(true);
    setMessage(prev => ({ ...prev, avatar: '' }));
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ avatarUrl })
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserData(data.user);
        dispatch(updateUser(data.user));
        setMessage(prev => ({ ...prev, avatar: 'Display picture updated successfully.' }));
      } else {
        setMessage(prev => ({ ...prev, avatar: 'Failed to update display picture.' }));
      }
    } catch (error) {
      console.error('Error saving avatar:', error);
      setMessage(prev => ({ ...prev, avatar: 'An error occurred.' }));
    } finally {
      setAvatarSaving(false);
      setTimeout(() => setMessage(prev => ({ ...prev, avatar: '' })), 3000);
    }
  };

  const handleSocialsSave = async () => {
    setSocialsSaving(true);
    setMessage(prev => ({ ...prev, socials: '' }));
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ socialLinks: socials })
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserData(data.user);
        dispatch(updateUser(data.user));
        setMessage(prev => ({ ...prev, socials: 'Social links updated successfully.' }));
      } else {
        setMessage(prev => ({ ...prev, socials: 'Failed to update socials.' }));
      }
    } catch (error) {
      console.error('Error saving socials:', error);
      setMessage(prev => ({ ...prev, socials: 'An error occurred.' }));
    } finally {
      setSocialsSaving(false);
      setTimeout(() => setMessage(prev => ({ ...prev, socials: '' })), 3000);
    }
  };

  const handleSettingToggle = async (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
    
    try {
      await fetch('http://localhost:5000/api/user/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ [field]: value })
      });
    } catch (error) {
      console.error('Error updating setting:', error);
      // Revert on error
      setSettings(prev => ({ ...prev, [field]: !value }));
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone and you will lose all your progress.")) {
      try {
        const response = await fetch('http://localhost:5000/api/user/me', {
          method: 'DELETE',
          headers: {
            'x-auth-token': token
          }
        });
        
        if (response.ok) {
          dispatch(logout());
          navigate('/');
        } else {
          alert('Failed to delete account.');
        }
      } catch (error) {
        console.error('Error deleting account:', error);
        alert('An error occurred while deleting account.');
      }
    }
  };

  const handleSignOut = () => {
    dispatch(logout());
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-[#00ff88] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const cardClass = "gaming-card border border-[#00ff88]/20 bg-[#050509]/90 backdrop-blur rounded-xl p-6 mb-8";

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-gradient mb-2">SETTINGS</h1>
          <p className="text-gray-400 font-sans">Manage your account preferences</p>
        </div>

        {/* Profile Settings */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 mb-6">
            <RiUserLine className="text-[#00ff88]" />
            <h2 className="text-xl font-orbitron font-bold text-white">Profile Settings</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="flex items-center text-sm font-semibold text-gray-300 mb-2">
                Username 
                {username === userData.username && username !== '' && <RiCheckLine size={18} className="text-[#00ff88] ml-2" />}
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white font-orbitron focus:outline-none focus:border-[#00ff88] focus:shadow-[0_0_10px_rgba(0,255,170,0.3)] transition-all"
                  placeholder="Enter your username"
                />
                <button
                  onClick={handleUsernameSave}
                  disabled={usernameSaving || username === userData.username}
                  className="px-4 py-3 bg-[#00ff88] text-black font-bold rounded hover:bg-[#00ff88]/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {usernameSaving ? 'Saving...' : 'Save'}
                </button>
              </div>
              {message.username && (
                <p className={`mt-2 text-sm text-[#00ff88]`}>{message.username}</p>
              )}
            </div>

            <div>
              <label className="flex items-center text-sm font-semibold text-gray-300 mb-2">
                Display Picture (URL)
                {avatarUrl === (userData.avatarUrl || '') && avatarUrl !== '' && <RiCheckLine size={18} className="text-[#00ff88] ml-2" />}
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="url"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white font-sans focus:outline-none focus:border-[#00ff88] focus:shadow-[0_0_10px_rgba(0,255,170,0.3)] transition-all"
                  placeholder="https://example.com/my-avatar.png"
                />
                <button
                  onClick={handleAvatarSave}
                  disabled={avatarSaving || avatarUrl === (userData.avatarUrl || '')}
                  className="px-4 py-3 bg-[#00ff88] text-black font-bold rounded hover:bg-[#00ff88]/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {avatarSaving ? 'Saving...' : 'Save'}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">Provide a direct link to an image (PNG, JPG, GIF).</p>
              {message.avatar && (
                <p className={`mt-2 text-sm text-[#00ff88]`}>{message.avatar}</p>
              )}
            </div>

            <div>
              <label className="flex items-center text-sm font-semibold text-gray-300 mb-2">
                Bio
                {bio === (userData.bio || '') && bio !== '' && <RiCheckLine size={18} className="text-[#00ff88] ml-2" />}
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value.slice(0, 200))}
                rows={4}
                className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white focus:border-[#00ff88] focus:outline-none transition-colors resize-none"
                placeholder="Tell us about yourself..."
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-500">{bio.length}/200</span>
                <button
                  onClick={handleBioSave}
                  disabled={bioSaving}
                  className="px-4 py-2 bg-[#00ff88] text-black font-bold rounded hover:bg-[#00ff88]/80 transition-colors disabled:opacity-50"
                >
                  {bioSaving ? 'Saving...' : 'Save Bio'}
                </button>
              </div>
              {message.bio && (
                <p className={`mt-2 text-sm text-[#00ff88]`}>{message.bio}</p>
              )}
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 mb-6">
            <RiLinksLine className="text-[#00ff88]" />
            <h2 className="text-xl font-orbitron font-bold text-white">Social Links</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                <RiInstagramLine size={16} className="text-[#E1306C]" /> Instagram
                {socials.instagram === (userData.socialLinks?.instagram || '') && socials.instagram !== '' && <RiCheckLine size={18} className="text-[#00ff88] ml-auto" />}
              </label>
              <input
                type="text"
                value={socials.instagram}
                onChange={(e) => setSocials({ ...socials, instagram: e.target.value })}
                className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white focus:border-[#00ff88] focus:outline-none transition-colors"
                placeholder="@username"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                <RiYoutubeLine size={16} className="text-[#FF0000]" /> YouTube
                {socials.youtube === (userData.socialLinks?.youtube || '') && socials.youtube !== '' && <RiCheckLine size={18} className="text-[#00ff88] ml-auto" />}
              </label>
              <input
                type="text"
                value={socials.youtube}
                onChange={(e) => setSocials({ ...socials, youtube: e.target.value })}
                className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white focus:border-[#00ff88] focus:outline-none transition-colors"
                placeholder="Channel URL or Handle"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                <RiTwitterXLine size={16} className="text-white" /> X (Twitter)
                {socials.twitter === (userData.socialLinks?.twitter || '') && socials.twitter !== '' && <RiCheckLine size={18} className="text-[#00ff88] ml-auto" />}
              </label>
              <input
                type="text"
                value={socials.twitter}
                onChange={(e) => setSocials({ ...socials, twitter: e.target.value })}
                className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white focus:border-[#00ff88] focus:outline-none transition-colors"
                placeholder="@username"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                <RiFacebookCircleLine size={16} className="text-[#1877F2]" /> Facebook
                {socials.facebook === (userData.socialLinks?.facebook || '') && socials.facebook !== '' && <RiCheckLine size={18} className="text-[#00ff88] ml-auto" />}
              </label>
              <input
                type="text"
                value={socials.facebook}
                onChange={(e) => setSocials({ ...socials, facebook: e.target.value })}
                className="w-full bg-[#0a0a14] border border-gray-700 rounded p-3 text-white focus:border-[#00ff88] focus:outline-none transition-colors"
                placeholder="Profile URL or Username"
              />
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <span className="text-xs text-gray-500">Only visible if Public Profile is enabled</span>
              <button
                onClick={handleSocialsSave}
                disabled={socialsSaving}
                className="px-6 py-2 bg-[#00ff88] text-black font-bold rounded hover:bg-[#00ff88]/80 transition-colors disabled:opacity-50"
              >
                {socialsSaving ? 'Saving...' : 'Save Socials'}
              </button>
            </div>
            {message.socials && (
              <p className={`mt-2 text-sm text-[#00ff88]`}>{message.socials}</p>
            )}
          </div>
        </div>

        {/* Privacy */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 mb-6">
            <RiLockLine className="text-[#00ff88]" />
            <h2 className="text-xl font-orbitron font-bold text-white">Privacy</h2>
          </div>
          <div className="space-y-2 divide-y divide-gray-800">
            <Toggle
              label="Public Profile"
              description="Allow others to view your profile"
              checked={settings.publicProfile}
              onChange={(val) => handleSettingToggle('publicProfile', val)}
            />
            <Toggle
              label="Show Online Status"
              description="Display when you are online"
              checked={settings.showOnlineStatus}
              onChange={(val) => handleSettingToggle('showOnlineStatus', val)}
            />
          </div>
        </div>

        {/* Notifications */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 mb-6">
            <RiNotification3Line className="text-[#00ff88]" />
            <h2 className="text-xl font-orbitron font-bold text-white">Notifications</h2>
          </div>
          <div className="space-y-2">
            <Toggle
              label="Email Notifications"
              description="Receive updates and alerts via email"
              checked={settings.emailNotifications}
              onChange={(val) => handleSettingToggle('emailNotifications', val)}
            />
          </div>
        </div>

        {/* Account Actions */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 mb-6">
            <RiLogoutBoxLine className="text-[#00ff88]" />
            <h2 className="text-xl font-orbitron font-bold text-white">Account Actions</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <p className="text-gray-400 text-sm mb-3">Sign out of your account on this device.</p>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors font-semibold"
              >
                <RiLogoutBoxLine size={20} />
                Sign Out
              </button>
            </div>

            <div className="mt-8 p-6 border border-[#ff0080]/30 rounded-xl bg-[#ff0080]/5">
              <div className="flex items-center gap-2 mb-3">
                <RiDeleteBin6Line className="text-[#ff0080]" />
                <h3 className="text-lg font-bold text-[#ff0080]">Danger Zone</h3>
              </div>
              <p className="text-gray-400 text-sm mb-4">Once you delete your account, there is no going back. Please be certain.</p>
              <button
                onClick={handleDeleteAccount}
                className="flex items-center gap-2 px-6 py-3 bg-transparent border border-[#ff0080] text-[#ff0080] rounded hover:bg-[#ff0080]/10 transition-colors font-bold"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;
