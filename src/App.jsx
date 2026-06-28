import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Gamepad2,
  Heart,
  Keyboard,
  Laptop,
  Minus,
  Monitor,
  MousePointer2,
  PackageCheck,
  Plus,
  Search,
  Send,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Truck
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import CardSwap, { Card } from './CardSwap'
import Prism from './Prism'
import ProfileCard from './ProfileCard'

const productImages = {
  mouse: '/assets/mouse.jpg',
  keyboard: '/assets/keyboard.jpg',
  headset: '/assets/headset.jpg',
  controller: '/assets/controller.jpg',
  pc: '/assets/pc.jpg',
  laptop: '/assets/laptop.jpg',
  pad: '/assets/mouse.jpg',
  desk: '/assets/pc.jpg',
  monitor: '/assets/pc.jpg'
}

const productMeta = {
  mice: ['Мышки', productImages.mouse],
  keyboards: ['Клавиатуры', productImages.keyboard],
  audio: ['Звук', productImages.headset],
  gamepads: ['Геймпады', productImages.controller],
  pads: ['Коврики', productImages.pad],
  pc: ['ПК', productImages.pc],
  laptops: ['Ноутбуки', productImages.laptop],
  monitors: ['Мониторы', productImages.monitor]
}

const productRows = [
  ['logitech-superlight-2', 'Logitech G Pro X Superlight 2', 'mice', 'FPS pick', 15990, 18990, 4.9, 'Сверхлегкая мышь для низкой сенсы, резких фликов и долгих сессий.'],
  ['razer-viper-v3-pro', 'Razer Viper V3 Pro', 'mice', '8K sensor', 18990, 21990, 4.8, 'Быстрая беспроводная мышь для шутеров, клик-таймингов и агрессивного aim-style.'],
  ['zowie-u2-wireless', 'Zowie U2 Wireless', 'mice', 'CS shape', 16990, 0, 4.7, 'Форма под claw grip, сухой контроль и стабильный трекинг без лишней подсветки.'],
  ['lamzu-atlantis-mini', 'Lamzu Atlantis Mini Pro', 'mice', 'Mini claw', 11990, 13990, 4.8, 'Легкая компактная мышь для маленькой ладони и быстрых микрокоррекций.'],
  ['pulsar-x2v2', 'Pulsar X2V2 Wireless', 'mice', 'Low weight', 12990, 14990, 4.7, 'Сбалансированная беспроводная мышь с аккуратным весом и чистым корпусом.'],
  ['endgame-op1-8k', 'Endgame Gear OP1 8K', 'mice', 'Wired 8K', 8990, 10990, 4.6, 'Проводная соревновательная мышь без задержек, для тех кто не боится кабеля.'],

  ['wooting-60he', 'Wooting 60HE+ Analog', 'keyboards', 'Rapid trigger', 24990, 0, 5, 'Аналоговые свитчи и rapid trigger для тех, кто играет на таймингах.'],
  ['drunkdeer-a75', 'DrunkDeer A75 Pro', 'keyboards', 'Hall effect', 14990, 16990, 4.7, 'Магнитная клавиатура с быстрым откликом и нормальным размером под стол.'],
  ['keychron-q1-he', 'Keychron Q1 HE', 'keyboards', 'Alu case', 22990, 25990, 4.8, 'Тяжелый алюминиевый корпус, магнитные свитчи и приятный звук печати.'],
  ['aula-f75', 'Aula F75 Reaper', 'keyboards', 'Budget king', 6990, 8990, 4.6, 'Бюджетная механика с приятным звуком, gasket-посадкой и компактным форматом.'],
  ['razer-huntsman-v3', 'Razer Huntsman V3 Pro TKL', 'keyboards', 'Optical', 26990, 29990, 4.7, 'Турнирная TKL-клавиатура с быстрыми оптическими переключателями.'],
  ['steelseries-apex-pro', 'SteelSeries Apex Pro Mini', 'keyboards', 'Adjustable', 21990, 24990, 4.7, 'Компактная клавиатура с регулируемой точкой срабатывания под разные игры.'],

  ['arctis-nova-pro', 'SteelSeries Arctis Nova Pro', 'audio', 'Studio grade', 32990, 36990, 4.8, 'Гарнитура для позиционки, связи и длинных вечерних каток.'],
  ['hyperx-cloud-3', 'HyperX Cloud III Wireless', 'audio', 'Long battery', 14990, 17990, 4.7, 'Удобная беспроводная гарнитура для дискорда, игр и долгих вечеров.'],
  ['logitech-g-pro-x2', 'Logitech G Pro X 2 Lightspeed', 'audio', 'Pro voice', 23990, 26990, 4.7, 'Чистая связь, легкий корпус и звук без каши в соревновательных играх.'],
  ['razer-blackshark-v2-pro', 'Razer BlackShark V2 Pro', 'audio', 'Esports mic', 19990, 22990, 4.6, 'Киберспортивная гарнитура с хорошим микрофоном и плотной посадкой.'],

  ['elite-series-2-core', 'Xbox Elite Series 2 Core', 'gamepads', 'Pro control', 14990, 17990, 4.7, 'Премиальный контроллер для гонок, файтингов и дивана без компромиссов.'],
  ['dualsense-edge', 'DualSense Edge', 'gamepads', 'PS pro', 22990, 25990, 4.7, 'Продвинутый геймпад с лепестками, профилями и плотной отдачей.'],
  ['gamesir-g7-se', 'GameSir G7 SE', 'gamepads', 'Hall sticks', 5990, 6990, 4.6, 'Проводной геймпад с Hall-стиками для тех, кто устал от дрифта.'],
  ['8bitdo-ultimate', '8BitDo Ultimate 2.4G', 'gamepads', 'Dock set', 7990, 9990, 4.6, 'Аккуратный контроллер с док-станцией для ПК и уютных одиночных игр.'],

  ['artisan-zero-xl', 'Artisan Zero Soft XL', 'pads', 'Control', 6990, 0, 4.9, 'Контрольный коврик для стабильного трекинга и аккуратной остановки.'],
  ['skypad-3', 'Wallhack SP-004 Glass Pad', 'pads', 'Glass speed', 11990, 13990, 4.8, 'Стеклянный коврик для максимальной скорости и легкого скольжения.'],
  ['zowie-gsr-se', 'Zowie G-SR-SE Rouge', 'pads', 'Balanced', 5490, 6990, 4.7, 'Сбалансированная поверхность под FPS, где нужна и скорость, и стоп.'],
  ['lgg-saturn-pro', 'LGG Saturn Pro XL', 'pads', 'Premium cloth', 7990, 9990, 4.8, 'Премиальный тканевый коврик с плотной базой и стабильным контролем.'],

  ['rtx-4070-super-glass', 'RTX 4070 Super Glass PC', 'pc', 'RTX setup', 159990, 179990, 4.8, 'Современный стеклянный корпус, RTX 4070 Super, 32 ГБ RAM и 1 ТБ SSD под 2K-гейминг.'],
  ['rtx-4060-ti-compact', 'RTX 4060 Ti Compact PC', 'pc', '1080p high', 109990, 124990, 4.6, 'Компактная сборка для Full HD/2K, быстрых загрузок и чистого стола.'],
  ['rtx-4080-super-black', 'RTX 4080 Super Black PC', 'pc', '4K ultra', 249990, 279990, 4.9, 'Тихая премиум-сборка под 4K, стрим, монтаж и тяжелые релизы.'],
  ['ryzen-7800x3d-rig', 'Ryzen 7 7800X3D Esports PC', 'pc', 'FPS beast', 189990, 214990, 4.9, 'Сборка под максимальный FPS в CS2, Valorant, Fortnite и Apex.'],
  ['white-aesthetic-pc', 'White RGB Creator PC', 'pc', 'White build', 174990, 199990, 4.8, 'Белая сборка с аккуратной подсветкой для игр, стримов и красивого сетапа.'],

  ['legion-slim-5', 'Lenovo Legion Slim 5', 'laptops', 'Portable power', 139990, 154990, 4.7, 'Игровой ноутбук для тех, кому нужен мощный сетап не только дома.'],
  ['asus-g14', 'ASUS ROG Zephyrus G14', 'laptops', '14 inch beast', 169990, 189990, 4.8, 'Компактный мощный ноутбук с хорошим экраном и премиальным корпусом.'],
  ['razer-blade-16', 'Razer Blade 16', 'laptops', 'Luxury laptop', 299990, 339990, 4.8, 'Дорогой тонкий ноутбук для игр, работы и максимального вау-эффекта.'],
  ['msi-raider-ge78', 'MSI Raider GE78 HX', 'laptops', 'Desktop power', 259990, 289990, 4.7, 'Большой игровой ноутбук с мощной видеокартой и яркой RGB-панелью.'],

  ['alienware-aw2725df', 'Alienware AW2725DF OLED', 'monitors', 'OLED 360Hz', 89990, 99990, 4.9, 'OLED-монитор для тех, кто хочет быстрый отклик, черный цвет и плавность.'],
  ['zowie-xl2566k', 'Zowie XL2566K 360Hz', 'monitors', 'Esports 360', 69990, 79990, 4.8, 'Турнирный монитор под FPS, где важны герцовка, ясность и минимум задержки.'],
  ['lg-27gr95qe', 'LG UltraGear 27GR95QE', 'monitors', 'OLED 240Hz', 79990, 89990, 4.8, 'Быстрый OLED для игр, фильмов и красивой картинки на рабочем столе.']
]

