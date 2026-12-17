import {
  Award,
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

const roles = [
  {
    company: "Learnsy Academy",
    role: "Full Stack Developer Intern",
    date: "22 Aug 2025 — 22 Oct 2025",
    location: "Remote",
    copy: "Worked as a full stack developer intern, building practical experience across web application development.",
  },
  {
    company: "Sahana System Limited",
    role: "Java & ERP Data Management Intern",
    date: "17 Jun 2024 — 1 Aug 2024",
    location: "Internship",
    copy: "Gained hands-on exposure to Java and data management workflows in an ERP environment.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-page px-6 py-24 text-ink sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mono text-[10px] uppercase tracking-[.22em] text-accent">
            04 / Experience & recognition
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-.06em] text-ink sm:text-6xl">
            Progress through practice<span className="text-accent">.</span>
          </h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <BriefcaseBusiness size={17} className="text-accent" />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                Internship experience
              </h3>
            </div>
            <div className="relative space-y-4 before:absolute before:bottom-8 before:left-[1.1rem] before:top-8 before:w-px before:bg-line">
              {roles.map((role) => (
                <Card
                  key={role.company}
                  className="relative ml-5 rounded-2xl border-theme bg-panel shadow-none"
                >
                  <span className="absolute -left-[1.62rem] top-7 z-10 size-3 rounded-full border-[3px] border-page bg-accent" />
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge className="border-theme bg-panel-muted text-muted">
                        {role.location}
                      </Badge>
                      <span className="mono flex items-center gap-1.5 text-[9px] text-muted">
                        <CalendarDays size={12} />
                        {role.date}
                      </span>
                    </div>
                    <h4 className="mt-4 text-lg font-extrabold">{role.role}</h4>
                    <p className="mt-1 text-sm font-semibold text-accent">
                      {role.company}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {role.copy}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-5 flex items-center gap-3">
              <Award size={17} className="text-accent" />
              <h3 className="text-sm font-bold uppercase tracking-wider">
                Awards & certifications
              </h3>
            </div>
            <Card className="overflow-hidden rounded-2xl border-theme bg-panel shadow-none">
              <CardContent className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                    <Award size={19} />
                  </span>
                  <div>
                    <Badge className="border-accent/20 bg-accent-tint text-accent">
                      1st place · ₹50,000 prize
                    </Badge>
                    <h4 className="mt-3 text-lg font-extrabold">
                      BrahmaCode 2025
                    </h4>
                    <p className="mt-1 text-xs text-muted">
                      SKIPS University · Santej, Ahmedabad
                    </p>
                    <p className="mt-4 text-sm leading-6 text-muted">
                      Our Silver Oak College of Computer Application BCA team
                      built an AI-powered interview and hiring platform in a
                      36-hour hackathon. It combined real-time analysis,
                      automated assessments, and an integrated code editor.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-theme pt-4">
                  <a
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition hover:text-ink"
                    href="https://www.google.com/ai?q=Brahma+Code+hackathon+Winner+SKIPS+University+2025"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    See Google AI overview
                  </a>
                  <a
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-ink"
                    href="https://www.linkedin.com/posts/henilshah20_hackathon-brahmacode2025-hackathonwinner-activity-7298273298558181377-DKpY"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={13} /> Read LinkedIn post
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
