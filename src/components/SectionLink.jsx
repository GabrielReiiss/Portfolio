import { goToSection, sectionHref } from '../utils/navigation'

export default function SectionLink({ to, children, ...props }) {
  return (
    <a href={sectionHref(to)} onClick={(e) => goToSection(e, to)} {...props}>
      {children}
    </a>
  )
}
