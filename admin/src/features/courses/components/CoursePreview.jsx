import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, BookOpen, Clock, Tag, User, Edit } from 'lucide-react';
import StatusBadge from '@/components/shared/StatusBadge';

const CoursePreview = ({ open, onClose, course, onEdit }) => {
  if (!course) return null;

  const [expandedTopics, setExpandedTopics] = useState({});

  const toggleTopic = (index) => {
    setExpandedTopics(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-4xl border border-border rounded-xl bg-background text-slate-900 dark:text-slate-50 overflow-y-auto max-h-[90vh]">
        <DialogHeader className="mb-4">
          <div className="flex justify-between items-start">
            <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Course Preview
            </DialogTitle>
            <Button variant="outline" size="sm" onClick={() => { onClose(); onEdit(course); }} className="gap-2 font-semibold">
              <Edit className="w-4 h-4" /> Edit Course
            </Button>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Poster & Quick Info */}
          <div className="md:col-span-1 space-y-6">
            <div className="rounded-xl overflow-hidden border border-border bg-muted/20">
              <img 
                src={course.posterUrl || "https://via.placeholder.com/400x300"} 
                alt={course.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-4 space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-none">{course.domain}</Badge>
                  <Badge variant="outline" className="border-border">{course.level}</Badge>
                  <StatusBadge status={course.status || 'Draft'} />
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Tag className="w-4 h-4" />
                    <div className="flex flex-col">
                      <span className="font-semibold text-foreground">{course.basePrice == 0 ? 'Free' : `₹${course.discountedPrice}`}</span>
                      {course.basePrice > 0 && course.discountedPrice !== course.basePrice && (
                        <span className="text-xs line-through text-muted-foreground">₹{course.basePrice}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium text-foreground">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="w-4 h-4" />
                    <span className="font-medium text-foreground">{course.enrolled || 0} Enrolled</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-4">
              <h4 className="font-bold text-sm mb-3 uppercase tracking-wider text-muted-foreground">Instructor</h4>
              <div className="flex items-center gap-3">
                {course.instructor?.photoUrl ? (
                  <img src={course.instructor.photoUrl} alt={course.instructor.name} className="w-12 h-12 rounded-full object-cover border-2 border-background shadow-sm" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                    {course.instructor?.name?.charAt(0) || 'I'}
                  </div>
                )}
                <div>
                  <p className="font-bold text-sm">{course.instructor?.name || 'Not Set'}</p>
                  <p className="text-xs text-muted-foreground">{course.instructor?.title}</p>
                </div>
              </div>
              {course.instructor?.bio && (
                <p className="text-xs text-muted-foreground mt-3 line-clamp-3 leading-relaxed">{course.instructor.bio}</p>
              )}
            </div>
          </div>

          {/* Right Column - Details & Syllabus */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-3xl font-black mb-4 leading-tight">{course.title}</h2>
              
              {course.objectives && course.objectives.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-primary" /> Course Objectives
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {course.objectives.map((obj, i) => (
                      <div key={i} className="flex items-start gap-2 bg-primary/5 border border-primary/20 p-2.5 rounded-lg text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground bg-muted/10 p-4 rounded-xl border border-border/50 mb-6">
                <p className="whitespace-pre-wrap break-words">{course.description}</p>
              </div>
            </div>

            {course.learnings && course.learnings.length > 0 && (
              <div>
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" /> What you'll learn
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {course.learnings.map((learning, i) => (
                    <div key={i} className="flex items-start gap-2 bg-background border border-border/50 p-2.5 rounded-lg text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span className="text-slate-700 dark:text-slate-300">{learning}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold mb-3">Course Syllabus ({course.syllabus?.length || 0} Topics)</h3>
              <div className="space-y-2">
                {course.syllabus?.map((topic, index) => (
                  <div key={index} className="border border-border rounded-xl bg-card overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors text-left"
                      onClick={() => toggleTopic(index)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                          T{topic.order || topic.week || index + 1}
                        </div>
                        <span className="font-semibold text-base">{topic.title || `Topic ${index + 1}`}</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <span className="text-xs font-medium bg-muted px-2 py-1 rounded-md">{topic.subtopics?.length || 0} subtopics</span>
                        {expandedTopics[index] ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </button>
                    
                    {expandedTopics[index] && (
                      <div className="p-4 pt-0 bg-muted/10 border-t border-border/50">
                        <ul className="space-y-2 mt-3">
                          {topic.subtopics?.map((subtopic, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-sm text-muted-foreground pl-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 shrink-0" />
                              {subtopic}
                            </li>
                          ))}
                          {(!topic.subtopics || topic.subtopics.length === 0) && (
                            <li className="text-sm text-muted-foreground italic">No subtopics defined.</li>
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CoursePreview;
