import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  CheckCircleIcon,
  CodeIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  GithubLogoIcon,
  LockSimpleIcon,
  MinusIcon,
  PenNibIcon,
  PlusIcon,
  XLogoIcon,
} from "@phosphor-icons/react/ssr";

const icons = {
  back: ArrowLeftIcon,
  next: ArrowUpRightIcon,
  external: ArrowUpRightIcon,
  down: CaretDownIcon,
  lock: LockSimpleIcon,
  email: EnvelopeSimpleIcon,
  github: GithubLogoIcon,
  x: XLogoIcon,
  document: FileTextIcon,
  engineering: CodeIcon,
  design: PenNibIcon,
  copy: CopyIcon,
  copied: CheckCircleIcon,
  minus: MinusIcon,
  plus: PlusIcon,
};

export function Icon({
  name,
  size = 16,
  className,
}: {
  name: keyof typeof icons;
  size?: number;
  className?: string;
}) {
  const Glyph = icons[name];
  return (
    <Glyph
      aria-hidden="true"
      size={size}
      className={className}
      weight="regular"
    />
  );
}
