import React, { useEffect, useState } from 'react';
import {
  LogOut, Plus, Trash2, Upload, Calendar, Image as ImageIcon,
  Users, Bell, X, Edit2, CheckCircle, AlertCircle
} from 'lucide-react';
import {
  ASSET_BASE, clearToken, createAnnouncement, createEvent,
  deleteAnnouncement, deleteEvent, deletePhoto, fetchAnnouncements,
  fetchEvents, fetchGallery, fetchMembers, fetchRsvps, getToken,
  loginAdmin, updateEvent, uploadPhoto
} from '../api';

export default function AdminDashboard({ onClose, onDataChange }) {
  const [isAuthed, setIsAuthed] = useState(Boolean(getToken()));
  const [tab, setTab] = useState('events');
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Data state
  const [events, setEvents] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [rsvps, setRsvps] = useState([]);
  const [members, setMembers] = useState([]);

  // Event form state
  const emptyEvent = {
    id: null,
    title_en: '',
    title_te: '',
    category: 'Festival',
    event_date: '',
    event_time: '',
    location: '',
    description_en: '',
    poster_url: '',
    status: 'upcoming',
  };
  const [eventForm, setEventForm] = useState(emptyEvent);

  // Upload state
  const [photoFile, setPhotoFile] = useState(null);
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState('Cultural');

  // Announcement form state
  const [annForm, setAnnForm] = useState({
    title_en: '',
    title_te: '',
    publish_date: new Date().toISOString().slice(0, 10),
  });

  const flash = (ok, text) => {
    if (ok) {
      setMsg(text);
      setErr(null);
    } else {
      setErr(text);
      setMsg(null);
    }
    setTimeout(() => { setMsg(null); setErr(null); }, 4000);
  };

  const loadAll = async () => {
    try {
      const [ev, gl, an, rv, mb] = await Promise.all([
        fetchEvents(),
        fetchGallery(),
        fetchAnnouncements(),
        fetchRsvps(),
        fetchMembers(),
      ]);
      setEvents(ev.events || []);
      setPhotos(gl.photos || []);
      setAnnouncements(an.announcements || []);
      setRsvps(rv.registrations || []);
      setMembers(mb.members || []);
      onDataChange?.();
    } catch (e) {
      flash(false, e.message);
    }
  };

  useEffect(() => {
    if (isAuthed) loadAll();
  }, [isAuthed]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginAdmin(email, password);
      setIsAuthed(true);
      flash(true, 'Logged in successfully!');
    } catch (e) {
      flash(false, e.message);
    }
  };

  const handleLogout = () => {
    clearToken();
    setIsAuthed(false);
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    try {
      if (eventForm.id) {
        await updateEvent(eventForm);
        flash(true, 'Event updated successfully.');
      } else {
        await createEvent(eventForm);
        flash(true, 'Event created successfully.');
      }
      setEventForm(emptyEvent);
      loadAll();
    } catch (e) {
      flash(false, e.message);
    }
  };

  const handlePosterUpload = async (file) => {
    if (!file) return;
    try {
      const res = await uploadPhoto(file, { title: eventForm.title_en || 'Event Poster' });
      setEventForm((prev) => ({ ...prev, poster_url: res.image_url }));
      flash(true, 'Poster uploaded! Click Save Event to attach it.');
    } catch (e) {
      flash(false, e.message);
    }
  };

  const handleGalleryUpload = async (e) => {
    e.preventDefault();
    if (!photoFile) return flash(false, 'Please select an image file.');
    try {
      await uploadPhoto(photoFile, {
        title: photoTitle || 'TTA Event Photo',
        category: photoCategory,
        add_to_gallery: true,
      });
      setPhotoFile(null);
      setPhotoTitle('');
      flash(true, 'Photo uploaded to gallery!');
      loadAll();
    } catch (e) {
      flash(false, e.message);
    }
  };

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await createAnnouncement(annForm);
      setAnnForm({ title_en: '', title_te: '', publish_date: new Date().toISOString().slice(0, 10) });
      flash(true, 'Announcement published!');
      loadAll();
    } catch (e) {
      flash(false, e.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#142B4B] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">TTA Admin Dashboard</h2>
            <p className="text-xs text-slate-300">Manage events, dates, photos & community records</p>
          </div>
          <div className="flex items-center gap-3">
            {isAuthed && (
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg">
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            )}
            <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Alerts */}
        {(msg || err) && (
          <div className={`px-6 py-2.5 text-sm flex items-center gap-2 ${msg ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {msg ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{msg || err}</span>
          </div>
        )}

        {/* Body */}
        {!isAuthed ? (
          <form onSubmit={handleLogin} className="p-8 max-w-md mx-auto w-full space-y-4">
            <h3 className="text-xl font-bold text-[#142B4B] text-center">Committee Login</h3>
            <input
              type="email" required placeholder="Admin Email"
              value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
            />
            <input
              type="password" required placeholder="Password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
            />
            <button type="submit" className="w-full bg-[#142B4B] text-white font-semibold py-2.5 rounded-lg hover:bg-[#1d3a66]">
              Sign In
            </button>
          </form>
        ) : (
          <>
            {/* Tabs */}
            <div className="border-b border-slate-200 px-6 flex gap-6 text-sm font-medium bg-slate-50">
              {[
                { id: 'events', label: 'Events', icon: Calendar },
                { id: 'gallery', label: 'Gallery Photos', icon: ImageIcon },
                { id: 'announcements', label: 'Announcements', icon: Bell },
                { id: 'rsvps', label: `RSVPs (${rsvps.length})`, icon: Users },
                { id: 'members', label: `Members (${members.length})`, icon: Users },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex items-center gap-1.5 py-3 border-b-2 transition ${
                    tab === t.id ? 'border-[#F4B41A] text-[#142B4B]' : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <t.icon className="w-4 h-4" /> {t.label}
                </button>
              ))}
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* EVENTS TAB */}
              {tab === 'events' && (
                <div className="grid md:grid-cols-2 gap-6">
                  <form onSubmit={handleSaveEvent} className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <h4 className="font-bold text-[#142B4B]">
                      {eventForm.id ? 'Edit Event' : 'Create New Event'}
                    </h4>
                    <input
                      required placeholder="Event Title (English)"
                      value={eventForm.title_en}
                      onChange={(e) => setEventForm({ ...eventForm, title_en: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                    />
                    <input
                      placeholder="Event Title (Telugu)"
                      value={eventForm.title_te || ''}
                      onChange={(e) => setEventForm({ ...eventForm, title_te: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date" required
                        value={eventForm.event_date}
                        onChange={(e) => setEventForm({ ...eventForm, event_date: e.target.value })}
                        className="border rounded-lg px-3 py-2 text-sm bg-white"
                      />
                      <input
                        placeholder="Time (e.g. 4:00 PM)"
                        value={eventForm.event_time || ''}
                        onChange={(e) => setEventForm({ ...eventForm, event_time: e.target.value })}
                        className="border rounded-lg px-3 py-2 text-sm bg-white"
                      />
                    </div>
                    <input
                      required placeholder="Location (e.g. NYCU, Hsinchu)"
                      value={eventForm.location}
                      onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={eventForm.category}
                        onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                        className="border rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option>Festival</option>
                        <option>Sports</option>
                        <option>Cultural</option>
                        <option>Community</option>
                        <option>Youth</option>
                      </select>
                      <select
                        value={eventForm.status}
                        onChange={(e) => setEventForm({ ...eventForm, status: e.target.value })}
                        className="border rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <textarea
                      rows={3} placeholder="Event Description (English)"
                      value={eventForm.description_en || ''}
                      onChange={(e) => setEventForm({ ...eventForm, description_en: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                    />
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-600">Upload Event Poster (optional)</label>
                      <input
                        type="file" accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => handlePosterUpload(e.target.files?.[0])}
                        className="w-full text-xs"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="flex-1 bg-[#142B4B] text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1">
                        <Plus className="w-4 h-4" /> {eventForm.id ? 'Update Event' : 'Save Event'}
                      </button>
                      {eventForm.id && (
                        <button type="button" onClick={() => setEventForm(emptyEvent)} className="px-3 py-2 border rounded-lg text-sm">
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="space-y-3">
                    <h4 className="font-bold text-[#142B4B]">All Events ({events.length})</h4>
                    {events.map((ev) => (
                      <div key={ev.id} className="border rounded-xl p-3 flex items-start justify-between gap-3">
                        <div>
                          <div className="font-semibold text-sm text-[#142B4B]">{ev.title_en}</div>
                          <div className="text-xs text-slate-500">{ev.event_date} • {ev.location}</div>
                          <span className="inline-block mt-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">{ev.status}</span>
                        </div>
                        <div className="flex gap-1">
                          <button onClick={() => setEventForm(ev)} className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={async () => { await deleteEvent(ev.id); loadAll(); }} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* GALLERY TAB */}
              {tab === 'gallery' && (
                <div className="space-y-6">
                  <form onSubmit={handleGalleryUpload} className="bg-slate-50 p-4 rounded-xl border flex flex-wrap items-end gap-3">
                    <div className="flex-1 min-w-[180px]">
                      <label className="text-xs font-medium text-slate-600">Photo Title</label>
                      <input
                        placeholder="e.g. Ugadi 2026 Dance"
                        value={photoTitle} onChange={(e) => setPhotoTitle(e.target.value)}
                        className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-600">Category</label>
                      <select
                        value={photoCategory} onChange={(e) => setPhotoCategory(e.target.value)}
                        className="block border rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option>Cultural</option>
                        <option>Festival</option>
                        <option>Sports</option>
                        <option>Community</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-600">Image File</label>
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhotoFile(e.target.files?.[0])} className="block text-xs" />
                    </div>
                    <button type="submit" className="bg-[#142B4B] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5">
                      <Upload className="w-4 h-4" /> Upload
                    </button>
                  </form>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {photos.map((p) => (
                      <div key={p.id} className="border rounded-xl overflow-hidden bg-white">
                        <img src={`${ASSET_BASE}${p.image_url}`} alt={p.title} className="w-full h-32 object-cover" />
                        <div className="p-2 flex items-center justify-between gap-1">
                          <span className="text-xs font-medium truncate">{p.title}</span>
                          <button onClick={async () => { await deletePhoto(p.id); loadAll(); }} className="text-red-500 hover:bg-red-50 p-1 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ANNOUNCEMENTS TAB */}
              {tab === 'announcements' && (
                <div className="space-y-4">
                  <form onSubmit={handleAddAnnouncement} className="grid sm:grid-cols-3 gap-2 bg-slate-50 p-4 rounded-xl border">
                    <input
                      required placeholder="Announcement (English)"
                      value={annForm.title_en} onChange={(e) => setAnnForm({ ...annForm, title_en: e.target.value })}
                      className="border rounded-lg px-3 py-2 text-sm bg-white"
                    />
                    <input
                      type="date" required
                      value={annForm.publish_date} onChange={(e) => setAnnForm({ ...annForm, publish_date: e.target.value })}
                      className="border rounded-lg px-3 py-2 text-sm bg-white"
                    />
                    <button type="submit" className="bg-[#142B4B] text-white rounded-lg text-sm font-semibold">Publish</button>
                  </form>
                  {announcements.map((a) => (
                    <div key={a.id} className="border rounded-xl p-3 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-sm">{a.title_en}</div>
                        <div className="text-xs text-slate-500">{a.publish_date}</div>
                      </div>
                      <button onClick={async () => { await deleteAnnouncement(a.id); loadAll(); }} className="text-red-500 p-1.5 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* RSVPS TAB */}
              {tab === 'rsvps' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-left">
                        <th className="p-2 border">Event</th>
                        <th className="p-2 border">Name</th>
                        <th className="p-2 border">Email</th>
                        <th className="p-2 border">Guests</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rsvps.map((r) => (
                        <tr key={r.id}>
                          <td className="p-2 border">{r.event_title}</td>
                          <td className="p-2 border">{r.full_name}</td>
                          <td className="p-2 border">{r.email}</td>
                          <td className="p-2 border">{r.guests_count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* MEMBERS TAB */}
              {tab === 'members' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-left">
                        <th className="p-2 border">Name</th>
                        <th className="p-2 border">Email</th>
                        <th className="p-2 border">City</th>
                        <th className="p-2 border">Interest</th>
                      </tr>
                    </thead>
                    <tbody>
                      {members.map((m) => (
                        <tr key={m.id}>
                          <td className="p-2 border">{m.full_name}</td>
                          <td className="p-2 border">{m.email}</td>
                          <td className="p-2 border">{m.city_in_taiwan}</td>
                          <td className="p-2 border">{m.interest_area}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}