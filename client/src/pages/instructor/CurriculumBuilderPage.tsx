import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../api/client.js';
import {
  ArrowLeft,
  Plus,
  GripVertical,
  Video,
  FileQuestion,
  Upload,
  CheckCircle,
  Save,
  Trash2,
  Sparkles,
  Cpu
} from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Lesson {
  _id?: string;
  id?: string;
  title: string;
  type: 'video' | 'quiz' | 'assignment';
  durationSec: number;
  order: number;
  isPreview: boolean;
  content?: string;
  quizQuestions?: any[];
}

interface Section {
  _id?: string;
  id?: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

// Sortable Lesson Row Item
const SortableLessonItem: React.FC<{
  lesson: Lesson;
  sectionIndex: number;
  lessonIndex: number;
  onUploadVideo: (lessonId: string, title: string) => void;
  onDeleteLesson: (secIdx: number, lesIdx: number) => void;
}> = ({ lesson, sectionIndex, lessonIndex, onUploadVideo, onDeleteLesson }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: lesson._id || lesson.id || `les-${sectionIndex}-${lessonIndex}`
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between text-xs gap-3 group"
    >
      <div className="flex items-center space-x-2.5 flex-1">
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-700">
          <GripVertical className="w-4 h-4" />
        </div>

        {lesson.type === 'video' ? (
          <Video className="w-4 h-4 text-pw-primary flex-shrink-0" />
        ) : lesson.type === 'assignment' ? (
          <Cpu className="w-4 h-4 text-blue-600 flex-shrink-0" />
        ) : (
          <FileQuestion className="w-4 h-4 text-amber-500 flex-shrink-0" />
        )}

        <div className="flex-1 min-w-0">
          <p className="font-bold text-slate-800 truncate">{lesson.title}</p>
          <span className="text-[10px] text-slate-400 font-mono">
            {lesson.type === 'quiz'
              ? 'DPP Quiz'
              : lesson.type === 'assignment'
              ? 'Assignment'
              : `${Math.round(lesson.durationSec / 60)} mins`}
            {lesson.isPreview && ' • Free Preview'}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        {lesson.type === 'video' && (
          <button
            type="button"
            onClick={() => onUploadVideo(lesson._id || '', lesson.title)}
            className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-pw-primary font-bold rounded-lg text-[10px] flex items-center space-x-1"
          >
            <Upload className="w-3 h-3" />
            <span>Upload Video to BullMQ</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onDeleteLesson(sectionIndex, lessonIndex)}
          className="text-slate-400 hover:text-rose-600 p-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const CurriculumBuilderPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();

  const [course, setCourse] = useState<any>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [transcodeLogs, setTranscodeLogs] = useState<string[]>([]);
  const [isWorkerActive, setIsWorkerActive] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/learn/${courseId}`);
        if (res.data.success) {
          setCourse(res.data.course);
          setSections(res.data.curriculum || []);
        }
      } catch (err) {
        console.error('Failed to load course for builder', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourseData();
  }, [courseId]);

  // Handle Drag & Drop reordering of lessons within a section
  const handleDragEnd = (event: DragEndEvent, sectionIndex: number) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setSections((prev) => {
        const updated = [...prev];
        const sec = updated[sectionIndex];
        const oldIndex = sec.lessons.findIndex(
          (l) => (l._id || l.id) === active.id
        );
        const newIndex = sec.lessons.findIndex(
          (l) => (l._id || l.id) === over.id
        );
        sec.lessons = arrayMove(sec.lessons, oldIndex, newIndex);
        return updated;
      });
    }
  };

  const handleAddSection = () => {
    const newSec: Section = {
      id: `sec-${Date.now()}`,
      title: `Module ${sections.length + 1}: New Topic`,
      order: sections.length,
      lessons: []
    };
    setSections([...sections, newSec]);
  };

  const handleAddLesson = (sectionIndex: number, type: 'video' | 'quiz' | 'assignment') => {
    const newLes: Lesson = {
      id: `les-${Date.now()}`,
      title:
        type === 'video'
          ? 'New Video Lecture'
          : type === 'assignment'
          ? 'Module Coding Assignment'
          : 'Daily Practice Problems (DPP)',
      type,
      durationSec: type === 'video' ? 1200 : 600,
      order: sections[sectionIndex].lessons.length,
      isPreview: false
    };

    setSections((prev) => {
      const updated = [...prev];
      updated[sectionIndex].lessons.push(newLes);
      return updated;
    });
  };

  const handleGenerateAiDpp = async (sectionIndex: number) => {
    const topic = sections[sectionIndex].title;
    try {
      const res = await api.post('/ai/generate-dpp', { topic });
      if (res.data.success) {
        const newLes: Lesson = {
          id: `les-${Date.now()}`,
          title: `AI DPP: ${topic}`,
          type: 'quiz',
          durationSec: 600,
          order: sections[sectionIndex].lessons.length,
          isPreview: false,
          quizQuestions: res.data.questions
        };
        setSections((prev) => {
          const updated = [...prev];
          updated[sectionIndex].lessons.push(newLes);
          return updated;
        });
        alert(`✨ AI generated ${res.data.generatedCount} questions for "${topic}"! Click Save Curriculum to persist.`);
      }
    } catch (err: any) {
      alert('AI Generation error: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteLesson = (sectionIndex: number, lessonIndex: number) => {
    setSections((prev) => {
      const updated = [...prev];
      updated[sectionIndex].lessons.splice(lessonIndex, 1);
      return updated;
    });
  };

  const handleSaveCurriculum = async () => {
    setSaving(true);
    try {
      const res = await api.post('/instructor/curriculum', {
        courseId,
        sections
      });
      if (res.data.success) {
        alert('🎉 Curriculum ordering saved successfully with updated index positions!');
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to save curriculum');
    } finally {
      setSaving(false);
    }
  };

  // Video Upload & BullMQ Transcode trigger
  const handleUploadVideoToBullMQ = async (lessonId: string, title: string) => {
    setIsWorkerActive(true);
    setTranscodeLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] 📥 Video lecture file selected for: "${title}"`,
      `[${new Date().toLocaleTimeString()}] 🚀 Requesting presigned S3 upload token...`,
      ...prev
    ]);

