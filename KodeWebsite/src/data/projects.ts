import karSearch from '../assets/projects/screens/kar-search-desktop.webp'
import karSearchMobile from '../assets/projects/screens/kar-search-mobile.webp'
import karListings from '../assets/projects/screens/kar-listings-desktop.webp'
import karListingsMobile from '../assets/projects/screens/kar-listings-mobile.webp'
import karListing from '../assets/projects/screens/kar-listing-desktop.webp'
import karListingMobile from '../assets/projects/screens/kar-listing-mobile.webp'
import karDealers from '../assets/projects/screens/kar-dealers-desktop.webp'
import karDealersMobile from '../assets/projects/screens/kar-dealers-mobile.webp'
import bullHome from '../assets/projects/screens/bull-home-desktop.webp'
import bullHomeMobile from '../assets/projects/screens/bull-home-mobile.webp'
import bullAuctions from '../assets/projects/screens/bull-auctions-desktop.webp'
import bullAuctionsMobile from '../assets/projects/screens/bull-auctions-mobile.webp'
import bullGallery from '../assets/projects/screens/bull-gallery-desktop.webp'
import bullGalleryMobile from '../assets/projects/screens/bull-gallery-mobile.webp'
import bullQuote from '../assets/projects/screens/bull-quote-desktop.webp'
import bullQuoteMobile from '../assets/projects/screens/bull-quote-mobile.webp'
import fashionHome from '../assets/projects/screens/fashion-home-desktop.jpg'
import karSearchThumb from '../assets/projects/thumbs/kar-search.webp'
import karListingsThumb from '../assets/projects/thumbs/kar-listings.webp'
import karListingThumb from '../assets/projects/thumbs/kar-listing.webp'
import karDealersThumb from '../assets/projects/thumbs/kar-dealers.webp'
import karSearchPhoneThumb from '../assets/projects/thumbs/kar-search-phone.webp'
import karListingPhoneThumb from '../assets/projects/thumbs/kar-listing-phone.webp'
import bullHomeThumb from '../assets/projects/thumbs/bull-home.webp'
import bullAuctionsThumb from '../assets/projects/thumbs/bull-auctions.webp'
import bullGalleryThumb from '../assets/projects/thumbs/bull-gallery.webp'
import bullQuoteThumb from '../assets/projects/thumbs/bull-quote.webp'
import bullHomePhoneThumb from '../assets/projects/thumbs/bull-home-phone.webp'
import fashionHomeThumb from '../assets/projects/thumbs/fashion-home.webp'
import appFeedThumb from '../assets/projects/thumbs/app-hero.webp'
import appSearchThumb from '../assets/projects/thumbs/app-search.webp'
import appPriceThumb from '../assets/projects/thumbs/app-price.webp'
import appDealersThumb from '../assets/projects/thumbs/app-dealers.webp'
import appPublishThumb from '../assets/projects/thumbs/app-publish.webp'
import karAppIcon from '../assets/projects/kar-bg-app-icon.jpg'
import appFeed from '../assets/projects/kar-app/hero.mp4'
import appFeedPoster from '../assets/projects/kar-app/hero.webp'
import appSearch from '../assets/projects/kar-app/search.mp4'
import appSearchPoster from '../assets/projects/kar-app/search.webp'
import appPrice from '../assets/projects/kar-app/price.mp4'
import appPricePoster from '../assets/projects/kar-app/price.webp'
import appDealers from '../assets/projects/kar-app/dealers.mp4'
import appDealersPoster from '../assets/projects/kar-app/dealers.webp'
import appPublish from '../assets/projects/kar-app/publish.mp4'
import appPublishPoster from '../assets/projects/kar-app/publish.webp'
import car2uLogo from '../assets/clients_logos/car2u-320.jpg'
import wincarsLogo from '../assets/clients_logos/wincars.svg'
import atlanticLogo from '../assets/clients_logos/atlantic-drive-320.jpg'

export type ProjectId = 'kar' | 'mobile' | 'fashion' | 'bull' | 'fitness' | 'automation'

/** One real screen of a website: the desktop capture and, where there is one, the same page on a phone. */
export type View = {
  label: string
  alt: string
  desktop: string
  mobile?: string
  /** A small copy of the desktop capture: the light behind the exhibit, and a tile on the opening wall. */
  thumb: string
  /** Whether the screen itself is light or dark: a dark one throws no light on the wall behind its case. */
  tone: 'light' | 'dark'
}

/** A short screen recording of an app, with the still shown before it plays. */
export type Clip = { label: string; alt: string; video: string; poster: string }

/** A step of a simulated process. The id picks its icon. */
export type FlowStep = { id: 'data' | 'photos' | 'publish'; label: string }