const products = productRows.map(([slug, name, category, tag, price, oldPrice, rating, info], index) => {
  const [label, image] = productMeta[category]
  return {
    id: index + 1,
    slug,
    name,
    category,
    label,
    tag,
    price,
    oldPrice,
    rating,
    image: `/assets/products/${slug}.jpg`,
    fallbackImage: image,
    source: 'ориентир: рынок РФ и маркетплейсы',
    info
  }
})

const categories = [
  ['all', 'Все', ShoppingBag],
  ['mice', 'Мышки', MousePointer2],
  ['keyboards', 'Клавиатуры', Keyboard],
  ['pc', 'ПК', Cpu],
  ['laptops', 'Ноутбуки', Laptop],
  ['monitors', 'Мониторы', Monitor],
  ['audio', 'Звук', Monitor],
  ['gamepads', 'Геймпады', Gamepad2],
  ['pads', 'Коврики', PackageCheck]
]

const topNavItems = [
  ['#catalog/mice', 'Мышки', MousePointer2],
  ['#catalog/keyboards', 'Клавиатуры', Keyboard],
  ['#catalog/pc', 'ПК', Cpu],
  ['#catalog/laptops', 'Ноутбуки', Laptop],
  ['#catalog/monitors', 'Мониторы', Monitor],
  ['#sets/budget', 'Budget', PackageCheck],
  ['#sets/rich', 'Rich', Star],
  ['#sets/stream', 'Stream', Monitor],
  ['#order', 'Заявка', Send]
]

