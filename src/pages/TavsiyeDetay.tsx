import { useParams, Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Calendar, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const IMAGES = {
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6y7koyaagsq/hero-recommendations-green-room.png",
  consultant: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbu5yaagra/expert-consultant-portrait.png",
  beige: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaftaaagsq/color-family-beige-room.png",
  green: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaipyaagta/color-family-green-room.png",
  blue: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zba3yaagta/color-family-blue-room.png",
  gray: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6za7hiaagsq/color-family-gray-room.png",
  brown: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbakiaagra/color-family-brown-room.png",
  purple: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbaeaaagsa/color-family-purple-room.png",
};

interface Article {
  slug: string;
  title: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

const articles: Article[] = [
  {
    slug: "kucuk-salonlar-icin-renk-onerileri",
    title: "Küçük Salonlar İçin Renk Önerileri",
    category: "İÇ MEKAN",
    image: IMAGES.beige,
    date: "15 Mayıs 2026",
    readTime: "5 dk okuma",
    excerpt: "Küçük alanları daha geniş göstermek için doğru renk seçimi rehberi.",
    content: [
      "Küçük salonlar, doğru renk seçimiyle çok daha geniş ve ferah görünebilir. Açık tonlar, özellikle beyaz, krem ve açık gri gibi renkler, ışığı yansıtarak mekanı optik olarak büyütür.",
      "Duvarlarınızda tek bir açık ton kullanmak yerine, bir duvarı vurgu rengi olarak biraz daha koyu bir tonla boyamak derinlik hissi yaratır. Örneğin, üç duvarı kırık beyaz, bir duvarı ise soft gri veya açık mavi yapabilirsiniz.",
      "Tavan rengini duvarlardan yarım ton daha açık seçmek, tavanın daha yüksek görünmesini sağlar. Bu teknik özellikle alçak tavanlı odalarda çok etkilidir.",
      "Mobilyalarınızla duvar renginiz arasında kontrast oluşturmak, mekanın daha düzenli ve geniş görünmesine yardımcı olur. Açık duvarlara koyu mobilyalar veya koyu duvarlara açık mobilyalar tercih edebilirsiniz.",
      "Son olarak, parlak veya saten boya kullanmak ışık yansımasını artırarak odanın daha aydınlık hissettirmesini sağlar. Mat boyalar ise daha samimi bir atmosfer yaratır ancak küçük mekanlarda dikkatli kullanılmalıdır.",
    ],
  },
  {
    slug: "dis-cephe-boyama-ipuclari",
    title: "Dış Cephe Boyama İpuçları",
    category: "DIŞ MEKAN",
    image: IMAGES.green,
    date: "12 Mayıs 2026",
    readTime: "7 dk okuma",
    excerpt: "Dış cephe boyamasında dikkat edilmesi gereken noktalar ve öneriler.",
    content: [
      "Dış cephe boyaması, evinizin hem estetik görünümünü hem de yapısal dayanıklılığını doğrudan etkiler. Doğru ürün seçimi ve uygulama teknikleri ile yıllarca kalıcı sonuçlar elde edebilirsiniz.",
      "Boyama öncesi yüzey hazırlığı en kritik adımdır. Eski boya kalıntıları, toz ve kir tamamen temizlenmeli, çatlaklar ve delikler uygun dolgu malzemeleriyle onarılmalıdır.",
      "Hava koşulları dış cephe boyamasında belirleyici faktördür. İdeal boyama sıcaklığı 10-30°C arasıdır. Çok sıcak, çok soğuk veya nemli havalarda boyama yapmaktan kaçının.",
      "Astar uygulaması, boyanın yüzeye daha iyi tutunmasını sağlar ve boya tüketimini azaltır. Özellikle yeni sıva üzerine veya renk değişikliği yapılacak yüzeylerde astar mutlaka kullanılmalıdır.",
      "En az iki kat boya uygulaması yapılması önerilir. İlk kat kuruduktan sonra (genellikle 4-6 saat) ikinci kat uygulanmalıdır. Bu, rengin homojen görünmesini ve dayanıklılığın artmasını sağlar.",
    ],
  },
  {
    slug: "duvar-boyama-rehberi",
    title: "Duvar Boyama Rehberi",
    category: "UYGULAMA",
    image: IMAGES.blue,
    date: "10 Mayıs 2026",
    readTime: "8 dk okuma",
    excerpt: "Adım adım profesyonel duvar boyama teknikleri.",
    content: [
      "Profesyonel bir duvar boyama işlemi için doğru hazırlık şarttır. Öncelikle odadaki mobilyaları ortaya toplayın veya çıkarın, zemine ve kenar bantlarına koruyucu örtü serin.",
      "Duvar yüzeyini inceleyin: çatlaklar, delikler ve pürüzler varsa bunları alçı veya macun ile doldurun. Kuruma sonrası zımpara ile düzleştirin. Temiz ve pürüzsüz bir yüzey, boyanın düzgün tutunması için şarttır.",
      "Astar uygulaması yapın. Astar, boyanın yüzeye eşit şekilde nüfuz etmesini sağlar ve rengin daha canlı görünmesine yardımcı olur. Özellikle koyu renkten açık renge geçişlerde astar vazgeçilmezdir.",
      "Boyama sırasında önce fırça ile köşeleri ve kenarları boyayın, ardından rulo ile geniş yüzeyleri 'W' hareketi yaparak boyayın. Bu teknik, boya izlerinin görünmesini engeller.",
      "Her kat arasında yeterli kuruma süresi bırakın. Genellikle 2-4 saat yeterlidir ancak ürün etiketindeki önerilere uyun. İkinci kat, rengin derinliğini ve kapama gücünü artırır.",
    ],
  },
  {
    slug: "yatak-odasi-icin-ideal-renkler",
    title: "Yatak Odası İçin İdeal Renkler",
    category: "RENK SEÇİMİ",
    image: IMAGES.purple,
    date: "8 Mayıs 2026",
    readTime: "4 dk okuma",
    excerpt: "Huzurlu bir uyku ortamı için en uygun renk paletleri.",
    content: [
      "Yatak odası, günün yorgunluğunu attığımız ve dinlendiğimiz en özel alandır. Bu nedenle renk seçimi, uyku kalitesini ve ruh halimizi doğrudan etkiler.",
      "Mavi tonları, sakinleştirici etkisiyle yatak odaları için en çok tercih edilen renklerdendir. Açık mavi, gök mavisi veya pudra mavisi gibi soft tonlar huzurlu bir atmosfer yaratır.",
      "Yeşil tonları da doğayı çağrıştırarak rahatlatıcı bir etki sağlar. Adaçayı yeşili, mint veya pastel yeşil gibi tonlar yatak odası için mükemmel seçeneklerdir.",
      "Nötr tonlar (bej, krem, açık gri) zamansız ve şık bir görünüm sunar. Bu renkler, tekstil ve aksesuarlarla kolayca yenilenebilir ve farklı dekorasyon stillerine uyum sağlar.",
      "Koyu renkler (lacivert, koyu yeşil, antrasit) küçük dozlarda kullanıldığında dramatik ve lüks bir etki yaratır. Bir vurgu duvarı olarak kullanmak, odaya karakter katar.",
    ],
  },
  {
    slug: "dogal-isik-alan-odalar-icin-renk-onerileri",
    title: "Doğal Işık Alan Odalar İçin Renk Önerileri",
    category: "İPUCU",
    image: IMAGES.green,
    date: "5 Mayıs 2026",
    readTime: "4 dk okuma",
    excerpt: "Doğal ışığı en iyi şekilde değerlendirmek için renk seçimi ipuçları.",
    content: [
      "Doğal ışık alan odalar, renk seçiminde size daha geniş bir özgürlük sunar. Güneş ışığı, renklerin gerçek tonlarını ortaya çıkarır ve mekanı doğal olarak aydınlatır.",
      "Güneye bakan odalarda sıcak ışık baskındır. Bu odalarda soğuk tonlar (mavi, yeşil, gri) dengeleyici bir etki yaratır ve mekanın bunaltıcı olmasını engeller.",
      "Kuzeye bakan odalarda ise ışık daha soğuk ve mavimsidir. Sıcak tonlar (sarı, turuncu, krem) bu odalara sıcaklık ve enerji katar.",
      "Büyük pencereleri olan odalarda koyu renkler bile kullanılabilir çünkü doğal ışık, koyu tonların ağırlığını hafifletir ve dramatik bir etki yaratır.",
      "Renk seçimi yaparken, günün farklı saatlerinde odanızdaki ışığı gözlemleyin. Sabah, öğle ve akşam saatlerinde renklerin nasıl değiştiğini görmek, doğru karar vermenize yardımcı olur.",
    ],
  },
  {
    slug: "koyu-renk-kullaniminda-dikkat-edilmesi-gerekenler",
    title: "Koyu Renk Kullanımında Dikkat Edilmesi Gerekenler",
    category: "İPUCU",
    image: IMAGES.gray,
    date: "3 Mayıs 2026",
    readTime: "5 dk okuma",
    excerpt: "Koyu renkleri evinizde doğru kullanmanın yolları.",
    content: [
      "Koyu renkler, doğru kullanıldığında mekanlara derinlik, karakter ve lüks bir hava katar. Ancak yanlış uygulamalar odayı karanlık ve bunaltıcı gösterebilir.",
      "Koyu renkleri vurgu duvarı olarak kullanmak en güvenli yaklaşımdır. Tek bir duvarı koyu boyayıp diğerlerini açık tonlarda bırakmak, dengeyi korur.",
      "Yeterli aydınlatma şarttır. Koyu renkli odalarda hem doğal ışık hem de yapay aydınlatma planlaması önemlidir. Spot ışıklar ve abajurlar mekanı canlandırır.",
      "Koyu zeminlerde açık renkli mobilya ve tekstiller kullanarak kontrast yaratın. Bu, mekanın monoton görünmesini engeller ve görsel ilgi noktaları oluşturur.",
      "Mat boya yerine saten veya ipeksi mat tercih edin. Bu bitişler ışığı hafifçe yansıtarak koyu renklerin daha zengin ve canlı görünmesini sağlar.",
    ],
  },
  {
    slug: "boyadan-once-yuzey-hazirligi-nasil-yapilir",
    title: "Boyadan Önce Yüzey Hazırlığı Nasıl Yapılır?",
    category: "İPUCU",
    image: IMAGES.brown,
    date: "1 Mayıs 2026",
    readTime: "6 dk okuma",
    excerpt: "Kalıcı ve profesyonel sonuçlar için yüzey hazırlığı adımları.",
    content: [
      "Yüzey hazırlığı, boyama işleminin en önemli aşamasıdır. İyi hazırlanmış bir yüzey, boyanın daha uzun ömürlü olmasını ve profesyonel görünmesini sağlar.",
      "İlk adım olarak duvarı iyice temizleyin. Toz, kir, yağ lekeleri ve küf varsa bunları uygun temizleyicilerle giderin. Küflü yüzeyler için özel anti-küf solüsyonları kullanın.",
      "Çatlak ve delikleri dolgu macunu ile onarın. Büyük çatlaklar için elastik dolgu, küçük çatlaklar için ince dolgu macunu tercih edin. Dolgu kuruduktan sonra ince zımpara ile düzleştirin.",
      "Eski boya kabaran veya dökülen bölgelerde, gevşek boyaları spatula ile kazıyın. Sağlam tutunan eski boya üzerine hafif zımparalama yeterlidir.",
      "Son olarak astar uygulayın. Astar, yüzeyin emiciliğini dengeler, boyanın eşit tutunmasını sağlar ve boya tüketimini %30'a kadar azaltır.",
    ],
  },
  {
    slug: "ic-cephe-boyalarinda-dogru-urun-secimi",
    title: "İç Cephe Boyalarında Doğru Ürün Seçimi",
    category: "İPUCU",
    image: IMAGES.blue,
    date: "28 Nisan 2026",
    readTime: "5 dk okuma",
    excerpt: "İç mekan boyalarında doğru ürün seçimi için kapsamlı rehber.",
    content: [
      "İç cephe boyası seçerken mekanın kullanım amacı, nem durumu ve istenen görsel etki göz önünde bulundurulmalıdır.",
      "Yaşam alanları için silinebilir iç cephe boyaları idealdir. Bu boyalar, günlük kullanımda oluşan lekelerin kolayca temizlenmesini sağlar.",
      "Banyo ve mutfak gibi nemli alanlar için anti-küf özellikli, neme dayanıklı boyalar tercih edilmelidir. Bu ürünler küf oluşumunu engeller ve uzun ömürlüdür.",
      "Çocuk odaları için kokusuz, düşük VOC (uçucu organik bileşik) içerikli boyalar seçin. Bu boyalar sağlık açısından güvenlidir ve hızlı kurur.",
      "Boya bitişi de önemlidir: Mat boyalar kusurları gizler, saten boyalar kolay temizlenir, parlak boyalar ise dekoratif detaylarda kullanılır.",
    ],
  },
  {
    slug: "boyalar-ne-kadar-surede-kurur",
    title: "Boyalar Ne Kadar Sürede Kurur?",
    category: "İPUCU",
    image: IMAGES.beige,
    date: "25 Nisan 2026",
    readTime: "3 dk okuma",
    excerpt: "Farklı boya türlerinin kuruma süreleri hakkında bilmeniz gerekenler.",
    content: [
      "Boya kuruma süreleri, boya türüne, ortam sıcaklığına, nem oranına ve havalandırmaya göre değişir.",
      "Su bazlı (akrilik) boyalar genellikle 1-2 saatte dokunma kuruluğuna ulaşır. İkinci kat için 2-4 saat beklenmesi önerilir. Tam sertleşme ise 2-4 hafta sürer.",
      "Yağ bazlı (sentetik) boyalar daha yavaş kurur. Dokunma kuruluğu 6-8 saat, ikinci kat için 16-24 saat beklenmesi gerekir.",
      "Ortam sıcaklığı 20-25°C ve nem oranı %50'nin altında olduğunda boyalar en hızlı şekilde kurur. Yüksek nem ve düşük sıcaklık kuruma süresini uzatır.",
      "İyi havalandırma kuruma süresini kısaltır. Boyama sonrası pencereleri açarak hava sirkülasyonu sağlayın ancak doğrudan rüzgara maruz bırakmayın.",
    ],
  },
  {
    slug: "dis-cephede-renk-uyumu-nasil-saglanir",
    title: "Dış Cephede Renk Uyumu Nasıl Sağlanır?",
    category: "İPUCU",
    image: IMAGES.purple,
    date: "22 Nisan 2026",
    readTime: "5 dk okuma",
    excerpt: "Evinizin dış cephesinde uyumlu ve estetik renk kombinasyonları.",
    content: [
      "Dış cephe renk seçimi, evinizin sokaktan görünümünü ve değerini doğrudan etkiler. Çevre ile uyumlu ancak karakterli bir görünüm hedeflenmelidir.",
      "Ana cephe rengi olarak nötr ve doğal tonlar (bej, krem, açık gri, taş rengi) en güvenli seçimlerdir. Bu renkler zamansızdır ve çevreyle kolayca uyum sağlar.",
      "Pencere çerçeveleri, kapılar ve saçak gibi detaylar için kontrast oluşturan renkler kullanın. Beyaz veya koyu tonlar bu detayları vurgular.",
      "Çatı rengi ile cephe rengi arasında uyum olmalıdır. Kırmızı çatılar için sıcak tonlar, gri çatılar için soğuk tonlar daha uyumlu görünür.",
      "Renk seçimi yaparken komşu binaları da göz önünde bulundurun. Çok farklı veya çarpıcı renkler çevre uyumunu bozabilir. Numune boyaları ile küçük bir alanda test yapın.",
    ],
  },
];

export default function TavsiyeDetay() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#050505]">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Yazı Bulunamadı</h1>
          <p className="text-white/60 mb-8">Aradığınız içerik mevcut değil.</p>
          <Link
            to="/tavsiyeler"
            className="inline-flex items-center gap-2 bg-[#ff2020] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#e01010] transition-all"
          >
            <ArrowLeft size={16} /> Tavsiyelere Dön
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedArticles = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title={`${article.title} | Samsun Boya Tavsiyeler`}
        description={article.excerpt}
        keywords={`${article.title.toLowerCase()}, boya tavsiyeleri, samsun boya`}
        canonical={`https://samsunboya.com/tavsiyeler/${article.slug}`}
      />
      <Navbar />

      {/* Hero */}
      <section className="pt-24">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Link
            to="/tavsiyeler"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} /> Tavsiyelere Dön
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-[#ff2020] text-white text-[10px] font-bold px-3 py-1 rounded-md uppercase">
              {article.category}
            </span>
            <span className="text-white/40 text-sm flex items-center gap-1">
              <Calendar size={12} /> {article.date}
            </span>
            <span className="text-white/40 text-sm flex items-center gap-1">
              <Clock size={12} /> {article.readTime}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 max-w-3xl leading-tight">
            {article.title}
          </h1>
          <p className="text-white/60 text-lg max-w-2xl">{article.excerpt}</p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="rounded-3xl overflow-hidden aspect-[21/9]">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="space-y-6">
          {article.content.map((paragraph, i) => (
            <p key={i} className="text-white/80 text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-white/[0.04] border border-white/[0.08] rounded-3xl p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-3">Profesyonel destek mi arıyorsunuz?</h3>
          <p className="text-white/60 mb-6">Uzman ekibimizden ücretsiz danışmanlık alın.</p>
          <Link
            to="/iletisim"
            className="inline-flex items-center gap-2 bg-[#ff2020] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#e01010] transition-all"
          >
            İLETİŞİME GEÇİN <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Related Articles */}
      <section className="bg-white/[0.02] border-t border-white/[0.08] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white uppercase tracking-wide mb-10">İlgili Yazılar</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                to={`/tavsiyeler/${related.slug}`}
                className="group bg-white/[0.04] border border-white/[0.08] rounded-3xl overflow-hidden hover:border-white/[0.15] transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={related.image}
                    alt={related.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[#ff2020] text-[10px] font-bold uppercase">{related.category}</span>
                  <h3 className="text-white font-bold mt-2 mb-2 text-sm group-hover:text-[#ff2020] transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-white/50 text-xs mb-3">{related.excerpt}</p>
                  <span className="text-[#ff2020] text-xs font-semibold flex items-center gap-1">
                    DEVAMINI OKU <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}