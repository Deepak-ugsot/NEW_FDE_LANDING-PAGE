import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import WhyFde from "@/components/WhyFde";
import FreeCourse from "@/components/FreeCourse";
import Perks from "@/components/Perks";
import Certificate from "@/components/Certificate";
import Curriculum from "@/components/Curriculum";
import Disciplines from "@/components/Disciplines";
import WhoIsFde from "@/components/WhoIsFde";
import Mentor from "@/components/Mentor";
import Faq from "@/components/Faq";
import Updates from "@/components/Updates";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/site";

// Structured data for search engines: the course, its provider and instructor.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${site.org.url}/#organization`,
      name: site.org.name,
      url: site.org.url,
      logo: `${site.url}${site.org.logo}`,
      sameAs: site.org.sameAs,
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#mentor`,
      name: site.mentor.name,
      jobTitle: site.mentor.role,
      sameAs: [site.mentor.linkedin],
      worksFor: { "@id": `${site.org.url}/#organization` },
    },
    {
      "@type": "Course",
      "@id": `${site.url}/#course`,
      name: site.name,
      description: site.description,
      url: `${site.url}/`,
      inLanguage: "en",
      provider: { "@id": `${site.org.url}/#organization` },
      instructor: { "@id": `${site.url}/#mentor` },
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        category: "Paid",
        price: 99,
        priceCurrency: "INR",
        description: "Full platform access for 3 months (incl. of GST)",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Online",
        courseWorkload: "P3M",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <WhyFde />
        <FreeCourse />
        <Perks />
        <Certificate />
        <Projects />
        <Curriculum />
        <Disciplines />
        <WhoIsFde />
        <Mentor />
        <Reviews />
        <Updates />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
