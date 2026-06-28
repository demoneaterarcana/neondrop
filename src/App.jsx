import AnimatedContent from './components/AnimatedContent'
import CountUp from './components/CountUp'
import DotField from './components/DotField'
import ProfileCard from './components/ProfileCard'
import RotatingText from './components/RotatingText'
import SoftAurora from './components/SoftAurora'
import SplitText from './components/SplitText'
import TargetCursor from './components/TargetCursor'

const products = [
  {
    name: 'Aero Shell Jacket',
    tag: 'outerwear',
    price: '24 900 ₽',
    image: '/assets/real-jacket.jpg',
    fallback: '/assets/neon-jacket.svg',
    gradient: 'linear-gradient(145deg,#171a24 0%,#78ffcb30 48%,#b7ff3c24 100%)',
  },
  {
    name: 'Pulse Runner 04',
    tag: 'sneakers',
    price: '18 700 ₽',
    image: '/assets/real-runner.jpg',
    fallback: '/assets/neon-runner.svg',
    gradient: 'linear-gradient(145deg,#111827 0%,#ff3d8130 50%,#70e1ff26 100%)',
  },
  {
    name: 'Grid Sling Bag',
    tag: 'carry',
    price: '12 400 ₽',
    image: '/assets/real-bag.jpg',
    fallback: '/assets/neon-bag.svg',
    gradient: 'linear-gradient(145deg,#101010 0%,#f7b9552e 48%,#ffffff18 100%)',
  },
]

const catalog = [
  ['Drop 01', 'Куртки, жилеты и tech-shell слой для города после темноты.', '92 позиции'],
  ['Drop 02', 'Кроссовки, сумки и аксессуары в кислотных акцентах.', '64 позиции'],
  ['Drop 03', 'Базовые чёрные вещи с умной фурнитурой и чистым силуэтом.', '41 позиция'],
]

const editorials = [
  {
    title: 'Night commute kit',
    text: 'Собери образ для ночного города: влагозащита, светоотражающие детали, мягкий слой.',
    image: '/assets/real-editorial-01.jpg',
    fallback: '/assets/neon-editorial-01.svg',
  },
  {
    title: 'Desk to party',
    text: 'Вещи, которые не выглядят офисно, но проходят весь день без ощущения костюма.',
    image: '/assets/real-editorial-02.jpg',
    fallback: '/assets/neon-editorial-02.svg',
  },
]

