import React from 'react';
import { PlayCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function CourseSyllabus({ syllabus }) {
  const modules = syllabus || [];

  return (
    <>
      <h3 className="text-3xl font-extrabold text-foreground mb-8 inline-block border-b-4 border-primary pb-2 rounded-sm">Modules</h3>
      <Accordion type="single" collapsible className="w-full space-y-4 bg-muted/20 p-2 rounded-2xl border border-border">
        {modules.map((weekData, idx) => {
          const topicNumber = weekData.week || weekData.order || (idx + 1);
          const topics = weekData.subtopics || weekData.topics || [];
          
          return (
            <AccordionItem
              key={topicNumber}
              value={`topic-${topicNumber}`}
              className="bg-card border border-border rounded-xl px-4 shadow-sm"
            >
              <AccordionTrigger className="text-left py-5 px-2 hover:no-underline">
                <div>
                  <span className="text-primary font-bold text-sm uppercase tracking-wider block mb-1">Topic {topicNumber}</span>
                  <span className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">{weekData.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6 px-2">
                <p className="text-muted-foreground mb-4">In this module, you will explore foundational concepts and engage with hands-on labs.</p>
                <ul className="space-y-4">
                  {topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-3 bg-muted/40 p-3 rounded-lg border border-border/50">
                      <PlayCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground text-base tracking-wide font-medium">{topic}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </>
  );
}