/**
 * A process shown as a simulation, where there is nothing public to capture.
 * The items are examples made up for the animation, not a client's real stock.
 */
export type Flow = {
  /** Named above the place the items set out from. */
  origin: string
  /** Three steps: the simulation's stylesheet places exactly three stations. */
  steps: [FlowStep, FlowStep, FlowStep]
  /** One lane per client, by client id, with the example items that travel it. */
  lanes: { client: string; items: string[] }[]
  /** Shown under the simulation, so nobody takes it for a recording. */
  caption: string
  /** What happens in it, for people who cannot see it. */
  alt: string
}

export type Project = {
  id: ProjectId
  name: string
  kind: 'website' | 'app' | 'software' | 'automation'
  category: string
  headline: string
  description: string
  /** Website screens, one per feature. The showcase turns them into tabs. */
  views?: View[]
  /** Screen recordings of an app. */
  clips?: Clip[]
  /** Shown as a list where there are no screens to show. */
  features?: string[]
  icon?: string
  domain?: string
  /** The live site. Leave it out while a site is offline, so the showcase links nowhere broken. */
  url?: string
  /** Other places to get the product, such as app stores. */
  links?: { label: string; href: string }[]
  clients?: { id: string; name: string; logo: string }[]
  /** The process at work, as a simulation. The showcase gives it a case of its own. */
  flow?: Flow
}

