import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Github,
  Globe,
  LayoutGrid,
  ListFilter,
  Lock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  Project,
  additionalMainProjects,
  allCuratedProjects,
  secondaryProjects,
  topFourProjects,
} from "../data/projects";
import { gsap } from "../lib/motion";
import { Magnetic } from "./Magnetic";

type CategoryFilter = "all" | "website" | "web3" | "other";
type ViewMode = "spotlight" | "matrix";

const marqueeBrands = [
  "DABZ Global",
  "Blindy Choice",
  "Souledia",
  "Affordable One Stop Cars",
  "Arrisitao App",
  "EasyOwn",
  "Export Trade Africa",
  "Sahn Plumbing",
  "365 Fashion for Africa",
  "Drip Community",
  "VIBRANIUM",
  "SHERLOCK",
  "LockIn",
  "AnyPay",
  "UpNext",
  "Grind",
  "Hamdan Integrated Services",
  "Goodman & Goldsmith",
  "Vibe District",
  "TOBI",
];

function projectMonogram(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => !["&", "by", "for", "the"].includes(word.toLowerCase()))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function ProjectCard({ project, index, onDetails }: { project: Project; index: number; onDetails: () => void }) {
  const reduceMotion = useReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 20, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 20, mass: 0.4 });
  const href = project.liveUrl || project.githubUrl;

  return (
    <motion.article
      className="project-card"
      style={reduceMotion ? undefined : { rotateX, rotateY }}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        rawRotateX.set((0.5 - y) * 5);
        rawRotateY.set((x - 0.5) * 6);
        event.currentTarget.style.setProperty("--card-x", `${x * 100}%`);
        event.currentTarget.style.setProperty("--card-y", `${y * 100}%`);
      }}
      onPointerLeave={() => {
        rawRotateX.set(0);
        rawRotateY.set(0);
      }}
      data-cursor
    >
      <div className="project-card-top">
        <span className="section-label !mb-0">{project.category}</span>
        <span className="project-index">{String(index + 1).padStart(2, "0")} / 04</span>
      </div>

      <div className="project-visual" aria-hidden="true">
        <span className="project-monogram">{projectMonogram(project.name)}</span>
      </div>

      <h3 className="card-title">
        <button type="button" className="text-left transition-opacity hover:opacity-70" onClick={onDetails}>
          {project.name}
        </button>
      </h3>
      <p className="project-description">{project.desc}</p>

      <div className="flex flex-wrap gap-2">
        {project.tags.slice(0, 4).map((tag) => (
          <span className="tag" key={tag}>{tag}</span>
        ))}
        {project.tags.length > 4 && <span className="tag">+{project.tags.length - 4}</span>}
      </div>

      <div className="project-card-footer">
        <button type="button" className="button-small" onClick={onDetails}>
          Specs &amp; Details
          <ChevronRight size={13} />
        </button>
        <div className="project-links">
          {project.githubUrl && (
            <a className="icon-button" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub repo for ${project.name}`}>
              <Github size={15} />
            </a>
          )}
          {href && !project.isPrivate && (
            <a className="icon-button" href={href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name}`}>
              {project.liveUrl ? <ArrowUpRight size={15} /> : <ExternalLink size={15} />}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, scale: 0.96, y: 20, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 0.97, y: 12, filter: "blur(5px)" }}
        transition={{ duration: 0.3, ease: [0.2, 0.75, 0.2, 1] }}
      >
        <button ref={closeRef} type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close project details">
          <X size={16} />
        </button>

        <span className="section-label">{project.category}</span>
        <h2 id="project-modal-title" className="card-title">{project.name}</h2>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.liveUrl && <span className="status-label">Live production</span>}
          {project.isPrivate && <span className="status-label">Client work</span>}
          {project.githubUrl && <span className="status-label">Public repository</span>}
        </div>

        <div className="modal-section">
          <h3>System architecture &amp; delivery</h3>
          <p>{project.desc}</p>
        </div>

        {project.chains && project.chains.length > 0 && (
          <div className="modal-section">
            <h3>Supported chains &amp; networks</h3>
            <div className="modal-tags">
              {project.chains.map((chain) => <span className="tag" key={chain}>{chain}</span>)}
            </div>
          </div>
        )}

        <div className="modal-section">
          <h3>Core technologies &amp; tooling</h3>
          <div className="modal-tags">
            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
        </div>

        <div className="modal-actions">
          <div className="modal-action-group">
            {project.liveUrl && (
              <a className="button-primary button-small" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Open Live Project
                <ExternalLink size={13} />
              </a>
            )}
            {project.githubUrl && (
              <a className="button-ghost button-small" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github size={13} />
                View Repository
              </a>
            )}
          </div>
          <a
            className="text-xs text-[var(--text-secondary)] underline decoration-[var(--rim-soft)] underline-offset-4 hover:text-[var(--text-primary)]"
            href={`mailto:goodnessiyamah1@gmail.com?subject=Inquiry%20regarding%20${encodeURIComponent(project.name)}`}
          >
            Request Architecture Deep Dive
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("spotlight");
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const itemsPerPage = 4;
  const closeProject = useCallback(() => setSelectedProject(null), []);

  const additionalPool = useMemo(() => [...additionalMainProjects, ...secondaryProjects], []);

  const filteredAdditional = useMemo(() => {
    let list = additionalPool;
    if (activeCategory === "website") list = list.filter((project) => project.section === "website");
    if (activeCategory === "web3") list = list.filter((project) => project.section === "web3");
    if (activeCategory === "other") list = list.filter((project) => project.section === "other");

    const query = searchQuery.toLowerCase().trim();
    if (!query) return list;

    return list.filter((project) =>
      [project.name, project.category, project.desc, ...project.tags, ...(project.chains ?? [])]
        .some((value) => value.toLowerCase().includes(query)),
    );
  }, [additionalPool, activeCategory, searchQuery]);

  useEffect(() => setCurrentPage(0), [activeCategory, searchQuery]);

  const totalPages = Math.ceil(filteredAdditional.length / itemsPerPage);
  const paginatedAdditional = filteredAdditional.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  useEffect(() => {
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!track || !progress) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    const updateProgress = () => {
      if (!mobile.matches) return;
      const distance = track.scrollWidth - track.clientWidth;
      const ratio = distance > 0 ? track.scrollLeft / distance : 1;
      progress.style.transform = `scaleX(${ratio})`;
    };

    track.addEventListener("scroll", updateProgress, { passive: true });
    mobile.addEventListener("change", updateProgress);
    updateProgress();

    return () => {
      track.removeEventListener("scroll", updateProgress);
      mobile.removeEventListener("change", updateProgress);
    };
  }, []);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!scene || !track || !progress) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: "top 12%",
          end: () => `+=${distance() + window.innerHeight * 0.3}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(track, { x: () => -distance(), ease: "none" }, 0)
        .to(progress, { scaleX: 1, ease: "none" }, 0);
    });

    return () => media.revert();
  }, []);

  const filters: { id: CategoryFilter; label: string; count: number }[] = [
    { id: "all", label: "All Builds", count: additionalPool.length },
    { id: "website", label: "Websites & Brands", count: additionalPool.filter((project) => project.section === "website").length },
    { id: "web3", label: "Web3 Protocols", count: additionalPool.filter((project) => project.section === "web3").length },
    { id: "other", label: "AI & Mobile Apps", count: additionalPool.filter((project) => project.section === "other").length },
  ];

  return (
    <section id="projects" className="section-pad" aria-labelledby="work-title">
      <div className="section-shell">
        <div className="work-header">
          <div>
            <span className="section-label">Selected projects</span>
            <h2 id="work-title" className="section-title">
              Selected build experience.
            </h2>
          </div>
          <Magnetic>
            <a className="button-ghost" href="mailto:goodnessiyamah1@gmail.com?subject=Project%20Details%20Request">
              Request Project Details
              <ArrowUpRight size={15} />
            </a>
          </Magnetic>
        </div>

        <div ref={sceneRef} className="work-scene" style={{ perspective: 1400 }}>
          <div ref={trackRef} className="work-track">
            {topFourProjects.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} onDetails={() => setSelectedProject(project)} />
            ))}
          </div>
          <div className="work-progress" aria-hidden="true">
            <span ref={progressRef} />
          </div>
        </div>

        <div className="catalog">
          <div className="marquee">
            <div className="marquee-track">
              {[...marqueeBrands, ...marqueeBrands].map((brand, index) => (
                <button
                  type="button"
                  className="marquee-item"
                  key={`${brand}-${index}`}
                  onClick={() => {
                    const found = allCuratedProjects.find((project) => project.name.toLowerCase() === brand.toLowerCase());
                    if (found) {
                      setSelectedProject(found);
                      if (additionalPool.some((project) => project.name === found.name)) setSearchQuery(brand);
                    }
                  }}
                >
                  <Sparkles size={11} />
                  {brand}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="section-label">Extended catalog</span>
              <h3 className="card-title max-w-3xl">More client storefronts &amp; full-stack systems.</h3>
              <p className="body-copy mt-4 max-w-2xl text-[15px]">
                Explore additional commercial e-commerce websites, emergency services, trade portals, and multi-agent AI tools.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="button-small"><Globe size={14} />{additionalPool.filter((project) => project.section === "website").length} Client Sites</span>
              <span className="button-small"><Cpu size={14} />{additionalPool.filter((project) => project.section !== "website").length} Web3 &amp; AI</span>
            </div>
          </div>

          <div className="liquid-glass catalog-toolbar">
            <div className="catalog-filters" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  type="button"
                  className="filter-button"
                  key={filter.id}
                  aria-pressed={activeCategory === filter.id}
                  onClick={() => setActiveCategory(filter.id)}
                >
                  {filter.label} ({filter.count})
                </button>
              ))}
            </div>
            <div className="catalog-tools">
              <div className="search-field">
                <Search size={14} />
                <input
                  type="search"
                  className="field"
                  placeholder="Filter by brand, stack..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  aria-label="Search projects"
                />
                {searchQuery && (
                  <button type="button" onClick={() => setSearchQuery("")} aria-label="Clear search">
                    <X size={13} />
                  </button>
                )}
              </div>
              <div className="view-toggle" aria-label="Project view">
                <button type="button" className="view-button" aria-pressed={viewMode === "spotlight"} onClick={() => setViewMode("spotlight")} title="Card view" aria-label="Card view">
                  <LayoutGrid size={15} />
                </button>
                <button type="button" className="view-button" aria-pressed={viewMode === "matrix"} onClick={() => setViewMode("matrix")} title="Directory view" aria-label="Directory view">
                  <ListFilter size={15} />
                </button>
              </div>
            </div>
          </div>

          {viewMode === "spotlight" ? (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory}-${currentPage}-${searchQuery}`}
                  initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.32 }}
                  className="catalog-grid"
                >
                  {paginatedAdditional.length === 0 ? (
                    <div className="catalog-empty">
                      <p className="text-sm">No matching projects found for &quot;{searchQuery}&quot;.</p>
                      <button type="button" className="button-small mt-5" onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}>
                        Clear search filters
                      </button>
                    </div>
                  ) : paginatedAdditional.map((project) => (
                    <article className="catalog-card" key={project.name}>
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="section-label !mb-0">{project.category}</span>
                          {project.isPrivate ? (
                            <span className="status-label"><Lock size={11} /> Private</span>
                          ) : project.liveUrl ? (
                            <span className="status-label">Live site</span>
                          ) : project.githubUrl ? (
                            <span className="status-label"><Github size={11} /> Public repo</span>
                          ) : null}
                        </div>
                        <h4 className="card-title">
                          <button type="button" className="text-left hover:opacity-70" onClick={() => setSelectedProject(project)}>{project.name}</button>
                        </h4>
                        <p>{project.desc}</p>
                      </div>
                      <div>
                        <div className="mb-5 flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                          {project.tags.length > 4 && <span className="tag">+{project.tags.length - 4}</span>}
                        </div>
                        <div className="catalog-card-footer">
                          <button type="button" className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]" onClick={() => setSelectedProject(project)}>
                            Specs &amp; Details
                          </button>
                          <div className="flex gap-2">
                            {project.githubUrl && (
                              <a className="icon-button !h-8 !w-8" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub repo for ${project.name}`}>
                                <Github size={13} />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a className="button-small !min-h-8" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`}>
                                Visit Site <ArrowUpRight size={12} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>

              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rim-faint)] pt-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                    Showing {currentPage * itemsPerPage + 1}–{Math.min((currentPage + 1) * itemsPerPage, filteredAdditional.length)} of {filteredAdditional.length} projects
                  </span>
                  <div className="flex items-center gap-2">
                    <button type="button" className="icon-button !h-8 !w-8" onClick={() => setCurrentPage((page) => page - 1)} disabled={currentPage === 0} aria-label="Previous page">
                      <ChevronLeft size={14} />
                    </button>
                    {Array.from({ length: totalPages }).map((_, index) => (
                      <button
                        type="button"
                        key={index}
                        className={`h-1.5 rounded-full transition-all ${currentPage === index ? "w-6 bg-[var(--text-primary)]" : "w-1.5 bg-[var(--rim-soft)]"}`}
                        onClick={() => setCurrentPage(index)}
                        aria-label={`Go to page ${index + 1}`}
                        aria-current={currentPage === index ? "true" : undefined}
                      />
                    ))}
                    <button type="button" className="icon-button !h-8 !w-8" onClick={() => setCurrentPage((page) => page + 1)} disabled={currentPage >= totalPages - 1} aria-label="Next page">
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="catalog-matrix">
              <div className="matrix-header">
                <span>#</span><span>Project / Domain</span><span>Architecture &amp; Tech Stack</span><span className="text-right">Actions</span>
              </div>
              {filteredAdditional.map((project, index) => (
                <div className="matrix-row" key={project.name}>
                  <span className="font-mono text-[10px] text-[var(--text-dim)]">{String(index + 5).padStart(2, "0")}</span>
                  <button type="button" className="text-left" onClick={() => setSelectedProject(project)}>
                    <span className="block font-display text-sm font-semibold">{project.name}</span>
                    <span className="mt-1 block font-mono text-[9px] text-[var(--text-dim)]">{project.category}</span>
                  </button>
                  <div className="matrix-stack">
                    <p className="mb-2 line-clamp-1 text-xs text-[var(--text-secondary)]">{project.desc}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag) => <span className="tag !min-h-6 !px-2 !text-[9px]" key={tag}>{tag}</span>)}
                    </div>
                  </div>
                  <div className="matrix-actions">
                    {project.githubUrl && (
                      <a className="icon-button !h-8 !w-8" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub repo for ${project.name}`}>
                        <Github size={13} />
                      </a>
                    )}
                    {project.liveUrl ? (
                      <a className="button-small !min-h-8" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live <ArrowUpRight size={12} /></a>
                    ) : project.isPrivate ? (
                      <span className="status-label"><Lock size={11} /> Client</span>
                    ) : null}
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-[var(--rim-faint)] px-5 py-3 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--text-dim)]">
                <span>Showing {filteredAdditional.length} additional systems</span>
                <span>Verified deployments</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={closeProject} />}
      </AnimatePresence>
    </section>
  );
}
