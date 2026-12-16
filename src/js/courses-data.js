/**
 * Pre-populated 20 Sri Lankan Home-Business Micro-Courses
 * First 3 are FREE with complete guides & Zeigarnik cross-sell loops.
 * Remaining 17 feature 5 curiosity-gap modules, Lesson 1 preview, and full paid lessons.
 */

export const DEFAULT_CATEGORIES = [
  { id: 'Food', nameSi: 'ආහාර සහ කුළුබඩු', nameEn: 'Food & Spices' },
  { id: 'Bakery', nameSi: 'කේක් සහ කෙටි ආහාර', nameEn: 'Bakery & Snacks' },
  { id: 'Agro', nameSi: 'වගා සහ පැළ තවාන්', nameEn: 'Farming & Nursery' },
  { id: 'Crafts', nameSi: 'අත්කම් සහ නිර්මාණ', nameEn: 'Crafts & Decor' },
  { id: 'Digital', nameSi: 'රූපලාවන්‍ය සහ අලෙවිය', nameEn: 'Beauty & Marketing' },
];

export const INITIAL_SETTINGS = {
  siteNameSi: 'සවිය ඇකඩමි',
  siteNameEn: 'Saviya Academy',
  siteLogoUrl: '',
  faviconUrl: '',
  whatsappNumber: '94777101011',
  singlePrice: 500,
  threePackPrice: 1200,
  bundlePrice: 990,
  affiliateCommissionPercent: 20,
  promoSlotsRemaining: 14,
  categories: DEFAULT_CATEGORIES,
};

const IMG_MUSHROOM_SPICES = '/src/assets/images/cover_agro_nursery_1796889163358.jpg';
const IMG_SPICES_FOOD = '/src/assets/images/cover_spices_food_1796889162789.jpg';
const IMG_BAKERY_PICKLES = '/src/assets/images/cover_bakery_sweets_1796889162846.jpg';
const IMG_CRAFTS_PLANTS = '/src/assets/images/cover_crafts_gifts_1796889163720.jpg';

