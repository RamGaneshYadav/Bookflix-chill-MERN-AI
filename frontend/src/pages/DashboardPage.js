import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile, uploadAvatar } from '../services/user.service';
import Layout from '../components/Layout';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardTopbar from '../components/DashboardTopbar';
import { fetchDashboardData, setUser, setTheme } from '../store/store';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const dashboard = useSelector((state) => state.dashboard);
  const themeMode = useSelector((state) => state.theme.mode);
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', bio: user?.bio || '' });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');
  const [profileMessage, setProfileMessage] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name || '', bio: user.bio || '' });
      setAvatarPreview(user.avatar || '');
      setAvatarFile(null);
    }
  }, [user]);

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setProfileMessage(null);
    setIsSaving(true);
    try {
      let updatedUser = null;
      if (avatarFile) {
        const formData = new FormData();
        formData.append('avatar', avatarFile);
        updatedUser = (await uploadAvatar(formData)).data;
      }

      const response = await updateProfile(profileForm);
      updatedUser = response.data;
      dispatch(setUser({ user: updatedUser, token: null }));
      setProfileMessage('Profile updated successfully.');
      setAvatarFile(null);
      setEditMode(false);
    } catch (error) {
      setProfileMessage(error?.response?.data?.message || 'Unable to save profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setProfileForm({ name: user?.name || '', bio: user?.bio || '' });
    setAvatarFile(null);
    setAvatarPreview(user?.avatar || '');
    setProfileMessage(null);
    setEditMode(false);
    setDragActive(false);
  };

  const handleAvatarChange = (file) => {
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    setEditMode(true);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0];
    handleAvatarChange(file);
  };

  const readingGoal = dashboard.analytics?.goalCompletion ?? 72;
  const goalPercent = Math.min(100, Math.max(0, readingGoal));
  const progressCircumference = 2 * Math.PI * 45;
  const strokeDashOffset = progressCircumference * (1 - goalPercent / 100);
  const favoriteGenre = user?.favoriteGenre || 'AI Fantasy';
  const readingStreak = dashboard.analytics?.readingStreak ?? 12;
  const booksRead = dashboard.analytics?.booksRead ?? 28;
  const readingHours = dashboard.analytics?.readingHours ?? 63;
  const recentlyViewed = user?.recentlyViewed || dashboard.recommendations.slice(0, 4);
  const continueReading = user?.continueReading || user?.favorites?.slice(0, 4) || dashboard.recommendations.slice(0, 4);
  const rawNotes = user?.notifications?.slice(-4).reverse() || [
    { title: 'Welcome', message: 'Your AI feed is ready with fresh picks.' },
    { title: 'Tip', message: 'Favorite more books to sharpen your recommendations.' },
    { title: 'Cart', message: 'Cart updates sync automatically with your account.' },
    { title: 'Streak', message: 'New reading streak unlocked — keep going!' },
  ];
  const notifications = rawNotes.map((n) => (typeof n === 'string' ? n : n.message || n.title));
  const recommendedBooks = dashboard.recommendations || [];
  const historyItems = dashboard.history || [];
  const quote = dashboard.analytics?.quote || 'Every turned page is a step into a new world.';

  return (
    <Layout>
      <div className="relative overflow-hidden bg-[#0B1120] px-4 py-8 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.15),_transparent_20%),_radial-gradient(circle_at_top_left,_rgba(168,85,247,0.12),_transparent_20%)]" />
        <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute left-0 bottom-0 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="mx-auto grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
          <DashboardSidebar user={user} />

          <main className="space-y-6">
            <DashboardTopbar theme={themeMode} onToggleTheme={() => dispatch(setTheme(themeMode === 'dark' ? 'light' : 'dark'))} />

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]"
            >
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">Profile overview</p>
                    <h2 className="mt-3 text-3xl font-semibold text-white">Your reading dashboard</h2>
                    <p className="mt-2 max-w-2xl text-sm text-slate-400">An AI-powered snapshot of your book universe, insights, and next best reads.</p>
                  </div>
                  <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200 shadow-[0_15px_40px_rgba(56,189,248,0.08)]">
                    Pro Member
                  </div>
                </div>

                <div className="mt-8 grid gap-4 lg:grid-cols-[auto_1fr] lg:items-center">
                  <div className="relative mx-auto h-36 w-36 rounded-full border border-cyan-500/20 bg-slate-950/90 p-1 shadow-[0_25px_90px_rgba(8,17,32,0.45)]">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/10 via-transparent to-violet-500/10" />
                    <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-950">
                      {avatarPreview ? (
                        <img src={avatarPreview} alt="Profile avatar" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-5xl font-semibold text-cyan-300">{user?.name?.charAt(0)?.toUpperCase() || 'B'}</div>
                      )}
                      <span className="absolute right-3 bottom-3 h-4 w-4 rounded-full border-2 border-slate-950 bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.45)]" />
                    </div>
                  </div>

                  <div className="space-y-4 rounded-[28px] border border-white/10 bg-slate-950/70 p-5 shadow-inner shadow-slate-950/20">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{user?.name ?? 'Reader'}</p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{user?.name ?? 'Bookflix Enthusiast'}</h3>
                      <p className="mt-2 text-sm text-slate-400">{user?.email ?? 'you@example.com'}</p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 text-center">
                        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Streak</p>
                        <p className="mt-2 text-xl font-semibold text-white">{readingStreak} days</p>
                      </div>
                      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 text-center">
                        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Top genre</p>
                        <p className="mt-2 text-xl font-semibold text-white">{favoriteGenre}</p>
                      </div>
                      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 text-center">
                        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Hours read</p>
                        <p className="mt-2 text-xl font-semibold text-white">{readingHours}h</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-[inset_0_0_40px_rgba(255,255,255,0.02)]">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Collection value</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{booksRead} books read</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-[inset_0_0_40px_rgba(255,255,255,0.02)]">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500">AI recommendations</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{dashboard.recommendations?.length ?? 0}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Daily goal</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">Reading momentum</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Goal progress</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{goalPercent}%</p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-center">
                  <div className="relative flex h-[180px] w-[180px] items-center justify-center rounded-full bg-slate-950/90">
                    <svg className="absolute h-full w-full" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="45" className="stroke-slate-800/90" strokeWidth="10" fill="none" />
                      <circle
                        cx="60"
                        cy="60"
                        r="45"
                        stroke="url(#goalGradient)"
                        strokeWidth="10"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={progressCircumference}
                        strokeDashoffset={strokeDashOffset}
                        transform="rotate(-90 60 60)"
                      />
                      <defs>
                        <linearGradient id="goalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#38BDF8" />
                          <stop offset="100%" stopColor="#8B5CF6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="relative flex flex-col items-center justify-center text-center">
                      <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Today</p>
                      <p className="mt-2 text-4xl font-semibold text-white">{goalPercent}%</p>
                      <p className="text-sm text-slate-500">towards goal</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3 rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>Pages read</span>
                    <span>125</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-900">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" style={{ width: `${goalPercent}%` }} />
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]"
            >
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Continue reading</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">Pick up where you left off</h3>
                  </div>
                  <button className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20">View all</button>
                </div>

                <div className="mt-6 space-y-4">
                  {continueReading.map((book, index) => {
                    const bookId = book?._id || book?.id;
                    return (
                      <button
                        key={`continue-${index}`}
                        type="button"
                        onClick={() => bookId && navigate(`/book/${bookId}`)}
                        className="group flex w-full items-center gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-left transition hover:-translate-y-1 hover:border-cyan-400/30"
                      >
                        <div className="h-16 w-16 rounded-3xl bg-slate-850/80 overflow-hidden">
                          {book?.coverImage ? (
                            <img src={book.coverImage} alt={book.title} className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full items-center justify-center bg-slate-900 text-white">B</div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-white">{book.title || book.name || 'Untitled Journey'}</p>
                          <p className="mt-1 text-sm text-slate-400">{book.author || 'Unknown author'}</p>
                        </div>
                        <div className="rounded-full bg-slate-950/80 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400">Resume</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Quick insights</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">Your next boost</h3>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-400">AI</div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                    <p className="text-sm text-slate-400">Favorites</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{user?.favorites?.length ?? 0}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                    <p className="text-sm text-slate-400">Bookmarks</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{user?.bookmarks?.length ?? 0}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                    <p className="text-sm text-slate-400">Cart</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{user?.cart?.length ?? 0}</p>
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl"
            >
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Profile refresh</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">Modernize your profile</h3>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="rounded-full border border-slate-900/80 bg-slate-950/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-900/90"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditMode(true)}
                    className="rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.01]"
                  >
                    Edit profile
                  </button>
                </div>
              </div>

              <form onSubmit={handleProfileSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-inner shadow-slate-950/20">
                  <div className="relative">
                    <input
                      type="text"
                      id="profile-name"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder=" "
                      className="peer w-full rounded-3xl border border-slate-800 bg-transparent px-4 py-4 text-white outline-none transition focus:border-cyan-400"
                    />
                    <label htmlFor="profile-name" className="absolute left-4 top-4 pointer-events-none text-sm text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-300">
                      Full name
                    </label>
                  </div>

                  <div className="relative">
                    <textarea
                      id="profile-bio"
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm((prev) => ({ ...prev, bio: e.target.value }))}
                      rows={5}
                      placeholder=" "
                      className="peer w-full rounded-3xl border border-slate-800 bg-transparent px-4 py-4 text-white outline-none transition focus:border-cyan-400"
                    />
                    <label htmlFor="profile-bio" className="absolute left-4 top-4 pointer-events-none text-sm text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-300">
                      Storyline bio
                    </label>
                  </div>
                </div>

                <div className="space-y-5">
                  <div
                    onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
                    onDragLeave={(e) => { e.preventDefault(); setDragActive(false); }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    className={`group relative rounded-3xl border-2 ${dragActive ? 'border-cyan-400/60 bg-cyan-500/10' : 'border-dashed border-slate-700/70 bg-slate-950/70'} p-6 text-center transition`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleAvatarChange(e.target.files?.[0])}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <div className="relative flex flex-col items-center justify-center gap-4">
                      <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-cyan-300 shadow-[0_20px_50px_rgba(56,189,248,0.16)]">
                        <span className="text-2xl">+</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white">Drag & drop to upload</h4>
                        <p className="mt-1 text-sm text-slate-400">or click to select a new avatar file</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-inner shadow-slate-950/20">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Preview</p>
                    <div className="mt-4 flex items-center gap-4">
                      <div className="h-20 w-20 overflow-hidden rounded-3xl bg-slate-900">
                        {avatarPreview ? (
                          <img src={avatarPreview} alt="Avatar preview" className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-2xl text-cyan-300">B</div>
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-white">Profile logo ready</p>
                        <p className="text-sm text-slate-400">Modern glassmorphism upload experience.</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={isSaving || !editMode}
                      className="rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : 'Save profile'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="rounded-full border border-slate-800 bg-slate-950/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-900"
                    >
                      Cancel
                    </button>
                  </div>
                  {profileMessage && <p className="text-sm text-cyan-300">{profileMessage}</p>}
                </div>
              </form>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]"
            >
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Activity timeline</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">Your recent journey</h3>
                  </div>
                  <span className="rounded-full bg-slate-950/80 px-3 py-2 text-xs uppercase tracking-[0.35em] text-slate-400">Live</span>
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    { label: '24 min read', time: 'Today', detail: 'Finished AI storytelling book' },
                    { label: '3 new recs', time: 'Yesterday', detail: 'AI delivered personalized picks' },
                    { label: 'Bookmark added', time: '2 days ago', detail: 'Saved a chapter from Quantum Tales' },
                  ].map((event) => (
                    <div key={event.label} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-semibold text-white">{event.label}</p>
                        <span className="text-xs uppercase tracking-[0.35em] text-slate-500">{event.time}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-400">{event.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Motivation</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">Daily spark</h3>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-400">Quote</div>
                </div>
                <p className="mt-6 text-lg font-medium text-slate-200">“{quote}”</p>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]"
            >
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Recommended for you</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">AI-powered book matches</h3>
                  </div>
                  <span className="rounded-3xl bg-slate-950/80 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-400">Dynamic</span>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {recommendedBooks.slice(0, 6).map((book) => (
                    <div key={book._id} className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-4 transition hover:-translate-y-1 hover:border-cyan-400/30">
                      <div className="h-44 overflow-hidden rounded-3xl bg-slate-900">
                        {book.coverImage ? (
                          <img src={book.coverImage} alt={book.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-3xl text-cyan-300">B</div>
                        )}
                      </div>
                      <div className="mt-4 space-y-2">
                        <p className="text-sm font-semibold text-white">{book.title || 'Untitled story'}</p>
                        <p className="text-sm text-slate-400">{book.author || 'Unknown author'}</p>
                        <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{book.tags?.[0] || 'AI'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-500">Notifications</p>
                    <h3 className="mt-3 text-2xl font-semibold text-slate-900">What’s new for you</h3>
                  </div>
                  <span className="rounded-3xl bg-cyan-100 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-700">Live</span>
                </div>
                <div className="mt-6 space-y-4">
                  {notifications.map((note, index) => (
                    <div key={index} className="rounded-lg border bg-slate-50 p-4">
                      <p className="text-sm text-slate-800">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Recently viewed</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">Continue exploring</h3>
                </div>
                <button className="rounded-3xl bg-slate-950/80 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-900">Expand view</button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {recentlyViewed.map((book, index) => (
                  <div key={`recent-${index}`} className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-4 transition hover:-translate-y-1 hover:border-cyan-400/30">
                    <div className="h-40 overflow-hidden rounded-3xl bg-slate-900">
                      {book?.coverImage ? (
                        <img src={book.coverImage} alt={book.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-3xl text-cyan-300">B</div>
                      )}
                    </div>
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-semibold text-white">{book.title || book.name || 'Untitled adventure'}</p>
                      <p className="text-sm text-slate-400">{book.author || 'AI narrator'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
