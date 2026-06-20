import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { iconMap } from "./ServiceDetailPageLayout";

export default function RelatedServices({ service, relatedServices }) {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
      <div className="mb-12">
        <h2 className="text-2xl md:text-4xl font-black tracking-tight">
          Related Services
        </h2>
        <p className="text-muted-foreground">Other solutions we offer in the {service.category} domain.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedServices.map((related) => {
          const RelatedIcon = iconMap[related.id] || Sparkles;
          return (
            <div
              key={related.id}
              className="group relative bg-card dark:bg-dsb-2/40 border border-border/30 rounded-2xl p-6 transition-all duration-300 hover:border-primary hover:shadow-lg flex flex-col justify-between min-h-[200px]"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <RelatedIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {related.title}
                </h3>
                <p className="text-xs text-foreground/70 dark:text-muted-foreground line-clamp-2 leading-relaxed">
                  {related.tagline}
                </p>
              </div>

              <Link
                to={related.path}
                onClick={() => window.scrollTo(0, 0)}
                className="mt-6 flex items-center gap-1.5 text-sm font-black uppercase text-primary hover:text-primary/80 transition-colors"
              >
                View Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
