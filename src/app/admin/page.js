"use client";
import { useState, useEffect, useCallback } from "react";
import { collection, addDoc, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
import { db, auth } from "@/lib/firebase"; 
import { UploadCloud, CheckCircle2, Loader2, ArrowLeft, ImagePlus, Trash2, LogOut, Lock, Database, UserCheck, Calendar, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginProcess, setLoginProcess] = useState(false);

  const [activeTab, setActiveTab] = useState("upload");

  const [leads, setLeads] = useState([]);
  const [leadsLoading, setLeadsLoading] = useState(false);

  const [uploadedProjects, setUploadedProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [formData, setFormData] = useState({
    title: "", category: "Residential", client: "", location: "",
    area: "", timeline: "", brief: "", slug: "", coverImg: "", gallery: [], 
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const fetchLeads = useCallback(async () => {
    setLeadsLoading(true);
    try {
      const q = query(collection(db, "leads"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      setLeads(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) { console.error("Error fetching leads:", error); } finally { setLeadsLoading(false); }
  }, []);

  const fetchAdminProjects = useCallback(async () => {
    setProjectsLoading(true);
    try {
      const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      setUploadedProjects(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) { console.error("Error fetching projects:", error); } finally { setProjectsLoading(false); }
  }, []);

  // 2. Fetch Logic (Optimized to fix linting errors)
  useEffect(() => {
    if (!user) return;

    // Functions ko useEffect ke andar move kar diya
    const fetchData = async () => {
      if (activeTab === "leads") {
        setLeadsLoading(true);
        try {
          const q = query(collection(db, "leads"), orderBy("createdAt", "desc"));
          const querySnapshot = await getDocs(q);
          setLeads(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } catch (error) { console.error(error); } finally { setLeadsLoading(false); }
      } 
      else if (activeTab === "manage") {
        setProjectsLoading(true);
        try {
          const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
          const querySnapshot = await getDocs(q);
          setUploadedProjects(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } catch (error) { console.error(error); } finally { setProjectsLoading(false); }
      }
    };

    fetchData();
  }, [user, activeTab]); // Ab sirf user aur activeTab hi dependencies hain

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Delete this project permanently? This action cannot be undone.")) return;
    try {
      await deleteDoc(doc(db, "projects", projectId));
      setUploadedProjects(prev => prev.filter(p => p.id !== projectId));
    } catch (error) { alert("Failed to delete project."); }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginProcess(true);
    setLoginError("");
    try { await signInWithEmailAndPassword(auth, email, password); } 
    catch (error) { setLoginError("Invalid credentials. Access denied."); } 
    finally { setLoginProcess(false); }
  };

  const handleLogout = async () => { try { await signOut(auth); } catch (error) { console.error(error); } };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "title") {
      const generatedSlug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      setFormData(prev => ({ ...prev, [name]: value, slug: generatedSlug }));
    } else { setFormData(prev => ({ ...prev, [name]: value })); }
  };

  const uploadToCloudinary = async (file) => {
    const url = `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`;
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
    const response = await fetch(url, { method: "POST", body: data });
    return await response.json();
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const uploadedImage = await uploadToCloudinary(file);
      if (uploadedImage.secure_url) setFormData(prev => ({ ...prev, coverImg: uploadedImage.secure_url }));
    } catch (error) { alert("Cover upload failed."); } finally { setUploadingCover(false); }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploadingGallery(true);
    try {
      const uploadPromises = files.map(file => uploadToCloudinary(file));
      const results = await Promise.all(uploadPromises);
      const newUrls = results.filter(res => res.secure_url).map(res => res.secure_url);
      setFormData(prev => ({ ...prev, gallery: [...prev.gallery, ...newUrls] }));
    } catch (error) { alert("Gallery upload failed."); } finally { setUploadingGallery(false); }
  };

  const removeGalleryImage = (indexToRemove) => {
    setFormData(prev => ({ ...prev, gallery: prev.gallery.filter((_, index) => index !== indexToRemove) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.coverImg) { alert("Please upload a cover image."); return; }
    setLoading(true);
    try {
      await addDoc(collection(db, "projects"), { ...formData, createdAt: new Date() });
      setSuccess(true);
      setFormData({ title: "", category: "Residential", client: "", location: "", area: "", timeline: "", brief: "", slug: "", coverImg: "", gallery: [] });
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) { alert("Failed to save project."); } finally { setLoading(false); }
  };

  if (authLoading) return <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-white" /></div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center px-4 font-sans relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <Link href="/" className="absolute top-8 left-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-white transition-colors z-10">
          <ArrowLeft size={16} /> Back to Site
        </Link>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-2xl z-10">
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white border border-white/10 shadow-inner"><Lock size={24} /></div>
          </div>
          <h1 className="text-2xl font-light tracking-tight text-center text-white mb-2">Workspace Access</h1>
          <p className="text-center text-gray-400 text-sm mb-8">Secure login for IMW Spaces team.</p>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-4 bg-black/50 border border-white/10 rounded-xl focus:outline-none focus:border-white/50 text-white placeholder-gray-600 transition-colors" placeholder="Email Address" />
            </div>
            <div>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-4 bg-black/50 border border-white/10 rounded-xl focus:outline-none focus:border-white/50 text-white placeholder-gray-600 transition-colors" placeholder="Password" />
            </div>
            {loginError && <p className="text-red-400 text-sm text-center font-medium bg-red-400/10 py-2 rounded-lg">{loginError}</p>}
            <button type="submit" disabled={loginProcess} className="w-full bg-white text-black py-4 rounded-xl text-sm font-bold tracking-wide hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              {loginProcess ? <Loader2 className="w-5 h-5 animate-spin" /> : "Authenticate"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20 px-4 md:px-8 font-sans relative">
      {/* Subtle Background Glows */}
      <div className="fixed top-0 left-0 w-[800px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gray-500 hover:text-white mb-6 transition-colors">
              <ArrowLeft size={14} /> Live Site
            </Link>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white flex items-center gap-4">
              <LayoutDashboard className="text-gray-500" size={36}/> Control Center.
            </h1>
          </div>
          <button onClick={handleLogout} className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full text-sm font-medium hover:bg-red-500/20 transition-colors">
            <LogOut size={16} /> Disconnect
          </button>
        </div>

        {/* Tab Navigation (Pill Style) */}
        <div className="flex gap-3 mb-10 overflow-x-auto p-1.5 bg-white/5 rounded-full border border-white/10 w-max">
          <button onClick={() => setActiveTab("upload")} className={`px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === "upload" ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-white hover:bg-white/10"}`}>
            <Database size={16} /> Add Project
          </button>
          <button onClick={() => setActiveTab("manage")} className={`px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === "manage" ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-white hover:bg-white/10"}`}>
            <Trash2 size={16} /> Manage Portfolio
          </button>
          <button onClick={() => setActiveTab("leads")} className={`px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === "leads" ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-white hover:bg-white/10"}`}>
            <UserCheck size={16} /> Client Leads
          </button>
        </div>

        {/* --- TAB: UPLOAD --- */}
        {activeTab === "upload" && (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Text Data */}
              <div className="lg:col-span-2 space-y-8">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
                  <h3 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-8">Project Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div><label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Title *</label><input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-white/50 text-white outline-none transition-colors" /></div>
                    <div><label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Category *</label><select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-white/50 text-white outline-none transition-colors appearance-none"><option className="bg-[#111]" value="Residential">Residential</option><option className="bg-[#111]" value="Commercial">Commercial</option><option className="bg-[#111]" value="Modular">Modular</option><option className="bg-[#111]" value="Architecture">Architecture</option></select></div>
                    <div><label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Client Name</label><input type="text" name="client" value={formData.client} onChange={handleChange} className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-white/50 text-white outline-none transition-colors" /></div>
                    <div><label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Location</label><input type="text" name="location" value={formData.location} onChange={handleChange} className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-white/50 text-white outline-none transition-colors" /></div>
                    <div><label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Area (Sq. Ft.)</label><input type="text" name="area" value={formData.area} onChange={handleChange} className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-white/50 text-white outline-none transition-colors" /></div>
                    <div><label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Timeline</label><input type="text" name="timeline" value={formData.timeline} onChange={handleChange} className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-white/50 text-white outline-none transition-colors" /></div>
                    <div className="md:col-span-2"><label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Project Narrative *</label><textarea name="brief" value={formData.brief} onChange={handleChange} required rows={5} className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-white/50 text-white outline-none transition-colors resize-none"></textarea></div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Media */}
              <div className="space-y-8">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
                  <h3 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-8">Media Assets</h3>
                  
                  <div className="mb-8">
                    <label className="block text-xs font-medium text-gray-400 mb-3 uppercase tracking-wider">Cover Image *</label>
                    <div className="bg-black/30 border border-dashed border-white/20 rounded-2xl p-4 text-center hover:bg-black/50 transition-colors">
                      {formData.coverImg ? (
                        <div className="relative group rounded-xl overflow-hidden">
                          <img src={formData.coverImg} alt="Cover" className="h-40 w-full object-cover" />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                             <button type="button" onClick={() => setFormData(prev => ({...prev, coverImg: ""}))} className="bg-red-500 text-white rounded-full p-2 hover:bg-red-600"><Trash2 size={16}/></button>
                          </div>
                        </div>
                      ) : (
                        <div className="py-6 flex flex-col items-center">
                          {uploadingCover ? <Loader2 className="w-6 h-6 animate-spin text-gray-400" /> : <><UploadCloud className="w-8 h-8 text-gray-500 mb-3" /><label className="cursor-pointer bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-white/20 transition-colors">Upload Hero Image<input type="file" className="hidden" accept="image/*" onChange={handleCoverUpload} /></label></>}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-3 uppercase tracking-wider">Gallery Images</label>
                    <div className="bg-black/30 border border-dashed border-white/20 rounded-2xl p-4 text-center hover:bg-black/50 transition-colors">
                      {formData.gallery.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {formData.gallery.map((url, index) => (
                            <div key={index} className="relative aspect-square group rounded-lg overflow-hidden">
                              <img src={url} alt={`Gallery ${index}`} className="w-full h-full object-cover" />
                              <button type="button" onClick={() => removeGalleryImage(index)} className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 opacity-0 group-hover:opacity-100"><Trash2 size={12}/></button>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="py-2 flex flex-col items-center">
                         {uploadingGallery ? <Loader2 className="w-6 h-6 animate-spin text-gray-400" /> : <label className="cursor-pointer bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-white/20 transition-colors flex items-center gap-2"><ImagePlus size={14}/> Add Images<input type="file" className="hidden" accept="image/*" multiple onChange={handleGalleryUpload} /></label>}
                      </div>
                    </div>
                  </div>

                </motion.div>

                {/* Submit Block */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-md flex flex-col gap-4">
                   <button type="submit" disabled={loading || uploadingCover || uploadingGallery} className="w-full bg-white text-black py-4 rounded-xl text-sm font-bold tracking-widest uppercase hover:bg-gray-200 disabled:opacity-50 flex items-center justify-center gap-2 transition-colors">
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />} {loading ? "Publishing..." : "Publish Project"}
                  </button>
                  {success && <div className="text-green-400 text-xs font-medium flex items-center justify-center gap-2 bg-green-400/10 py-3 rounded-xl border border-green-400/20"><CheckCircle2 size={16}/> Project Live!</div>}
                </motion.div>
              </div>

            </div>
          </form>
        )}

        {/* --- TAB: MANAGE PROJECTS --- */}
        {activeTab === "manage" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-light text-white">Live Portfolio</h2>
              <button onClick={fetchAdminProjects} className="text-xs font-medium text-gray-400 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">Refresh</button>
            </div>

            {projectsLoading ? (
              <div className="h-64 flex flex-col items-center justify-center text-gray-500"><Loader2 className="w-8 h-8 animate-spin mb-4" /> Syncing with database...</div>
            ) : uploadedProjects.length === 0 ? (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-16 text-center text-gray-500 font-light">Your portfolio is currently empty.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {uploadedProjects.map((project) => (
                  <div key={project.id} className="bg-white/5 border border-white/10 rounded-3xl p-4 flex flex-col group relative hover:bg-white/10 transition-colors">
                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black/50 mb-4 relative">
                      <img src={project.coverImg} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[9px] font-semibold uppercase tracking-widest">{project.category}</span>
                    </div>
                    <div className="px-2 pb-2">
                      <h4 className="text-lg font-medium text-white truncate mb-1">{project.title}</h4>
                      <p className="text-xs text-gray-500 truncate">{project.location || "Location not specified"}</p>
                    </div>
                    <button onClick={() => handleDeleteProject(project.id)} className="absolute top-6 right-6 p-2.5 bg-black/50 backdrop-blur-md text-red-400 rounded-full hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 border border-white/10" title="Delete Project">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* --- TAB: LEADS --- */}
        {activeTab === "leads" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-light text-white">Inbound Inquiries</h2>
              <button onClick={fetchLeads} className="text-xs font-medium text-gray-400 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">Refresh Board</button>
            </div>
            {leadsLoading ? (
              <div className="h-64 flex flex-col items-center justify-center text-gray-500"><Loader2 className="w-8 h-8 animate-spin mb-4" /> Fetching latest leads...</div>
            ) : leads.length === 0 ? (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-16 text-center text-gray-500 font-light">No new inquiries right now.</div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] font-semibold tracking-widest text-gray-500 uppercase bg-black/20">
                        <th className="px-8 py-5">Prospect</th>
                        <th className="px-8 py-5">Contact</th>
                        <th className="px-8 py-5">Interest</th>
                        <th className="px-8 py-5">Message</th>
                        <th className="px-8 py-5">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                      {leads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                          <td className="px-8 py-6 font-medium text-white whitespace-nowrap">{lead.firstName} {lead.lastName}</td>
                          <td className="px-8 py-6 whitespace-nowrap font-light">{lead.email}</td>
                          <td className="px-8 py-6 whitespace-nowrap"><span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium">{lead.service}</span></td>
                          <td className="px-8 py-6 max-w-xs md:max-w-md"><p className="text-gray-400 font-light line-clamp-2 hover:line-clamp-none cursor-pointer transition-all duration-300">{lead.details}</p></td>
                          <td className="px-8 py-6 whitespace-nowrap text-xs text-gray-500 font-light"><span className="flex items-center gap-1.5"><Calendar size={12}/> {lead.createdAt?.toDate ? new Date(lead.createdAt.toDate()).toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'}) : "Just now"}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}