import company from '../config/company.json';
import { InstagramIcon } from './InstagramIcon';
import { SiteImage } from './SiteImage';

export function ProjectsGallery() {
  return (
    <section id="projetos" className="bg-limestone-alt border-y border-rule py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight text-balance">
              Projetos e instalações na região
            </h2>
            <p className="text-base text-ink-muted mt-2.5 leading-relaxed text-pretty">
              Exemplos ilustrativos de aplicação — acompanhe obras e bastidores reais no {company.instagram.handle}.
            </p>
          </div>

          <a
            href={company.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-md border border-petrol-900 text-petrol-900 hover:bg-petrol-900 hover:text-white font-semibold text-sm transition-colors self-start md:self-auto shrink-0"
          >
            <InstagramIcon className="w-4 h-4 shrink-0" />
            <span>Ver instalações no {company.instagram.handle}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {company.projects.map((project) => (
            <article
              key={project.id}
              className="bg-surface border border-rule rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-petrol-950 border-b border-rule">
                <SiteImage
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel={project.title}
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col gap-2 flex-1">
                <span className="font-mono text-xs text-amber-deep">
                  {project.tag}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed text-pretty">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
