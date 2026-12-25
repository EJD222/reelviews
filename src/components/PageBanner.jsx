/** `name` is the CSS prefix: `${name}-header`, `${name}-title` and `${name}-img`. */
export default function PageBanner({ name, title, image, size = 'display-4' }) {
  return (
    <div className={`${name}-header`}>
      <h1 className={`${name}-title ${size} text-white`}>{title}</h1>
      <img className={`${name}-img`} src={image} alt="" />
    </div>
  );
}
