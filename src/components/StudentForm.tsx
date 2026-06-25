import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  BookOpen, 
  GraduationCap, 
  Search, 
  Trash2, 
  Edit, 
  Download, 
  Save, 
  Database, 
  Award, 
  CheckCircle, 
  Plus, 
  X, 
  SearchCode, 
  Sparkles,
  RefreshCw,
  FileCheck
} from 'lucide-react';

interface StudentRecord {
  id: string;
  name: string;
  registerNo: string;
  email: string;
  department: string;
  semester: string;
  cgpa: number;
  skills: string[];
  achievements: string;
  createdAt: string;
}

const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Electronics & Communication Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Artificial Intelligence & Data Science'
];

const SEMESTERS = [
  'Semester 1', 'Semester 2', 'Semester 3', 'Semester 4',
  'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'
];

export default function StudentForm() {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    registerNo: '',
    email: '',
    department: DEPARTMENTS[0],
    semester: SEMESTERS[4], // Default around Junior year
    cgpa: 8.5,
    achievements: ''
  });
  const [newSkill, setNewSkill] = useState('');
  const [skillsList, setSkillsList] = useState<string[]>(['React', 'Node.js', 'TypeScript']);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // UI States
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [isSimulatingSync, setIsSimulatingSync] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'build' | 'records'>('build');
  const [selectedPreview, setSelectedPreview] = useState<StudentRecord | null>(null);

  // Load records from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('dgct_student_records');
      if (stored) {
        setStudents(JSON.parse(stored));
      } else {
        // Initialize with default demo record representing Jeevaka
        const defaultRecord: StudentRecord = {
          id: 'dev-jeevaka',
          name: 'Jeevaka Rithik Raj R',
          registerNo: '610724104022',
          email: 'jeevakarithikraj321@gmail.com',
          department: 'Computer Science & Engineering',
          semester: 'Semester 4',
          cgpa: 9.2,
          skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'TypeScript'],
          achievements: 'Winner of national level college hackathon in building client-centric dashboard portals.',
          createdAt: new Date().toLocaleDateString()
        };
        setStudents([defaultRecord]);
        localStorage.setItem('dgct_student_records', JSON.stringify([defaultRecord]));
      }
    } catch (e) {
      console.error('Error loading student records:', e);
    }
  }, []);

  const saveToLocalStorage = (records: StudentRecord[]) => {
    localStorage.setItem('dgct_student_records', JSON.stringify(records));
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newSkill.trim();
    if (clean && !skillsList.includes(clean)) {
      setSkillsList([...skillsList, clean]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkillsList(skillsList.filter(sk => sk !== skillToRemove));
  };

  const triggerStatus = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMsg({ text, type });
    setTimeout(() => {
      setStatusMsg(null);
    }, 4000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Verification check
    if (!formData.name.trim() || !formData.registerNo.trim() || !formData.email.trim()) {
      triggerStatus('Please fill in all mandatory parameters correctly.', 'error');
      return;
    }

    if (editingId) {
      // Editing existing record
      const updated = students.map(s => {
        if (s.id === editingId) {
          return {
            ...s,
            name: formData.name.trim(),
            registerNo: formData.registerNo.trim(),
            email: formData.email.trim(),
            department: formData.department,
            semester: formData.semester,
            cgpa: Number(formData.cgpa),
            skills: [...skillsList],
            achievements: formData.achievements.trim()
          };
        }
        return s;
      });
      setStudents(updated);
      saveToLocalStorage(updated);
      triggerStatus('Student enrollment profile updated successfully!');
      setEditingId(null);
    } else {
      // Create new record
      const newRec: StudentRecord = {
        id: 'std-' + Math.random().toString(36).substr(2, 9),
        name: formData.name.trim(),
        registerNo: formData.registerNo.trim(),
        email: formData.email.trim(),
        department: formData.department,
        semester: formData.semester,
        cgpa: Number(formData.cgpa),
        skills: [...skillsList],
        achievements: formData.achievements.trim(),
        createdAt: new Date().toLocaleDateString()
      };
      const updated = [newRec, ...students];
      setStudents(updated);
      saveToLocalStorage(updated);
      triggerStatus('New Student enrolled successfully!');
    }

    // Reset Form
    setFormData({
      name: '',
      registerNo: '',
      email: '',
      department: DEPARTMENTS[0],
      semester: SEMESTERS[4],
      cgpa: 8.5,
      achievements: ''
    });
    setSkillsList(['React', 'Node.js', 'TypeScript']);
    setActiveSubTab('records');
  };

  const handleEditInit = (student: StudentRecord) => {
    setFormData({
      name: student.name,
      registerNo: student.registerNo,
      email: student.email,
      department: student.department,
      semester: student.semester,
      cgpa: student.cgpa,
      achievements: student.achievements
    });
    setSkillsList([...student.skills]);
    setEditingId(student.id);
    setActiveSubTab('build');
    triggerStatus(`Loaded profile for ${student.name} in Edit Mode.`);
  };

  const handleDelete = (id: string) => {
    const confirmDelete = window.confirm('Are you sure you want to permanently delete this student record from local storage?');
    if (!confirmDelete) return;

    const filtered = students.filter(s => s.id !== id);
    setStudents(filtered);
    saveToLocalStorage(filtered);
    if (selectedPreview?.id === id) {
      setSelectedPreview(null);
    }
    triggerStatus('Student profile removed from registry.', 'success');
  };

  const handleSimulatedDatabaseSync = () => {
    setIsSimulatingSync(true);
    setTimeout(() => {
      setIsSimulatingSync(false);
      triggerStatus('Simulating: All records verified & synced with College Academic Servers!');
    }, 2000);
  };

  const exportSingleProfileJSON = (student: StudentRecord) => {
    const dataStr = JSON.stringify(student, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `student_profile_${student.registerNo}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerStatus(`Exported ${student.name}'s JSON successfully.`);
  };

  // Filters search and department criteria
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.registerNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = deptFilter === 'All' || s.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="bg-white/[0.01] border border-white/5 p-6 sm:p-8 rounded-2xl relative shadow-xl overflow-hidden min-h-[500px] flex flex-col">
      {/* Decorative Golden Ambient Accent */}
      <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-[#e2b43b]/5 blur-2xl pointer-events-none" />

      {/* Header portion */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#e2b43b]/10 rounded-xl text-[#e2b43b]">
            <GraduationCap size={20} />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white">Student Academic Registry</h3>
            <p className="text-[10px] font-mono font-bold text-[#e2b43b] tracking-wider uppercase">Fully Functional Model</p>
          </div>
        </div>

        {/* Sync Status Simulation Trigger */}
        <button
          onClick={handleSimulatedDatabaseSync}
          disabled={isSimulatingSync}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.02] border border-white/5 rounded-xl text-[11px] text-gray-400 hover:text-[#e2b43b] hover:bg-[#e2b43b]/5 transition-all font-mono"
        >
          <Database size={12} className={isSimulatingSync ? 'animate-spin text-[#e2b43b]' : ''} />
          {isSimulatingSync ? 'Syncing...' : 'Sync Server'}
        </button>
      </div>

      {/* Message feedback */}
      <AnimatePresence>
        {statusMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mb-4 p-3 rounded-xl flex items-center gap-2.5 text-xs ${statusMsg.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}
          >
            <CheckCircle size={14} className="shrink-0" />
            <span>{statusMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sub Tabs Toggle Controller */}
      <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-5 overflow-x-auto no-scrollbar">
        <button
          onClick={() => { setActiveSubTab('build'); setSelectedPreview(null); }}
          className={`flex items-center gap-1.5 px-4 py-2 font-display font-semibold text-xs tracking-wider uppercase rounded-xl transition-all ${activeSubTab === 'build' ? 'bg-[#e2b43b] text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
        >
          <Plus size={13} /> {editingId ? 'Edit Profile' : 'Enroll Student'}
        </button>
        <button
          onClick={() => { setActiveSubTab('records'); setSelectedPreview(null); }}
          className={`flex items-center gap-1.5 px-4 py-2 font-display font-semibold text-xs tracking-wider uppercase rounded-xl transition-all ${activeSubTab === 'records' ? 'bg-[#e2b43b] text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
        >
          <FileCheck size={13} /> Registered List ({students.length})
        </button>
      </div>

      {/* Active Form Mode */}
      <AnimatePresence mode="wait">
        {activeSubTab === 'build' ? (
          <motion.form
            key="student-form-build"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleFormSubmit}
            className="flex flex-col gap-4 text-xs sm:text-sm"
          >
            {/* Row 1: Name and Registers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Student Full Name *</label>
                <div className="relative">
                  <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jeevaka Rithik"
                    className="w-full bg-white/[0.01] border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#e2b43b] focus:border-[#e2b43b] transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Register Number *</label>
                <div className="relative">
                  <Award size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.registerNo}
                    onChange={(e) => setFormData({ ...formData, registerNo: e.target.value })}
                    placeholder="e.g. 610724104022"
                    className="w-full bg-white/[0.01] border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#e2b43b] focus:border-[#e2b43b] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Mail and Academics info */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Email Address *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="student@college.edu.in"
                className="w-full bg-white/[0.01] border border-white/5 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#e2b43b] focus:border-[#e2b43b] transition-all"
              />
            </div>

            {/* Row 3: Department Selecting and Semesters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Academic Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full bg-black/40 border border-white/5 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-[#e2b43b] transition-all text-xs"
                >
                  {DEPARTMENTS.map(d => (
                    <option key={d} value={d} className="bg-neutral-900 text-white">{d}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Semester Level</label>
                <select
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                  className="w-full bg-black/40 border border-white/5 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-[#e2b43b] transition-all text-xs"
                >
                  {SEMESTERS.map(s => (
                    <option key={s} value={s} className="bg-neutral-900 text-white">{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 4: CGPA interactive slider with metric rating badge */}
            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col gap-2.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">Cumulative GPA (CGPA)</label>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold uppercase ${formData.cgpa >= 9 ? 'bg-emerald-500/10 text-emerald-400' : formData.cgpa >= 7.5 ? 'bg-[#e2b43b]/10 text-[#e2b43b]' : 'bg-orange-500/10 text-orange-400'}`}>
                    {formData.cgpa >= 9.0 ? 'Excellent' : formData.cgpa >= 7.5 ? 'First Class' : 'Average'}
                  </span>
                  <span className="font-mono text-[#e2b43b] font-bold text-sm">{formData.cgpa.toFixed(2)}</span>
                </div>
              </div>
              <input
                type="range"
                min="0.0"
                max="10.0"
                step="0.1"
                value={formData.cgpa}
                onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#e2b43b]"
              />
            </div>

            {/* Row 5: Dynamically handled skills input (adds chip items to array) */}
            <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Technical Specialties / Tag List</label>
                <span className="text-[10px] text-gray-600 font-mono">({skillsList.length} defined)</span>
              </div>
              
              <div className="flex flex-wrap gap-1.5 p-2 bg-black/20 border border-white/5 rounded-xl min-h-[50px] items-center">
                {skillsList.map(skill => (
                  <span 
                    key={skill} 
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/5 text-[11px] font-sans text-gray-300 rounded-lg group"
                  >
                    <span>{skill}</span>
                    <button 
                      type="button" 
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-gray-500 hover:text-red-400 transition-colors"
                    >
                      <X size={10} />
                    </button>
                  </span>
                ))}
                {skillsList.length === 0 && (
                  <span className="text-xs text-gray-600 font-sans pl-2">No technical skills configured yet.</span>
                )}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g. Kotlin, AWS, Spring Boot"
                  className="flex-grow bg-white/[0.01] border border-white/5 rounded-xl px-3 py-1.5 text-white placeholder-gray-600 text-xs focus:outline-none focus:ring-1 focus:ring-[#e2b43b]"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill(e);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-3.5 bg-white/5 hover:bg-[#e2b43b] hover:text-black border border-white/5 text-gray-300 rounded-xl transition-all text-xs font-semibold"
                >
                  Add Tag
                </button>
              </div>
            </div>

            {/* Row 6: Achievements bio markup */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">Achievements & Project Profiles</label>
              <textarea
                rows={3}
                value={formData.achievements}
                onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
                placeholder="Describe academic projects, rankings, or scholarships awarded..."
                className="w-full bg-white/[0.01] border border-white/5 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 text-xs focus:ring-1 focus:ring-[#e2b43b] focus:border-[#e2b43b] focus:outline-none transition-all resize-none"
              />
            </div>

            {/* Buttons row */}
            <div className="flex gap-3 pt-2">
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setFormData({
                      name: '',
                      registerNo: '',
                      email: '',
                      department: DEPARTMENTS[0],
                      semester: SEMESTERS[4],
                      cgpa: 8.5,
                      achievements: ''
                    });
                    setSkillsList(['React', 'Node.js', 'TypeScript']);
                    setActiveSubTab('records');
                  }}
                  className="px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all text-xs font-semibold tracking-wider uppercase"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="flex-grow flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#e2b43b] to-[#c59624] text-black font-semibold text-xs tracking-wider uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#e2b43b]/20"
              >
                <Save size={14} /> {editingId ? 'Save Academic Profile' : 'Enroll Student'}
              </button>
            </div>
          </motion.form>
        ) : selectedPreview ? (
          /* Student Mock ID Card Reading preview screen */
          <motion.div
            key="student-detail-preview"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            className="flex flex-col gap-4 text-xs sm:text-sm"
          >
            <button
              onClick={() => setSelectedPreview(null)}
              className="flex items-center gap-1.5 text-[#e2b43b] font-mono text-xs hover:underline mb-2 w-fit bg-white/5 px-2.5 py-1 rounded-lg"
            >
              Back to List View
            </button>

            {/* Mock ID Graphic Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-neutral-900/90 to-black/90 border border-[#e2b43b]/30 shadow-2xl relative overflow-hidden flex flex-col gap-5 min-h-[240px]">
              {/* Decorative chip visual design */}
              <div className="absolute right-5 top-5 w-12 h-14 bg-gradient-to-tr from-[#e2b43b]/10 to-transparent border border-[#e2b43b]/20 rounded-xl" />
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#e2b43b]/5 rounded-full blur-2xl" />

              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono font-bold tracking-widest text-[#e2b43b] uppercase">Dhirajlal Gandhi College of Technology</span>
                  <p className="text-[8px] font-mono text-gray-500 font-semibold">STUDENT IDENTITY DEPUTY</p>
                </div>
                <span className="bg-[#e2b43b] text-black font-mono font-bold text-[8px] px-2 py-0.5 rounded-md uppercase tracking-wider">
                  SYSTEM ACTIVE
                </span>
              </div>

              <div className="flex gap-4 items-center mt-3">
                <div className="w-14 h-14 bg-white/10 rounded-xl border border-white/10 flex items-center justify-center text-[#e2b43b] shrink-0 font-display font-black text-xl select-none">
                  {selectedPreview.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-base text-white truncate max-w-[200px]">{selectedPreview.name}</h4>
                  <p className="font-mono text-[#e2b43b] text-[10px] tracking-wider mt-0.5">REG NO: {selectedPreview.registerNo}</p>
                  <p className="font-sans text-gray-400 text-[10px] text-ellipsis truncate mt-0.5">{selectedPreview.department}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-3 mt-1 text-[10px]">
                <div>
                  <span className="text-gray-500 block">SEMESTER</span>
                  <span className="font-semibold text-white">{selectedPreview.semester}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">RATING</span>
                  <span className={`font-mono font-bold ${selectedPreview.cgpa >= 9.0 ? 'text-emerald-400' : 'text-[#e2b43b]'}`}>
                    {selectedPreview.cgpa.toFixed(2)} CGPA
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 block">ENROLLED</span>
                  <span className="font-mono text-white text-[9px]">{selectedPreview.createdAt}</span>
                </div>
              </div>
            </div>

            {/* Detailed Skills portion of specific profile */}
            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 space-y-2.5">
              <span className="text-[10px] font-mono font-bold text-[#e2b43b] uppercase">Aesthetic Skill Matrix</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedPreview.skills.map(sk => (
                  <span key={sk} className="px-2 py-1 bg-white/5 rounded-md text-xs font-sans text-gray-300 border border-white/5">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements log */}
            {selectedPreview.achievements && (
              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 space-y-2">
                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">Special Laurels & Scope</span>
                <p className="font-sans text-xs text-gray-400 leading-relaxed font-normal">{selectedPreview.achievements}</p>
              </div>
            )}

            {/* Contact connection */}
            <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex justify-between items-center">
              <div className="min-w-0">
                <span className="text-[9px] text-gray-500 font-mono block">E-MAIL CONNECT</span>
                <span className="text-xs text-slate-300 select-all font-mono truncate block">{selectedPreview.email}</span>
              </div>
              <button
                onClick={() => exportSingleProfileJSON(selectedPreview)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-[#e2b43b]/10 text-[#e2b43b] border border-white/5 hover:border-[#e2b43b]/30 rounded-xl text-xs transition-all font-semibold"
              >
                <Download size={12} /> JSON Export
              </button>
            </div>
          </motion.div>
        ) : (
          /* Student records registry list */
          <motion.div
            key="student-records-registry"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-4 flex-grow"
          >
            {/* Search filter portion */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter name / roll no..."
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#e2b43b] transition-all"
                />
              </div>

              {/* Department Dropdown Filter */}
              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="bg-black/40 border border-white/5 rounded-xl px-2.5 py-1.5 text-xs text-gray-400 focus:outline-none focus:border-[#e2b43b]"
              >
                <option value="All">All Departments</option>
                {DEPARTMENTS.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* List entries */}
            <div className="flex flex-col gap-2 max-h-[360px] overflow-y-auto pr-1 no-scrollbar flex-grow">
              {filteredStudents.length > 0 ? (
                filteredStudents.map(student => (
                  <div
                    key={student.id}
                    className="flex justify-between items-center gap-3 p-3.5 rounded-xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-[#e2b43b]/10 transition-all group shrink-0"
                  >
                    <div 
                      onClick={() => setSelectedPreview(student)}
                      className="min-w-0 flex-grow cursor-pointer"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display font-semibold text-xs text-white group-hover:text-[#e2b43b] transition-colors truncate max-w-[150px]">{student.name}</span>
                        <span className="text-[9px] font-mono bg-white/[0.04] px-1.5 py-0.5 text-gray-500 rounded block shrink-0">{student.registerNo}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-500 truncate mt-0.5">
                        <span className="truncate max-w-[130px]">{student.department.split(' & ')[0]}</span>
                        <span>•</span>
                        <span className="font-mono text-[#e2b43b]/80 font-bold">{student.cgpa.toFixed(2)} CGPA</span>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleEditInit(student)}
                        className="p-1.5 bg-white/5 hover:bg-[#e2b43b]/10 hover:text-[#e2b43b] text-gray-400 rounded-lg transition-all"
                        title="Edit Student Profile"
                      >
                        <Edit size={11} />
                      </button>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="p-1.5 bg-red-500/5 hover:bg-red-500 hover:text-white text-red-400 rounded-lg transition-all"
                        title="Delete Student Record"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-16 text-gray-500 font-sans text-xs">
                  No registered student records matches your search filtering.
                </div>
              )}
            </div>

            {/* Total count footer block with JSON Backup Option */}
            <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-1">
              <span className="text-[10px] font-mono text-gray-600 uppercase">Registry Status: Offline Mode (Local Indexed)</span>
              {students.length > 0 && (
                <button
                  onClick={() => {
                    const dataStr = JSON.stringify(students, null, 2);
                    const blob = new Blob([dataStr], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = `dgct_academic_registry_backup.json`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    triggerStatus('Backup file registry exported.');
                  }}
                  className="text-[10px] font-mono text-gray-500 hover:text-[#e2b43b] transition-colors"
                >
                  Backup Database (.JSON)
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
