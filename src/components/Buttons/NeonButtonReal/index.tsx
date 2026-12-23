import {
  useState,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';

interface NeonButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  buttonColorHex: string;
  href: string;
}

/**
 * Neon link whose border light runs three laps and fades each time it is
 * hovered or reached by keyboard (same behaviour as DojoFind's NeonButton).
 * The laps finish even if the pointer leaves early.
 */
export default function NeonButtonReal({
  children,
  buttonColorHex,
  style,
  onPointerEnter,
  onFocus,
  ...props
}: NeonButtonProps) {
  // Changing the key remounts the light, which restarts its CSS animation.
  const [run, setRun] = useState(0);
  const neonStyle = {
    '--neon-color': buttonColorHex,
    ...style,
  } as CSSProperties;

  const handlePointerEnter = (event: PointerEvent<HTMLAnchorElement>): void => {
    setRun((current) => current + 1);
    onPointerEnter?.(event);
  };

  const handleFocus = (event: FocusEvent<HTMLAnchorElement>): void => {
    if (event.currentTarget.matches(':focus-visible')) {
      setRun((current) => current + 1);
    }
    onFocus?.(event);
  };

  return (
    <a
      className="neon-link"
      style={neonStyle}
      onPointerEnter={handlePointerEnter}
      onFocus={handleFocus}
      {...props}
    >
      {run > 0 && (
        <span key={run} aria-hidden="true" className="neon-trace">
          <span />
          <span />
          <span />
          <span />
        </span>
      )}
      {children}
    </a>
  );
}
