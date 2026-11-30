import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import styles from './Button.module.css'

type Variant = 'solid' | 'ghost' | 'light'
type Size = 'md' | 'sm' | 'lg'

interface CommonProps {
  variant?: Variant
  size?: Size
  children: ReactNode
}

type LinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps | 'className'> & { href: string; external?: boolean }

type ActionProps = CommonProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps | 'className'> & { href?: undefined }

export type ButtonProps = LinkProps | ActionProps

const sizeClass: Record<Size, string> = { md: '', sm: styles.sm, lg: styles.lg }
const variantClass: Record<Variant, string> = { solid: '', ghost: styles.ghost, light: styles.light }

export function Button({ variant = 'solid', size = 'md', children, ...rest }: ButtonProps) {
  const className = `${styles.button} ${variantClass[variant]} ${sizeClass[size]}`

  if (rest.href !== undefined) {
    const { external, ...anchorProps } = rest as Omit<LinkProps, keyof CommonProps>
    const externalProps = external ? { target: '_blank', rel: 'noopener' } : {}
    return (
      <a className={className} {...anchorProps} {...externalProps}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={className} {...(rest as Omit<ActionProps, keyof CommonProps>)}>
      {children}
    </button>
  )
}
