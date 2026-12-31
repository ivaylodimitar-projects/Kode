import type { HTMLAttributes, ReactNode } from 'react'

type SheetProps = { children: ReactNode } & HTMLAttributes<HTMLDivElement>

/**
 * A sheet of glass: the surface every block of content on the site sits on.
 *
 * The two empty layers are what makes it liquid where the browser can refract
 * (see glass.css): the lower one bends the page along the rim and leaves it
 * sharp, the upper one frosts the middle. Elsewhere they stay switched off and
 * the sheet is frosted from edge to edge.
 */
export function Sheet({ className, children, ...rest }: SheetProps) {
  return (
    <div className={`glass pane${className ? ` ${className}` : ''}`} {...rest}>
      <span className="sheet-lens" data-lens="sheet" aria-hidden="true" />
      <span className="sheet-frost" aria-hidden="true" />
      {children}
    </div>
  )
}
