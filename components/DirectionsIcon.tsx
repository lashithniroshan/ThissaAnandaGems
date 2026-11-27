/**
 * The "Get Directions" arrow. Figma builds it from two mask layers plus a fill, so the
 * same structure is kept here (mask sizes/positions are copied from the design).
 */
export default function DirectionsIcon() {
  const mask = 'url("/images/shared/icon-directions-mask-1.svg"), url("/images/shared/icon-directions-mask-2.svg")';
  return (
    <span
      aria-hidden
      style={{
        position: 'relative',
        display: 'inline-block',
        flex: 'none',
        width: 17.989,
        height: 17.992,
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskSize: '18px 18px, 17.989px 17.992px',
        maskSize: '18px 18px, 17.989px 17.992px',
        WebkitMaskPosition: '-0.006px -0.005px, 0px 0px',
        maskPosition: '-0.006px -0.005px, 0px 0px',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
      }}
    >
      <img src="/images/shared/icon-directions.svg" alt="" className="fillImg" />
    </span>
  );
}
