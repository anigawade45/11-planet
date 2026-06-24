import { Badge } from '@/components/ui/badge';
import { getCategoryColor } from '../utils/getCategoryColor';

const StudentProjectDetailHero = ({ project }) => (
  <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl group">
    <img
      src={project.posterPath}
      alt={project.name}
      width={1200}
      height={500}
      loading="eager"
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"; }}
    />
    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" aria-hidden="true" />
    <div className="absolute bottom-0 left-0 w-full p-6 sm:p-10">
      <div className="flex flex-wrap gap-3 mb-4">
        <Badge className={getCategoryColor(project.category)}>{project.category}</Badge>
        <Badge variant="outline" className="bg-white/20 text-white border-white/30 backdrop-blur-md">{project.subcategory}</Badge>
        {project.domain && <Badge variant="outline" className="bg-white/20 text-white border-white/30 backdrop-blur-md">{project.domain}</Badge>}
      </div>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">{project.name}</h1>
      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span key={i} className="text-white/90 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/20">{tag}</span>
          ))}
        </div>
      )}
    </div>
  </div>
);

export default StudentProjectDetailHero;
