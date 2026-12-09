import { goToSection, sectionHref } from '../utils/navigation'

export default function SectionLink({ to, children, onNavigate, ...props }) {
  return (
    <a
      href={sectionHref(to)}
      onClick={(e) => {
        goToSection(e, to)
        onNavigate?.()
      }}
      {...props}
    >
      {children}
    </a>
  )
}
