import CatalogLink from "./CatalogLink";
export default function HeroBanner({ show }) {
  return (
    <section
      aria-labelledby="hero"
      className="bg-transparent bg-[url('./assets/images/banners/hero-mobile.webp')] bg-top bg-no-repeat bg-size-[100%_calc(100%+3px)] text-white min-[32.5rem]:bg-[url('./assets/images/banners/hero-tablet.webp')] min-[103.125rem]:bg-[url('./assets/images/banners/hero-wide.webp')] md:bg-[url('./assets/images/banners/hero-desktop.webp')] md:bg-size-[auto_100%] md:bg-center"
    >
      <div className="mx-auto w-[89%] max-w-310 pt-8 pb-60 sm:pb-75 md:flex md:min-h-[clamp(400px,34vw,494px)] md:flex-col md:items-start md:justify-center md:py-6">
        <h1
          id="hero"
          className="font-anton text-[clamp(48px,13vw,72px)] leading-[1.04] tracking-[-.02em] md:text-[clamp(57px,6.6vw,98px)]"
        >
          TECNOLOGÍA
          <br />
          PARA TU <span className="text-[#ee4524]">DÍA.</span>
        </h1>
        <p className="mt-3 mb-5 max-w-77.5 text-sm text-[#eee] md:mt-5 md:mb-7 md:text-base lg:max-w-none">
          Electrónica y artículos útiles para todos los días.
        </p>
        <CatalogLink show={show} />
      </div>
    </section>
  );
}