// One entry per exhibit, in the order of the showcase and of the dock.
// Keep portfolio projects separate from customers who use Kode's automation.
// Where each picture comes from is recorded in assets/projects/sources.json.
export const projects: Project[] = [
  {
    id: 'kar', name: 'Kar.bg', kind: 'website', category: 'Автомобилна платформа',
    headline: 'От търсенето до точната обява.',
    description: 'Автомобили, авточасти и дилъри на едно място. Подробни филтри, запазени предложения и лесно откриване на следващия автомобил.',
    views: [
      { label: 'Търсене и филтри', alt: 'Kar.bg — търсене по категория, марка, модел, година, гориво и цена', desktop: karSearch, mobile: karSearchMobile, thumb: karSearchThumb, tone: 'light' },
      { label: 'Автообяви', alt: 'Kar.bg — последни обяви със снимка, модел, година, цена и пробег', desktop: karListings, mobile: karListingsMobile, thumb: karListingsThumb, tone: 'light' },
      { label: 'Обява', alt: 'Kar.bg — страница на обява с галерия, цена, ориентировъчен лизинг и контакт с продавача', desktop: karListing, mobile: karListingMobile, thumb: karListingThumb, tone: 'light' },
      { label: 'Дилърски профили', alt: 'Kar.bg — всички дилъри в платформата с най-гледаната им обява', desktop: karDealers, mobile: karDealersMobile, thumb: karDealersThumb, tone: 'light' },
    ],
    domain: 'kar.bg', url: 'https://www.kar.bg/',
  },
  {
    id: 'mobile', name: 'Kar.bg Mobile', kind: 'app', category: 'Мобилно приложение за iPhone и Android',
    headline: 'Социалната мрежа за автомобили.',
    description: 'Обявите вървят като фийд — „За теб“ и „Следвани“. Харесвате и споделяте автомобили, следвате дилъри, следите цената на всяка обява и публикувате своята с няколко докосвания.',
    clips: [
      { label: 'Фийд', alt: 'Kar.bg Mobile — фийдът „За теб“ с обяви на цял екран и бутони за обаждане, харесване и споделяне', video: appFeed, poster: appFeedPoster },
      { label: 'Търсене', alt: 'Kar.bg Mobile — търсене по категория, марка, модел, година и цена', video: appSearch, poster: appSearchPoster },
      { label: 'Цена', alt: 'Kar.bg Mobile — обява с история на цената и ориентировъчен лизинг', video: appPrice, poster: appPricePoster },
      { label: 'Дилъри', alt: 'Kar.bg Mobile — дилърите в платформата с бутон за следване', video: appDealers, poster: appDealersPoster },
      { label: 'Публикуване', alt: 'Kar.bg Mobile — публикуване на обява стъпка по стъпка', video: appPublish, poster: appPublishPoster },
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/bg/app/kar-bg/id6817752571' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=kar.bg.app' },
    ],
    icon: karAppIcon,
  },
  {
    // dsfashion.shop answered "store unavailable" on 2026-12-31, so there is no `url` here.
    // Put it back (url: 'https://dsfashion.shop/') when the store is open again.
    id: 'fashion', name: 'DS Fashion', kind: 'website', category: 'Онлайн магазин',
    headline: 'Стилът започва от първия поглед.',
    description: 'Онлайн пространство за дамска мода. Колекции, продуктови страници и пазаруване, което започва с вдъхновение и завършва с поръчка.',
    views: [
      { label: 'Начало', alt: 'DS Fashion — начална страница с новите предложения', desktop: fashionHome, thumb: fashionHomeThumb, tone: 'light' },
    ],
    domain: 'dsfashion.shop',
  },
  {
    id: 'bull', name: 'BullImport', kind: 'website', category: 'Автомобилен внос',
    headline: 'От избора до доставката.',
    description: 'Сайт за внос на автомобили от САЩ, Канада и Южна Корея. Автомобилни предложения, доставени автомобили и директно запитване към екипа.',
    views: [
      { label: 'Начало', alt: 'BullImport — начална страница с планове и цени за внос', desktop: bullHome, mobile: bullHomeMobile, thumb: bullHomeThumb, tone: 'dark' },
      { label: 'Търгове', alt: 'BullImport — автомобилни търгове с филтри, статус и прогнозна цена', desktop: bullAuctions, mobile: bullAuctionsMobile, thumb: bullAuctionsThumb, tone: 'light' },
      { label: 'Доставени автомобили', alt: 'BullImport — галерия с доставени автомобили, вносна цена и пробег', desktop: bullGallery, mobile: bullGalleryMobile, thumb: bullGalleryThumb, tone: 'light' },
      { label: 'Запитване', alt: 'BullImport — форма за заявка на автомобил по желани марка, модел и бюджет', desktop: bullQuote, mobile: bullQuoteMobile, thumb: bullQuoteThumb, tone: 'light' },
    ],
    domain: 'bullimport.bg', url: 'https://bullimport.bg/',
  },
  {
    id: 'fitness', name: 'Gymflow', kind: 'software', category: 'Система за управление на фитнес',
    headline: 'Абонаментите под контрол.',
    description: 'От клиентите и техните абонаменти до подновяванията и статуса им. Gymflow събира ежедневната работа на едно място.',
    features: ['Клиенти', 'Абонаменти', 'Подновявания'],
  },
  {
    id: 'automation', name: 'Автоматизация', kind: 'automation', category: 'За автомобилни дилъри',
    headline: 'Едно решение. Различни екипи.',
    description: 'Car2U, Wincars и Atlantic Drive използват автоматизацията на Kode в ежедневната си работа.',
    clients: [
      { id: 'car2u', name: 'Car2U', logo: car2uLogo },
      { id: 'wincars', name: 'Wincars', logo: wincarsLogo },
      { id: 'atlantic', name: 'Atlantic Drive', logo: atlanticLogo },
    ],
    // The steps follow what the site itself says the automation does for dealers: it uploads
    // their car listings. The cars are examples, short enough to fit a lane on a phone.
    flow: {
      origin: 'Наличност',
      steps: [
        { id: 'data', label: 'Данни' },
        { id: 'photos', label: 'Снимки' },
        { id: 'publish', label: 'Публикуване' },
      ],
      lanes: [
        { client: 'car2u', items: ['Audi Q5', 'BMW X3', 'Audi TT'] },
        { client: 'wincars', items: ['BMW 520', 'Kia EV6', 'Kia K5'] },
        { client: 'atlantic', items: ['Lexus RX', 'Audi A6', 'BMW M4'] },
      ],
      caption: 'Симулация с примерни автомобили: от наличността на дилъра до публикуваната обява.',
      alt: 'Симулация: автомобилите от наличността на всеки дилър минават през три стъпки — данните се попълват, снимките се качват и обявата се публикува.',
    },
  },
]

/** A screen on the opening wall: `wide` is a desktop capture, `tall` a phone. */
export type WallTile = { src: string; shape: 'wide' | 'tall' }

const wide = (src: string): WallTile => ({ src, shape: 'wide' })
const tall = (src: string): WallTile => ({ src, shape: 'tall' })

// The wall the page opens on: real screens of the projects above, row by row.
// Neighbours come from different projects, and no screen appears twice in one row.
export const wall: WallTile[][] = [
  [wide(karSearchThumb), tall(appFeedThumb), wide(bullHomeThumb), tall(karListingPhoneThumb), wide(fashionHomeThumb), tall(appPriceThumb), wide(karDealersThumb)],
  [tall(appSearchThumb), wide(karListingsThumb), tall(bullHomePhoneThumb), wide(bullGalleryThumb), tall(appDealersThumb), wide(karListingThumb), tall(karSearchPhoneThumb)],
  [wide(bullAuctionsThumb), tall(appPublishThumb), wide(karListingThumb), tall(appFeedThumb), wide(bullQuoteThumb), tall(karSearchPhoneThumb), wide(karSearchThumb)],
]