function App() {
  const lowPowerMode =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).has('lite') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      navigator.hardwareConcurrency <= 4)

  return (
    <main className={lowPowerMode ? 'lowPowerMode' : ''}>
      {!lowPowerMode && <TargetCursor cursorColor="#ffffff" cursorColorOnTarget="#b7ff3c" />}

      <nav className="nav">
        <a className="logo cursor-target" href="#top" aria-label="NEON DROP">
          <span>ND</span>
          NEON DROP
        </a>
        <div className="navLinks">
          <a className="cursor-target" href="#drop">Drop</a>
          <a className="cursor-target" href="#catalog">Catalog</a>
          <a className="cursor-target" href="#editorial">Editorial</a>
          <a className="cursor-target" href="#join">Join</a>
        </div>
      </nav>

      <section className="hero" id="top">
        {!lowPowerMode && (
          <>
            <div className="auroraLayer">
              <SoftAurora
                speed={0.8}
                scale={1.8}
                brightness={1.35}
                color1="#b7ff3c"
                color2="#6cf4ff"
                mouseInfluence={0.24}
              />
            </div>
            <div className="dotLayer">
              <DotField
                dotRadius={2}
                dotSpacing={18}
                bulgeStrength={84}
                glowRadius={210}
                sparkle
                waveAmplitude={0.7}
                gradientFrom="rgba(183,255,60,0.34)"
                gradientTo="rgba(108,244,255,0.20)"
                glowColor="#b7ff3c"
              />
            </div>
          </>
        )}

        <div className="heroCopy">
          <p className="eyebrow">Digital-first fashion store</p>
          <SplitText
            tag="h1"
            text="Вещи, которые выглядят как ночной интерфейс"
            className="heroTitle"
            delay={22}
            duration={0.75}
            from={{ opacity: 0, y: 54, rotateX: -70 }}
            to={{ opacity: 1, y: 0, rotateX: 0 }}
            threshold={0.05}
          />
          <div className="rotatingLine">
            <span>Для тех, кто покупает</span>
            <RotatingText
              texts={['редкий дроп', 'тёмный минимализм', 'кроссы с характером', 'городскую броню']}
              mainClassName="rotatingPill"
              staggerFrom="last"
              staggerDuration={0.018}
              rotationInterval={1800}
              transition={{ type: 'spring', damping: 28, stiffness: 420 }}
            />
          </div>
          <p className="heroText">
            NEON DROP — лендинг интернет-магазина лимитированных tech-fashion вещей:
            крупные карточки, живой фон, интерактивная витрина и ощущение дорогого дропа.
          </p>
          <div className="heroActions">
            <a className="primaryBtn cursor-target" href="#drop">Смотреть дроп</a>
            <a className="ghostBtn cursor-target" href="#join">Получить ранний доступ</a>
          </div>
        </div>

        <AnimatedContent className="heroCardWrap" distance={120} direction="horizontal" reverse duration={1.1} delay={0.15}>
          <ProfileCard
            name="Drop Access"
            title="Private launch card"
            handle="neonclub"
            status="Live now"
            contactText="Enter"
            avatarUrl="/assets/real-runner.jpg"
            fallbackUrl="/assets/neon-runner.svg"
            innerGradient="linear-gradient(145deg,#07090f 0%,#172331 42%,#b7ff3c2b 100%)"
            behindGlowColor="rgba(183,255,60,0.48)"
            enableTilt={!lowPowerMode}
          />
        </AnimatedContent>
      </section>

      <section className="stats">
        {[
          ['товаров в дропе', 197],
          ['часов до закрытия', 36],
          ['покупателей в waitlist', 8200],
        ].map(([label, value]) => (
          <article className="cursor-target" key={label}>
            <strong>
              <CountUp to={value} separator=" " duration={1.8} />
            </strong>
            <span>{label}</span>
          </article>
        ))}
      </section>

      <section className="dropSection" id="drop">
        <div className="sectionIntro">
          <p className="eyebrow">Карточки товара</p>
          <h2>Тема: интернет-магазин лимитированного tech-fashion дропа</h2>
          <p>
            Она лучше всего подходит под карточки, картинки, анимации и эффектную обложку:
            можно показать товар как коллекционные объекты, а не скучный каталог.
          </p>
        </div>
        <div className="productGrid">
          {products.map((product, index) => (
            <AnimatedContent key={product.name} distance={90} delay={index * 0.08} scale={0.96}>
              <ProfileCard
                name={product.name}
                title={`${product.price} · ${product.tag}`}
                handle={product.tag}
                status="Limited"
                contactText="Add"
                avatarUrl={product.image}
                fallbackUrl={product.fallback}
                innerGradient={product.gradient}
                behindGlowColor={index === 1 ? 'rgba(255,61,129,0.44)' : 'rgba(108,244,255,0.34)'}
                enableTilt={!lowPowerMode}
              />
            </AnimatedContent>
          ))}
        </div>
      </section>

      <section className="catalog" id="catalog">
        <div className="sectionIntro light">
          <p className="eyebrow">Структура магазина</p>
          <h2>Не просто витрина, а сценарий покупки</h2>
        </div>
        <div className="catalogCards">
          {catalog.map(([title, text, count], index) => (
            <AnimatedContent key={title} distance={70} direction="horizontal" reverse={index % 2 === 0} delay={index * 0.06}>
              <article className="catalogCard cursor-target">
                <span>{title}</span>
                <p>{text}</p>
                <strong>{count}</strong>
              </article>
            </AnimatedContent>
          ))}
        </div>
      </section>

      <section className="editorial" id="editorial">
        {editorials.map((item, index) => (
          <AnimatedContent key={item.title} distance={100} reverse={index % 2 === 1} direction="horizontal">
            <article className="editorialCard cursor-target">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.src = item.fallback
                }}
              />
              <div>
                <span>Editorial 0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          </AnimatedContent>
        ))}
      </section>

      <section className="join" id="join">
        <div className="joinInner">
          <p className="eyebrow">Ранний доступ</p>
          <h2>Следующий дроп открывается только для waitlist</h2>
          <form className="joinForm">
            <input aria-label="Email" placeholder="email для раннего доступа" type="email" />
            <button className="primaryBtn cursor-target" type="button">Встать в список</button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default App
