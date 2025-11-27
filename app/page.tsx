import Image from 'next/image';

const treeImage =
  'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1400&q=90';

export default function Home() {
  return (
    <main className="page">
      <header className="top-nav">
        <div className="brand">Big Christmas Tree</div>
        <div className="garland" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              className={`bulb tone-${(index % 3) + 1}`}
              style={{ animationDelay: `${index * 120}ms` }}
            />
          ))}
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" className="headline">
            An Icon of Winter Splendor
          </h1>
          <p className="subheadline">
            Crafted for the world&apos;s most discerning celebrations, our signature tree is
            dressed in hand-cut crystal, warm champagne lights, and the scent of midnight
            evergreens.
          </p>
        </div>

        <div className="tree-stage">
          <div className="mist" />
          <div className="aura" />
          <div className="tree-frame">
            <Image src={treeImage} alt="Luxuriously decorated Christmas tree" fill priority sizes="(max-width: 1200px) 90vw, 60vw" />
          </div>
        </div>
      </section>
    </main>
  );
}