export const INITIAL_COURSES = [
  {
    id: 'course-01-mushroom',
    order: 1,
    titleSi: 'බිම් මල් වගාව (Oyster Mushroom)',
    titleEn: 'Oyster Mushroom Home Farming',
    category: 'Agro',
    categorySi: 'වගා සහ පැළ තවාන්',
    initialCostSi: 'රු. 3,500 - 6,000',
    initialCostEn: 'Rs. 3,500 - 6,000',
    monthlyIncomeSi: 'රු. 35,000 - 75,000',
    monthlyIncomeEn: 'Rs. 35,000 - 75,000',
    isFree: true,
    price: 0,
    icon: 'sprout',
    accentColor: '#2EC4B6',
    thumbnail: IMG_MUSHROOM_SPICES,
    curiosityHooksSi: [
      'අඩි 10x10 කාමරයක වගා මඩුව සැකසීම සහ උෂ්ණත්ව පාලනය',
      'වගා මලු 100ක් සඳහා ලී කුඩු හා සහල් නිවුඩු මිශ්‍රණ අනුපාතය',
      'ජීවාණුහරණ (Sterilization) බැරලය නිවසේදීම සාදාගන්නා ක්‍රමය',
      'දින 21න් අස්වැන්න නෙලීම සහ දිලීර රෝග වළක්වා ගැනීම',
      'සුපිරි වෙළඳසැල් සහ හෝටල් වෙත කෙලින්ම අලෙවි කිරීමේ රහස්',
    ],
    curiosityHooksEn: [
      'Setting up a low-cost 10x10 grow corner with humidity control',
      'Exact sawdust, rice bran & lime mixing ratio for 100 grow bags',
      'Building a home drum steamer for 100% contamination-free sterilization',
      'Harvesting in 21 days & preventing green-mold spoilage',
      'Direct sales strategy to local supermarkets, hotels & polas',
    ],
    previewLessonSi:
      'ඇමරිකන් ඔයිස්ටර් බිම් මල් වගාව නිවසේ අමතර කාමරයක හෝ කුඩා මඩුවක ඉතා අඩු ප්‍රාග්ධනයකින් ආරම්භ කළ හැකි හොඳම ව්‍යාපාරයයි.',
    previewLessonEn:
      'American Oyster mushroom farming is one of the highest-margin home businesses in Sri Lanka, needing only a shaded 10x10 space.',
    fullContentSi: `### 1. ඇයි බිම් මල් වගාව ආරම්භකයින්ට හොඳම?
දිනකට පැය 1-2ක කාලයක් පමණක් වැය කර, නිවසේ අමතර කාමරයක හෝ මිදුලේ කුඩා සෙවණැති මඩුවක මෙය කළ හැකිය. දින 21-25ක් ඇතුළත පළමු අස්වැන්න ලැබෙන නිසා මාසයක් ඇතුළත ආයෝජනය ආපසු ලැබේ.

### 2. ආරම්භක පිරිවැය ගණනය (වගා මලු 100ක් සඳහා)
- **පිළිගත් බිම් මල් බීජ (Spawn) බෝතල් 5:** රු. 1,250
- **PP පොලිතීන් මලු (7x12) සහ PVC මුදු:** රු. 950
- **සහල් නිවුඩු, කැල්සියම් කාබනේට් සහ ලී කුඩු:** රු. 1,800
- **විෂබීජහරණ ස්ප්‍රේ බෝතලය හා කපු පුළුන්:** රු. 600
- **මුළු ආරම්භක පිරිවැය:** ~රු. 4,600

### 3. පියවරෙන් පියවර නිෂ්පාදන ක්‍රියාවලිය
1. **මාධ්‍ය සැකසීම:** වියළි රබර් හෝ මැංගුස් ලී කුඩු කිලෝ 100කට සහල් නිවුඩු කිලෝ 10ක්, කැල්සියම් කාබනේට් කිලෝ 2ක් හා මැග්නීසියම් සල්ෆේට් ග්‍රෑම් 200ක් මිශ්‍ර කරන්න. අතට ගෙන මිරිකූ විට වතුර බින්දු නොවැටී ගුලියක් සෑදෙන තෙතමනය (60%) තබාගන්න.
2. **මලු පිරවීම හා තැම්බීම:** මලු තදින් පුරවා PVC මුදුව දමා කපු පුළුන් ඇබය ගසන්න. හුමාල බැරලයක පැය 3ක් තම්බා පැය 12ක් නිවෙන්නට හරින්න.
3. **බීජ ඇතුළත් කිරීම:** පිරිසිදු කළ කාමරයකදී බීජ ඇතුළත් කර අඳුරු සිසිල් ස්ථානයක දින 21ක් තබන්න. සුදු දිලීර ජාලය (Mycelium) සම්පූර්ණ වූ පසු මලු කපා දිනකට 3 වතාවක් සියුම් ජල ඉසිනයකින් තෙමන්න.

### 4. ආදායම් ඇස්තමේන්තුව
- එක් මල්ලකින් ග්‍රෑම් 600–800ක් අස්වැන්න ලැබේ (මලු 100න් කිලෝ 65ක්).
- ග්‍රෑම් 200 පැකට් 325ක් x රු. 200 = **රු. 65,000 ආදායම**.

### 5. ඉක්මන් අලෙවි උපක්‍රම
අවට සුපිරි වෙළඳසැල් 5කට නැවුම් ග්‍රෑම් 200 පැකට් ලබා දෙන්න. විශේෂයෙන් සවස 4-6 අතර කාර්යාලයීය සේවකයන් ගැවසෙන පොළවල් සහ නිවාස සංකීර්ණ WhatsApp කණ්ඩායම්වල ප්‍රචාරය කරන්න.`,
    fullContentEn: `### 1. Why Oyster Mushrooms Are Ideal For Home Entrepreneurs
With just 1–2 hours a day in a spare shaded room or backyard shed, you can harvest your first crop in 21–25 days and recover your initial capital within the very first month.

### 2. Startup Cost Breakdown (100 Grow Bags)
- **Certified Oyster Spawn (5 bottles):** Rs. 1,250
- **PP Grow Bags (7x12) & PVC Necks:** Rs. 950
- **Sawdust, Rice Bran & Calcium Carbonate:** Rs. 1,800
- **Sanitizer Spray & Cotton Plugs:** Rs. 600
- **Total Initial Capital:** ~Rs. 4,600

### 3. Step-by-Step Cultivation Process
1. **Substrate Mixing:** Mix 100kg lightwood sawdust with 10kg rice bran, 2kg calcium carbonate, and 200g magnesium sulfate. Add clean water until a tight fistful holds shape without dripping (~60% moisture).
2. **Bagging & Steaming:** Pack bags tightly, insert PVC neck + cotton plug, and steam in a drum boiler for 3 hours. Cool completely for 12 hours in a clean space.
3. **Inoculation & Fruiting:** Add spawn under clean hands, incubate in a dark rack for 21 days until fully white, slit the bags, and mist lightly 3 times a day.

### 4. Monthly Profit Projection
- Each bag yields 600g–800g total across flushes (65 kg from 100 bags).
- 325 x 200g retail packs @ Rs. 200 = **Rs. 65,000 gross revenue**.

### 5. Fast Local Selling Playbook
Supply fresh 200g sealed trays with your branded sticker to 5 nearby grocery stores and post morning harvest photos in neighborhood WhatsApp groups.`,
    relatedCourseIds: ['course-10-dehydrated', 'course-07-frozen-snacks', 'course-12-compost'],
  },
  {
    id: 'course-02-spices',
    order: 2,
    titleSi: 'කුළුබඩු සහ තුනපහ පැකට්',
    titleEn: 'Spices & Curry Powder Packaging',
    category: 'Food',
    categorySi: 'ආහාර සහ කුළුබඩු',
    initialCostSi: 'රු. 5,000 - 10,000',
    initialCostEn: 'Rs. 5,000 - 10,000',
    monthlyIncomeSi: 'රු. 40,000 - 90,000',
    monthlyIncomeEn: 'Rs. 40,000 - 90,000',
    isFree: true,
    price: 0,
    icon: 'flame',
    accentColor: '#FF4D6D',
    thumbnail: IMG_SPICES_FOOD,
    curiosityHooksSi: [
      'අමු මිරිස්, කහ සහ තුනපහ තොග මිලට ගන්නා ප්‍රධාන ස්ථාන',
      'ගෙදරදීම රසවත් බැදපු තුනපහ වට්ටෝරුව සහ ප්‍රමිතිය',
      'විදුලි හීට් සීලරයකින් ආකර්ෂණීය පැකට් නිමාව',
      'දේශීය හා විදේශීය ගනුදෙනුකරුවන් සඳහා බෝතල් හා පවුච් ඇසුරුම්',
      'කඩවල් 20කට දිනපතා තොග බෙදාහැරීමේ මිල නියමය',
    ],
    curiosityHooksEn: [
      'Wholesale sourcing from Pettah, Dambulla & Matale spice traders',
      'Authentic Sri Lankan roasted curry powder ratio for repeat buyers',
      'Heat-sealing moisture-proof pouches for 6-month shelf life',
      'Gift-grade glass jar & export pouch labeling rules',
      'Pricing formulas for 20+ retail shops & overseas gift orders',
    ],
    previewLessonSi:
      'සෑම ශ්‍රී ලාංකේය නිවසකම දිනපතා අවශ්‍ය වන පිරිසිදු මිරිස්, කහ සහ බැදපු තුනපහ පැකට් ව්‍යාපාරය ස්ථාවර ආදායමක් ලබා දෙයි.',
    previewLessonEn:
      'Every Sri Lankan kitchen buys chili, turmeric, and roasted curry powder weekly—making pure home-packed spices a reliable repeat-purchase business.',
    fullContentSi: `### 1. පිරිසිදු ගෘහස්ථ තුනපහ ව්‍යාපාරයේ රහස
වෙළඳපොළේ බාල මිශ්‍ර කුළුබඩු නිසා පාරිභෝගිකයන් විශ්වාසදායක "ගෙදර හදපු පිරිසිදු තුනපහ" සොයමින් සිටී. සෝදා, අව්වේ වියළා, බැද අඹරා ඇසුරුම් කිරීමෙන් ඔබේ සන්නාමය ඉක්මනින් ජනප්‍රිය වේ.

### 2. ආරම්භක උපකරණ හා පිරිවැය
- **කුළුබඩු තොග (මිරිස්, කොත්තමල්ලි, සූදුරු, මහදුරු, කුරුඳු, කරපිංචා):** රු. 5,500
- **අත් හීට් සීලරය (Impulse Heat Sealer 8"):** රු. 2,800
- **ස්ටෑන්ඩ්-අප් පවුච් 200ක් සහ ස්ටිකර්:** රු. 1,700
- **මුළු ආරම්භක පිරිවැය:** ~රු. 10,000 (අසල කුළුබඩු මෝලකින් ඇඹරවීමෙන් යන්ත්‍ර වියදම ඉතිරි වේ!)

### 3. ජනප්‍රිය බැදපු තුනපහ රහස් අනුපාතය
- කොත්තමල්ලි 500g · සූදුරු 250g · මහදුරු 100g · කරදමුංගු/කරාබුනැටි 25g · රම්පේ/කරපිංචා වියළි කොළ 50g · සේර කැබලි 20g.
- මඳ ගින්නේ කබලේ සුවඳ හමන තෙක් බැද නිවෙන්නට හැර අඹරන්න.

### 4. ලාභ ගණනය
- 100g පැකට් එකක් නිෂ්පාදන වියදම ~රු. 135.
- තොග මිල රු. 190 | සිල්ලර මිල රු. 240.
- මසකට පැකට් 500ක් විකිණීමෙන් **රු. 45,000+ ශුද්ධ ලාභයක්**!

### 5. විදේශගත ශ්‍රී ලාංකිකයන් ඉලක්ක කිරීම
රට යන අයට "Ceylon Spice Pack (1kg Combo)" ලෙස සකසා අලෙවි කිරීමෙන් එක් ඇණවුමකින් රු. 1,500+ ලාභ ලැබිය හැකිය.`,
    fullContentEn: `### 1. Why Homemade Pure Spices Sell Out Fast
Families actively seek chemical-free, washed, sun-dried, and freshly roasted curry powders instead of adulterated bulk packets.

### 2. Startup Capital & Toolkit
- **Raw Spices Batch (Chili, Coriander, Cumin, Fennel, Cinnamon, Curry Leaves):** Rs. 5,500
- **8-Inch Impulse Heat Sealer:** Rs. 2,800
- **200 Stand-Up Pouches + Brand Labels:** Rs. 1,700
- **Total Initial Capital:** ~Rs. 10,000 (use a nearby local grinding mill to avoid buying heavy machinery upfront)

### 3. Signature Roasted Curry Powder Ratio
- Coriander 500g · Cumin 250g · Fennel 100g · Cardamom/Cloves 25g · Dried Curry Leaves & Pandan 50g · Lemongrass 20g.
- Dry-roast slowly on low flame until aromatic, cool completely, then mill.

### 4. Profit Margin Breakdown
- 100g pack production cost: ~Rs. 135 | Wholesale: Rs. 190 | Retail: Rs. 240.
- Selling 500 packs/month yields **Rs. 45,000+ net profit**.

### 5. High-Margin Overseas Gift Combos
Bundle 5x 200g spice pouches into a vacuum-sealed "Sri Lankan Kitchen Pack" for expat families travelling abroad.`,
    relatedCourseIds: ['course-06-pickles', 'course-04-bites', 'course-10-dehydrated'],
  },
  {
    id: 'course-03-social-marketing',
    order: 3,
    titleSi: 'Facebook/TikTok අලෙවිකරණය',
    titleEn: 'Facebook & TikTok Home Business Marketing',
    category: 'Digital',
    categorySi: 'රූපලාවන්‍ය සහ අලෙවිය',
    initialCostSi: 'රු. 0 - 1,500',
    initialCostEn: 'Rs. 0 - 1,500',
    monthlyIncomeSi: 'ආදායම 3x වැඩි වේ',
    monthlyIncomeEn: '3x Sales Multiplier',
    isFree: true,
    price: 0,
    icon: 'megaphone',
    accentColor: '#3A86FF',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'රුපියලක්වත් නොගෙවා TikTok හි Views 50,000+ ගන්නා රහස',
      'Facebook Marketplace සහ Groups තුළ දිනපතා ඇණවුම් ගන්නා හැටි',
      'දුරකථනයෙන්ම වෘත්තීය නිෂ්පාදන ඡායාරූප ගැනීම',
      'රු. 1,000කින් නිවැරදිව Facebook Boost එකක් දැමීම',
      'WhatsApp Business Catalog හරහා ස්වයංක්‍රීය ඇණවුම් භාරගැනීම',
    ],
    curiosityHooksEn: [
      'Getting 50,000+ organic TikTok views without spending on ads',
      'Daily order blueprint using Facebook Marketplace & local groups',
      'Shooting studio-look product photos by a sunny window on any phone',
      'Running high-ROI Rs. 1,000 targeted Facebook Boost campaigns',
      'Automating orders with WhatsApp Business Catalog & quick replies',
    ],
    previewLessonSi:
      'ඔබ කොතරම් හොඳ නිෂ්පාදනයක් හැදුවත්, එය විකුණා ගැනීමට නොදන්නේ නම් ලාභ ලැබිය නොහැක. ඔබේ ස්මාර්ට් ජංගම දුරකථනයෙන්ම ඇණවුම් ලබාගන්නා ආකාරය ඉගෙන ගන්න.',
    previewLessonEn:
      'Even the best homemade product needs customers. Learn how to turn your smartphone into a daily order machine using TikTok, Facebook, and WhatsApp.',
    fullContentSi: `### 1. මුදල් වියදම් නොකර TikTok වලින් ඇණවුම් ගැනීම
ශ්‍රී ලංකාවේ ගෘහ ව්‍යාපාර සඳහා දැනට ඇති හොඳම නොමිලේ වෙළඳපොළ TikTok ය. ඔබේ නිෂ්පාදනය සාදන ආකාරය තත්පර 15–30ක කෙටි වීඩියෝ ලෙස (Behind-the-scenes) පළ කරන්න.
- **පළමු තත්පර 3 රහස:** "රු. 3,000න් පටන් ගත්ත මගේ ගෙදර ව්‍යාපාරය..." වැනි ආකර්ෂණීය ආරම්භයක් යොදන්න.
- **Location Tag:** ඔබේ නගරය (උදා: ගම්පහ, මහනුවර, ගාල්ල) සඳහන් කිරීමෙන් අවට ගනුදෙනුකරුවන් හමුවේ.

### 2. Facebook Groups & Marketplace උපක්‍රමය
- දේශීය ව්‍යාපාරික කණ්ඩායම්, නගර පාදක Buy & Sell කණ්ඩායම් 15කට සම්බන්ධ වන්න.
- මිල සහ WhatsApp අංකය පැහැදිලිව සටහන් කර, දිනකට උදේ 8.30 සහ රාත්‍රී 7.30ට පළ කරන්න.

### 3. දුරකථනයෙන්ම සුපිරි ඡායාරූප ගැනීම
- විදුලි පහන් නිවා ජනේලයක් අසල ස්වභාවික ආලෝකයෙන් ඡායාරූප ගන්න.
- පසුබිමට සුදු රෙද්දක් හෝ ලී ලෑල්ලක් තබන්න.

### 4. WhatsApp Business Catalog සැකසීම
ඔබේ සියලු නිෂ්පාදන මිල සමඟ WhatsApp Catalog එකට ඇතුළත් කරන්න. ගනුදෙනුකරුවන් "Price?" ඇසූ විට ක්ෂණිකව Catalog එක යැවීමෙන් විකුණුම් 3 ගුණයකින් වැඩි වේ.`,
    fullContentEn: `### 1. Getting Free Daily Orders on TikTok
TikTok gives local home businesses massive organic reach. Post 15–30 second behind-the-scenes clips showing packing, mixing, or unboxing orders.
- **The 3-Second Hook:** Start captions with relatable hooks like "Packing 20 homemade orders from my kitchen today..."
- **Local Discovery:** Mention your town/district in captions & hashtags so nearby buyers find you for cheap courier delivery.

### 2. Facebook Marketplace & Community Groups
- Join 15 active city-based Buy & Sell and Small Business groups.
- Post clear pricing + delivery options at 8:30 AM and 7:30 PM peak scroll times.

### 3. Window-Light Smartphone Photography
- Turn off harsh yellow ceiling bulbs and shoot beside a bright window on a clean white cloth or wooden tray.

### 4. WhatsApp Business Catalog Funnel
Upload every product with price and pack size into WhatsApp Business Catalog so buyers can tap and order in 2 clicks.`,
    relatedCourseIds: ['course-05-cakes', 'course-16-resin', 'course-20-gift-boxes'],
  },
  {
    id: 'course-04-bites',
    order: 4,
    titleSi: 'බයිට් වර්ග සෑදීම',
    titleEn: 'Crispy Bite Snacks & Mixtures',
    category: 'Bakery',
    categorySi: 'කේක් සහ කෙටි ආහාර',
    initialCostSi: 'රු. 4,500 - 8,000',
    initialCostEn: 'Rs. 4,500 - 8,000',
    monthlyIncomeSi: 'රු. 45,000 - 95,000',
    monthlyIncomeEn: 'Rs. 45,000 - 95,000',
    isFree: false,
    price: 500,
    icon: 'cookie',
    accentColor: '#FFBE0B',
    thumbnail: IMG_BAKERY_PICKLES,
    curiosityHooksSi: [
      'මුරුක්කු, මික්ස්චර් සහ කඩල පෙඟෙන්නේ නැතිව මාස 2ක් කල් තබා ගන්නා රහස',
      'කඩවල් 30කට බෙදාහරින රු. 100 සහ රු. 200 පැකට් පිරිවැය වගුව',
      'තෙල් උරා ගැනීම 40%කින් අඩු කරන බැදුම් උෂ්ණත්ව රහස',
      'සුපිරි ක්‍රිස්පි බටු මෝජු සහ කොස් ඇට බයිට් වට්ටෝරු 5',
      'කඩ හිමියන් අතේ තබා විකුණන (Consignment vs Cash) ගිවිසුම් ක්‍රමය',
    ],
    curiosityHooksEn: [
      'Secret frying method to keep murukku & mixtures crispy for 60 days',
      'Exact unit-cost sheet for Rs. 100 & Rs. 200 retail shop pouches',
      'Oil-temperature trick that cuts cooking oil absorption by 40%',
      '5 high-demand recipes: Spicy Mixture, Murukku, Cassava & Chickpea Bites',
      'How to place display strips in 30 local groceries with zero rejection',
    ],
    previewLessonSi:
      'ගමේ කඩේ සිට සුපිරි වෙළඳසැල් දක්වා දිනපතාම අලෙවි වන බයිට් පැකට් ව්‍යාපාරය ආරම්භ කිරීමට අවශ්‍ය වන්නේ ඔබේ කුස්සියේ ඇති තාච්චිය සහ රු. 4,500ක් පමණි. නමුත් බොහෝ දෙනෙක් අසමත් වන්නේ දින 5කින් පැකට් පෙඟී යාම නිසයි...',
    previewLessonEn:
      'Local bite packets sell every single day at neighbourhood shops and supermarkets. You only need your kitchen wok and Rs. 4,500—yet most beginners fail because snacks go soggy in 5 days...',
    fullContentSi: `### 1. ක්‍රිස්පි බව මාස 2ක් රඳවා ගැනීමේ රහස
- බැද ගත් වහාම තෙල් පෙරන කඩදාසි මත හොඳින් නිවෙන්නට හරින්න (උණුසුම තිබියදී සීල් කළහොත් ජල වාෂ්ප සෑදී පෙඟේ).
- BOPP + CPP ලැමිනේටඩ් පැකට් භාවිතා කරන්න.

### 2. වට්ටෝරු 5 (වෙළඳපොළේ වැඩිම ඉල්ලුම)
1. **ස්පයිසි සිංහල මික්ස්චර්:** කඩල පිටි සේව්, බැදපු රටකජු, කරපිංචා, බැදපු පරිප්පු, මිරිස් කුඩු හා සුදුලූණු පවුඩර්.
2. **බටර් මුරුක්කු:** හාල් පිටි 500g, උඳු පිටි 150g, බටර් 50g, අසමෝදගම් හා තල.
3. **මඤ්ඤොක්කා චිප්ස් (Chili & Lime)** · **බැදපු කඩල** · **රටකජු ක්‍රන්ච්**.

### 3. පිරිවැය හා ආදායම
- කිලෝ 1ක් සෑදීමට ~රු. 720. 50g පැකට් 20ක් ලැබේ (පැකට් 1ක් රු. 36). කඩේට රු. 65ට දී රු. 100ට විකුණයි.
- දිනකට පැකට් 60ක් විකිණීමෙන් මසකට **රු. 52,000+ ශුද්ධ ලාභයක්**!`,
    fullContentEn: `### 1. Keeping Snacks Crispy for 60 Days
- Always cool fried snacks to complete room temperature on oil-absorbing sheets before sealing—trapped warmth creates moisture.
- Use BOPP/CPP laminated pouches with an impulse sealer.

### 2. Top 5 High-Velocity Recipes
1. **Spicy Sri Lankan Mixture:** Gram flour sev, roasted peanuts, split dal, crispy curry leaves & garlic-chili dust.
2. **Butter Murukku:** 500g rice flour, 150g urad dal flour, 50g butter, omum seeds & sesame.
3. **Chili-Lime Cassava Chips** · **Masala Fried Chickpeas** · **Spiced Peanuts**.

### 3. Unit Economics & Profit
- 1kg batch costs ~Rs. 720 -> yields 20 x 50g packs (Rs. 36 each). Supply shops at Rs. 65 (MRP Rs. 100).
- 60 packs/day = **Rs. 52,000+ monthly net profit**.`,
    relatedCourseIds: ['course-02-spices', 'course-07-frozen-snacks', 'course-06-pickles'],
  },
  {
    id: 'course-05-cakes',
    order: 5,
    titleSi: 'කේක් සහ බේකරි',
    titleEn: 'Home Cake Baking & Icing',
    category: 'Bakery',
    categorySi: 'කේක් සහ කෙටි ආහාර',
    initialCostSi: 'රු. 6,000 - 15,000',
    initialCostEn: 'Rs. 6,000 - 15,000',
    monthlyIncomeSi: 'රු. 50,000 - 120,000',
    monthlyIncomeEn: 'Rs. 50,000 - 120,000',
    isFree: false,
    price: 500,
    icon: 'cake',
    accentColor: '#FF4D6D',
    thumbnail: IMG_BAKERY_PICKLES,
    curiosityHooksSi: [
      'අවන් එකක් නැතිව ගෑස් ලිපේම සුපිරි බටර් කේක් සාදන ක්‍රමය',
      'ලංකාවේ දේශගුණයට දිය නොවන බටර් අයිසිං රහස් වට්ටෝරුව',
      'කේක් කිලෝ 1ක නිවැරදි මිල ගණනය (විදුලි/ගෑස් බිල් ඇතුළුව)',
      'උපන්දින කේක් සහ Bento Cake ඇණවුම් ලබාගන්නා WhatsApp පෝස්ටර්',
      'Jar Cakes සහ Cupcakes කාර්යාල සඳහා අලෙවි කිරීම',
    ],
    curiosityHooksEn: [
      'Baking fluffy butter cakes even without an electric oven (stovetop method)',
      'Heat-stable Sri Lankan buttercream recipe that never melts in humidity',
      'Exact 1kg cake pricing calculator including gas/electricity & boxes',
      'Viral Bento Cake & Birthday Cake WhatsApp ordering workflow',
      'High-margin Jar Cakes & Cupcake boxes for offices and parties',
    ],
    previewLessonSi:
      'උපන්දින, සංවත්සර සහ සාද සඳහා අධික ඉල්ලුමක් ඇති බටර් කේක්, චොකලට් කේක් සහ Bento Cake නිවසේ සිටම සාදා ඉහළ ලාභ ලැබිය හැකිය. නමුත් නවකයන් වැඩි දෙනෙක් අසමත් වන්නේ අයිසිං දියවීම සහ මිල ගණනය වැරදීම නිසයි...',
    previewLessonEn:
      'Home-baked birthday cakes, chocolate fudge cakes, and mini Bento cakes enjoy huge year-round demand. Most home bakers struggle with humid-weather buttercream melting and underpricing...',
    fullContentSi: `### 1. ස්ථාවර බටර් කේක් සහ බටර් අයිසිං රහස
- **බටර් අයිසිං (දිය නොවන):** අයිසිං සීනි 500g, Shortening 150g + බටර් 100g, වැනිලා තේ හැඳි 1, උණු වතුර මේස හැඳි 1. Shortening මිශ්‍ර කිරීමෙන් උෂ්ණත්වයේදී අයිසිං දිය නොවී තදින් පවතී!
- **Bento Cake (ග්‍රෑම් 350):** පිරිවැය රු. 580 -> විකුණුම් මිල රු. 1,650 (ලාභය රු. 1,070).

### 2. මසකට රු. 80,000+ සැලසුම
- සතියකට Birthday Cakes 4ක් (ලාභය රු. 2,200 x 4 = රු. 8,800) + Bento Cakes 8ක් (ලාභය රු. 1,000 x 8 = රු. 8,000) = සතියට රු. 16,800 / මසකට **රු. 67,000–95,000+**.`,
    fullContentEn: `### 1. Humidity-Proof Buttercream Secret
- **Stable Frosting Ratio:** 500g sifted icing sugar, 150g bakery shortening + 100g butter, 1 tsp vanilla, 1 tbsp hot water. Blending shortening prevents melting in tropical heat.
- **Trendy Bento Cakes (350g):** Cost ~Rs. 580 -> Sell for Rs. 1,650 (Net profit Rs. 1,070 per box).

### 2. Monthly Rs. 80,000+ Baker Roadmap
- 4 custom 1kg cakes/week + 8 Bento cakes/week easily yields **Rs. 67,000–95,000 net monthly profit** from your home kitchen.`,
    relatedCourseIds: ['course-11-chocolates', 'course-03-social-marketing', 'course-20-gift-boxes'],
  },
  {
    id: 'course-06-pickles',
    order: 6,
    titleSi: 'අච්චාරු සහ චට්නි',
    titleEn: 'Traditional Achcharu & Chutneys',
    category: 'Food',
    categorySi: 'ආහාර සහ කුළුබඩු',
    initialCostSi: 'රු. 3,000 - 6,500',
    initialCostEn: 'Rs. 3,000 - 6,500',
    monthlyIncomeSi: 'රු. 35,000 - 70,000',
    monthlyIncomeEn: 'Rs. 35,000 - 70,000',
    isFree: false,
    price: 500,
    icon: 'jar',
    accentColor: '#2EC4B6',
    thumbnail: IMG_SPICES_FOOD,
    curiosityHooksSi: [
      'කල් තබා ගැනීමේ රසායනික නැතිව මාස 6ක් පුස් නොබැඳෙන අච්චාරු රහස',
      'වැඩිම ඉල්ලුම ඇති සිංහල අච්චාරු, මැලේ අච්චාරු සහ අඹ චට්නි වට්ටෝරු',
      'වීදුරු බෝතල් ජීවාණුහරණය (Vacuum Seal) කරන සරල ක්‍රමය',
      'කට්ට සම්බෝල, ලුණු දෙහි සහ බැදපු හාල්මැස්සන් බෝතල් පෙළ',
      'රට යන අය සහ සුපිරි වෙළඳසැල් සඳහා ආකර්ෂණීය ලේබල් සැකසුම',
    ],
    curiosityHooksEn: [
      'Preservative-free 6-month shelf life through vinegar & oil-seal physics',
      'Signature Sinhala Achcharu, Malay Pickle & Spicy Mango Chutney recipes',
      'Home water-bath glass jar vacuum sealing technique',
      'High-demand Lunudehi, Katta Sambol & Crispy Sprats jar line',
      'Designing compliant jar labels for supermarkets & gift travelers',
    ],
    previewLessonSi:
      'සිංහල අච්චාරු, අඹ චට්නි සහ ලුණු දෙහි වලට දේශීයව මෙන්ම විදේශගත ලාංකිකයන්ගෙන්ද ඉතා ඉහළ ඉල්ලුමක් පවතී. නමුත් පුස් බැඳීම වළක්වන රහස නොදැන ඇරඹීමෙන් පාඩු සිදුවේ...',
    previewLessonEn:
      'Traditional Achcharu, Mango Chutney, and Lunudehi enjoy massive demand locally and among Sri Lankans abroad. Without proper moisture & jar sterilization, jars spoil early...',
    fullContentSi: `### 1. පුස් නොබැඳ මාස 6ක් තබා ගන්නා රහස
- කිසිම අමු එළවළුවක ජලය තිබිය නොහැක. ලුණු සහ විනාකිරි වල තම්බා හොඳින් වියළා, බෝතල් උණු වතුරේ තම්බා (Sterilize) පිරවිය යුතුය.
- මතුපිට තල තෙල් හෝ අබ තෙල් ස්තරයක් (Oil seal) තැබීමෙන් වාතය ඇතුළු නොවේ.

### 2. ලාභදායී බෝතල් 4
1. **මැලේ අච්චාරු (350g):** පිරිවැය රු. 240 -> විකුණුම රු. 550.
2. **රටඉඳි සහ අඹ චට්නි (350g):** පිරිවැය රු. 260 -> විකුණුම රු. 600.
3. **සීනි සම්බෝල / කට්ට සම්බෝල බෝතල්** · **ලුණු දෙහි**.`,
    fullContentEn: `### 1. Zero-Mold 6-Month Preservation Method
- Remove all raw moisture via blanching in spiced vinegar, sun/pan drying, and filling into boiling-water sterilized glass jars.
- Top jars with a thin layer of heated mustard/sesame oil before sealing.

### 2. Best-Selling Jar Economics
- **Malay Achcharu (350g):** Cost Rs. 240 -> Retail Rs. 550.
- **Date & Mango Chutney (350g):** Cost Rs. 260 -> Retail Rs. 600.
- Add Seeni Sambol & Lunudehi to raise average order value per customer.`,
    relatedCourseIds: ['course-02-spices', 'course-04-bites', 'course-10-dehydrated'],
  },
  {
    id: 'course-07-frozen-snacks',
    order: 7,
    titleSi: 'Frozen කෙටි ආහාර',
    titleEn: 'Frozen Short Eats & Rolls',
    category: 'Bakery',
    categorySi: 'කේක් සහ කෙටි ආහාර',
    initialCostSi: 'රු. 5,000 - 9,000',
    initialCostEn: 'Rs. 5,000 - 9,000',
    monthlyIncomeSi: 'රු. 55,000 - 110,000',
    monthlyIncomeEn: 'Rs. 55,000 - 110,000',
    isFree: false,
    price: 500,
    icon: 'utensils',
    accentColor: '#3A86FF',
    thumbnail: IMG_BAKERY_PICKLES,
    curiosityHooksSi: [
      'කාර්යබහුල පවුල් සඳහා "Ready-to-Fry" රෝල්ස්, කට්ලට් සහ පැටිස් සැකසීම',
      'අධිශීතකරණයේදී පැන්කේක් සහ බ්‍රෙඩ් ක්‍රම්බ්ස් ගැලවී නොයන රහස',
      'පැකට් 10 බැගින් සකසා මහල් නිවාස හා WhatsApp වෙත විකිණීම',
      'සතිපතා කැන්ටින් සහ පාසල් ඇණවුම් ලබාගන්නා ආකාරය',
      'මාස 3ක් නැවුම් බව රැකෙන Frozen ඇසුරුම් ක්‍රමය',
    ],
    curiosityHooksEn: [
      'Prepping Ready-to-Fry Rolls, Cutlets, Patties & Samosas for busy families',
      'Batter & breadcrumb coating secret so frozen rolls never crack when fried',
      'Packing 10-piece freezer trays for apartments & working moms',
      'Landing recurring weekly orders from office canteens & events',
      'Flash-freezing on trays first so pieces never stick together',
    ],
    previewLessonSi:
      'රැකියාවල නිරත මව්වරුන්ට උදෑසන දරුවන්ගේ කෑම පෙට්ටියට හෝ හදිසි අමුත්තන්ට විනාඩි 5න් බැදගත හැකි Frozen රෝල්ස් සහ කට්ලට් පැකට් අද ඉතාමත් ජනප්‍රියයි...',
    previewLessonEn:
      'Working parents gladly pay a premium for Ready-to-Fry frozen rolls, cutlets, and samosas they can fry in 5 minutes for school lunchboxes and unexpected guests...',
    fullContentSi: `### 1. Frozen Short Eats තාක්ෂණය
- **Flash-Freezing:** බ්‍රෙඩ් ක්‍රම්බ්ස් තැවරූ රෝල්ස් එක පිට එක නොතබා තැටියක අතුරා පැය 2ක් ෆ්‍රීසරයේ තද වන්නට හැර ඉන්පසු Zip-lock පැකට් වලට දමන්න.
- **ඉරි නොතැලෙන බැටර්:** බිත්තර සුදු මදය + කෝන් ෆ්ලවර් මේස හැඳි 1ක් මිශ්‍ර කරන්න.

### 2. පැකට් 10 ලාභය
- රෝල්ස් 10 පැකට්ටුවක් නිෂ්පාදන වියදම ~රු. 420 -> විකුණුම් මිල රු. 850.
- දිනකට පැකට් 6ක් විකිණීමෙන් මසකට **රු. 75,000+ ලාභය**.`,
    fullContentEn: `### 1. Flash-Freezing & Anti-Crack Coating
- **Tray Freeze First:** Arrange coated rolls in a single layer on parchment trays for 2 hours until solid before transferring to zip-lock pouches—zero sticking!
- **No-Crack Batter:** Whisk 1 tbsp cornstarch into your flour dip so crusts stay intact from freezer to hot oil.

### 2. Profit Math
- Pack of 10 Chicken/Fish Rolls costs ~Rs. 420 -> sells at Rs. 850.
- Selling 6 packs/day generates **Rs. 75,000+ monthly profit**.`,
    relatedCourseIds: ['course-04-bites', 'course-01-mushroom', 'course-05-cakes'],
  },
  {
    id: 'course-08-soaps-candles',
    order: 8,
    titleSi: 'ඖෂධීය සබන් සහ ඉටිපන්දම්',
    titleEn: 'Herbal Soaps & Scented Candles',
    category: 'Crafts',
    categorySi: 'අත්කම් සහ නිර්මාණ',
    initialCostSi: 'රු. 5,500 - 11,000',
    initialCostEn: 'Rs. 5,500 - 11,000',
    monthlyIncomeSi: 'රු. 45,000 - 100,000',
    monthlyIncomeEn: 'Rs. 45,000 - 100,000',
    isFree: false,
    price: 500,
    icon: 'flame',
    accentColor: '#FF4D6D',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'Melt & Pour ක්‍රමයෙන් කොහොඹ, කහ, කෝමාරිකා සබන් පැයකින් සෑදීම',
      'වෙළඳපොළේ හොඳම Soy Wax සහ Natural Essential Oils මිලට ගන්නා තැන්',
      'දිය නොවී සුවඳ විහිදෙන සුවඳ ඉටිපන්දම් (Scented Jar Candles) වත් කිරීම',
      'හෝටල්, ස්පා සහ මංගල තෑගි (Wedding Favors) ඇණවුම් ලබාගැනීම',
      'සබන් කැටයකින් 200% ලාභ ලබන ඇසුරුම් කලාව',
    ],
    curiosityHooksEn: [
      'Crafting Neem, Turmeric & Aloe Vera Melt-and-Pour soaps safely in 1 hour',
      'Where to source pure Soy Wax, Glycerin Base & Essential Oils in Sri Lanka',
      'Pouring Scented Jar Candles with perfect fragrance throw & zero tunneling',
      'Landing bulk orders from boutique hotels, spas & wedding favors',
      'Eco-kraft packaging that doubles retail perceived value',
    ],
    previewLessonSi:
      'රසායනික ද්‍රව්‍ය වලින් තොර කොහොඹ, කස්තුරි කහ සහ කෝමාරිකා ඖෂධීය සබන් සහ සුවඳ ඉටිපන්දම් වලට දැන් සුපිරි ඉල්ලුමක් ඇත. කෝස්ටික් සෝඩා නැතිව ආරක්ෂිතව සාදන හැටි ඉගෙන ගන්න...',
    previewLessonEn:
      'Natural neem, wild turmeric, and aloe herbal soaps plus soy scented candles enjoy huge boutique demand. Learn the safe Melt-and-Pour method without handling harsh lye...',
    fullContentSi: `### 1. Melt & Pour ඖෂධීය සබන් සෑදීම
- **අමුද්‍රව්‍ය:** Glycerin Soap Base 1kg (රු. 1,600), කස්තුරි කහ කුඩු/කොහොඹ යුෂ/කෝමාරිකා ජෙල්, විටමින් E කරල් 4, සුවඳ තෙල් (Essential oil).
- 1kg වලින් 100g සබන් කැට 10ක් සෑදේ (පිරිවැය රු. 210 -> විකුණුම රු. 550).

### 2. Soy Wax සුවඳ ඉටිපන්දම්
- Soy wax 65°C ට උණු කර, 55°C දී Lavender/Citronella/Vanilla තෙල් 8%ක් එක් කර වීදුරු බඳුන්වලට වත් කරන්න.`,
    fullContentEn: `### 1. Safe Melt & Pour Herbal Soap Formula
- 1kg Glycerin Base (Rs. 1,600) + herbal extracts (Turmeric, Neem, Aloe) + Vitamin E + Essential Oil yields 10 x 100g luxury bars.
- Unit cost ~Rs. 210 -> Retail Rs. 550 (160%+ profit).

### 2. Scented Soy Candle Pouring
- Melt pure soy wax to 65°C, add 8% fragrance oil at 55°C for strong scent throw, and pour into amber glass jars with cotton wicks.`,
    relatedCourseIds: ['course-17-skincare', 'course-20-gift-boxes', 'course-16-resin'],
  },
  {
    id: 'course-09-plants',
    order: 9,
    titleSi: 'විසිතුරු පැළ සහ පතොක්',
    titleEn: 'Ornamental Plants & Succulents',
    category: 'Agro',
    categorySi: 'වගා සහ පැළ තවාන්',
    initialCostSi: 'රු. 2,500 - 5,000',
    initialCostEn: 'Rs. 2,500 - 5,000',
    monthlyIncomeSi: 'රු. 30,000 - 70,000',
    monthlyIncomeEn: 'Rs. 30,000 - 70,000',
    isFree: false,
    price: 500,
    icon: 'flower',
    accentColor: '#2EC4B6',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'එක් මව් පැළයකින් පත්‍ර මගින් පතොක් (Succulents) 20ක් බෝ කරන රහස',
      'මුල් කුණු නොවන නිවැරදි පස් මිශ්‍රණය (Potting Mix)',
      'කුඩා සෙරමික් හා සිමෙන්ති පෝච්චි නිවසේදීම සාදා වටිනාකම 5x කිරීම',
      'කූරියර් මගින් පැළ ආරක්ෂිතව රට පුරා යවන ඇසුරුම් ක්‍රමය',
      'කාර්යාල මේස සඳහා Indoor Plants තොග අලෙවිය',
    ],
    curiosityHooksEn: [
      'Propagating 20+ baby succulents from a single mother plant via leaf pulling',
      'Fast-draining potting mix formula so roots never rot in Sri Lankan rain',
      'Making mini cement & ceramic-look pots at home to 5x selling price',
      'Safe cardboard-roll courier packaging to ship live plants islandwide',
      'Selling Lucky Bamboo, Snake Plants & Desk Succulents to offices',
    ],
    previewLessonSi:
      'ගෙවතු අලංකරණය සහ කාර්යාල මේස සඳහා පතොක්, සක්‍යුලන්ට් සහ Indoor පැළ වලට විශාල වෙළඳපොළක් ඇත. එක් පැළයකින් 20ක් බෝ කරන ක්‍රමය දැනගන්න...',
    previewLessonEn:
      'Indoor desk plants, cacti, and succulents command high prices on social media. Learn how one Rs. 500 mother plant multiplies into 20 saleable plants...',
    fullContentSi: `### 1. පත්‍ර මගින් පැළ බෝ කිරීම (Leaf Propagation)
- සක්‍යුලන්ට් පත්‍ර ප්‍රවේශමෙන් ගලවා දින 3ක් වියළි සෙවණේ තබා (Callus වීමට) වියළි කොහුබත් හා වැලි මිශ්‍රණයක් මත තබන්න. සති 3න් මුල් සහ කුඩා පැළ හටගනී!

### 2. සිමෙන්ති මිනි පෝච්චි මගින් 5x ලාභය
- පැළය පමණක් රු. 200යි. නමුත් ඔබ සෑදූ පේන්ට් කළ මිනි පෝච්චියක සිටුවා රු. 850–1,200ට අලෙවි කළ හැකිය.`,
    fullContentEn: `### 1. Leaf Propagation Multiplier
- Gently twist healthy succulent leaves, let ends dry for 3 days to callus, then lay on moist coco-peat + river sand. New roots & rosettes sprout in 21 days.

### 2. Value-Added Mini Planters
- A bare plant sells for Rs. 200; potted in a homemade painted cement/terracotta pot, it easily sells for Rs. 850–1,200 as a desk gift.`,
    relatedCourseIds: ['course-13-nursery', 'course-12-compost', 'course-15-macrame'],
  },
  {
    id: 'course-10-dehydrated',
    order: 10,
    titleSi: 'විජලනය කළ ආහාර',
    titleEn: 'Dehydrated Fruits & Vegetables',
    category: 'Food',
    categorySi: 'ආහාර සහ කුළුබඩු',
    initialCostSi: 'රු. 4,000 - 12,000',
    initialCostEn: 'Rs. 4,000 - 12,000',
    monthlyIncomeSi: 'රු. 40,000 - 85,000',
    monthlyIncomeEn: 'Rs. 40,000 - 85,000',
    isFree: false,
    price: 500,
    icon: 'sun',
    accentColor: '#FFBE0B',
    thumbnail: IMG_SPICES_FOOD,
    curiosityHooksSi: [
      'අඹ, අන්නාසි, කොස් සහ බිම් මල් සූර්ය විජලනය (Solar Dryer) මගින් වියළීම',
      'පළතුරු කළු නොවී ස්වභාවික පැහැය රැකගන්නා ලෙමන්-ලුණු ප්‍රතිකාරය',
      'විදේශගත ශ්‍රී ලාංකිකයන්ට කොස්, පොළොස්, දෙල් පැකට් අපනයන පරාසය',
      'සීනි නැති Healthy Fruit Snacks (සෞඛ්‍යාරක්ෂිත අතුරුපස) අලෙවිය',
      'වසරක් කල් තබා ගැනීමේ ඇසුරුම් ප්‍රමිතිය',
    ],
    curiosityHooksEn: [
      'Solar-drying Mango, Pineapple, Jakfruit & Oyster Mushrooms with zero electricity',
      'Preventing browning using natural citrus & salt pre-treatment',
      'High-demand dehydrated Jakfruit, Polos & Breadfruit packs for travelers',
      'Marketing zero-sugar Healthy Fruit Chips to gyms & parents',
      'Moisture-barrier packaging for 12-month shelf stability',
    ],
    previewLessonSi:
      'වාරයට අපතේ යන අඹ, අන්නාසි, කොස් සහ ඔබ වගා කරන බිම් මල් විජලනය කර කල් තබා ගැනීමෙන් ඉතා ඉහළ මිලකට අලෙවි කළ හැකිය...',
    previewLessonEn:
      'Turn seasonal mangoes, pineapple, jakfruit, and surplus oyster mushrooms into high-value dehydrated packs with a 1-year shelf life...',
    fullContentSi: `### 1. වර්ණය රැකගෙන විජලනය කිරීම
- පළතුරු මිලිමීටර් 4 ඝනකමට පෙති කපා දෙහි යුෂ මිශ්‍ර වතුරේ විනාඩි 3ක් පොඟවා වියළීමෙන් ස්වභාවික රන්වන් පැහැය රැකේ.
- පොළොස් සහ කොස් විනාඩි 5ක් හුමාලයේ තම්බා (Blanching) වියළන්න.

### 2. ලාභදායී වෙළඳපොළ
- වියළි අන්නාසි / අඹ 100g පැකට්ටුවක් රු. 550–750 අතර මිලකට කැෆේ සහ විදේශ ගමන් බෑග් සඳහා අලෙවි වේ.`,
    fullContentEn: `### 1. Color-Lock Pre-Treatment
- Slice fruits to 4mm uniform thickness and dip in lemon water for 3 minutes before solar drying to keep bright golden hues.
- Steam-blanch tender jakfruit/polos for 5 minutes prior to drying.

### 2. High-Value Pricing
- 100g packs of naturally sweet dried pineapple or mango retail at Rs. 550–750 with 3x margin over fresh fruit.`,
    relatedCourseIds: ['course-01-mushroom', 'course-02-spices', 'course-06-pickles'],
  },
  {
    id: 'course-11-chocolates',
    order: 11,
    titleSi: 'රසකැවිලි සහ චොකලට්',
    titleEn: 'Homemade Sweets & Chocolates',
    category: 'Bakery',
    categorySi: 'කේක් සහ කෙටි ආහාර',
    initialCostSi: 'රු. 3,500 - 7,500',
    initialCostEn: 'Rs. 3,500 - 7,500',
    monthlyIncomeSi: 'රු. 40,000 - 90,000',
    monthlyIncomeEn: 'Rs. 40,000 - 90,000',
    isFree: false,
    price: 500,
    icon: 'candy',
    accentColor: '#FF4D6D',
    thumbnail: IMG_BAKERY_PICKLES,
    curiosityHooksSi: [
      'අවන් හෝ ශීතකරණයෙන් පිටත දිය නොවන Compound Chocolate Tempering ක්‍රමය',
      'රටකජු, රටඉඳි, සහ කිතුල් හකුරු යෙදූ ශ්‍රී ලාංකේය Luxury Chocolates',
      'අවුරුදු සහ උත්සව සඳහා කිරිටොෆි, පොල් ටොෆි සහ තල ගුලි ගිෆ්ට් බොක්ස්',
      'සිලිකන් අච්චු සහ ගෝල්ඩ් ෆොයිල් ඔතන ආකාරය',
      'වැලන්ටයින්, උපන්දින හා ආයතනික තෑගි ඇණවුම්',
    ],
    curiosityHooksEn: [
      'Tempering compound chocolate so bars stay glossy & firm at room temp',
      'Signature Sri Lankan fillings: Kithul Jaggery, Roasted Cashew & Dates',
      'Festive Milk Toffee, Coconut Toffee & Sesame Roll gift assortments',
      'Silicone mold casting & gold-foil wrapping techniques',
      'Landing bulk orders for weddings, birthdays & corporate gifts',
    ],
    previewLessonSi:
      'සෑම උත්සව සමයකම සහ උපන්දින තෑගි පෙට්ටි සඳහා අවශ්‍ය වන ගෙදර සාදන චොකලට්, මිල්ක් ටොෆි සහ කජු පැණි රසකැවිලි ව්‍යාපාරය ඉතා ඉක්මනින් ආදායම් ගෙන දෙයි...',
    previewLessonEn:
      'Artisan homemade chocolates, creamy milk toffees, and cashew sweets have booming demand across birthdays, Avurudu, and corporate gift boxes...',
    fullContentSi: `### 1. Double-Boiler Chocolate Tempering
- වතුර බින්දුවක්වත් චොකලට් එකට නොවැටෙන සේ Double Boiler ක්‍රමයෙන් උණු කරන්න.
- මැදට බැදපු කජු, රටඉඳි හෝ කිතුල් පැණි Caramel දමා සිලිකන් අච්චු වලට වත් කරන්න.

### 2. තෑගි පෙට්ටි මිල
- කැබලි 12 Luxury Chocolate Box එකක් පිරිවැය රු. 520 -> විකුණුම රු. 1,450.`,
    fullContentEn: `### 1. Glossy Double-Boiler Method
- Never let a single drop of steam enter melted chocolate. Fill silicone molds halfway, drop in roasted cashew or kithul caramel, and seal with a second layer.

### 2. Gift Box Margins
- A 12-piece assorted box costs ~Rs. 520 to craft and retails effortlessly at Rs. 1,450.`,
    relatedCourseIds: ['course-05-cakes', 'course-20-gift-boxes', 'course-03-social-marketing'],
  },
  {
    id: 'course-12-compost',
    order: 12,
    titleSi: 'කාබනික පොහොර',
    titleEn: 'Organic Compost & Liquid Fertilizer',
    category: 'Agro',
    categorySi: 'වගා සහ පැළ තවාන්',
    initialCostSi: 'රු. 2,000 - 4,500',
    initialCostEn: 'Rs. 2,000 - 4,500',
    monthlyIncomeSi: 'රු. 28,000 - 60,000',
    monthlyIncomeEn: 'Rs. 28,000 - 60,000',
    isFree: false,
    price: 500,
    icon: 'recycle',
    accentColor: '#2EC4B6',
    thumbnail: IMG_MUSHROOM_SPICES,
    curiosityHooksSi: [
      'කුස්සියේ ඉවතලන ද්‍රව්‍ය සහ ගෙවතු කොළ වලින් ගඳ නැතිව දින 30න් කොම්පෝස්ට්',
      'මල් සහ එළවළු වගාවට අධි පෝෂණීය දියර පොහොර (Liquid Bio-Fertilizer) සෑදීම',
      'කිලෝ 2 සහ කිලෝ 5 පැකට් ලෙස පැළ තවාන් වලට බෙදාහැරීම',
      'බිම් මල් වගාවෙන් ඉවතලන මලු (Spent Substrate) පොහොර බවට හැරවීම',
      'නගරබද ගෙවතු වගාකරුවන් ඉලක්ක කර අලෙවිය',
    ],
    curiosityHooksEn: [
      'Odor-free 30-day aerobic composting using kitchen scraps & garden leaves',
      'Brewing high-potency Banana Peel & Fish Amino liquid fertilizers',
      'Packing 2kg & 5kg branded bags for plant nurseries & home gardeners',
      'Turning spent mushroom grow bags into premium black potting gold',
      'Selling directly to urban apartment & rooftop gardening groups',
    ],
    previewLessonSi:
      'නගරබද ගෙවතු වගාව ජනප්‍රිය වීමත් සමඟ ගඳ නැති පිරිසිදු කාබනික කොම්පෝස්ට් සහ දියර පොහොර බෝතල් සඳහා විශාල ඉල්ලුමක් ඇත...',
    previewLessonEn:
      'With urban rooftop gardening booming, odor-free organic compost bags and bottled liquid plant tonics offer high margins with almost zero raw-material cost...',
    fullContentSi: `### 1. දින 30 ගඳ නැති කොම්පෝස්ට් ක්‍රමය
- කොළ පැහැති ද්‍රව්‍ය (Nitrogen) 1 කොටසකට වියළි කොළ/ලී කුඩු (Carbon) 2 කොටසක් මිශ්‍ර කරන්න. සතියකට වරක් පෙරළන්න.
- **කෙසෙල් ලෙලි දියර පොහොර:** කෙසෙල් ලෙලි වතුරේ දින 5ක් පල් කර පෙරා බෝතල් කරන්න (Potassium බහුලයි).`,
    fullContentEn: `### 1. Odor-Free 2:1 Carbon-Nitrogen Formula
- Layer 2 parts dry leaves/sawdust with 1 part kitchen greens and aerate weekly. Sift through a 1/4" mesh for premium retail texture.
- **Banana Peel Bloom Tonic:** Steep chopped peels in water for 5 days, strain, and bottle in 500ml sprays for flowering plants.`,
    relatedCourseIds: ['course-13-nursery', 'course-09-plants', 'course-01-mushroom'],
  },
  {
    id: 'course-13-nursery',
    order: 13,
    titleSi: 'එළවළු පැළ තවාන',
    titleEn: 'Vegetable Seedling Nursery',
    category: 'Agro',
    categorySi: 'වගා සහ පැළ තවාන්',
    initialCostSi: 'රු. 3,000 - 6,000',
    initialCostEn: 'Rs. 3,000 - 6,000',
    monthlyIncomeSi: 'රු. 35,000 - 75,000',
    monthlyIncomeEn: 'Rs. 35,000 - 75,000',
    isFree: false,
    price: 500,
    icon: 'leaf',
    accentColor: '#2EC4B6',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'Nursery Trays වල නිරෝගී මිරිස්, තක්කාලි, වම්බටු සහ ගෝවා පැළ තවාන් දැමීම',
      'පැළ කුණු වීම (Damping-off) වළක්වන ජීවාණුහරණ කොහුබත් මාධ්‍යය',
      'සති 3න් විකිණීමට සූදානම් පැළ තවාන් චක්‍රය',
      'ගෙවතු වගා Combo Pack (පැළ 10ක් + කොම්පෝස්ට්) ලෙස විකිණීම',
      'සතිපතා පොළ සහ කෘෂි වෙළඳසැල් සමඟ සම්බන්ධ වීම',
    ],
    curiosityHooksEn: [
      'Raising vigorous chili, tomato, brinjal & cabbage seedlings in plug trays',
      'Sterilized coco-peat media mix that prevents seedling damping-off',
      '21-day rotating nursery cycle for continuous weekly income',
      'Selling Home Garden Starter Kits (10 seedlings + compost)',
      'Partnering with weekly polas & agro-shops for recurring bulk sales',
    ],
    previewLessonSi:
      'ඇට පැළ කිරීමට අපහසු බොහෝ ගෙවතු වගාකරුවන් කෙලින්ම නිරෝගී පැළ මිලදී ගැනීමට කැමතියි. රු. 3,000කින් නිවසේ මිදුලේ පැළ තවානක් අරඹමු...',
    previewLessonEn:
      'Home gardeners prefer buying sturdy 3-week-old seedlings rather than struggling with seed germination. Start a rotating tray nursery in your yard for Rs. 3,000...',
    fullContentSi: `### 1. Plug Tray තවාන් ක්‍රමය
- කොහුබත් + කාබනික කොම්පෝස්ට් (1:1) මිශ්‍රණයෙන් තැටි පුරවා දෙමුහුන් (Hybrid) බීජ සිටුවන්න.
- එක් පැළයක් රු. 25–40 අතර මිලකට අලෙවි වේ (පැළ 1,500කින් රු. 45,000+ මාසික ආදායම).`,
    fullContentEn: `### 1. Plug-Tray Nursery Cycle
- Fill 104-cell nursery trays with 1:1 washed coco-peat and sifted compost.
- Each healthy seedling retails at Rs. 25–40; turning over 1,500 plants/month generates Rs. 45,000+.`,
    relatedCourseIds: ['course-12-compost', 'course-09-plants', 'course-01-mushroom'],
  },
  {
    id: 'course-14-fish',
    order: 14,
    titleSi: 'විසිතුරු මසුන්',
    titleEn: 'Ornamental Fish Breeding',
    category: 'Agro',
    categorySi: 'වගා සහ පැළ තවාන්',
    initialCostSi: 'රු. 6,000 - 12,000',
    initialCostEn: 'Rs. 6,000 - 12,000',
    monthlyIncomeSi: 'රු. 40,000 - 85,000',
    monthlyIncomeEn: 'Rs. 40,000 - 85,000',
    isFree: false,
    price: 500,
    icon: 'fish',
    accentColor: '#3A86FF',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'ගප්පි, ප්ලැටි සහ ෆයිටර් (Betta) මසුන් සිමෙන්ති ටැංකි හෝ ප්ලාස්ටික් බේසම් වල බෝ කිරීම',
      'ක්ලෝරීන් ඉවත් කර ජලයේ ගුණාත්මකභාවය රැකගන්නා සරල ක්‍රම',
      'මිල අඩු ගෙදර සාදන මත්ස්‍ය ආහාර (Moina / Artemia / Egg yolk)',
      'මාළු පැටවුන් වේගයෙන් වර්ධනය කර වර්ණවත් කිරීම',
      'Aquarium වෙළඳසැල් වෙත තොග වශයෙන් අලෙවි කිරීම',
    ],
    curiosityHooksEn: [
      'Breeding Guppies, Mollies & Betta fighters in low-cost tubs & tanks',
      'Dechlorinating water & natural aquatic plant filtration',
      'Zero-cost live feed culturing (Moina & spirulina paste) for fast growth',
      'Color-enhancing feeding schedule before wholesale sale',
      'Supplying local pet shops & exporters on fixed weekly buy-back',
    ],
    previewLessonSi:
      'ශ්‍රී ලංකාවේ විසිතුරු මසුන් කර්මාන්තයට දේශීයව මෙන්ම අපනයන වෙළඳපොළේද ඉහළ ඉල්ලුමක් පවතී. ගප්පි සහ ෆයිටර් මසුන් නිවසේ මිදුලේ බෝ කරන ආකාරය ඉගෙන ගන්න...',
    previewLessonEn:
      'Guppies, Mollies, and Betta fish breed rapidly in small backyard tubs and have guaranteed local pet-shop buy-back demand...',
    fullContentSi: `### 1. ඉක්මන් ලාභ ලබන මසුන් වර්ග
- **Fancy Guppy (Tuxedo / Moscow Blue)** සහ **Betta (Fighter)**: දින 30කට වරක් පැටවුන් 30–60ක් ලැබේ.
- ගැහැණු සහ පිරිමි මසුන් වෙන් කර වැඩිම මිලක් ලැබෙන ජෝඩු ලෙස අලෙවි කරන්න.`,
    fullContentEn: `### 1. High-Demand Beginner Species
- Start with 4 breeding trios of Fancy Guppies (Moscow Blue / Red) and 2 Betta pairs in 60L plastic tubs with hornwort plants.
- Separate males and females at week 4 for vibrant fin development and higher wholesale rates.`,
    relatedCourseIds: ['course-09-plants', 'course-03-social-marketing', 'course-13-nursery'],
  },
  {
    id: 'course-15-macrame',
    order: 15,
    titleSi: 'මැක්‍රම් සහ ක්‍රොෂේ',
    titleEn: 'Macramé & Crochet Craft',
    category: 'Crafts',
    categorySi: 'අත්කම් සහ නිර්මාණ',
    initialCostSi: 'රු. 2,500 - 5,000',
    initialCostEn: 'Rs. 2,500 - 5,000',
    monthlyIncomeSi: 'රු. 35,000 - 75,000',
    monthlyIncomeEn: 'Rs. 35,000 - 75,000',
    isFree: false,
    price: 500,
    icon: 'scissors',
    accentColor: '#FFBE0B',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'මූලික ගැට 4න් (Square Knot, Spiral, Lark’s Head) Wall Hangings සහ Plant Hangers',
      'කපු නූල් (Cotton Cord) සහ ලී මුදු තොග මිලට ගන්නා ස්ථාන',
      'Crochet මගින් ළදරු සපත්තු, කී-ටැග් සහ බෑග් ගෙතීම',
      'විදේශිකයන් වැඩිපුර ගැවසෙන කැෆේ සහ බුටික් හෝටල් වලට විකිණීම',
      'Etsy සහ Instagram හරහා විදේශීය ඇණවුම් ලබාගැනීම',
    ],
    curiosityHooksEn: [
      'Mastering 4 core macramé knots to craft Wall Hangings & Plant Hangers',
      'Sourcing 3mm/4mm braided cotton cord & driftwood rings wholesale',
      'Trending crochet mini-bags, coasters, baby booties & floral keychains',
      'Selling boho decor to tourist villas, cafes & boutique gift shops',
      'Photographing & pricing handmade pieces for Instagram & Etsy buyers',
    ],
    previewLessonSi:
      'රු. 2,500ක් වැනි සුළු මුදලකින් නූල් බණ්ඩල් කිහිපයක් ගෙන රූපවාහිනිය නරඹන ගමන් විවේක වේලාවේදී ඉහළ මිලකට විකිණිය හැකි මැක්‍රම් සහ ක්‍රොෂේ නිර්මාණ කරමු...',
    previewLessonEn:
      'With just Rs. 2,500 in cotton cord and yarn, craft boho macramé plant hangers and crochet accessories during spare evening hours for high-margin boutique sales...',
    fullContentSi: `### 1. ප්‍රධාන මැක්‍රම් නිර්මාණ 3
- **Plant Hanger:** නූල් පිරිවැය රු. 320 -> විකුණුම රු. 1,400.
- **Wall Hanging (18 inch):** පිරිවැය රු. 650 -> විකුණුම රු. 2,800.
- **Crochet Sunflower Keychains:** පිරිවැය රු. 90 -> විකුණුම රු. 450.`,
    fullContentEn: `### 1. Best-Selling Craft Margins
- **Macramé Plant Hanger:** Cord cost Rs. 320 -> Sells at Rs. 1,400.
- **Boho Wall Hanging (18"):** Cost Rs. 650 -> Sells at Rs. 2,800.
- **Crochet Keychains & Coasters:** Fast-moving impulse gifts at Rs. 450–650.`,
    relatedCourseIds: ['course-09-plants', 'course-18-bags', 'course-20-gift-boxes'],
  },
  {
    id: 'course-16-resin',
    order: 16,
    titleSi: 'රෙසින් නිර්මාණ',
    titleEn: 'Epoxy Resin Art & Keychains',
    category: 'Crafts',
    categorySi: 'අත්කම් සහ නිර්මාණ',
    initialCostSi: 'රු. 6,000 - 11,000',
    initialCostEn: 'Rs. 6,000 - 11,000',
    monthlyIncomeSi: 'රු. 45,000 - 95,000',
    monthlyIncomeEn: 'Rs. 45,000 - 95,000',
    isFree: false,
    price: 500,
    icon: 'sparkles',
    accentColor: '#3A86FF',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'වැරදීම් නැතිව Crystal-Clear Epoxy Resin (2:1 / 3:1) මිශ්‍ර කරන නිවැරදි ක්‍රමය',
      'වායු බුබුළු (Air Bubbles) 100% ඉවත් කරන රහස් උපක්‍රමය',
      'වියළි මල් සහ නම් සටහන් කළ Personalized Keychains, Bookmarks සහ Photo Frames',
      'මංගල මල් කළඹ සදාකාලිකව සුරකින Resin Preservation සේවාව',
      'එක් Frame එකකින් රු. 3,000+ ලාභ ලබන අලෙවි සැලසුම',
    ],
    curiosityHooksEn: [
      'Exact 2:1 & 3:1 Epoxy Resin + Hardener mixing by weight for glass-clear curing',
      'Eliminating micro air bubbles without expensive vacuum chambers',
      'Personalized initial Keychains, Bookmarks, Coasters & Pressed-Flower Frames',
      'High-ticket Wedding Bouquet Preservation frames (Rs. 6,000–12,000/order)',
      'Safe ventilation, glove protection & silicone mold care',
    ],
    previewLessonSi:
      'තරුණ පරපුර අතර ඉතාමත් ජනප්‍රිය Personalized Keychains, මල් දැමූ Phone Cases සහ Photo Frames සෑදීමෙන් එක් ඇණවුමකින් ඉහළ ලාභ ලැබිය හැකිය...',
    previewLessonEn:
      'Personalized initial keychains, pressed-flower bookmarks, and resin photo frames are wildly popular gifts on Instagram and TikTok—with 3x–4x markup...',
    fullContentSi: `### 1. Resin මිශ්‍ර කිරීමේ රන් රීතිය
- කිසි විටෙක ඇස් ඇස් අනුමානයෙන් මිශ්‍ර නොකරන්න; ඩිජිටල් ග්‍රෑම් තරාදියකින් නිවැරදි 2:1 හෝ 3:1 බර අනුපාතයට මිනිත්තු 3ක් සෙමින් කලවම් කරන්න.
- **ආදායම:** අකුරු Keychain එකක් රු. 160 පිරිවැය -> රු. 650 විකුණුම!`,
    fullContentEn: `### 1. The Golden Weighing Rule
- Always weigh Resin & Hardener on a 0.1g digital scale and stir slowly for 3 full minutes to prevent sticky spots or bubbles.
- **Unit Margin:** Custom Letter Keychain costs ~Rs. 160 and sells for Rs. 650–850.`,
    relatedCourseIds: ['course-20-gift-boxes', 'course-03-social-marketing', 'course-08-soaps-candles'],
  },
  {
    id: 'course-17-skincare',
    order: 17,
    titleSi: 'ස්වභාවික රූපලාවන්‍ය',
    titleEn: 'Natural Herbal Skincare',
    category: 'Digital',
    categorySi: 'රූපලාවන්‍ය සහ අලෙවිය',
    initialCostSi: 'රු. 5,000 - 10,000',
    initialCostEn: 'Rs. 5,000 - 10,000',
    monthlyIncomeSi: 'රු. 50,000 - 115,000',
    monthlyIncomeEn: 'Rs. 50,000 - 115,000',
    isFree: false,
    price: 500,
    icon: 'heart',
    accentColor: '#FF4D6D',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'බ්ලීචින් නැතිව සම පැහැපත් කරන වෙනිවැල්ගැට, කස්තුරි කහ සහ සුදු හඳුන් Face Packs',
      'බීට්රූට් සහ මී පැණි යෙදූ ස්වභාවික Lip Balm සහ Scrubs',
      'කෙස් වැවෙන කීකිරිඳිය, ගොටුකොළ සහ කරපිංචා ඖෂධීය තෙල් වට්ටෝරුව',
      'ආයුර්වේද දෙපාර්තමේන්තු හා පාරිභෝගික ආරක්ෂණ නීති පිළිබඳ දැනුවත්භාවය',
      'Repeat Customers ලබාගන්නා Skincare Combo Boxes',
    ],
    curiosityHooksEn: [
      'Safe Venivelgeta, Wild Turmeric & Sandalwood brightening ubtan masks',
      'Natural Beetroot & Beeswax Lip Balms and Coffee Body Scrubs',
      'Traditional Keekirindiya & Curry-Leaf Herbal Hair Growth Oil infusion',
      'Safe hygiene, shelf-life & labeling standards for homemade skincare',
      'Building recurring monthly revenue with Hair + Glow Combo Sets',
    ],
    previewLessonSi:
      'රසායනික ආලේපන වලින් සමට හානි වන නිසා දැන් පාරිභෝගිකයන් විශ්වාසයෙන් යුතුව ස්වභාවික වෙනිවැල්ගැට, කස්තුරි කහ සහ ඖෂධීය හිසතෙල් සොයයි...',
    previewLessonEn:
      'As shoppers move away from harsh bleaching creams, pure herbal Venivelgeta masks, lip balms, and traditional hair oils have loyal repeat buyers...',
    fullContentSi: `### 1. සාර්ථක නිෂ්පාදන 3
1. **Glow Ubtan Powder (100g):** වෙනිවැල්ගැට, කස්තුරි කහ, කඩල පිටි, සුදු හඳුන්. (පිරිවැය රු. 220 -> විකුණුම රු. 750).
2. **Herbal Hair Oil (100ml):** පිරිසිදු පොල් තෙල් + කීකිරිඳිය + කරපිංචා + උළුහාල් මඳ ගින්නේ සිඳීම (විකුණුම රු. 850).
3. **Beetroot Lip Balm.**`,
    fullContentEn: `### 1. Top 3 Fast-Moving Formulations
1. **Herbal Glow Powder (100g):** Venivelgeta, Kasturi Turmeric, Gram Flour & Sandalwood (Cost Rs. 220 -> Retail Rs. 750).
2. **Herbal Hair Oil (100ml):** Slow-infused Virgin Coconut Oil with Bringraj, Curry Leaves & Fenugreek (Retail Rs. 850).
3. **Beeswax Beetroot Lip Balm.**`,
    relatedCourseIds: ['course-08-soaps-candles', 'course-03-social-marketing', 'course-20-gift-boxes'],
  },
  {
    id: 'course-18-bags',
    order: 18,
    titleSi: 'රෙදි බෑග් සහ කුෂන් කවර',
    titleEn: 'Tote Bags & Cushion Covers',
    category: 'Crafts',
    categorySi: 'අත්කම් සහ නිර්මාණ',
    initialCostSi: 'රු. 3,500 - 7,000',
    initialCostEn: 'Rs. 3,500 - 7,000',
    monthlyIncomeSi: 'රු. 35,000 - 75,000',
    monthlyIncomeEn: 'Rs. 35,000 - 75,000',
    isFree: false,
    price: 500,
    icon: 'shopping-bag',
    accentColor: '#FFBE0B',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'පොලිතීන් තහනම නිසා ඉහළ ඉල්ලුමක් ඇති Canvas හා Handloom Tote Bags මැසීම',
      'සාමාන්‍ය මහන මැෂිමෙන්ම වෘත්තීය නිමාවකින් Zippers සහ Inside Pockets මැසීම',
      'සැටින්, ලිනන් සහ බතික් රෙදි වලින් කුෂන් කවර (Cushion Covers) මැසීම',
      'පමුණුවෙන් රෙදි අඩුම මිලට ගන්නා ආකාරය',
      'කාර්යාල සේවකයන් සහ පොත් සාප්පු සඳහා තොග බෙදාහැරීම',
    ],
    curiosityHooksEn: [
      'Pattern cutting & sewing durable Canvas and Handloom Tote Bags',
      'Sewing clean concealed zippers & inner pockets on a standard home machine',
      'Designing modern Linen, Batik & Cotton Cushion Cover sets',
      'Smart fabric & hardware sourcing at Pamunuwa wholesale market',
      'Landing bulk orders for workshops, bookshops & corporate conferences',
    ],
    previewLessonSi:
      'ඔබේ නිවසේ ඇති සාමාන්‍ය මහන මැෂිමෙන්ම තරුණ තරුණියන් සහ කාර්යාල සේවකයන් අතර අතිශය ජනප්‍රිය Canvas Tote Bags සහ නවීන කුෂන් කවර මසා අලෙවි කරමු...',
    previewLessonEn:
      'Use any regular home sewing machine to stitch trendy Canvas Tote Bags and modern Cushion Covers sourced affordably from local fabric markets...',
    fullContentSi: `### 1. Tote Bag මිල හා ලාභය
- 14x16" Canvas Tote Bag එකකට රෙදි හා නූල් පිරිවැය ~රු. 280.
- Hand-painted හෝ Screen-printed Tote Bag එකක් රු. 950–1,350 අතර අලෙවි වේ.
- කුෂන් කවර 4 කට්ටලයක් රු. 2,800+ මිලකට පහසුවෙන් අලෙවි කළ හැකිය.`,
    fullContentEn: `### 1. Tote Bag & Cushion Profit Math
- A 14x16" sturdy canvas tote costs ~Rs. 280 in fabric/thread and retails for Rs. 950–1,350.
- A coordinated 4-piece cushion cover set sells for Rs. 2,800+.`,
    relatedCourseIds: ['course-19-baby-clothes', 'course-15-macrame', 'course-20-gift-boxes'],
  },
  {
    id: 'course-19-baby-clothes',
    order: 19,
    titleSi: 'ළදරු ඇඳුම්',
    titleEn: 'Baby Clothes & Rompers Tailoring',
    category: 'Crafts',
    categorySi: 'අත්කම් සහ නිර්මාණ',
    initialCostSi: 'රු. 4,500 - 9,000',
    initialCostEn: 'Rs. 4,500 - 9,000',
    monthlyIncomeSi: 'රු. 45,000 - 95,000',
    monthlyIncomeEn: 'Rs. 45,000 - 95,000',
    isFree: false,
    price: 500,
    icon: 'baby',
    accentColor: '#2EC4B6',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'අලුත උපන් බිළිඳුන් සඳහා 100% මෘදු කපු (Voile/Muslin) ඇඳුම් සහ Nappies මැසීම',
      'මාස 0-3, 3-6, 6-12 නිවැරදි මිනුම් පතොරොම් (Printable Patterns)',
      'Baby Gift Hamper (ඇඳුම් + තොප්පි + බිබ්ස්) සකසා ඉහළ මිලකට විකිණීම',
      'ළදරු සමට හිතකර මැහුම් නිමාව (French Seams)',
      'ළදරු භාණ්ඩ වෙළඳසැල් සහ මව්වරුන්ගේ WhatsApp කණ්ඩායම් වෙත අලෙවිය',
    ],
    curiosityHooksEn: [
      'Sewing breathable 100% cotton newborn shirts, rompers & soft muslin nappies',
      'Exact measurements for 0-3m, 3-6m & 6-12m baby sizing charts',
      'Bundling Welcome-Baby Gift Hampers (Romper + Cap + Bib + Booties)',
      'Skin-safe French seams so threads never irritate delicate newborn skin',
      'Marketing to maternity clinics, baby shops & expecting-mom groups',
    ],
    previewLessonSi:
      'ළදරු ඇඳුම් යනු කිසිදා ඉල්ලුම අඩු නොවන ව්‍යාපාරයකි. විශේෂයෙන් මෘදු කපු රෙද්දෙන් සැකසූ Baby Welcome Gift Boxes සඳහා මව්වරුන් හා ඥාතීන් ඉහළ මිලක් ගෙවයි...',
    previewLessonEn:
      'Soft 100% cotton newborn outfits and curated Baby Welcome Gift Boxes enjoy steady year-round gifting demand from parents and relatives...',
    fullContentSi: `### 1. රෙදි තේරීම හා ඇඳුම් කට්ටල
- මෘදු Cotton Poplin හෝ Muslin රෙදි භාවිතා කරන්න.
- **Newborn Gift Box:** ගවුම/රොම්පර් 2, බිබ්ස් 2, කැප් 1, මේස් 1 -> පිරිවැය රු. 1,100 -> විකුණුම රු. 3,200.`,
    fullContentEn: `### 1. Newborn Cotton Gift Box Economics
- Use breathable 100% cotton voile/poplin.
- A 5-piece Newborn Gift Box costs ~Rs. 1,100 to stitch and sells as a premium baby-shower gift for Rs. 3,200.`,
    relatedCourseIds: ['course-18-bags', 'course-20-gift-boxes', 'course-15-macrame'],
  },
  {
    id: 'course-20-gift-boxes',
    order: 20,
    titleSi: 'තෑගි පෙට්ටි සැකසීම',
    titleEn: 'Curated Gift Boxes & Hampers',
    category: 'Crafts',
    categorySi: 'අත්කම් සහ නිර්මාණ',
    initialCostSi: 'රු. 4,000 - 8,000',
    initialCostEn: 'Rs. 4,000 - 8,000',
    monthlyIncomeSi: 'රු. 50,000 - 120,000',
    monthlyIncomeEn: 'Rs. 50,000 - 120,000',
    isFree: false,
    price: 500,
    icon: 'gift',
    accentColor: '#FF4D6D',
    thumbnail: IMG_CRAFTS_PLANTS,
    curiosityHooksSi: [
      'උපන්දින, මව්වරුන්ගේ දින සහ අවුරුදු සඳහා Luxury Gift Boxes සැකසීම',
      'අනෙක් පාඨමාලා වලින් සාදන ඉටිපන්දම්, සබන්, චොකලට් එකට එකතු කර 3x ලාභ ගැනීම',
      'Kraft Boxes, Shredded Paper සහ Satin Ribbons අඩුම මිලට ගන්නා තොග ස්ථාන',
      'විදේශගත ලාංකිකයන් තම පවුලේ අයට තෑගි යැවීමට ඔබව තෝරාගන්නා ආකාරය',
      'ආයතනික (Corporate) තෑගි පෙට්ටි ඇණවුම් 50-100 එකවර ලබාගැනීම',
    ],
    curiosityHooksEn: [
      'Designing Instagram-worthy Birthday, Mother’s Day & Festive Hampers',
      'Combining homemade candles, soaps & chocolates to 3x order profits',
      'Wholesale sourcing for rigid kraft boxes, crinkle paper & satin ribbons',
      'Capturing high-paying expat Sri Lankans gifting family back home',
      'Pitching 50–100 unit Corporate Holiday & Staff Appreciation gift boxes',
    ],
    previewLessonSi:
      'වෙන් වෙන්ව රු. 1,500ක් වටිනා භාණ්ඩ 4ක් ලස්සන තෑගි පෙට්ටියක අසුරා රිබන් පටියකින් සැරසූ විට එය රු. 4,500කට විකිණිය හැකි බව ඔබ දන්නවාද?',
    previewLessonEn:
      'Did you know that placing 4 items worth Rs. 1,500 inside a curated rigid gift box with satin ribbon and a handwritten note transforms it into a Rs. 4,500 luxury gift?',
    fullContentSi: `### 1. තෑගි පෙට්ටි ව්‍යාපාරයේ රහස (Bundling Power)
- ඔබ සාදන සුවඳ ඉටිපන්දම + ඖෂධීය සබන් + චොකලට් පෙට්ටිය + මග් එකක් එක් පෙට්ටියකට දමා සරසන්න.
- **පිරිවැය:** රු. 1,650 | **විකුණුම් මිල:** රු. 4,200 (එක් පෙට්ටියකින් රු. 2,550 ලාභය!).`,
    fullContentEn: `### 1. The Bundling Multiplier
- Combine a homemade scented candle + herbal soap + artisan chocolates + personalized card inside a rigid kraft box.
- **Total Cost:** Rs. 1,650 -> **Retail Price:** Rs. 4,200 (Rs. 2,550 profit per hamper!).`,
    relatedCourseIds: ['course-08-soaps-candles', 'course-11-chocolates', 'course-16-resin'],
  },
];

