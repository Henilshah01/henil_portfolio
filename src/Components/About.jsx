import { ArrowUpRight, GraduationCap, MapPin, Trophy } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-page px-6 py-24 text-ink sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.22em] text-accent">
              01 / A little about me
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-.06em] text-ink sm:text-6xl">
              Curious by nature.
              <br />
              <span className="text-muted">Builder by choice.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-muted">
              I enjoy taking ideas from an early sketch to a useful product. The
              details matter to me: clear interfaces, thoughtful interactions,
              and solid engineering under the surface.
            </p>
            <div className="mt-8 flex items-center gap-2 text-xs text-muted">
              <MapPin size={14} className="text-accent" /> Ahmedabad, Gujarat,
              India
            </div>
          </div>
          <div className="space-y-4">
            <Card className="rounded-3xl border-theme bg-panel shadow-sm">
              <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-tint text-accent">
                    <GraduationCap size={22} />
                  </span>
                  <div>
                    <p className="font-bold text-ink">
                      Bachelor of Computer Applications
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Silver Oak University · 2023—2026
                    </p>
                    <p className="mt-2 text-xs text-muted">CGPA 8.53</p>
                  </div>
                </div>
                <Badge className="w-fit border-accent/20 bg-accent-tint text-accent">
                  Education
                </Badge>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-theme bg-panel shadow-sm">
              <CardContent className="flex items-center gap-4 p-5 sm:p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent-tint text-accent">
                  <Trophy size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-ink">
                    BrahmaCode 2025 · First place
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Built Interview.AI with my hackathon team at SKIPS
                    University.
                  </p>
                </div>
                <a
                  href="#experience"
                  className="text-muted transition hover:text-accent"
                  aria-label="See award details"
                >
                  <ArrowUpRight size={17} />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="mt-16 grid gap-3 sm:grid-cols-3">
          {[
            [
              "01",
              "Full-stack thinking",
              "From responsive interfaces to backend workflows.",
            ],
            [
              "02",
              "Mobile experiences",
              "React Native and Expo across device sizes.",
            ],
            [
              "03",
              "Collaborative building",
              "Teamwork, leadership, and learning by shipping.",
            ],
          ].map(([number, title, copy]) => (
            <div
              key={number}
              className="flex items-start gap-4 border-t border-theme py-5"
            >
              <span className="font-mono text-sm text-accent">{number} /</span>
              <div>
                <p className="text-lg font-bold text-ink sm:text-xl">{title}</p>
                <p className="mt-1.5 text-base text-muted">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
