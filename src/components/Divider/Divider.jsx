export default function Divider() {
  return (
    <picture>
      <source
        media="(max-width: 640px)"
        srcSet="./images/pattern-divider-mobile.svg"
      />
      <source
        media="(min-width: 641px)"
        srcSet="./images/pattern-divider-desktop.svg"
      />
      <img
        className="mx-auto"
        src="./images/pattern-divider-mobile.svg"
        alt="Pattern divider"
      />
    </picture>
  );
}