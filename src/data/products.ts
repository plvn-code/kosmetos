/**
 * Catalogue — from Instagram @c.o.s.m.e.t.o.s_t.u.t (posts Mar–Dec 2026). Every price is taken from a caption
 * (the latest one where it changed). Photos: open-source packshots (research/picks.txt), background removed
 * (scripts/cutout) and composed into one uniform set (scripts/images.py) → /public/img/p/<slug>[-2].webp.
 */
export type CatId = "lips" | "eyes" | "face" | "skin" | "hair" | "body";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  cat: CatId;
  /** volume / weight, e.g. «10 мл» */
  size?: string;
  desc: string;
  points?: string[];
  price: number;
  /** shades / effects to choose from (same price) */
  variants?: string[];
  vlabel?: string;
  /** number of photos: /img/p/<slug>.webp, -2.webp … */
  imgs?: number;
  badge?: "hit" | "new" | "gift";
  tags?: string;
};

export const CATS: { id: CatId; name: string; img: string; lead: string }[] = [
  { id: "lips", name: "Губи", img: "neverti-adore-kiss", lead: "Помади, блиски, бальзами та олівці — Topface, Neverti, WiSHLiST, ZOLA, Bogenia." },
  { id: "eyes", name: "Очі та брови", img: "soika-mascara", lead: "Туші, палетки тіней, олівці, гелі й воски для брів." },
  { id: "face", name: "Обличчя", img: "topface-baked-blush", lead: "Тональні основи, кушони, пудри, рум'яна, хайлайтери, фіксатори та пензлі." },
  { id: "skin", name: "Догляд за обличчям", img: "hollyskin-mist-jelly", lead: "Очищення, тонери, ензимні пудри, патчі та засоби для проблемної шкіри." },
  { id: "hair", name: "Волосся", img: "triology-aquamatrix", lead: "Шампуні, маски та термозахист — Triology, deeply, Bogenia." },
  { id: "body", name: "Тіло", img: "mrscrubber-bronze-oil", lead: "Олійки з шимером, парфумовані місти та відлущувальні гелі." },
];

export const BADGE: Record<NonNullable<Product["badge"]>, string> = { hit: "Хіт", new: "Новинка", gift: "Ідея подарунка" };

