import { Star } from "lucide-react";

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card unified-card shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,224,255,0.1)] hover:scale-[1.03] cursor-grab active:cursor-grabbing">
      <div className="flex flex-col h-full justify-between">
        {/* Top Section: Stars & Quote */}
        <div>
          <div className="testimonial-stars mb-4" role="img" aria-label={`${testimonial.stars} out of 5 stars`}>
            {[...Array(testimonial.stars)].map((_, i) => (
              <Star key={i} size={20} fill="currentColor" stroke="none" aria-hidden="true" />
            ))}
          </div>
          <p className="testimonial-quote">
            "{testimonial.quote}"
          </p>
        </div>

        {/* Bottom Section: Name only */}
        <div className="mt-6 pt-4 border-t border-border/20">
          <h4 className="testimonial-name">{testimonial.name}</h4>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