const cities = [
  'Москва',
  'Санкт-Петербург',
  'Новосибирск',
  'Екатеринбург',
  'Казань',
  'Нижний Новгород',
  'Челябинск',
  'Самара',
  'Ростов-на-Дону',
  'Уфа',
  'Красноярск',
  'Пермь',
  'Воронеж',
  'Краснодар',
  'Волгоград',
  'Саратов',
  'Тюмень',
  'Ижевск',
  'Барнаул',
  'Владивосток',
  'Хабаровск',
  'Калининград',
  'Сочи',
  'Другой город'
]

const sets = {
  budget: {
    title: 'Budget Aim',
    subtitle: 'До 35 000 ₽',
    image: productImages.desk,
    text: 'Нормальный стартовый сет без переплаты: мышь, коврик, компактная клавиатура и гарнитура.',
    items: ['Logitech G102 Lightsync', 'Aula F75', 'HyperX Cloud Stinger 2', 'Large Control Pad']
  },
  rich: {
    title: 'Rich Desk',
    subtitle: 'Премиум сетап',
    image: productImages.pc,
    text: 'Дорогой, чистый и быстрый стол: топовая мышь, rapid trigger клавиатура, хорошая гарнитура и ПК.',
    items: ['G Pro X Superlight 2', 'Wooting 60HE+', 'Arctis Nova Pro', 'RTX 4070 Super Glass PC']
  },
  stream: {
    title: 'Stream Room',
    subtitle: 'Для контента',
    image: productImages.headset,
    text: 'Сет для записи, стрима и красивой картинки: звук, ноутбук или ПК, контроллер сцен и свет.',
    items: ['Arctis Nova Pro', 'Stream Deck MK.2', 'Key Light Air', 'Legion Slim 5']
  }
}

