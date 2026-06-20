import { ShoppingCart, FileText, Code, Home } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const StudentProjectDetailSidebar = ({ project }) => {
  const finalPrice = project.discountedPrice < project.basePrice ? project.discountedPrice : project.basePrice;
  const hasDiscount = project.discountedPrice < project.basePrice;

  return (
    <div className="space-y-6">
      <div className="sticky top-32">
        <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm mb-6" aria-label="Project pricing">
          <h2 className="text-xl font-bold text-foreground mb-6">Pricing</h2>
          <div className="flex items-baseline gap-2 mb-2">
            {hasDiscount && <span className="text-lg font-bold text-muted-foreground line-through">₹{project.basePrice}</span>}
            <span className="text-4xl font-black text-foreground">{finalPrice === 0 ? 'Free' : `₹${finalPrice}`}</span>
          </div>
          {hasDiscount && <Badge className="bg-emerald-500/10 text-emerald-600 mb-4">You save: ₹{project.basePrice - project.discountedPrice}</Badge>}
          {project.documentPrice > 0 && (
            <div className="mb-6 pt-4 border-t border-border">
              <p className="text-sm font-bold text-muted-foreground mb-2">Add Project Documents: <span className="text-emerald-600 font-black text-lg">+₹{project.documentPrice}</span></p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground"><FileText size={16} aria-hidden="true" /><span>Includes full project documentation</span></div>
            </div>
          )}
          <button className="w-full bg-[#39687a] hover:bg-[#39687a]/90 text-white text-base font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl transition-all active:scale-95 dark:bg-white dark:hover:bg-gray-100 dark:text-black">
            <ShoppingCart size={22} aria-hidden="true" /> Buy Now
          </button>
          <p className="text-xs text-center text-muted-foreground mt-3">Instant delivery after payment</p>
        </div>

        <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm" aria-label="Project quick info">
          <h2 className="text-xl font-bold text-foreground mb-6">Quick Info</h2>
          <dl className="space-y-4">
            <div className="flex items-start gap-3"><Home size={20} className="text-[#39687a] shrink-0 mt-0.5" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Category</dt><dd className="text-sm font-semibold text-foreground">{project.category}</dd></div></div>
            <div className="flex items-start gap-3"><FileText size={20} className="text-[#39687a] shrink-0 mt-0.5" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Subcategory</dt><dd className="text-sm font-semibold text-foreground">{project.subcategory}</dd></div></div>
            {project.domain && <div className="flex items-start gap-3"><Code size={20} className="text-[#39687a] shrink-0 mt-0.5" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Domain</dt><dd className="text-sm font-semibold text-foreground">{project.domain}</dd></div></div>}
            {project.documentPath && <div className="flex items-start gap-3"><FileText size={20} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" /><div><dt className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Documents</dt><dd className="text-sm font-semibold text-emerald-600">Available</dd></div></div>}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default StudentProjectDetailSidebar;