export const PRODUCTS: Product[] = [
  // ——— Губи
  { slug: "wishlist-lip-gloss-balm", name: "Бальзам-блиск для губ Lip Gloss Balm з брелоком", brand: "WiSHLiST", cat: "lips", size: "10 мл", price: 315, imgs: 3, badge: "hit",
    variants: ["Sugar Kiss", "Espresso Noir", "Mulberry", "Crystal Sorbet"], vlabel: "Смак",
    desc: "Той самий бальзам-блиск із брелоком-іграшкою: живить, дає скляний блиск і пахне десертом. Брелок легко чіпляється на сумку чи ключі.",
    points: ["Ефект скляних губ", "Доглядова текстура без липкості", "Брелок у комплекті"], tags: "вішліст блиск бальзам брелок" },
  { slug: "neverti-adore-kiss", name: "Помада для губ Adore Kiss NP703", brand: "Neverti", cat: "lips", price: 270, badge: "hit",
    variants: ["001 Undertones", "002 Cosmic Love", "005 Dazzling Diva"], vlabel: "Відтінок",
    desc: "Кремова помада з насиченим пігментом і комфортним напівматовим фінішем. Не сушить і рівно лягає з першого шару.",
    tags: "помада неверті" },
  { slug: "topface-sheer-glow", name: "Помада Super Match Sheer Glow PT162", brand: "Topface", cat: "lips", size: "3 г", price: 360,
    variants: ["001", "006 Mauve Nude"], vlabel: "Відтінок",
    desc: "Напівпрозора помада з сяйним фінішем: легкий колір і догляд в одному стіку. Ідеальна в парі з олівцем PT621.",
    tags: "помада топфейс" },
  { slug: "topface-lipliner-pt621", name: "Олівець для губ PRO Waterproof & Longwear PT621", brand: "Topface", cat: "lips", size: "1,14 г", price: 90, badge: "hit",
    variants: ["008 ніжний рожевий", "019 Sugar Pink", "026 Bare Drama"], vlabel: "Відтінок",
    desc: "Водостійкий олівець з м'яким грифелем: чіткий контур, що тримається весь день. 026 Bare Drama — холодний коричневий нюд, наш бестселер.",
    tags: "олівець для губ топфейс" },
  { slug: "topface-stylo-lipliner", name: "Олівець для губ Stylo Lipliner PT618", brand: "Topface", cat: "lips", size: "0,29 г", price: 120,
    variants: ["004", "009 червоний"], vlabel: "Відтінок",
    desc: "Механічний олівець із тонким грифелем — не треба точити. Для акуратного контуру та тренду lip combo.",
    tags: "олівець для губ механічний" },
  { slug: "zola-lip-souffle", name: "Оксамитова матова помада Lip Souffle", brand: "ZOLA", cat: "lips", size: "4,2 мл", price: 380,
    variants: ["01 Rose Dream"], vlabel: "Відтінок",
    desc: "Рідка помада з повітряною мусовою текстурою та оксамитовим матовим фінішем. Не стягує губи.",
    tags: "помада зола рідка" },
  { slug: "bogenia-lip-balm", name: "Бальзам для губ Lip Balm BG716", brand: "Bogenia", cat: "lips", price: 175, imgs: 2,
    variants: ["001", "003"], vlabel: "Відтінок",
    desc: "Бальзам із капсулою-сердечком усередині: живить, дає легкий відтінок і соковитий блиск.",
    tags: "бальзам для губ богенія" },
  { slug: "bogenia-peptide-plumper", name: "Помада-бальзам Peptide Lip Plumper Balm Mauve BG760", brand: "Bogenia", cat: "lips", price: 195,
    variants: ["003"], vlabel: "Відтінок",
    desc: "Бальзам-стік з пептидами для візуального об'єму губ: доглядає й дає ніжний відтінок mauve.",
    tags: "плампер пептиди" },
  { slug: "topface-lip-glow-oil", name: "Олія-блиск для губ Lip Glow Oil PT209", brand: "Topface", cat: "lips", price: 200,
    variants: ["UA1 Coral Blossom"], vlabel: "Відтінок",
    desc: "Олійка для губ із легким кольором: живить, пом'якшує та дає вологий блиск.",
    tags: "олійка для губ" },
  { slug: "topface-soft-matte", name: "Матова помада ProHD Soft Matte PT158", brand: "Topface", cat: "lips", size: "4 г", price: 300,
    desc: "Класична матова помада з м'якою текстурою, що не підкреслює сухість. Красивий нюдовий відтінок на щодень.",
    tags: "матова помада" },
  { slug: "topface-glosspop", name: "Блиск-бальзам GlossPop Lip Butter Balm PT161", brand: "Topface", cat: "lips", size: "15 г", price: 300,
    desc: "Масляний бальзам-блиск у тюбику: живить, дає легкий тон і дзеркальне сяйво.",
    tags: "блиск бальзам" },
  { slug: "golden-rose-matte-lip-ink", name: "Рідка матова помада My Matte Lip Ink", brand: "Golden Rose", cat: "lips", size: "5 мл", price: 190,
    variants: ["01", "02"], vlabel: "Відтінок",
    desc: "Стійка рідка помада з невагомим матовим фінішем. Не відбивається і не скочується впродовж дня.",
    tags: "рідка помада голден роуз" },
  { slug: "bless-lips-focus", name: "Гелевий олівець для губ Lip's Focus", brand: "Bless Beauty", cat: "lips", size: "1,2 г", price: 85,
    variants: ["310 Mauve"], vlabel: "Відтінок",
    desc: "Гелевий олівець, що ковзає без зусиль і швидко фіксується. 310 Mauve — універсальний ліловий нюд.",
    tags: "олівець для губ блес" },

  // ——— Очі та брови
  { slug: "soika-mascara", name: "Туш для вій", brand: "SOIKA", cat: "eyes", size: "10 г", price: 235, badge: "hit",
    variants: ["Mirage — панорамний об'єм і подовження", "Spell — ефект накладних вій"], vlabel: "Ефект",
    desc: "Українська туш, яку купують знову й знову: розділяє кожну вію, не осипається і легко змивається теплою водою.",
    tags: "туш сойка" },
  { slug: "soika-cement", name: "Гель-фіксатор для брів CEMENT", brand: "SOIKA", cat: "eyes", size: "10 мл", price: 175, badge: "hit",
    desc: "Прозорий гель з ефектом ламінування: укладає волосок до волоска й тримає форму до 12 годин.",
    points: ["Ефект ламінування", "Максимальна фіксація до 12 годин", "Не склеює і не лущиться"], tags: "фіксатор для брів цемент" },
  { slug: "topface-pro-palette", name: "Палітра тіней PRO Palette PT501", brand: "Topface", cat: "eyes", price: 366, badge: "new",
    desc: "П'ять ідеально підібраних відтінків для макіяжу, який хочеться повторювати щодня: від світлого базового до глибокого для розтушовки.",
    tags: "тіні палетка" },
  { slug: "bogenia-match-palette", name: "Палетка тіней Match (9 кольорів) BG904", brand: "Bogenia", cat: "eyes", price: 195,
    desc: "Дев'ять теплих нюдових відтінків — матові та шимерні — для денного й вечірнього макіяжу.",
    tags: "тіні палетка богенія" },
  { slug: "soika-lash-serum", name: "Сироватка для росту вій та брів", brand: "SOIKA", cat: "eyes", price: 250,
    desc: "З Capixyl® та Procapil® — для густоти, об'єму та зміцнення вій і брів. Наносьте щовечора по лінії росту.",
    tags: "сироватка для вій" },
  { slug: "topface-satin-seal", name: "Олівець для очей PRO Satin Seal Eyeliner PT623", brand: "Topface", cat: "eyes", price: 222,
    variants: ["001"], vlabel: "Відтінок",
    desc: "Насичений чорний гелевий олівець: м'яко малює, швидко фіксується й не розмазується.",
    tags: "олівець для очей чорний" },
  { slug: "neverti-eye-define", name: "Олівець для очей 24H Eye Define NP100", brand: "Neverti", cat: "eyes", price: 125,
    variants: ["005"], vlabel: "Відтінок",
    desc: "Стійкий олівець на 24 години для чіткої стрілки та розтушованого smoky.",
    tags: "олівець для очей неверті" },
  { slug: "zola-brow-wax", name: "Віск для фіксації брів Brow Wax", brand: "ZOLA", cat: "eyes", size: "15 г", price: 230,
    desc: "Віск сильної фіксації для ефекту довготривалої укладки брів. Є також великий об'єм 30 г — 280 ₴.",
    tags: "віск для брів" },

  // ——— Обличчя
  { slug: "zola-nude-skin", name: "Тональна основа Nude Skin", brand: "ZOLA", cat: "face", price: 590, badge: "hit",
    variants: ["01 Light", "02 Medium"], vlabel: "Відтінок",
    desc: "Легка зволожувальна основа з природним фінішем «друга шкіра»: вирівнює тон і не забиває пори.",
    tags: "тональний крем зола" },
  { slug: "topface-cherie-blush", name: "Рідкі рум'яна Cherie Liquid Blush PT356", brand: "Topface", cat: "face", price: 360, badge: "hit",
    variants: ["003 Blossom"], vlabel: "Відтінок",
    desc: "Рідкі рум'яна з аплікатором-спонжем: одна крапля — і свіжий рум'янець, що природно зливається зі шкірою.",
    tags: "румяна рідкі" },
  { slug: "topface-baked-blush", name: "Запечені рум'яна ProHD Natural Glow PT705", brand: "Topface", cat: "face", price: 390, imgs: 2,
    variants: ["002"], vlabel: "Відтінок",
    desc: "Запечена текстура з м'яким сяйвом: легко набирається на пензель і дає здоровий glow.",
    tags: "рум'яна запечені" },
  { slug: "topface-baked-highlighter", name: "Запечений хайлайтер ProHD Natural Glow PT706", brand: "Topface", cat: "face", price: 450,
    desc: "Тонкий перламутровий хайлайтер для вилиць, спинки носа та декольте — сяйво без блискіток.",
    tags: "хайлайтер" },
  { slug: "topface-bare-matte", name: "Тональний крем Bare Matte Hydrating PT478", brand: "Topface", cat: "face", price: 390,
    variants: ["004"], vlabel: "Відтінок",
    desc: "Зволожувальний тональний крем з матовим фінішем — для комбінованої шкіри, що блищить до вечора.",
    tags: "тональний крем матовий" },
  { slug: "topface-super-match-powder", name: "Компактна пудра Super Match PT269", brand: "Topface", cat: "face", price: 420,
    variants: ["006"], vlabel: "Відтінок",
    desc: "Ідеальна шкіра без ефекту пудри: матує, вирівнює тон і тримається 24 години.",
    tags: "пудра компактна" },
  { slug: "moday-cushion", name: "Кушон Air BB Cream", brand: "MODAY", cat: "face", price: 590, badge: "new",
    desc: "BB-кушон з легким покриттям і сяйним фінішем. Зручно наносити й поправляти макіяж упродовж дня.",
    tags: "кушон бб крем" },
  { slug: "bogenia-blush-stick", name: "Рум'яна-стік Blush Stick BG638", brand: "Bogenia", cat: "face", price: 220,
    desc: "Кремові рум'яна у стіку: наносьте пальцями — колір тане на шкірі й виглядає природно.",
    tags: "рум'яна стік" },
  { slug: "topface-always-glowing", name: "Спрей-фіксатор макіяжу Always Glowing PT573", brand: "Topface", cat: "face", size: "100 мл", price: 300,
    desc: "Не просто фіксація, а й красиве сяйво: закріплює макіяж і допомагає йому довше залишатися бездоганним.",
    tags: "фіксатор макіяжу спрей" },
  { slug: "bogenia-setting-spray", name: "Фіксуючий спрей для макіяжу Setting Spray BG616", brand: "Bogenia", cat: "face", price: 175,
    desc: "Фіксує макіяж на весь день, освіжає та прибирає ефект пудри.",
    tags: "фіксатор макіяжу" },
  { slug: "topface-brush-pt901", name: "Пензлик для пудри PT901 F01", brand: "Topface", cat: "face", price: 240, imgs: 2,
    desc: "М'який пухнастий пензлик із синтетичного ворсу для пудри та фінішних засобів. У лінійці PT901 є пензлі для рум'ян, тону й контурингу — запитайте в Direct.",
    tags: "пензлик пензель" },

  // ——— Догляд за обличчям
  { slug: "hollyskin-mist-jelly", name: "Міст-желе для сяйва та зволоження PatcH2O", brand: "HOLLYSKIN", cat: "skin", price: 332, badge: "hit",
    desc: "Зволожувальний міст із желейною текстурою: миттєве сяйво, свіжість і комфорт шкіри впродовж дня. Можна наносити поверх макіяжу.",
    tags: "міст для обличчя" },
  { slug: "hollyskin-glass-skin", name: "Крем-тонер Glass Skin з церамідами", brand: "HOLLYSKIN", cat: "skin", price: 592, badge: "new",
    desc: "Тонер із кремовою текстурою для ефекту «скляної шкіри»: зволожує, зміцнює бар'єр і готує шкіру до догляду.",
    tags: "тонер глас скін" },
  { slug: "hollyskin-biome-micellar", name: "Міцелярна вода Biome для мікробіому", brand: "HOLLYSKIN", cat: "skin", price: 392,
    desc: "Делікатно знімає макіяж і очищає, підтримуючи баланс мікробіому. Без відчуття стягнутості.",
    tags: "міцелярна вода" },
  { slug: "soika-yogurt-toner", name: "Тонер-міст Yogurt Fresh Toner", brand: "SOIKA", cat: "skin", size: "150 мл", price: 220,
    desc: "Освіжальний тонер-міст з йогуртовими пробіотиками: заспокоює, зволожує і повертає шкірі м'якість.",
    tags: "тонер йогурт сойка" },
  { slug: "soika-cleanser", name: "Делікатний гель для вмивання Cleanser", brand: "SOIKA", cat: "skin", size: "250 мл", price: 180,
    desc: "З бетаїном і пробіотиками: м'яко очищає, не пересушує та підходить навіть для чутливої шкіри.",
    tags: "гель для вмивання" },
  { slug: "soika-enzyme-powder", name: "Ензимна пудра Enzyme Powder", brand: "SOIKA", cat: "skin", size: "60 мл", price: 250,
    desc: "Делікатне відлущення щодня: пудра перетворюється на ніжну піну, очищує пори й вирівнює текстуру шкіри.",
    tags: "ензимна пудра" },
  { slug: "soika-acne-care", name: "Засіб для проблемної шкіри Acne Care", brand: "SOIKA", cat: "skin", size: "15 мл", price: 199,
    desc: "Точковий догляд для запалень: підсушує, заспокоює та допомагає шкірі швидше відновитися.",
    tags: "акне прищі" },
  { slug: "deeply-eye-patches", name: "Гідрогелеві патчі Hydro-Flow Eye Patches", brand: "deeply", cat: "skin", size: "60 шт.", price: 340,
    desc: "Зволожувальні патчі під очі: прибирають сліди втоми й набряки за 15–20 хвилин.",
    tags: "патчі під очі" },

  // ——— Волосся
  { slug: "triology-aquamatrix", name: "Зволожувальний шампунь Aquamatrix", brand: "Triology", cat: "hair", size: "500 мл", price: 440,
    desc: "Для всіх типів волосся: м'яко очищає без пересушування та підтримує баланс шкіри голови.",
    tags: "шампунь тріолоджі" },
  { slug: "triology-thermolock", name: "Спрей-термозахист Thermolock", brand: "Triology", cat: "hair", size: "150 мл", price: 240, badge: "hit",
    desc: "Захищає волосся під час укладки та зберігає вологу. Обов'язковий крок перед феном і праскою.",
    tags: "термозахист" },
  { slug: "bogenia-biotin-collagen", name: "Шампунь Biotin & Collagen", brand: "Bogenia", cat: "hair", size: "500 мл", price: 360, badge: "new",
    desc: "Нова лінійка з біотином і колагеном для густоти та блиску. У серії є кондиціонер (360 ₴), маска (430 ₴) та сироватка-олія (240 ₴).",
    tags: "шампунь біотин колаген" },
  { slug: "deeply-restoring-mask", name: "Відновлююча маска для волосся Restoring Hair Mask", brand: "deeply", cat: "hair", size: "300 мл", price: 500,
    desc: "Інтенсивне відновлення пошкодженого волосся: м'якість, гладкість і блиск після першого застосування.",
    tags: "маска для волосся" },

  // ——— Тіло
  { slug: "mrscrubber-bronze-oil", name: "Сяйна олійка для тіла Vanilla Coconut Bronze Body", brand: "Mr.SCRUBBER", cat: "body", price: 530, badge: "gift",
    desc: "Олійка з бронзовим шимером та ароматом ванілі й кокоса: живить шкіру і дає золотисте сяйво засмаги.",
    tags: "олійка шимер" },
  { slug: "bogenia-body-shimmer", name: "Олія-шимер для тіла Glow Oil Body Shimmer BG462", brand: "Bogenia", cat: "body", price: 250,
    desc: "Суха олійка з тонким мерехтінням для ніжок, плечей і декольте — сяйво, як після відпустки.",
    tags: "шимер для тіла" },
  { slug: "deeply-body-mist", name: "Парфумований міст для тіла Amber Vibe", brand: "deeply", cat: "body", price: 320, badge: "gift",
    desc: "Теплий бурштиновий аромат для тіла й волосся. Легкий, але помітний шлейф.",
    tags: "міст для тіла парфум" },
  { slug: "hollyskin-glycolic", name: "Відлущувальний гель для тіла Glycolic Acid", brand: "HOLLYSKIN", cat: "body", price: 482,
    desc: "Гель для душу з гліколевою кислотою та екстрактом кленового соку: оновлює шкіру й робить її гладенькою.",
    tags: "гель для душу кислоти" },
];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const inCat = (cat: CatId) => PRODUCTS.filter((p) => p.cat === cat);
export const catOf = (id: string) => CATS.find((c) => c.id === id);
export const img = (slug: string, k = 0) => `/img/p/${slug}${k ? `-${k + 1}` : ""}.webp`;
export const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))];