const formatPrice = (value) => new Intl.NumberFormat('ru-RU').format(value) + ' ₽'

function SplitText({ text, className = '', tag: Tag = 'h1' }) {
  return (
    <Tag className={`splitText ${className}`} aria-label={text}>
      {text.split(' ').map((word, wordIndex) => (
        <span className="splitWord" key={`${word}-${wordIndex}`}>
          {word.split('').map((char, charIndex) => (
            <span
              className="splitChar"
              style={{ animationDelay: `${(wordIndex * 4 + charIndex) * 22}ms` }}
              key={`${char}-${charIndex}`}
            >
              {char}
            </span>
          ))}
          <span className="splitSpace"> </span>
        </span>
      ))}
    </Tag>
  )
}

function ProductImage({ src, alt, fallbackSrc }) {
  const [broken, setBroken] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(src)

  useEffect(() => {
    setBroken(false)
    setLoaded(false)
    setCurrentSrc(src)
  }, [src])

  if (broken) {
    return (
      <div className="imageFallback" role="img" aria-label={alt}>
        <Sparkles size={42} />
        <span>{alt}</span>
      </div>
    )
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc)
          return
        }
        setBroken(true)
      }}
      loading="lazy"
      className={loaded ? 'loaded' : ''}
    />
  )
}

const profilePicks = [
  {
    slug: 'rtx-4080-super-black',
    name: 'Black Ultra',
    title: '4K / stream / max settings',
    handle: 'Премиум сборка',
    status: 'премиум сборка',
    gradient: 'linear-gradient(145deg, rgba(255,78,205,.34), rgba(107,244,255,.18))'
  },
  {
    slug: 'wooting-60he',
    name: 'Rapid Desk',
    title: 'мышь + Wooting + OLED',
    handle: 'FPS комплект',
    status: 'для FPS',
    gradient: 'linear-gradient(145deg, rgba(107,244,255,.28), rgba(255,243,109,.16))'
  },
  {
    slug: 'razer-blade-16',
    name: 'Travel Power',
    title: 'ноутбук без компромиссов',
    handle: 'Мобильный сетап',
    status: 'мобильный сетап',
    gradient: 'linear-gradient(145deg, rgba(60,255,159,.24), rgba(124,92,255,.22))'
  }
]