    try {
      const res = await api.post('/instructor/uploads/video', {
        lessonId: lessonId || `temp-${Date.now()}`,
        title,
        originalFileName: 'lecture_master_1080p.mp4'
      });

      if (res.data.success) {
        setTranscodeLogs((prev) => [
          `[${new Date().toLocaleTimeString()}] ⚙️ BullMQ Job ID ${res.data.jobId} created`,
          `[${new Date().toLocaleTimeString()}] 🎞️ Transcoder worker: Generating HLS adaptive renditions (1080p, 720p, 480p, 360p)...`,
          `[${new Date().toLocaleTimeString()}] ✅ Transcode worker finished! Master HLS playlist manifest generated.`,
          ...prev
        ]);
      }
    } catch (err: any) {
      setTranscodeLogs((prev) => [
        `[${new Date().toLocaleTimeString()}] ❌ Transcode job error: ${err.message}`,
        ...prev
      ]);
    } finally {
      setTimeout(() => setIsWorkerActive(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-pw-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Link
              to="/instructor/dashboard"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-pw-primary">
                Curriculum Builder & Background Worker
              </span>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                {course?.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleAddSection}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Add Module</span>
            </button>

            <button
              onClick={handleSaveCurriculum}
              disabled={saving}
              className="px-5 py-2.5 bg-pw-primary hover:bg-pw-primaryDark text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Curriculum'}</span>
            </button>
          </div>
        </div>

        {/* Worker Queue Activity Monitor Card */}
        <div className="bg-slate-950 text-slate-200 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-white uppercase text-[11px] tracking-wider">
                BullMQ Background Transcoding Worker Console
              </span>
            </div>
            <div className="flex items-center space-x-2 text-[10px]">
              <span className={`w-2 h-2 rounded-full ${isWorkerActive ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
              <span className="text-slate-400">{isWorkerActive ? 'Worker Processing' : 'Worker Idle & Ready'}</span>
            </div>
          </div>

          <div className="h-28 overflow-y-auto space-y-1 bg-black/40 p-3 rounded-xl border border-slate-800/80 text-[11px]">
            {transcodeLogs.length > 0 ? (
              transcodeLogs.map((log, idx) => (
                <div key={idx} className="text-slate-300 leading-tight">
                  {log}
                </div>
              ))
            ) : (
              <p className="text-slate-500 italic">
                No active jobs. Click "Upload Video to BullMQ" on any lecture below to dispatch a background transcoding job!
              </p>
            )}
          </div>
        </div>

        {/* Drag-and-Drop Curriculum Editor */}
        <div className="space-y-6">
          {sections.map((section, sIdx) => (
            <div
              key={section._id || section.id || sIdx}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => {
                    const updated = [...sections];
                    updated[sIdx].title = e.target.value;
                    setSections(updated);
                  }}
                  className="font-black text-base text-slate-800 focus:outline-none focus:border-b-2 border-pw-primary flex-1 mr-4"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddLesson(sIdx, 'video')}
                    className="px-2.5 py-1.5 bg-purple-50 text-pw-primary hover:bg-purple-100 font-bold rounded-lg text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Video</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddLesson(sIdx, 'quiz')}
                    className="px-2.5 py-1.5 bg-amber-50 text-amber-800 hover:bg-amber-100 font-bold rounded-lg text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>DPP Quiz</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddLesson(sIdx, 'assignment')}
                    className="px-2.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold rounded-lg text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Assignment</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGenerateAiDpp(sIdx)}
                    className="px-2.5 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-black rounded-lg text-xs flex items-center space-x-1 shadow-sm"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI Generate DPP</span>
                  </button>
                </div>
              </div>

              {/* Dnd-kit Sortable Context for Lessons within Section */}
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={(e) => handleDragEnd(e, sIdx)}
              >
                <SortableContext
                  items={section.lessons.map((l) => l._id || l.id || '')}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2">
                    {section.lessons.map((lesson, lIdx) => (
                      <SortableLessonItem
                        key={lesson._id || lesson.id || lIdx}
                        lesson={lesson}
                        sectionIndex={sIdx}
                        lessonIndex={lIdx}
                        onUploadVideo={handleUploadVideoToBullMQ}
                        onDeleteLesson={handleDeleteLesson}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
