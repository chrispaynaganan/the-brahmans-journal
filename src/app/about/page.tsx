import type { Metadata } from "next";
import { AboutTabs } from "@/components/AboutTabs";
import { Reveal } from "@/components/Reveal";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "About Us" };

const intro = [
  "When The Brahmans’ Journal was born in 2014, it did not begin with grand offices or polished resources. It began with a humble table—bare, borrowed, and ordinary—where a handful of students gathered to exchange ideas, brainstorm stories, and imagine what a student publication for UB Lipa could be. There was no roadmap, no alumni network to guide us, and barely a budget to sustain us. We entered journalism with very little to nothing, but what we lacked in resources, we made up for in courage and persistence.",
  "Those early days were filled with challenges: figuring out how to publish our first issue, stretching meager funds, and learning the ropes with no one but ourselves to rely on. It was a humbling experience, one that reminded us that student journalism is built not on privilege, but on passion. And as our first issues circulated across the campus, we realized we had created something greater than a publication—we had created a voice for our fellow students.",
  "As the years passed, The Brahmans’ Journal evolved. New sections were born—News, Sports, Features, Opinion, Literary, Development Communication, and Graphics—each one broadening the ways we could tell stories. From simple black-and-white pages, we shifted to full-color layouts, and later embraced digital platforms to reach students even during the pandemic years. What started at a single table became a newsroom, then a legacy that future generations of Brahmans could inherit.",
];

const story = [
  "Guiding us throughout this journey has been our ever-loving adviser, Ma’am Mayling Ilagan-Capuno, who has stood with us since the very beginning. Her steady mentorship, patience, and belief in student journalism shaped the culture of the Journal. She reminded us that while skills can be taught, integrity and courage must be chosen daily. For more than a decade, she has been our compass.",
  "But the Journal’s story is not only written by its current staff. It is also the story of those who came before us—our alumni who continue to support and inspire. Figures like Atty. Jordan “Dan” Jalbuna, whose dedication to law and public service reflects the values of inquiry and advocacy we uphold, and Ma’am Abigail “Abby” Hernandez-Umali, whose work and mentorship remain an inspiration, stand as proof of the kind of leaders and professionals this publication helps shape. Along with them, countless other alumni, though no longer in the newsroom, continue to give their time, support, and encouragement to keep the Journal alive. Their presence reminds us that once you are part of The Brahmans’ Journal, you are part of a family that lasts well beyond your student years.",
  "Another defining tradition is Pandayan, our three-day skills-enhancing team building that has become the heart of our training. More than a workshop, Pandayan is where every batch forges camaraderie, hones skills, and discovers what it truly means to carry the Journal’s voice. It is here that new members understand they are part of something larger than themselves—a legacy that began in 2014 and continues to grow.",
  "Today, more than eleven years later, The Brahmans’ Journal stands proud as the voice of UB Lipa. It is no longer just the product of a few students around a table, but of generations of Brahmans who have written, edited, drawn, argued, laughed, and stayed awake long into the night for deadlines. From that humble beginning to where we are now, our journey has always been about one thing: giving students the platform to speak truth, ask questions, and tell stories that matter.",
  "And through it all, we remain true to our identity:",
];

/** Grey photo slots exactly as in the design — drop images in here when they're ready. */
function PhotoSlot({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`bg-placeholder ${className}`} />;
}

function AboutPanel() {
  return (
    <>
      <div className="mt-12 flex flex-col gap-10 md:mt-19.75 xl:flex-row xl:items-start">
        <Reveal className="flex flex-col gap-8.5 text-nav text-body xl:w-166 xl:pt-4.25">
          {intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120} className="xl:ml-auto xl:w-137.25">
          <PhotoSlot className="aspect-549/558 w-full" />
        </Reveal>
      </div>

      <div className="mt-16 flex flex-col-reverse gap-10 md:mt-22 xl:flex-row xl:items-start">
        <Reveal className="flex flex-col gap-7.75 xl:w-172">
          <PhotoSlot className="aspect-688/556 w-full" />
          <div className="flex gap-5.5">
            <PhotoSlot className="aspect-383/315 flex-383" />
            <PhotoSlot className="aspect-283/315 flex-283" />
          </div>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-8.5 text-nav text-body xl:ml-auto xl:w-137.25">
          {story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="-mt-0.75 text-headline italic text-body">Inquisitive Words. Empowered Voice.</p>
        </Reveal>
      </div>
    </>
  );
}

function ComingSoon({ what }: { what: string }) {
  return (
    <div className="mt-12 border-y border-rule py-20 text-center md:mt-19.75">
      <p className="font-script text-display text-maroon">{what}</p>
      <p className="mt-5 text-nav text-muted">This page is being prepared by the editorial board. Check back soon.</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Container className="pt-8 md:pt-11.75">
      <h1 className="sr-only">About The Brahmans’ Journal</h1>
      <AboutTabs
        panels={{
          about: <AboutPanel />,
          awards: <ComingSoon what="Awards" />,
          members: <ComingSoon what="Members" />,
        }}
      />
    </Container>
  );
}