function App() {
  const [hash, setHash] = useState(() => window.location.hash || '#top')
  const [activeSlide, setActiveSlide] = useState(0)
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState([])
  const [orderForm, setOrderForm] = useState({ name: '', contact: '', city: '', comment: '' })
  const [orderStatus, setOrderStatus] = useState(null)

  useEffect(() => {
    const onHash = () => setHash(window.location.hash || '#top')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const route = hash.replace('#', '') || 'top'
  const catalogSlug = route.startsWith('catalog/') ? route.split('/')[1] : 'all'
  const setSlug = route.startsWith('sets/') ? route.split('/')[1] : null
  const activeProduct = products[activeSlide]
  const featuredProducts = [
    products.find((product) => product.slug === 'rtx-4070-super-glass'),
    products.find((product) => product.slug === 'wooting-60he'),
    products.find((product) => product.slug === 'logitech-superlight-2'),
    products.find((product) => product.slug === 'arctis-nova-pro')
  ].filter(Boolean)

  useEffect(() => {
    const targetId = route.startsWith('catalog/')
      ? 'catalog'
      : route.startsWith('sets/')
        ? 'sets'
        : ['top', 'cart', 'order'].includes(route)
          ? route
          : null

    if (!targetId) return undefined

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [route])

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const byCategory = catalogSlug === 'all' || product.category === catalogSlug
      const byQuery = product.name.toLowerCase().includes(query.toLowerCase())
      return byCategory && byQuery
    })
  }, [catalogSlug, query])

  const total = cart.reduce((sum, product) => sum + product.price, 0)
  const addToCart = (product) => setCart((items) => [...items, product])
  const removeFromCart = (id) => setCart((items) => {
    const index = items.findIndex((item) => item.id === id)
    if (index === -1) return items
    return items.filter((_, itemIndex) => itemIndex !== index)
  })

  const goSlide = (direction) => {
    setActiveSlide((index) => (index + direction + products.length) % products.length)
  }

  const handleOrderChange = (event) => {
    const { name, value } = event.target
    setOrderForm((form) => ({ ...form, [name]: value }))
    setOrderStatus(null)
  }

  const submitOrder = (event) => {
    event.preventDefault()

    if (!orderForm.name.trim() || !orderForm.contact.trim() || !orderForm.city) {
      setOrderStatus({ type: 'error', text: 'Заполни имя, контакт и город доставки.' })
      return
    }

    const order = {
      ...orderForm,
      items: cart.map((item) => ({ name: item.name, price: item.price })),
      total,
      createdAt: new Date().toISOString()
    }

    try {
      const previous = JSON.parse(window.localStorage.getItem('inputClubOrders') || '[]')
      window.localStorage.setItem('inputClubOrders', JSON.stringify([order, ...previous].slice(0, 20)))
    } catch {
      // Если браузер запретил localStorage, заявка все равно покажет подтверждение на экране.
    }

    setOrderStatus({
      type: 'success',
      text: `Заявка отправлена: ${orderForm.city}. Контакт для связи: ${orderForm.contact}.`
    })
  }

  const isActiveLink = (href) => {
    const target = href.replace('#', '')
    return route === target
  }

  return (
    <main>
      <nav className="nav">
        <div className="navMain">
          <a className="brand" href="#top" aria-label="Input Club">
            <span className="brandMark"><Gamepad2 size={19} /></span>
            <span>Input Club</span>
          </a>
          <div className="navLinks">
            <a href="#catalog/all">Каталог</a>
            <a href="#sets/budget">Сеты</a>
            <a href="#order">Заказ</a>
          </div>
          <a className="cartPill" href="#cart">
            <ShoppingBag size={17} />
            <span>{cart.length}</span>
          </a>
        </div>

        <div className="navActions" aria-label="Быстрый переход">
          {topNavItems.map(([href, label, Icon]) => (
            <a className={isActiveLink(href) ? 'active' : ''} href={href} key={href}>
              <Icon size={15} />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="heroPrism" aria-hidden="true">
          <Prism
            animationType="rotate"
            timeScale={0.42}
            scale={2.95}
            hueShift={-0.5}
            colorFrequency={0.68}
            noise={0.22}
            glow={1.35}
          />
        </div>
        <div className="heroCopy">
          <p className="eyebrow">Input Club store</p>
          <SplitText text="Собери сетап, который хочется включать каждый день" />
          <p className="lead">
            Популярные игровые девайсы с ориентиром по магазинам и маркетплейсам: мышки,
            клавиатуры, ПК, ноутбуки, звук, коврики и готовые комплекты.
          </p>
          <div className="heroActions">
            <a className="primaryButton rainbowButton" href="#catalog/all">
              Открыть каталог <ArrowRight size={18} />
            </a>
            <a className="textButton" href="#sets/rich">Смотреть премиум-сет</a>
          </div>
          <div className="trustRow">
            <span><Truck size={16} /> доставка по городам</span>
            <span><Sparkles size={16} /> красивые подборки</span>
            <span><Star size={16} /> популярные товары</span>
          </div>
        </div>

        <div className="heroSwap">
          <CardSwap width={430} height={520} cardDistance={42} verticalDistance={54} delay={3400} skewAmount={3}>
            {featuredProducts.map((product) => (
              <Card className="swapProductCard" key={product.id}>
                <ProductImage src={product.image} alt={product.name} />
                <div className="swapProductBody">
                  <span>{product.tag}</span>
                  <h2>{product.name}</h2>
                  <p>{product.info}</p>
                  <div className="swapPrice">
                    <strong>{formatPrice(product.price)}</strong>
                    <small>{product.label}</small>
                  </div>
                  <a href={`#catalog/${product.category}`}>Открыть раздел</a>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </section>

      <section className="profileShowcase">
        <div className="sectionIntro">
          <p className="eyebrow">React Bits cards</p>
          <h2>Готовые подборки в карточках</h2>
        </div>
        <div className="profileGrid">
          {profilePicks.map((pick) => {
            const product = products.find((item) => item.slug === pick.slug)
            return (
              <ProfileCard
                key={pick.slug}
                avatarUrl={product?.image}
                name={pick.name}
                title={pick.title}
                handle={pick.handle}
                status={pick.status}
                contactText="Смотреть"
                innerGradient={pick.gradient}
                onContactClick={() => {
                  window.location.hash = `#catalog/${product?.category || 'all'}`
                }}
              />
            )
          })}
        </div>
      </section>

      {setSlug ? (
        <SetPage slug={setSlug} />
      ) : (
        <CatalogPage
          catalogSlug={catalogSlug}
          query={query}
          setQuery={setQuery}
          filtered={filtered}
          addToCart={addToCart}
        />
      )}

      <section className="checkout" id="cart">
        <div>
          <p className="eyebrow">Корзина</p>
          <h2>Товары для заявки</h2>
          <p>Добавь нужные позиции, проверь сумму и оставь контакт ниже. Менеджер уточнит наличие, город и способ доставки.</p>
        </div>
        <div className="cartBox">
          {cart.length === 0 ? (
            <p className="empty">Корзина пока пустая.</p>
          ) : (
            cart.map((item, index) => (
              <div className="cartItem" key={`${item.id}-${index}`}>
                <span>{item.name}</span>
                <strong>{formatPrice(item.price)}</strong>
                <button onClick={() => removeFromCart(item.id)} aria-label="Убрать товар"><Minus size={16} /></button>
              </div>
            ))
          )}
          <div className="cartTotal">
            <span>Итого</span>
            <strong>{formatPrice(total)}</strong>
          </div>
        </div>
      </section>

      <section className="order" id="order">
        <div>
          <p className="eyebrow">Оформление</p>
          <h2>Оставь контакты, город и комментарий к заказу</h2>
          <p>Если товара нет в корзине, можно просто написать, какой сетап ищешь: мышку, клавиатуру, ПК, ноутбук или полный комплект.</p>
        </div>
        <form onSubmit={submitOrder}>
          <input
            name="name"
            value={orderForm.name}
            onChange={handleOrderChange}
            placeholder="Имя"
            aria-label="Имя"
            autoComplete="name"
          />
          <input
            name="contact"
            value={orderForm.contact}
            onChange={handleOrderChange}
            placeholder="Telegram или телефон"
            aria-label="Контакт"
            autoComplete="tel"
          />
          <select name="city" value={orderForm.city} onChange={handleOrderChange} aria-label="Город">
            <option value="" disabled>Выбери город доставки</option>
            {cities.map((city) => (
              <option value={city} key={city}>{city}</option>
            ))}
          </select>
          <textarea
            name="comment"
            value={orderForm.comment}
            onChange={handleOrderChange}
            placeholder="Комментарий: что нужно подобрать, бюджет, пожелания по цвету или бренду"
            aria-label="Комментарий"
          />
          <button type="submit" className="rainbowButton">
            <Send size={17} />
            Отправить заявку
          </button>
          {orderStatus && (
            <div className={`submitNotice ${orderStatus.type}`} role="status">
              {orderStatus.text}
            </div>
          )}
        </form>
      </section>
    </main>
  )
}

function CatalogPage({ catalogSlug, query, setQuery, filtered, addToCart }) {
  const current = categories.find(([slug]) => slug === catalogSlug)
  const title = current ? current[1] : 'Все'

  return (
    <>
      <section className="section toolbar" id="catalog">
        <div>
          <p className="eyebrow">Каталог / {title}</p>
          <h2>Отдельные страницы под каждую категорию</h2>
        </div>
        <label className="search">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по названию" />
        </label>
      </section>

      <section className="filters" aria-label="Категории">
        <SlidersHorizontal size={18} />
        {categories.map(([slug, label, Icon]) => (
          <a className={catalogSlug === slug ? 'active' : ''} href={`#catalog/${slug}`} key={slug}>
            <Icon size={16} /> {label}
          </a>
        ))}
      </section>

      <section className="productGrid">
        {filtered.map((product) => (
          <article className="productCard" key={product.id}>
            <button className="wish" aria-label="В избранное"><Heart size={18} /></button>
            <ProductImage src={product.image} alt={product.name} fallbackSrc={product.fallbackImage} />
            <div className="productBody">
              <div className="productMeta">
                <span>{product.label}</span>
                <span>★ {product.rating}</span>
              </div>
              <h3>{product.name}</h3>
              <p>{product.info}</p>
              <small>{product.source}</small>
              <div className="priceRow">
                <strong>{formatPrice(product.price)}</strong>
                {product.oldPrice > 0 && <del>{formatPrice(product.oldPrice)}</del>}
              </div>
              <button className="buyButton" onClick={() => addToCart(product)}>
                <Plus size={18} /> В корзину
              </button>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}

function SetPage({ slug }) {
  const current = sets[slug] || sets.budget

  return (
    <section className="setDetail" id="sets">
      <a className="backLink" href="#catalog/all"><ArrowLeft size={17} /> Вернуться в каталог</a>
      <div className="setHero">
        <ProductImage src={current.image} alt={current.title} />
        <div className="setInfo rainbowPanel">
          <p className="eyebrow">Готовый сет</p>
          <h2>{current.title}</h2>
          <strong>{current.subtitle}</strong>
          <p>{current.text}</p>
          <a className="rainbowButton" href="#order">Заказать сет</a>
        </div>
      </div>
      <div className="setItems">
        {current.items.map((item) => (
          <article key={item}>
            <PackageCheck />
            <span>{item}</span>
          </article>
        ))}
      </div>
      <div className="setTabs">
        <a className={slug === 'budget' ? 'active' : ''} href="#sets/budget">Budget</a>
        <a className={slug === 'rich' ? 'active' : ''} href="#sets/rich">Rich</a>
        <a className={slug === 'stream' ? 'active' : ''} href="#sets/stream">Stream</a>
      </div>
    </section>
  )
}

export default App