export const TESTIMONIALS = [
  {
    nameSi: 'නදීෂා සෙව්වන්දි',
    nameEn: 'Nadeesha Sewwandi',
    citySi: 'කුරුණෑගල · බිම් මල් සහ අච්චාරු',
    cityEn: 'Kurunegala · Mushroom & Pickles',
    time: 'Yesterday, 7:42 PM',
    quoteSi:
      'මම රු. 990 පැකේජය ගත්තේ සැකෙන් වගේ. ඒත් පළවෙනි මාසෙම බිම් මල් මලු 80කින් රු. 38,000ක් හෙව්වා. දැන් අච්චාරු බෝතල් ටිකත් කඩවල් 6කට දානවා!',
    quoteEn:
      'I bought the Rs. 990 all-access bundle hesitantly, and in my very first month earned Rs. 38,000 from 80 mushroom bags! Now I supply pickles to 6 nearby shops too.',
    outcomeSi: 'මාසික ආදායම: රු. 54,000+',
    outcomeEn: 'Monthly Income: Rs. 54,000+',
  },
  {
    nameSi: 'දිල්හානි පෙරේරා',
    nameEn: 'Dilhani Perera',
    citySi: 'ගම්පහ · Bento කේක් සහ චොකලට්',
    cityEn: 'Gampaha · Bento Cakes & Chocolates',
    time: 'Today, 10:15 AM',
    quoteSi:
      'කේක් පාඨමාලාවේ තියෙන දිය නොවන අයිසිං වට්ටෝරුවයි TikTok අලෙවි ක්‍රමයයි නිසා දැන් සතියට උපන්දින කේක් 5-6ක් අනිවාර්යයෙන් එනවා.',
    quoteEn:
      'The humidity-proof frosting recipe and TikTok tips brought me 5-6 weekly birthday cake orders from neighbors and nearby offices.',
    outcomeSi: 'මාසික ආදායම: රු. 68,000+',
    outcomeEn: 'Monthly Income: Rs. 68,000+',
  },
  {
    nameSi: 'රසිකා කුමාරි',
    nameEn: 'Rasika Kumari',
    citySi: 'මහනුවර · ඖෂධීය සබන් සහ තෑගි පෙට්ටි',
    cityEn: 'Kandy · Herbal Soaps & Gift Boxes',
    time: 'Today, 2:08 PM',
    quoteSi:
      'ගෙදර දරුවො බලාගන්න ගමන් මම කොහොඹ සබන් හදලා Gift Boxes 15ක් මේ සතියේ විකුණුවා. සැමියත් දැන් ගොඩක් සතුටුයි.',
    quoteEn:
      'While caring for my kids at home, I sold 15 herbal soap gift boxes this week alone. The step-by-step cost tables made pricing so easy.',
    outcomeSi: 'සතියේ විකුණුම්: රු. 31,500',
    outcomeEn: 'Weekly Sales: Rs. 31,500',
  },
];
