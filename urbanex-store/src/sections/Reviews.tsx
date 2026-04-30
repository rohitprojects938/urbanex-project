import ReviewCard from "@/components/ReviewCard";
import SectionIntro from "@/components/SectionIntro";
import { testimonials } from "@/data/products";

export default function Reviews() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionIntro
          eyebrow="Customer Reviews"
          title="Trusted by collectors who expect more from every detail."
          description="A premium experience is defined by finish, feel, and confidence after delivery. These are the details our clients mention most."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <ReviewCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
