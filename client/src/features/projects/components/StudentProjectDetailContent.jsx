import { BookOpen, Youtube } from 'lucide-react';
import { getEmbedUrl } from '../utils/getEmbedUrl';

const StudentProjectDetailContent = ({ project }) => (
  <div className="lg:col-span-2 space-y-8">
    <section className="bg-card border border-border rounded-3xl p-6 sm:p-8" aria-labelledby="project-details-heading">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen size={24} className="text-[#39687a]" aria-hidden="true" />
        <h2 id="project-details-heading" className="text-2xl font-bold text-foreground">Project Details</h2>
      </div>
      <p className="text-base leading-relaxed whitespace-pre-wrap text-muted-foreground">{project.details}</p>
    </section>

    <section className="bg-card border border-border rounded-3xl p-6 sm:p-8" aria-labelledby="video-demo-heading">
      <h2 id="video-demo-heading" className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
        <Youtube size={24} className="text-red-500" aria-hidden="true" /> Video Demonstration
      </h2>
      {project.videoDemoLink ? (
        <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-black">
          <iframe
            src={getEmbedUrl(project.videoDemoLink)}
            title={`${project.name} — Video Demo`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      ) : (
        <div className="aspect-video rounded-2xl border-2 border-dashed border-border flex flex-col justify-center items-center p-8 bg-muted/10 text-center">
          <Youtube size={48} className="text-muted-foreground/30 mb-3" aria-hidden="true" />
          <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Video demonstration is not provided for this project</span>
        </div>
      )}
    </section>
  </div>
);

export default StudentProjectDetailContent;
