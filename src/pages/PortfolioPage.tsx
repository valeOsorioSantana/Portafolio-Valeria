import { SiteShell } from '@/features/site/SiteShell'
import { ProjectModalProvider } from '@/features/site/projects/useProjectModal'
import { HeroSection } from '@/features/site/hero/HeroSection'
import { AboutSection } from '@/features/site/about/AboutSection'
import { ProjectsSection } from '@/features/site/projects/ProjectsSection'
import { StackSection } from '@/features/site/stack/StackSection'
import { SoftSkillsSection } from '@/features/site/softSkills/SoftSkillsSection'
import { ExperienceSection } from '@/features/site/experience/ExperienceSection'
import { FaqSection } from '@/features/site/faq/FaqSection'
import { ContactSection } from '@/features/site/contact/ContactSection'
import { SiteFooter } from '@/features/site/footer/SiteFooter'

/** La página solo compone: no contiene lógica ni estilos propios. */
export function PortfolioPage() {
  return (
    <SiteShell>
      <ProjectModalProvider>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <StackSection />
        <SoftSkillsSection />
        <ExperienceSection />
        <FaqSection />
        <ContactSection />
      </ProjectModalProvider>
      <SiteFooter />
    </SiteShell>
  )
}
