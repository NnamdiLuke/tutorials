type BrandLogoProps = {
  light?: boolean;
};

export default function BrandLogo({ light = false }: BrandLogoProps) {
  return (
    <span className={light ? "landing-brand landing-brand-light" : "landing-brand"}>
      <span className="landing-brand-mark" aria-hidden="true">
        T
      </span>
      <span className="landing-brand-name">TaskFlow</span>
    </span>
  );
}
