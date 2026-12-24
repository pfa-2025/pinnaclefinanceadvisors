import { buildMetadata } from "@/lib/metadata";
import { getPublicTestimonials } from "@/lib/public-content";

import { SectionHeading } from "@/components/shared/section-heading";
import { PageHero } from "@/components/website/page-hero";
import { TestimonialCard } from "@/components/website/testimonial-card";
import { TestimonialForm } from "@/components/website/testimonial-form";

export function generateMetadata() {
  return buildMetadata(
    "Feedback",
    "Share your experience working with Pinnacle Finance Advisors and read what our clients have to say.",
    { path: "/feedback" },
  );
}

export default async function FeedbackPage() {
  const testimonials = await getPublicTestimonials();

  return (
    <>
      <PageHero
        eyebrow="FEEDBACK"
        title="Tell us how working with Pinnacle felt."
        description="Your feedback helps us keep improving. Submissions are reviewed by our team before they appear on our website."
      />
      <section className="section-space px-4 sm:px-6 lg:px-10">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="SHARE YOUR EXPERIENCE"
            title="We'd love to hear from you."
            description="Tell us what stood out, what we can do better, and how we can serve you more thoughtfully."
          />
          <TestimonialForm />
        </div>
        {testimonials.length > 0 ? (
          <div className="container-shell mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        ) : null}
      </section>
    </>
  );
}
