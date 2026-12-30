export type BlogCategory = "Xəta kodları" | "Nasazlıq" | "Qiymət" | "Usta çağırışı";
export type BlogCode = { code: string; meaning: string; action: string };
export type BlogSection = { id: string; title: string; text: string; points?: string[]; codes?: BlogCode[] };
export type BlogPost = {
  slug: string; category: BlogCategory; title: string; excerpt: string; intro: string;
  appliance: "Qabyuyan" | "Paltaryuyan";
  image: string; alt: string; sections: BlogSection[]; note: string;
  imageKind?: "editorial";
  imageCredit?: { author: string; sourceUrl: string; license: string; licenseUrl: string };
  source?: { label: string; url: string };
  sources?: { label: string; url: string }[];
};

// Published editorial guides, not reviewed repair instructions. No rankings, tariffs or warranty promises.
export const blogPosts: BlogPost[] = [
  {
    slug: "lg-paltaryuyan-le-kodu", category: "Xəta kodları", appliance: "Paltaryuyan",
    title: "LG paltaryuyan LE kodu: baraban niyə fırlanmır?",
    excerpt: "LG maşında LE görünürsə, bu dərhal motorun yanması demək deyil. Artıq yükü, fırlanma maneəsini və servis tələb edən vəziyyətləri ayırın.",
    intro: "LE, LG ön yükləməli paltaryuyanlarda barabanın normal fırlana bilmədiyini bildirən motorla əlaqəli xəbərdarlıqdır. Həddindən artıq camaşır və yad cisim kimi səbəblər mümkündür. Kod təkbaşına motorun, sensorun və ya platanın dəyişdirilməli olduğunu sübut etmir.",
    image: "/images/blog-lg-washer-le.webp", alt: "LG Direct Drive paltaryuyanın ön paneli və barabanı",
    imageCredit: { author: "LGEPR", sourceUrl: "https://www.flickr.com/photos/lge/6474402879/", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
    sections: [
      { id: "le-menasi", title: "LE kodunu IE ilə qarışdırmayın", text: "Ekranın fotosuna baxıb ilk hərfin L, yoxsa I olduğunu dəqiqləşdirin. LE fırlanma, IE isə su girişi istiqamətində xəbərdarlıqdır. Bu yazı LE haqqındadır; qabyuyanın eyni hərfli kodunu da paltaryuyana aid etməyin.", codes: [
        { code: "LE", meaning: "Barabanın fırlanması və motorun işi normal getmir.", action: "Proqramı dayandırın, yükü qiymətləndirin və konkret modelin təlimatına baxın." },
      ] },
      { id: "le-yuk", title: "İlk sual: baraban həddən artıq doludurmu?", text: "İri yorğanı adi camaşır proqramında yumaqla uyğun yataq dəsti proqramını seçmək eyni deyil. LG artıq yükün motoru çətinləşdirə biləcəyini bildirir. Qapı təhlükəsiz açıldıqda yükü azaldın; proqramı və tutumu model təlimatına uyğun seçin.", points: ["Qapını kilidli vəziyyətdə zorlamayın.", "Cihazı söndürüb elektrikdən ayırmadan barabanda yad cisim axtarmayın.", "Sıxılmış əşyanı alətlə dartmayın və barabanı güc tətbiq edərək çevirməyin."] },
      { id: "le-yeniden-baslatma", title: "Söndürüb yandırmaq nə vaxt məntiqlidir?", text: "LG-nin göstərilən ön yükləməli maşın bələdçisi müvəqqəti xəta üçün elektrikdən ayırıb 5 dəqiqə gözləməyi təklif edir. Bu, bütün modellərə aid təmir üsulu deyil. Sızma, yanıq qoxusu və ya qeyri-adi güclü səs varsa sınaq proqramı başlatmayın; təhlükəsizdirsə suyu bağlayın və texniki yardım alın." },
      { id: "le-servis", title: "LE yenə çıxırsa, hissə almağa tələsməyin", text: "Normal yükdə xəbərdarlıq qayıdırsa, yoxlama tələb olunur. Modeli, kodun hansı mərhələdə çıxdığını və barabanın hərəkət edib-etmədiyini qeyd edin. DənizServis ilə diaqnostika və mümkün təmir şərtlərini dəqiqləşdirin; uzaqdan yalnız LE yazısına əsasən konkret detal və qiymət demək düzgün deyil." },
    ],
    note: "Kod izahı LG-nin ön yükləməli paltaryuyan məlumatına əsaslanır. Öz modelinizin təlimatı əsasdır. Foto illüstrativ LG məhsul fotosudur; LE nasazlığı və ya DənizServis-in gördüyü iş göstərilmir.",
    sources: [
      { label: "LG: ön yükləməli paltaryuyanda LE xəbərdarlığı", url: "https://www.lg.com/my/support/product-support/troubleshoot/help-library/cs-CT20180037-20153079444659/" },
      { label: "LG: ön yükləməli paltaryuyan xəta kodları", url: "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456" },
    ],
  },
  {
    slug: "lg-paltaryuyan-oe-kodu", category: "Xəta kodları", appliance: "Paltaryuyan",
    title: "LG paltaryuyan OE kodu: su boşalmırsa nə etməli?",
    excerpt: "Barabanda su qalıb və ekranda OE görünür? Boşaltma filtri, şlanq və evin kanalizasiya çıxışı arasındakı fərqi təhlükəsiz şəkildə anlayın.",
    intro: "LG paltaryuyanda OE kodu yuma suyunun boşalmadığını bildirir. Mümkün səbəblər filtrin tutulması, çıxış şlanqının əzilməsi, donma və evin drenajında tıxanmadır. Bu xəbərdarlıq avtomatik olaraq nasosun xarab olduğu mənasına gəlmir.",
    image: "/images/blog-lg-washer-oe.webp", alt: "LG F1402FDS paltaryuyanın ekranı və aşağı filtr qapağı",
    imageCredit: { author: "Toteemipaalu", sourceUrl: "https://commons.wikimedia.org/wiki/File:LG_F1402FDS_20170521.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    sections: [
      { id: "oe-menasi", title: "OE kodu hansı mərhələ ilə bağlıdır?", text: "Maşın yuma və ya yaxalamadan sonra suyu çıxara bilmədikdə sıxmaya keçməyə də bilər. Suyun qalmasını və sıxmanın başlamamasını iki ayrı nasazlıq kimi qəbul etməyin. Ekrandakı işarənin O hərfi ilə OE olduğunu fotoda dəqiqləşdirin.", codes: [
        { code: "OE", meaning: "Yuma suyu cihazdan lazımi şəkildə boşalmır.", action: "Qapını və filtr qapağını açmağa tələsməyin; əvvəl cihazı söndürün və suyun isti olub-olmadığını nəzərə alın." },
      ] },
      { id: "oe-su-yolu", title: "Boşaltma yolunu üç hissədə düşünün", text: "Drenaj yalnız nasosdan ibarət deyil. Modeldə istifadəçi üçün nəzərdə tutulmuş filtr, çölə gedən şlanq və evin su çıxışı eyni yolun hissələridir. Əlçatan şlanqda görünən bükülməyə baxmaq olar; ağır maşını təkbaşına çəkib birləşmələri ayırmayın.", points: ["Filtr: xırda əşyalar və lif yığıntısı axına mane ola bilər.", "Şlanq: görünən hissədə əzilmə və bükülmə olub-olmadığına baxın.", "Ev drenajı: başqa su çıxışlarında da ləngimə varsa bunu servisə bildirin."] },
      { id: "oe-filtr", title: "Filtr qapağını birdən açmaq niyə risklidir?", text: "İçəridəki su isti və gözləniləndən çox ola bilər. Cihazı elektrikdən ayırın, suyun soyumasını gözləyin. Yalnız model təlimatında təsvir olunan istifadəçi filtrinə qulluq edin; təlimatda qalıq suyu boşaltma qaydasını əvvəlcə oxuyun. Dayaz qab və dəsmal hazırlamaq suyu təhlükəsiz idarə etmək üçün vacibdir. Əmin deyilsinizsə qapağı açmayın." },
      { id: "oe-diaqnostika", title: "Təmizləmədən sonra OE qayıdırsa", text: "Filtri təlimata uyğun yerinə oturtmadan cihazı işlətməyin. Xəta təkrarlanırsa və ya su sızırsa, sınaqları davam etdirməyin. Səs gəlməsi nasosun bütün şəraitdə sağlam olduğunu sübut etmir. Model, qalan su və görülən addımlar haqqında məlumatla diaqnostika istəyin; nasos və elektrik hissələrini ustaya həvalə edin." },
    ],
    note: "Su və elektrik riski olan vəziyyətdə özünüz müdaxilə etməyin. Şəkildəki F1402FDS illüstrativ nümunədir, OE nasazlığını göstərmir; filtrin yeri və açılma qaydası sizin modeldə fərqlənə bilər.",
    sources: [
      { label: "LG: OE boşaltma xəbərdarlığı və təhlükəsizlik qeydi", url: "https://www.lg.com/us/support/help-library/lg-front-load-washeroe-error--20155610147406" },
      { label: "LG: ön yükləməli paltaryuyan xəta kodları", url: "https://www.lg.com/us/support/help-library/lg-washer-error-code-list--20155069413456" },
    ],
  },
  {
    slug: "lg-paltaryuyan-ue-kodu", category: "Xəta kodları", appliance: "Paltaryuyan",
    title: "LG paltaryuyan UE kodu: sıxmada yük balansını necə anlamaq olar?",
    excerpt: "LG sıxmanı uzadır, dayanır və UE göstərir? Tək ağır əşya, az və ya çox yük, qeyri-bərabər yerləşmə üçün düzgün növbəti addımlar.",
    intro: "UE, LG paltaryuyanda sıxma zamanı yükün balanslaşdırılmadığını bildirir. Bir ağır xalat, dolaşmış yataq dəsti, həddən artıq az və ya çox camaşır buna səbəb ola bilər. Maşının düz yerləşməməsi də nəzərə alınır. UE yazısı amortizatorun mütləq dəyişdirilməli olduğunu göstərmir.",
    image: "/images/blog-lg-washer-ue.webp", alt: "Qapısı açıq LG Direct Drive paltaryuyan və boş barabanı",
    imageCredit: { author: "Gb.select", sourceUrl: "https://commons.wikimedia.org/wiki/File:Front_loader_Washing_machine.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    sections: [
      { id: "ue-menasi", title: "Maşın niyə təkrar-təkrar sıxmağa çalışır?", text: "Baraban yüksək sürətə keçməzdən əvvəl yükü tarazlamağa çalışır. Alınmadıqda vaxt uzana və sıxma dayana bilər. Bəzi üst yükləməli LG modellərində uE/UE və ya Ub yazılışı işlədilir; kiçik və böyük hərfə aid davranışı bütün ön yükləməli modellərə şamil etməyin.", codes: [
        { code: "UE", meaning: "Sıxma üçün yükün balansı təmin olunmayıb.", action: "Proqramı dayandırın, baraban tam dayandıqdan və qapı təhlükəsiz açıldıqdan sonra camaşırı bərabər yerləşdirin." },
      ] },
      { id: "ue-camasir", title: "Yalnız yükü artırmaq həll deyil", text: "Tək bir ağır əşya barabanın bir tərəfində toplana bilər. Çox az yükdə oxşar bir-iki geyim kömək edə bilər, artıq dolu maşında isə camaşırı azaltmaq lazımdır. İri əşyalar üçün parçanın qulluq etiketini, proqramı və modelin tutum limitini birlikdə nəzərə alın.", points: ["Dolaşmış yataq dəstini bərabər paylayın.", "Barabanı həddindən artıq doldurmayın.", "Əlavə camaşır qərarını yalnız yük az olduqda və tutum icazə verdikdə verin."] },
      { id: "ue-qurasdirma", title: "Yük düzgündür, amma maşın silkələnir?", text: "Döşəmə və cihazın sabit yerləşməsi də yoxlanmalıdır. İşləyən maşını əllə saxlamayın, altına kağız və təsadüfi dayaqlar qoymayın. Güclü yerdəyişmə varsa proqramı dayandırın. Ayaqların sazlanması və yeni quraşdırmanın yoxlanmasını təlimata uyğun peşəkar şəkildə həll edin." },
      { id: "ue-tekrarlanir", title: "Hansı təkrarlanma servis üçün vacibdir?", text: "Uyğun proqram və normal, bərabər yükdə UE yenə görünürsə, bunu qeyd edin. Xəta yalnız yorğanda olur, yoxsa gündəlik yüklərdə də təkrarlanır? Maşın yenicə köçürülüb? Bu fərqlər ilkin danışığı aydınlaşdırır. DənizServis ilə yoxlama şərtlərini razılaşdırın; sensor, asqı və digər hissələrin vəziyyəti baxışla müəyyən edilir." },
    ],
    note: "uE/UE/Ub yazılışları və sıxma davranışı model ailəsinə görə dəyişə bilər. Foto illüstrativ LG paltaryuyan nümunəsidir; UE nasazlığını və ya təmir nəticəsini göstərmir.",
    sources: [
      { label: "LG: UE balans xəbərdarlığı və yükün yerləşdirilməsi", url: "https://www.lg.com/uk/support/product-support/troubleshoot/help-library/cs-CT00008362-1401017446216/" },
      { label: "LG: üst yükləməli modellərdə uE, UE və Ub fərqi", url: "https://www.lg.com/us/support/help-library/lg-washer-what-is-a-top-load-washing-machine-ue-ub-error-code-CT10000010-1394563702295" },
    ],
  },
  {
    slug: "lg-dfb325-dfb425-qabyuyan-xeta-kodlari", category: "Xəta kodları", appliance: "Qabyuyan",
    title: "LG DFB325/DFB425 qabyuyan xəta kodları: IE, OE, bE və LE",
    excerpt: "LG qabyuyanda kod suya, köpüyə, yoxsa motora aiddir? DFB325/DFB425 təlimatındakı xəbərdarlıqları və CL kilidini bir-birindən ayırın.",
    intro: "Bu LG qabyuyan kod bələdçisi DFB325** və DFB425** üçün MFL71939202 təlimatına əsaslanır. IE su girişini, OE boşaltmanı bildirir; bE, LE və NE isə fərqli yoxlama istiqamətləridir. Başqa LG seriyası üçün eyni siyahını avtomatik tətbiq etməyin.",
    image: "/images/blog-lg-dfb325-dfb425-codes.webp", alt: "İşıqlı mətbəxdə paslanmayan polad qabyuyan olan illüstrativ foto", imageKind: "editorial",
    imageCredit: { author: "Lisa Anna", sourceUrl: "https://unsplash.com/photos/a-kitchen-with-white-cabinets-and-a-stainless-steel-dishwasher-JgevQFnb35E", license: "Unsplash License", licenseUrl: "https://unsplash.com/license" },
    sections: [
      { id: "dfb-su", title: "IE və OE: su gəlmir, yoxsa çıxmır?", text: "Model kodunu əlçatan etiket və ya sənəddən yoxlayın. Uzaqdan çəkilmiş aydın ekran fotosu ilk hərfi səhv oxumaq riskini azaldır. Bu iki kod üçün eyni hissənin dəyişdirilməsini istəmək düzgün deyil.", codes: [
        { code: "IE", meaning: "Qabyuyanın su ilə təmin olunmasında problem var.", action: "Evdə suyun və əlçatan kranın vəziyyətinə baxın; giriş birləşmələrini sökməyin." },
        { code: "OE", meaning: "Çirkli suyun boşaldılması ilə bağlı problem var.", action: "Cihaz soyuduqdan və elektrikdən ayrıldıqdan sonra yalnız təlimatdakı istifadəçi filtrinə qulluq edin." },
      ] },
      { id: "dfb-kopuk-motor", title: "bE, LE və NE eyni nasazlıq deyil", text: "Əl ilə qab yuma mayesi qabyuyan üçün uyğun deyil. Köpük kodunu motor kodu ilə qarışdırmayın; korpusu açmaq və hissə sifariş etmək ilkin istifadəçi addımı deyil.", codes: [
        { code: "bE", meaning: "Uyğun olmayan yuyucu vasitədən artıq köpük və ya cihazın səviyyə problemi mümkündür.", action: "Əl qab yuma mayesi əlavə etməyin. İstifadə etdiyiniz vasitəni və görünən köpüyü qeyd edin; səviyyəni ustaya yoxlatdırın." },
        { code: "LE", meaning: "Motorla bağlı xəbərdarlıqdır.", action: "Təkrarlanırsa servis yoxlaması istəyin; bunu paltaryuyanın LE məsləhəti ilə həll etməyə çalışmayın." },
        { code: "NE", meaning: "Vario motoru ilə bağlı xəbərdarlıqdır.", action: "Tam kodu və modeli bildirin; daxili mexanizmə müdaxilə etməyin." },
      ] },
      { id: "dfb-tehlukesizlik", title: "Sızma və temperatur xəbərdarlıqları", text: "Sızma, yanıq qoxusu və ya elektrik qoruyucusunun açılması varsa sınaqları dayandırın. Yaş prizə toxunmayın; əlçatan su kranını təhlükəsizdirsə bağlayın. Kodu söndürməklə səbəb aradan qalxmış sayılmır.", codes: [
        { code: "AE", meaning: "Su sızması xəbərdarlığıdır.", action: "Yeni proqram başlatmayın; sızmanın səbəbini texniki yoxlama ilə müəyyənləşdirin." },
        { code: "FE", meaning: "Cihaza artıq su daxil olması xəbərdarlığıdır.", action: "İstifadəni dayandırın və modelə uyğun servis yoxlaması istəyin." },
        { code: "HE", meaning: "Qızdırıcı dövrəsində problem bildirilir.", action: "Qızdırıcını özünüz ölçməyin və dəyişməyin; yoxlamanı ustaya həvalə edin." },
        { code: "tE", meaning: "Temperatur sensoru ilə bağlı xəbərdarlıqdır.", action: "Sensor və elektrik hissələrinin yoxlanması texniki işdir; tam kodu servisə bildirin." },
      ] },
      { id: "dfb-cl", title: "CL görünürsə, bu mütləq xəta deyil", text: "Bu seriyanın təlimatında CL idarəetmə kilidini göstərir. Kilidi söndürmə düymələrini öz modelinizin paneli və təlimatı ilə tutuşdurun; bütün LG qabyuyanlar üçün vahid düymə kombinasiyası yoxdur. DənizServis-ə model və kodla müraciət edərək diaqnostika və mümkün təmir şərtlərini dəqiqləşdirə bilərsiniz.", codes: [
        { code: "CL", meaning: "İdarəetmə kilidi aktivdir; ayrıca nasazlıq kodu deyil.", action: "Kilidi açmaq üçün konkret modelin istifadəçi təlimatındakı qaydanı izləyin." },
      ] },
    ],
    note: "İstinad: MFL71939202, Rev.02_051723, səhifə 49–50. Foto ümumi mətbəx illüstrasiyasıdır, LG DFB325/DFB425-in dəqiq məhsul fotosu deyil. Kodlar diaqnostikanı əvəz etmir.",
    sources: [
      { label: "LG DFB325/DFB425: rəsmi təlimat, səhifə 49–50", url: "https://gscs-b2c.lge.com/open/downloadFile?fileId=EMfMMSWhwyIOzto2jCJdQ#page=49" },
      { label: "LG: qabyuyanda köpük, motor və kilid göstəriciləri", url: "https://www.lg.com/us/support/help-library/lg-dishwasher-guide-to-error-codes-CT10000009-20154823515108" },
    ],
  },
  {
    slug: "beko-bdfn26430x-qabyuyan-xeta-kodlari", category: "Xəta kodları", appliance: "Qabyuyan",
    title: "Beko BDFN26430X: E:01 və E:02 eyni problem deyil",
    excerpt: "Beko BDFN26430X modelində E:01 daşma və ya sızma, E:02 isə su təchizatı xəbərdarlığıdır. İki kodu ayırın, təhlükəsiz növbəti addımı seçin.",
    intro: "Beko qabyuyanda E:01 ilə E:02-ni qarışdırmaq olmaz: birində artıq su və ya sızma aşkarlanır, digərində maşına su gəlmir. Bu yazı BDFN26430X üçün yayımlanmış rəsmi BDFN/DFN/FGS təlimatına əsaslanır. Başqa Beko modelinə kodları avtomatik tətbiq etməyin.",
    image: "/images/blog-beko-bdfn26430x-codes.webp", alt: "Beko kod bələdçisi üçün isti tonlu mətbəxdə qapısı bağlı qabyuyanın konseptual təsviri", imageKind: "editorial",
    sections: [
      {
        id: "beko-iki-xeberdarliq", title: "Əvvəl kodu dəqiq oxuyun",
        text: "Ekranın fotosunu təhlükəsiz məsafədən çəkin. BDFN26430X model adını cihazın əlçatan etiketində yoxlayın; qabyuyanı yerindən çıxarmayın. Kodun yanında iki nöqtə varsa, onu da qeyd edin.",
        codes: [
          { code: "E:01", meaning: "Artıq su girişi və ya sızma səbəbindən daşma xəbərdarlığı aktivləşib.", action: "Əlçatan su kranını təhlükəsizdirsə bağlayın. Kodu təkrar resetlə gizlətməyin; xəbərdarlıq qalırsa servis yoxlaması tələb edin." },
          { code: "E:02", meaning: "Su təchizatı kəsilib və ya giriş kranı açılmadığı üçün maşına su daxil olmur.", action: "Evdə suyun olub-olmadığına və əlçatan krana baxın. Şlanqı sökməyin; su bərpa olunsa da kod qalırsa modeli və əlaməti bildirin." },
        ],
      },
      { id: "beko-neye-baxmaq", title: "Su gəlmir, yoxsa su sızır?", text: "Müşahidənizi koddan ayrı yazın: döşəmə qurudurmu, maşın su götürmədən dayanırmı, yoxsa altında su görünür? Sızma varsa yeni proqram başlatmayın. Yaş prizə və kabelə toxunmayın, cihazı əyib suyu çıxarmağa çalışmayın." },
      { id: "beko-reset-serhedi", title: "E:01 sönəndə təmir bitmiş sayılırmı?", text: "Xeyr. Xəbərdarlığın itməsi ilə səbəbin aradan qaldırılmasını eyniləşdirməyin. Problemin nə vaxt yarandığını və təkrarlanıb-təkrarlanmadığını qeyd etmək, təsadüfi hissə sifarişindən daha faydalıdır. Kod təkbaşına nasaz detalın adını göstərmir." },
      { id: "beko-muraciet", title: "Modelə uyğun yoxlama istəyin", text: "DənizServis ilə danışarkən model adını, tam kodu və görünən əlaməti bildirin. Diaqnostika və mümkün təmir şərtlərini əvvəlcədən dəqiqləşdirin. Bu məlumat bələdçisidir; istehsalçının rəsmi servis tərəfdaşlığı iddiası deyil." },
    ],
    note: "Bu üz qabığı konseptualdır, BDFN26430X-in dəqiq məhsul fotosu deyil. Kod izahları göstərilən təlimata aiddir; daxili su və elektrik hissələrini ustaya həvalə edin.",
    sources: [
      { label: "Beko BDFN26430X: rəsmi istifadəçi təlimatı, 37-ci səhifə", url: "https://www.beko.com/content/dam/serbia-rs-aem/serbia-rs-aemProductCatalog/product-documents/7612902677-BDFN26430X/en-US-7612902677-202403210830439-User-Manual---File-Longen-US.pdf#page=37" },
      { label: "Beko BDFN26430X: rəsmi model və sənədlər", url: "https://www.beko.com/rs-sr/proizvodi/samostojece-masine-za-pranje-sudova/samostojeca-masina-za-pranje-sudova-14-kapacitet-pranja-standardna-sirina-bdfn26430x" },
    ],
  },
  {
    slug: "electrolux-ees47310l-qabyuyan-xeta-kodlari", category: "Xəta kodları", appliance: "Qabyuyan",
    title: "Electrolux EES47310L: i10, i20, i30 və temperatur kodları",
    excerpt: "EES47310L su götürmür, suyu boşaltmır, yoxsa i30 göstərir? Electrolux kodlarını model və PNC məlumatı ilə düzgün ayırmağın qısa bələdçisi.",
    intro: "Electrolux EES47310L-də i10/i11 su girişini, i20 boşaltmanı, i30 isə daşmadan qorunmanı bildirir. i61 və i69 ayrıca temperatur xəbərdarlıqlarıdır. Bunlar eyni hissənin nasazlığı demək deyil; kodu öz modelinizin təlimatı ilə tutuşdurun.",
    image: "/images/blog-electrolux-ees47310l-codes.webp", alt: "Electrolux kod bələdçisi üçün açıq rəngli mətbəxdə inteqrasiya edilmiş qabyuyanın konseptual təsviri", imageKind: "editorial",
    sections: [
      { id: "electrolux-model-pnc", title: "Tək marka yox, model və PNC də vacibdir", text: "Model adı EES47310L, PNC isə məhsulun identifikasiya məlumatıdır. Təlimat PNC-nin qapıdakı məlumat etiketində olduğunu göstərir. Etiket təhlükəsiz əlçatandırsa şəklini çəkin; korpusu sökməyə ehtiyac yoxdur." },
      {
        id: "electrolux-kodlar", title: "Dörd vəziyyət, dörd fərqli istiqamət",
        text: "Aşağıdakı qruplar bu modelin rəsmi nasazlıq cədvəlinə əsaslanır. Siyahı bütün Electrolux qabyuyanları üçün universal deyil.",
        codes: [
          { code: "i10 / i11", meaning: "Cihaz lazımi şəkildə su ilə dolmur.", action: "Evdə su təchizatını və əlçatan giriş kranını yoxlayın. Cihazı çəkib şlanq və filtr birləşmələrini ayırmayın." },
          { code: "i20", meaning: "Cihaz suyu boşalda bilmir.", action: "İçəridə su qaldığını qeyd edin. Filtrə qulluq yalnız cihaz söndürülüb elektrikdən ayrıldıqdan və su soyuduqdan sonra, öz təlimatına uyğun aparılmalıdır." },
          { code: "i30", meaning: "Daşmadan qorunma qurğusu aktivdir.", action: "Su kranını təhlükəsizdirsə bağlayın, cihazı yenidən işlətməyin. Sızmanın səbəbini texniki yoxlama ilə dəqiqləşdirin." },
          { code: "i61 / i69", meaning: "Daxili su temperaturu həddən artıq yüksəkdir və ya temperatur sensorunda problem var.", action: "Qızdırıcı və sensoru özünüz yoxlamayın. Tam kodu servisə bildirin; təkcə bu xəbərdarlıq hissə dəyişmək üçün əsas deyil." },
        ],
      },
      { id: "electrolux-musahide", title: "Bir cümləlik düzgün problem təsviri", text: "Məsələn: “EES47310L, i20, proqram sonunda içəridə su qalır”. Model, kod və müşahidəni belə ayırmaq söhbəti aydınlaşdırır. “Nasos yanıb” kimi əvvəlcədən diaqnoz yazmağa ehtiyac yoxdur." },
      { id: "electrolux-dayanmaq", title: "Hansı halda dayandırmaq lazımdır?", text: "Sızma, yanıq qoxusu və ya elektrik qoruyucusunun açılması varsa istifadəni davam etdirməyin. Yaş elektrik hissələrinə toxunmayın. Təkrarlanan xəbərdarlığı və ya cədvəldə olmayan kodu DənizServis ilə müzakirə edib yoxlama şərtlərini dəqiqləşdirə bilərsiniz." },
    ],
    note: "Konseptual üz qabığı dəqiq EES47310L məhsul fotosu deyil. Kodlar göstərilən model təlimatından seçilib; bu bələdçi diaqnostikanı və istehsalçı təlimatını əvəz etmir.",
    sources: [
      { label: "Electrolux EES47310L: rəsmi təlimat, nasazlıq cədvəli və PNC", url: "https://api.electrolux-medialibrary.com/asset/3d9ef57c-9c9d-45e3-a669-4cb2e3509af3/E4RM3Q/0db0bab0-6dac-42c3-97e6-e405dd422fc9/ORIGINAL/0db0bab0-6dac-42c3-97e6-e405dd422fc9.pdf#page=22" },
      { label: "Electrolux: i20 boşaltma xəbərdarlığı", url: "https://owner.electrolux.com/support-articles/article/1830367-dishwasher-error-code-i20-unit-did-not-drain-properly" },
    ],
  },
  {
    slug: "siemens-sn23hi60ce-qabyuyan-xeta-kodlari", category: "Xəta kodları", appliance: "Qabyuyan",
    title: "Siemens SN23HI60CE: E:32-00, E:61-03 və uzun xəta kodları",
    excerpt: "Siemens ekranında kod hissə-hissə görünür? SN23HI60CE modelinin su girişi, boşaltma, filtr və su qorunması kodlarını tam yazılışı ilə tanıyın.",
    intro: "SN23HI60CE üçün göstərilən təlimatda E:32-00 və E:61-03 kimi uzun kodlar var. Ekran onları növbə ilə göstərə bilər; yalnız ilk iki rəqəmi qeyd etməklə məlumat itir. Bu yazıda köhnə E24/E15 siyahısını bütün Siemens modellərinə tətbiq etmirik.",
    image: "/images/blog-siemens-sn23hi60ce-codes.webp", alt: "Siemens uzun kod bələdçisi üçün tünd mətbəxdə qabyuyanın idarəetmə panelinin konseptual təsviri", imageKind: "editorial",
    sections: [
      { id: "siemens-uzun-kod", title: "Kod dəyişir, yoxsa hissələri növbələnir?", text: "Ekrandakı tam ardıcıllığı qısa videoya çəkin. E-Nr model nömrəsini və FD məlumatını əlçatan etiketdən qeyd edin. Eyni ailədə belə təlimat versiyası fərqlənə bilər; aşağıdakı izahlar SN23HI60CE təlimatının 41–42-ci səhifələrinə aiddir." },
      {
        id: "siemens-su-yolu", title: "Su girişi ilə boşaltmanı ayırın",
        text: "Su gəlməməsi və çirkli suyun çıxmaması ayrı yoxlama istiqamətləridir.",
        codes: [
          { code: "E:32-00", meaning: "Su girişində problem: kran, şlanq və ya giriş filtrində maneə ola bilər.", action: "Evdə suyun olub-olmadığına və əlçatan krana baxın. AquaStop birləşməsini sökməyin." },
          { code: "E:61-03", meaning: "Su boşalmır; çıxış yolu və ya nasos qapağı ilə bağlı problem mümkündür.", action: "Suyun içəridə qalıb-qalmadığını bildirin. Nasosa əl salmayın; səbəbi yoxlamadan hissə almayın." },
          { code: "E:61-02", meaning: "Boşaltma nasosunda maneə və ya qapağın düzgün oturmaması mümkündür.", action: "Kodun son rəqəmlərini də qeyd edin və modelə uyğun texniki yoxlama istəyin." },
        ],
      },
      {
        id: "siemens-filtr-qorunma", title: "Filtr xəbərdarlığı ilə su qorunması eyni deyil",
        text: "Bu iki qrup üçün eyni reset məsləhətini vermək düzgün deyil.",
        codes: [
          { code: "E:92-40", meaning: "Filtrlər çirklənib və ya tutulub.", action: "Filtrə yalnız cihaz söndürülüb elektrikdən ayrıldıqdan, su soyuduqdan sonra təlimata uyğun qulluq edin." },
          { code: "E:30-00", meaning: "Su qorunması sistemi aktivləşib.", action: "Su kranını təhlükəsizdirsə bağlayın və servisə müraciət edin. Cihazı əyməyin, təkrar proqram başlatmayın." },
          { code: "E:31-00", meaning: "Su qorunması sistemi aktivləşib.", action: "Su kranını təhlükəsizdirsə bağlayın və servisə müraciət edin. Cihazı əyməyin, təkrar proqram başlatmayın." },
        ],
      },
      { id: "siemens-razilasma", title: "Tam kodla müraciət edin", text: "DənizServis-ə model və tam kodu yazın, görünən əlaməti əlavə edin. Təmir imkanını və şərtlərini yoxlamaya əsasən razılaşdırın. Kodu silmək öz-özlüyündə təmir deyil; daxili elektrik və mexaniki hissələrə müdaxilə etməyin." },
    ],
    note: "Şəkil konseptualdır, SN23HI60CE-in dəqiq məhsul fotosu deyil. Kodlar bu təlimata aiddir; başqa E-Nr və sənəd versiyası üçün öz istehsalçı təlimatınızı yoxlayın.",
    sources: [
      { label: "Siemens SN23HI60CE: rəsmi təlimat, xəta kodları, səhifə 41–42", url: "https://media3.bsh-group.com/Documents/9001516347_A.pdf#page=41" },
    ],
  },
  {
    "slug": "bosch-qabyuyan-xeta-kodlari",
    "category": "Xəta kodları",
    "appliance": "Qabyuyan",
    "title": "Bosch qabyuyan xəta kodları: E15, E24, E25 və E09",
    "excerpt": "Bosch ekranında E15, E24 və ya E09 görünür? Sızma, boşaltma və isitmə xəbərdarlıqlarının fərqini, təhlükəsiz ilkin addımları öyrənin.",
    "intro": "Bosch qabyuyanın kodu nasazlığın istiqamətini göstərir, amma hansı hissənin dəyişdirilməli olduğunu təkbaşına sübut etmir. Məsələn, E24 boşaltma yolunun bir neçə nöqtəsi ilə bağlı ola bilər. Kodu silməzdən əvvəl tam yazılışını, proqramın mərhələsini və cihazın E-Nr model nömrəsini qeyd edin.",
    "image": "/images/blog-bosch-dishwasher-codes.webp",
    "alt": "Mətbəxdə Bosch markalı paslanmaz qabyuyanın konseptual təsviri",
    "imageKind": "editorial",
    "sections": [
      {
        "id": "bosch-model",
        "title": "E:24 ilə E24 eyni cür oxunurmu?",
        "text": "Ekranda iki nöqtə və əlavə rəqəmlər varsa onları da saxlayın. Bu məqalədəki qısa kodlar rəsmi Bosch bələdçilərindən seçilib; yeni modellərin daha uzun kodları üçün öz model təlimatını yoxlayın. Xəta kodunu cihazın model adı ilə qarışdırmayın."
      },
      {
        "id": "bosch-kod-siyahisi",
        "title": "Bosch kodları və növbəti addım",
        "text": "Aşağıdakı izahlar ilkin istiqamət üçündür. Xüsusilə sızma və isitmə xətalarında cihazı sökmədən servis yoxlamasına keçin.",
        "codes": [
          {
            "code": "E15",
            "meaning": "Alt hissədə su aşkarlanıb; sızmadan qorunma aktivdir.",
            "action": "Təhlükəsiz əlçatan su girişini bağlayın və servisə müraciət edin. Cihazı əyməyin."
          },
          {
            "code": "E24 / E:24",
            "meaning": "Boşaltma problemi; şlanq, çıxış və ya nasos qapağı ilə əlaqəli ola bilər.",
            "action": "Görünən əlaməti qeyd edin. Nasosu dəyişdirməyə tələsməyin; qulluq yalnız təlimata uyğun aparılmalıdır."
          },
          {
            "code": "E25 / E:25",
            "meaning": "Boşaltma nasosunda maneə və ya qapağın düzgün oturmaması mümkündür.",
            "action": "İsti su və şüşə qırığı riski var. Nasosa əl salmayın; modelə uyğun yoxlama tələb edin."
          },
          {
            "code": "E09",
            "meaning": "İstilik nasosunun daxili qızdırıcısı ilə bağlı xəta.",
            "action": "Elektrik ölçməsi və hissə dəyişimini ustaya həvalə edin."
          },
          {
            "code": "E18",
            "meaning": "Su axını və dolma səviyyəsi ilə bağlı xəbərdarlıq.",
            "action": "Evdə suyun olub-olmadığını və əlçatan kranı yoxlayın; cihazı dartıb çıxarmayın."
          }
        ]
      },
      {
        "id": "bosch-reset",
        "title": "Reset nə vaxt yetərli deyil?",
        "text": "Kodun yox olması təmirin başa çatması demək deyil. E15 təkrarlanırsa su mənbəyi, E24/E25 təkrarlanırsa boşaltma yolu araşdırılmalıdır. Su axması, yanıq qoxusu və ya avtomatın atması varsa yeni proqram başlatmayın. Yaş prizə və kabelə toxunmayın."
      },
      {
        "id": "bosch-diaqnostika",
        "title": "Diaqnostikanı asanlaşdıran məlumatlar",
        "text": "E-Nr, tam kod, suyun içəridə qalıb-qalmaması və problemin yeni quraşdırmadan sonra başlayıb-başlamaması faydalıdır. DənizServis ilə əlaqə saxlayarkən bunları qeyd edin; xidmət və təmir şərtləri yoxlamaya əsasən dəqiqləşdirilir. Bu bələdçi rəsmi Bosch servis statusu iddiası deyil."
      }
    ],
    "note": "Kodlar model və bazara görə fərqlənə bilər. Bu məlumat Bosch model təlimatını və peşəkar diaqnostikanı əvəz etmir.",
    "sources": [
      {
        "label": "Bosch: rəsmi qabyuyan kod bələdçisi",
        "url": "https://www.bosch-home.com/us/owner-support/error-codes/dishwashers/"
      },
      {
        "label": "Bosch: E:24 və E:25 üçün model təlimatı nümunəsi",
        "url": "https://media3.bosch-home.com/Documents/9000786346_F.pdf"
      }
    ]
  },
  {
    "slug": "samsung-qabyuyan-xeta-kodlari",
    "category": "Xəta kodları",
    "appliance": "Qabyuyan",
    "title": "Samsung qabyuyan xəta kodları: 4C, 5C, LC və OC",
    "excerpt": "4C su girişini, 5C boşaltmanı, LC isə sızma xəbərdarlığını göstərə bilər. Samsung kodlarını modelə uyğun və təhlükəsiz izah edirik.",
    "intro": "Samsung qabyuyanlarda oxşar görünən kodlar ayrı sistemləri bildirə bilər. 4C ilə 5C-ni, OC ilə LC-ni qarışdırmaq düzgün yoxlamanı gecikdirir. Ekransız modellərdə isə xəbərdarlıq yanıb-sönən lampalarla göstərilə bilər; onların kombinasiyası ayrıca model təlimatı ilə oxunmalıdır.",
    "image": "/images/blog-samsung-dishwasher-codes.webp",
    "alt": "Samsung markalı qabyuyan və ağ boşqablarla konseptual mətbəx təsviri",
    "imageKind": "editorial",
    "sections": [
      {
        "id": "samsung-kodu-oxu",
        "title": "Əvvəl kodun şəklini çəkin",
        "text": "Yalnız quru və təhlükəsiz yerdən ekranı çəkin. Hərf-rəqəm yazılışını model etiketindəki məlumatla birlikdə saxlayın. Samsung-un region və seriyalarında bəzi işarələrin mənası fərqlənir; başqa modelin reset düymə kombinasiyasını tətbiq etməyin."
      },
      {
        "id": "samsung-kod-siyahisi",
        "title": "Samsung su və isitmə kodları",
        "text": "Bu qısa siyahı rəsmi dəstək bələdçilərinə əsaslanır. Kod cihazın nəyi qeydə aldığını göstərir; nasaz hissəni müəyyən etmək ayrıca yoxlama tələb edir.",
        "codes": [
          {
            "code": "4C / 4E",
            "meaning": "Su təchizatı lazımi şərtlərə uyğun deyil.",
            "action": "Evdə su kəsintisini və əlçatan giriş kranını yoxlayın. Şlanqı ayırmayın."
          },
          {
            "code": "5C / 5E",
            "meaning": "Cihaz suyu düzgün boşalda bilmir.",
            "action": "Filtr və görünən boşaltma yolunu yalnız modelin icazə verdiyi qulluq qaydası ilə yoxlayın."
          },
          {
            "code": "LC / LE",
            "meaning": "Sızma sensoru nəm və ya mümkün sızma qeydə alıb.",
            "action": "Su girişini təhlükəsiz bağlayın və servis çağırın. Görünən su olmaması xəbərdarlığı ləğv etmir."
          },
          {
            "code": "OC / 0C / oE",
            "meaning": "Cihazda su səviyyəsi həddən artıqdır.",
            "action": "Yeni proqramla sınaq etməyin; dolma və boşaltma sistemi yoxlanmalıdır."
          },
          {
            "code": "HC",
            "meaning": "Yüksək temperatur və isitmə ilə bağlı xəbərdarlıq.",
            "action": "İsti suya toxunmayın və qızdırıcıya müdaxilə etməyin. Dəqiq addımı model təlimatından və servisdən öyrənin."
          }
        ]
      },
      {
        "id": "samsung-lc-reset",
        "title": "LC görünəndə cihaz niyə boşaltmağa davam edir?",
        "text": "Bəzi Samsung modelləri sızma xəbərdarlığı zamanı qoruyucu olaraq boşaltmağa çalışır və adi söndürmə əmrinə cavab verməyə bilər. Bu, kodu təkrar reset etməyə səbəb deyil. Qoruyucu sensoru keçməyin, maşını əyməyin və alt hissəsini açmayın."
      },
      {
        "id": "samsung-yoxlama",
        "title": "Kod qayıdırsa nə edin?",
        "text": "Təkrar kod, su sızması, yanıq qoxusu və ya elektrik problemi olduqda cihazı işlətməyin. Modeli, kodu və dayanma mərhələsini DənizServis-ə bildirin. Hissə alınması və təmir qərarı yalnız diaqnostikadan sonra verilməlidir; biz rəsmi Samsung servis statusu iddia etmirik."
      }
    ],
    "note": "HC, HE, IE və digər kodlar müxtəlif Samsung seriyalarında fərqli izah oluna bilər. Öz modelinizin təlimatı əsasdır; bu siyahı bütün modelləri əhatə etmir.",
    "sources": [
      {
        "label": "Samsung Gulf: su, sızma və isitmə kodları",
        "url": "https://www.samsung.com/ae/support/home-appliances/displayed-information-codes-on-my-dishwasher/"
      },
      {
        "label": "Samsung US: kodlar və reset xəbərdarlığı",
        "url": "https://www.samsung.com/us/support/troubleshoot/TSG10004499/"
      }
    ]
  },
  {
    "slug": "lg-qabyuyan-xeta-kodlari",
    "category": "Xəta kodları",
    "appliance": "Qabyuyan",
    "title": "LG qabyuyan xəta kodları: IE, OE, AE, HE və tE",
    "excerpt": "LG qabyuyanda IE və OE nə deməkdir? AE, FE, HE və tE xəbərdarlıqlarını ayırın, modelə uyğun təhlükəsiz növbəti addımı seçin.",
    "intro": "LG qabyuyanda IE ilə OE yalnız bir hərflə fərqlənir, amma biri su girişinə, digəri boşaltmaya işarə edir. AE və FE isə ayrıca su təhlükəsizliyi yoxlaması tələb edə bilər. Ekrandakı hərfləri dəqiq qeyd etmək yanlış hissə sifarişinin və lazımsız resetlərin qarşısını almağa kömək edir.",
    "image": "/images/blog-lg-dishwasher-codes.webp",
    "alt": "LG markalı ağ qabyuyanın işıqlı mətbəxdə konseptual təsviri",
    "imageKind": "editorial",
    "sections": [
      {
        "id": "lg-model-ferqi",
        "title": "IE, 1E və model fərqinə diqqət",
        "text": "Ekran şriftində I hərfi 1 rəqəminə bənzəyə bilər. Kodun fotosunu və tam model nömrəsini saxlayın. LG özü bildirişlərin modeldən asılı olduğunu qeyd edir; başqa markadakı eyni hərfi LG üçün izah kimi götürməyin."
      },
      {
        "id": "lg-kod-siyahisi",
        "title": "LG kodlarının qısa izahı",
        "text": "Bu nümunələr LG-nin dəstək bələdçilərindəki sistemləri ayırır. Dəqiq səbəb və təmir üsulu model üzrə yoxlanmalıdır.",
        "codes": [
          {
            "code": "IE",
            "meaning": "Tələb olunan miqdarda su daxil olmayıb.",
            "action": "Digər kranlarda suyun olub-olmadığını və əlçatan su girişini yoxlayın; klapanı sökməyin."
          },
          {
            "code": "OE",
            "meaning": "Su boşaltma problemi qeydə alınıb.",
            "action": "Filtr və görünən şlanqla bağlı müşahidələri qeyd edin. Nasosun xarab olduğu nəticəsinə tələsməyin."
          },
          {
            "code": "AE",
            "meaning": "Sızma və su təhlükəsizliyi xəbərdarlığı.",
            "action": "Su girişini təhlükəsiz bağlayın və servisə müraciət edin; maşını əyməyin və sensoru keçməyin."
          },
          {
            "code": "FE",
            "meaning": "Həddindən artıq su verilməsi qeydə alınıb.",
            "action": "Təkrar proqram başlatmadan servis yoxlaması tələb edin."
          },
          {
            "code": "HE",
            "meaning": "Suyun isidilməsi ilə bağlı xəta.",
            "action": "Qızdırıcı və elektrik dövrəsini yalnız mütəxəssis yoxlamalıdır."
          },
          {
            "code": "tE",
            "meaning": "Temperatur sensoru və ya onun bağlantısı ilə bağlı xəta.",
            "action": "Sensoru ev şəraitində ölçməyin və dəyişməyin; texniki diaqnostika lazımdır."
          }
        ]
      },
      {
        "id": "lg-ae",
        "title": "AE zamanı görünən su olmaya bilər",
        "text": "Alt hissədəki nəm döşəmədə gölməçə yaratmadan da xəbərdarlığa səbəb ola bilər. Cihazı yenidən başladaraq sızmanı axtarmayın. Qapalı korpusu açmaq, cihazı dartıb çıxarmaq və qoruyucu hissəni qurudub kodu gizlətmək ilkin istifadəçi yoxlaması deyil."
      },
      {
        "id": "lg-servis",
        "title": "Təkrar xəta üçün düzgün müraciət",
        "text": "Model nömrəsini, kodu, proqramın hansı mərhələdə dayandığını və varsa su izini qeyd edin. Təhlükəsiz yerdən çəkilmiş foto faydalı ola bilər. DənizServis ilə diaqnostika şərtlərini dəqiqləşdirin; bu məqalə rəsmi LG servis statusu və ya konkret hissə diaqnozu vermir."
      }
    ],
    "note": "LG kodları seriyadan və modeldən asılıdır. Yaş elektrik hissələrinə toxunmayın; bu bələdçi model təlimatını və servis yoxlamasını əvəz etmir.",
    "sources": [
      {
        "label": "LG: xəta kodlarının rəsmi bələdçisi",
        "url": "https://www.lg.com/us/support/help-library/lg-dishwasher-guide-to-error-codes-CT10000009-20154823515108"
      },
      {
        "label": "LG: OE boşaltma xətasının izahı",
        "url": "https://www.lg.com/us/support/help-library/oe-error-code-dishwasher-CT10000009-1440686618796"
      }
    ]
  },
  {
    slug: "qabyuyan-xeta-kodlari", category: "Xəta kodları", appliance: "Qabyuyan",
    title: "Qabyuyan xəta kodları: ekran sizə nə deyir?",
    excerpt: "Bosch E15, E24, E09 və Samsung 4C, 5C, LC: kodları modelə uyğun anlamaq və təhlükəsiz növbəti addımı seçmək üçün bələdçi.",
    intro: "Ekrandakı kod dəyişdiriləcək hissənin adı deyil. O, cihazın qeydə aldığı vəziyyət barədə ipucudur. Eyni işarə fərqli marka və modeldə başqa məna verə bilər; əvvəlcə tam model nömrəsini və kodu qeyd edin.",
    image: "/images/blog-dishwasher-editorial.webp", alt: "Açıq qabyuyanın rəfləri və idarəetmə panelinin redaksiya təsviri", imageKind: "editorial",
    sections: [
      { id: "model-kod", title: "Əvvəl marka, model və tam kod", text: "Kodu iki nöqtə, tire və əlavə rəqəmlərlə birlikdə olduğu kimi yazın. Aşağıdakı nümunələr istehsalçıların göstərilən dəstək səhifələrinə əsaslanır və bütün modellər üçün universal siyahı deyil. Öz cihazınızın təlimatını əsas götürün." },
      { id: "bosch-kodlar", title: "Bosch qabyuyanlarda bəzi kodlar", text: "Bu nümunələr Bosch-un rəsmi xəta kodları bələdçisindəki izahlardır. Kod hissənin dəyişdirilməsinə təkbaşına əsas vermir.", codes: [
        { code: "E15", meaning: "Alt hissədə su aşkarlanıb, sızmadan qorunma aktivləşib.", action: "Su girişini təhlükəsiz şəkildə bağlayın və servisə müraciət edin. Cihazı əyərək kodu gizlətməyə çalışmayın." },
        { code: "E24 / E-24", meaning: "Boşaltma yolunda problem ola bilər: nasos yolu, şlanq və ya çıxışda maneə.", action: "Kodu və əlaməti qeyd edin; hissə dəyişdirmədən əvvəl diaqnostika lazımdır." },
        { code: "E09", meaning: "İstilik nasosunun daxili qızdırıcısı ilə bağlı xəta qeydə alınıb.", action: "Elektrik və isitmə hissələrinə müdaxilə etməyin; texniki yoxlama üçün ustaya müraciət edin." },
      ] },
      { id: "samsung-kodlar", title: "Samsung qabyuyanlarda bəzi kodlar", text: "Samsung-un bu bələdçisində su təchizatı, boşaltma və sızma kodları ayrılır. Sizin modeldə kod fərqli görünə bilər.", codes: [
        { code: "4C / 4E", meaning: "Su təchizatı ilə bağlı problem bildirir.", action: "Su təchizatının olub-olmadığını cihazı sökmədən dəqiqləşdirin. Kod qalırsa servis ilə danışın." },
        { code: "5C / 5E", meaning: "Suyun boşaldılması ilə bağlı problem bildirir.", action: "Filtr, şlanq və nasos kimi müxtəlif səbəblər mümkündür; kodu nasosun mütləq xarab olması kimi qəbul etməyin." },
        { code: "LC / LE", meaning: "Sızma ilə bağlı xəbərdarlıqdır.", action: "Cihazı təkrar işə salmayın, su və elektrik riskindən uzaq durun, servisə müraciət edin." },
      ] },
      { id: "tehlukesiz-addim", title: "Reset hər zaman həll deyil", text: "Kodu silmək səbəbi aradan qaldırmır. Sızma, yanıq qoxusu və ya elektrik riski varsa təkrar sınaq etməyin. Yaş prizə toxunmayın, cihazı sökməyin və qoruyucu sistemi keçməyin. Təhlükəsiz dayandırma üçün model təlimatına əməl edin." },
    ],
    note: "Kod siyahısı model təlimatını və diaqnostikanı əvəz etmir. Texniki qaralama dərcdən əvvəl usta baxışından keçməlidir.",
    sources: [
      { label: "Bosch: qabyuyan xəta kodlarının rəsmi izahı", url: "https://www.bosch-home.com/us/en/c/spotlight/blta5a02e4f244618c3/owner-support/error-codes/dishwashers" },
      { label: "Samsung: 4C, 5C və LC kodları haqqında rəsmi məlumat", url: "https://www.samsung.com/ae/support/home-appliances/information-code-for-my-samsung-dishwasher-5c5e-4c4elcle/" },
    ],
  },
  {
    slug: "qabyuyan-suyu-bosaltmir", category: "Nasazlıq", appliance: "Qabyuyan",
    title: "Qabyuyanın içində su qalıb: nəyi qeyd etmək lazımdır?",
    excerpt: "Proqram dayanıb, qablar içəridədir, su isə boşalmır. Təhlükəsiz müşahidə ilə texniki müdaxilənin sərhədini ayıraq.",
    intro: "Qabyuyanda qalan suyun səbəbini yalnız bir əlamətə baxaraq müəyyən etmək olmaz. Ekrandakı kodu və proqramın hansı mərhələdə dayandığını qeyd etmək düzgün başlanğıcdır.",
    image: "/images/blog-dishwasher-editorial.webp", alt: "Açıq qabyuyanın rəfləri və idarəetmə panelinin redaksiya təsviri", imageKind: "editorial",
    sections: [
      { id: "ne-gorursunuz", title: "Gördüyünüz əlaməti təsvir edin", text: "Su nə vaxt qalıb, proqram yarımçıq dayanıb, yoxsa bitib? Ekranda kod varsa olduğu kimi yazın. Təkcə su qalması nasosun dəyişdirilməli olduğunu sübut etmir." },
      { id: "bosaltma-yolu", title: "Boşaltma yolunda nə baş verə bilər?", text: "Filtr və boşaltma yolunda maneə, şlanqın bükülməsi və nasosla bağlı problem mümkün səbəblər arasındadır. Bosch və Samsung-un bələdçiləri də boşaltma xətası üçün birdən çox ehtimal göstərir. Sizin model üçün konkret yoxlama təlimata və diaqnostikaya bağlıdır." },
      { id: "sokmeden", title: "Cihazı sökmədən dayanmalı olduğunuz yer", text: "İsti su, şüşə qırığı və elektrik riski ola bilər. Maşını yerindən çıxarmayın, əyməyin və nasosun içərisinə əl salmayın. İstifadəçi qulluğu yalnız cihazın təlimatındakı təhlükəsizlik şərtləri ilə aparılmalıdır." },
      { id: "yardim", title: "Problem qalırsa növbəti addım", text: "Markanı, modeli, varsa xəta kodunu və görünən əlaməti servisə yazın. Sızma və ya elektrik riski varsa cihazı yenidən işlətməyin. Xidmət imkanı və diaqnostika şərtlərini əvvəlcədən dəqiqləşdirin." },
    ],
    note: "Bu məqalə təhlükəsiz ilkin məlumat üçündür. Korpusun və elektrik hissələrinin yoxlanması peşəkar diaqnostika tələb edir.",
    sources: [
      { label: "Bosch: qabyuyan xəta kodlarının rəsmi izahı", url: "https://www.bosch-home.com/us/en/c/spotlight/blta5a02e4f244618c3/owner-support/error-codes/dishwashers" },
      { label: "Samsung: 4C, 5C və LC kodları haqqında rəsmi məlumat", url: "https://www.samsung.com/ae/support/home-appliances/information-code-for-my-samsung-dishwasher-5c5e-4c4elcle/" },
    ],
  },
  {
    slug: "qabyuyan-qablari-yaxsi-yumur", category: "Nasazlıq", appliance: "Qabyuyan",
    title: "Qabyuyan işləyir, amma qablar çirkli qalır: niyə?",
    excerpt: "Əriməyən tablet, ləkəli stəkan və yemək qalıqları: qabların düzülüşündən proqram seçiminə qədər diqqət etməli olduğunuz məqamlar.",
    intro: "Proqramın bitməsi qabların mütləq təmiz olması demək deyil. Bəzən suyun qablara çatmasına düzülüş mane olur, bəzən isə qulluq və ya texniki yoxlama lazımdır. Qalıq yeməyi, su ləkəsini və əriməmiş tableti bir-birindən ayırmaq ilk addımdır.",
    image: "/images/blog-dishwasher-cleaning.webp", alt: "Qabyuyan rəfində aralı düzülmüş ağ boşqablar və su ləkəli stəkan", imageKind: "editorial",
    sections: [
      { id: "duzulus", title: "Qablar suyun yolunu bağlayırmı?", text: "Bir-birinə sıx söykənən qabların arasına su çatmaya bilər. İri boşqab və qazanların püskürdücünün hərəkətinə, yaxud yuyucu bölməsinin açılmasına mane olmadığını cihaz soyuduqdan sonra yoxlayın. Rəflərin yüklənməsi üçün model təlimatını əsas götürün." },
      { id: "tablet-filtr", title: "Tablet qalığı nəyi göstərir?", text: "Əriməmiş tablet təkcə yuyucunun keyfiyyəti ilə bağlı olmaya bilər. Bağlanmış bölmə və zəif su paylanması da mümkündür. Filtrdəki qalıqlar yuma nəticəsini pisləşdirə bilər. İstifadəçi təmizliyi yalnız təlimatda göstərilən qaydada, cihaz söndürülüb soyuduqdan sonra aparılmalıdır." },
      { id: "proqram", title: "Qısa proqram hər yükə uyğun deyil", text: "Qurumuş və yapışmış yemək qalıqları üçün seçilmiş qısa proqram yetərli olmaya bilər. Qabın materialına və çirklənməyə uyğun proqramı təlimatdan seçin. Dozanı artırmaqla problemi örtməyin; yuyucu və yaxalayıcı üzrə istehsalçı göstərişlərinə əməl edin." },
      { id: "texniki-yoxlama", title: "Nə vaxt texniki yoxlama lazımdır?", text: "Düzgün yükləmə və icazə verilən qulluqdan sonra nəticə dəyişmirsə, su paylanması və isitmə kimi sistemlər diaqnostika tələb edə bilər. Təkcə çirkli qab gördüyünüz üçün nasos və ya qızdırıcı almağa tələsməyin. Sızma və yanıq qoxusu varsa təkrar proqram başlatmayın." },
    ],
    note: "Püskürdücü və filtri sökməzdən əvvəl öz modelinizin təlimatını yoxlayın. Şüşə qırığı və isti su riski var; korpus və elektrik hissələrini ustaya həvalə edin.",
    source: { label: "Bosch: qabyuyanın yaxşı yumaması haqqında rəsmi bələdçi", url: "https://www.bosch-home.co.uk/customer-service/get-support/dishwashers/not-cleaning" },
  },
  {
    slug: "qabyuyan-qablari-qurutmur", category: "Nasazlıq", appliance: "Qabyuyan",
    title: "Qabyuyan qabları qurutmur: səbəblər və düzgün addımlar",
    excerpt: "Yuma bitib, amma qablar yaşdır? Plastik qabların fərqi, yaxalayıcı, proqram və isitmə nasazlığını ayırmaq üçün bələdçi.",
    intro: "Qabyuyanda bir neçə plastik qabın yaş qalması ilə bütün yükün nəm çıxması eyni hal deyil. Qurutma nəticəsi materialdan, düzülüşdən və seçilmiş proqramdan asılıdır. Yaş qab görmək qızdırıcının mütləq xarab olduğunu göstərmir.",
    image: "/images/blog-dishwasher-drying.webp", alt: "Qabyuyan rəfində su damcılı plastik qablar və fincanlar", imageKind: "editorial",
    sections: [
      { id: "hansi-qablar", title: "Yalnız plastik qablar yaşdırsa", text: "Plastik istiliyi keramika və şüşə kimi saxlamadığından daha zəif quruya bilər. Fincan dibindəki çökəklikdə qalan su da ayrıca müşahidədir. Hansı materialın və hansı rəfin yaş qaldığını ayırın; bu, texniki problem ilə adi qurutma fərqini anlamağa kömək edir." },
      { id: "duzulus-yaxalayici", title: "Düzülüş və yaxalayıcıya baxın", text: "Qablar arasında məsafə saxlayın və uyğun əşyaları su yığılmayacaq şəkildə yerləşdirin. Yaxalayıcı göstəricisini və model üçün tövsiyə edilən dozanı təlimatdan yoxlayın. Tabletdə yaxalayıcı olması ayrıca bölmənin bütün modellərdə lazımsız olduğu demək deyil." },
      { id: "qurutma-proqrami", title: "Seçilmiş proqramda qurutma varmı?", text: "Proqramların qurutma imkanları fərqlənə bilər. Cihazda əlavə qurutma seçimi varsa, onu yalnız model təlimatına uyğun istifadə edin. Qapını proqramın ortasında açmaqla sınaq etməyin: isti buxar riski var və proses yarımçıq qala bilər." },
      { id: "isitme-yoxlamasi", title: "Nə vaxt usta yoxlaması lazımdır?", text: "Düzgün proqram və qulluqla nəticə dəyişmirsə, yaxud isitmə ilə bağlı kod görünürsə, servis yoxlaması lazımdır. Suyu əllə yoxlamayın və elektrik hissələrini açmayın. Modeli, proqramın adını və problemin bütün qablarda olub-olmadığını qeyd edin." },
    ],
    note: "Yaş qab təkbaşına hissə dəyişdirmək üçün əsas deyil. İsti səthlərə toxunmayın; qurutma və isitmə qaydaları üçün öz modelinizin təlimatına baxın.",
    source: { label: "Bosch: qabyuyanda isitmə və qurutma haqqında rəsmi bələdçi", url: "https://www.bosch-home.co.uk/customer-service/get-support/dishwashers/not-heating-or-drying" },
  },
  {
    slug: "qabyuyan-su-goturmur", category: "Nasazlıq", appliance: "Qabyuyan",
    title: "Qabyuyan su götürmür: nəyi yoxlamaq olar?",
    excerpt: "Proqram başlayır, amma su gəlmir? Su təchizatı, qapı, görünən şlanq və xəta koduna görə təhlükəsiz növbəti addımı seçin.",
    intro: "Qabyuyan su götürməyəndə səbəb həm evin su təchizatında, həm quraşdırmada, həm də cihazın özündə ola bilər. Proqramın başlanğıcındakı səsi təkbaşına nasazlıq saymayın; əsas suyun daxil olub-olmaması və xəbərdarlıqdır.",
    image: "/images/blog-dishwasher-water-inlet.webp", alt: "Mətbəxdə paslanmaz qabyuyan və arxa planda su kranı", imageKind: "editorial",
    sections: [
      { id: "su-techizati", title: "Evdə su təchizatı varmı?", text: "Əvvəl digər kranlarda suyun olub-olmadığını və yaxın zamanda kəsinti yaşanıb-yaşanmadığını dəqiqləşdirin. Qabyuyanın su giriş kranı təhlükəsiz və rahat əlçatandırsa, vəziyyətini təlimata uyğun yoxlayın. Cihazı dartıb çıxarmayın və təzyiqi təsadüfi üsulla artırmağa çalışmayın." },
      { id: "qapi-slanq", title: "Qapı və görünən şlanq", text: "Qapının normal bağlanmasına qabın mane olub-olmadığına baxın; kilidi zorlamayın. Əlçatan şlanqda görünən bükülmə quraşdırma probleminə işarə edə bilər. Şlanqı ayırmaq və giriş filtrini açmaq ümumi ilkin yoxlama deyil; su basması riski var." },
      { id: "xeta-qeydi", title: "Su işarəsi və ya kod görünürsə", text: "Ekrandakı işarəni tam qeyd edin. Kodun mənasını marka və model təlimatı ilə tutuşdurun: eyni simvol bütün cihazlarda eyni diaqnoz deyil. Təkrar reset su təchizatı və ya daxili nasazlığı aradan qaldırmaya bilər." },
      { id: "diaqnostika-serhedi", title: "Su var, amma problem qalırsa", text: "Su təchizatı qaydasındadırsa və qapı normal bağlanırsa, giriş sistemi və digər hissələr diaqnostika tələb edə bilər. Klapanı birbaşa elektriklə sınaqdan keçirməyin və qoruyucu sistemi keçməyin. Xidmətə müraciətdə kəsinti, yeni quraşdırma və kod barədə məlumat verin." },
    ],
    note: "Sızma, yanıq qoxusu və ya elektrik riski varsa cihazı təkrar işlətməyin. Şlanq və elektrik birləşmələrinin yoxlanmasını mütəxəssisə həvalə edin.",
    source: { label: "Bosch: qabyuyanın su götürməməsi haqqında rəsmi məlumat", url: "https://www.bosch-home.co.uk/customer-service/get-support/dishwashers/not-filling" },
  },
  {
    slug: "qabyuyan-qablarda-ag-iz-saxlayir", category: "Nasazlıq", appliance: "Qabyuyan",
    title: "Qabyuyan qabların üzərində ağ iz saxlayır: səbəb nədir?",
    excerpt: "Stəkanda ağ örtük və boşqabda ləkələr: suyun sərtliyi, yuyucu dozası, duz və yaxalayıcı ayarlarını bir-birindən ayıraq.",
    intro: "Ağ iz qalması qabın üzərində yemək qalması ilə eyni problem deyil. Sərt su və uyğun olmayan yuyucu miqdarı mümkün səbəblərdəndir. Hər ağ ləkəni dərhal cihazın xarab olması kimi qəbul etmədən istifadə və su ayarlarını dəqiqləşdirin.",
    image: "/images/blog-dishwasher-white-residue.webp", alt: "Qabyuyan rəfində ağ mineral izləri görünən şüşə stəkanlar", imageKind: "editorial",
    sections: [
      { id: "izin-gorunusu", title: "İz harada və necə görünür?", text: "Ləkənin yalnız stəkanda, yoxsa müxtəlif qablarda olduğunu qeyd edin. Yemək qalıqları, su damcısı izi və ağ örtük eyni əlamət deyil. Qabın görünüşü təkbaşına suyun sərtliyini və ya dəyişdiriləcək hissəni müəyyən etmir." },
      { id: "sertlik-ayari", title: "Suyun sərtliyi və duz ayarı", text: "Modeldə su yumşaltma sistemi varsa, sərtlik ayarını və duz göstəricisini onun təlimatına əsasən yoxlayın. Yerli suyun sərtliyini su təchizatçısından dəqiqləşdirə bilərsiniz. İnternetdə başqa model üçün verilmiş ayar rəqəmini olduğu kimi tətbiq etməyin." },
      { id: "yuyucu-miqdari", title: "Daha çox yuyucu həmişə daha yaxşı deyil", text: "Həddən artıq yuyucu ağ qalıqla əlaqəli ola bilər. Dozanı vasitənin göstərişinə və model təlimatına uyğun seçin; yaxalayıcı ayarını da nəzərdən keçirin. Qabyuyan üçün nəzərdə tutulmuş məhsul istifadə edin, əl ilə qab yuma mayesi əlavə etməyin." },
      { id: "iz-qalarsa", title: "Ayarlar düzgündür, iz yenə qalır", text: "Dəyişdirdiyiniz ayarları və nəticəni qeyd edin. Problem davam edirsə, su yumşaltma və dozalama kimi sistemlər modelə uyğun yoxlanmalıdır. Turşu və xlorlu vasitələri qarışdırmayın; ağ izi silmək üçün təsadüfi kimyəvi qarışıqları maşına tökməyin." },
    ],
    note: "Duz və yaxalayıcı bütün cihazlarda eyni qaydada tənzimlənmir. Dəqiq doza, uyğun məhsul və qabın maşında yuyula bilməsi barədə təlimatlara əməl edin.",
    source: { label: "Samsung: yuyulmuş qablardakı ağ qalıq haqqında rəsmi izah", url: "https://www.samsung.com/uk/support/home-appliances/why-is-there-white-residue-on-my-dishes-after-washing/" },
  },
  {
    slug: "qabyuyan-su-sizdirir", category: "Nasazlıq", appliance: "Qabyuyan",
    title: "Qabyuyan su sızdırır: ilk təhlükəsiz addımlar",
    excerpt: "Qapıdan su, döşəmədə gölməçə və ya sızma kodu: təkrar sınaq etmədən nəyi dayandırmaq və hansı məlumatları qeyd etmək lazımdır?",
    intro: "Qabyuyanın yanında su göründükdə ilk məqsəd sızmanı yenidən yaratmaq deyil, elektrik və su riskindən uzaq durmaqdır. Su qapıdan, şlanqdan və ya başqa hissədən gələ bilər; yerdəki iz dəqiq mənbəni göstərmir.",
    image: "/images/blog-dishwasher-leak.webp", alt: "Qapalı qabyuyanın alt kənarında döşəmə üzərində su damcıları", imageKind: "editorial",
    sections: [
      { id: "tehlukesiz-dayan", title: "Əvvəl öz təhlükəsizliyinizi qoruyun", text: "Yaş prizə, kabelə və suyun içindəki cihaza toxunmayın. Təhlükəsiz əlçatan su kranını bağlayın; elektrikdən ayırma yalnız quru, təhlükəsiz şəraitdə mümkündür. Belə şərait yoxdursa uzaq durun və mütəxəssis çağırın. Maşını təkrar işə salmayın." },
      { id: "qapi-kopuk", title: "Qapıdan su və çox köpük", text: "Yanlış yuyucu və artıq köpük sızmaya səbəb ola bilər. Əl ilə qab yuma mayesi avtomatik qabyuyan üçün uyğun deyil. Qapı rezinində görünən çirk və zədə də məlumat ola bilər, amma rezini zorla yerinə salmayın və işləyən proqramı açaraq yoxlamayın." },
      { id: "sizma-kodu", title: "Kod var, görünən su yoxdur", text: "Bəzi modellərdə sızma sensoru nəm aşkarladıqda xəbərdarlıq verir. Gözlə su görməmək kodu əhəmiyyətsiz etmir. Cihazı əyərək, alt hissəni açaraq və ya sensoru keçərək xəbərdarlığı gizlətməyin; model üzrə səbəb yoxlanmalıdır." },
      { id: "servis-yoxlamasi", title: "Servis hansı halları ayırmalıdır?", text: "Su girişi və boşaltma bağlantıları, səviyyələnmə və qapı kipliyi mümkün yoxlama sahələridir. Sızmanın proqramın hansı mərhələsində başladığını və yeni quraşdırma olub-olmadığını qeyd edin. Foto yalnız quru və təhlükəsiz yerdən çəkilə bilər; sübut üçün nasazlığı təkrar yaratmayın." },
    ],
    note: "Sızmanı müvəqqəti lent, əymə və davamlı reset ilə örtməyin. Yaş elektrik hissələrindən uzaq durun; təhlükəsiz dayandırma və təmir üçün mütəxəssis köməyi alın.",
    source: { label: "Samsung: qabyuyan sızması və sızma xəbərdarlığı haqqında rəsmi bələdçi", url: "https://www.samsung.com/us/support/troubleshoot/TSG10010593/" },
  },
  {
    slug: "paltaryuyan-sixmada-titreyir", category: "Nasazlıq", appliance: "Paltaryuyan",
    title: "Paltaryuyan sıxmada yerindən tərpənir: normaldır?",
    excerpt: "Güclü titrəmə və döyüntü səsini adi sıxma səsindən ayıraq: quraşdırma, döşəmə və peşəkar yoxlamanın rolu.",
    intro: "Sıxma zamanı səsin artması ilə maşının döşəmə üzərində hərəkət etməsi eyni şey deyil. Güclü döyüntü və yerindən tərpənmə diqqət tələb edir. Maşını əlinizlə saxlamaq və ya üstünə ağır əşya qoymaq həll deyil.",
    image: "/images/blog-washer-vibration.webp", alt: "Kafel döşəmədə paltaryuyan və üstündə yerləşən kiçik su tərəzisi", imageKind: "editorial",
    sections: [
      { id: "dayandirma", title: "Əvvəl təhlükəsiz dayandırın", text: "Cihaz güclü hərəkət edirsə, təhlükəsiz məsafədən modelin dayandırma qaydasına əməl edin. Baraban tam dayanmadan qapını açmağa çalışmayın. İşləyən maşını tutmayın, altına əşya sıxışdırmayın və təkbaşına əyməyin." },
      { id: "qurasdirma", title: "Yeni quraşdırılıbsa bu sualları verin", text: "Bosch-un bələdçisində uyğun olmayan səth, çıxarılmamış daşınma boltları və düzgün səviyyələnməmə mümkün səbəblər kimi göstərilir. Quraşdırmanı edən şəxsdən bunların model təlimatına uyğun yoxlanmasını istəyin. Boltları təsadüfi internet videosuna baxaraq sökməyin." },
      { id: "doseme", title: "Maşının sabit dayanması vacibdir", text: "Ayaqların döşəməyə düzgün oturmaması yüksək sürətdə döyüntünü artıra bilər. Səviyyə və ayaqların bərkidilməsi quraşdırma təlimatına uyğun yoxlanmalıdır. Yumşaq, qeyri-sabit altlıq və özbaşına düzəldilmiş dayaqları avtomatik həll saymayın." },
      { id: "tekrar-titreme", title: "Əvvəllər sakit işləyirdisə", text: "Səsin qəfil başlayıb-başlamadığını, hansı mərhələdə artdığını və hər yuyulmada təkrarlandığını qeyd edin. Quraşdırma düzgün olsa da problem qalırsa, daxili hissələr peşəkar yoxlanmalıdır. Səsi dinləməklə amortizator və ya podşipnik barədə qəti qərar vermək olmaz." },
    ],
    note: "Güclü titrəməni görmək üçün nasazlığı təkrar yaratmayın. Cihazın daşınması, ayaqların tənzimlənməsi və daxili təmiri təhlükəsiz quraşdırma şərtləri tələb edir.",
    source: { label: "Bosch: paltaryuyanın titrəməsi və hərəkəti haqqında rəsmi məlumat", url: "https://www.bosch-home.com.sg/service/get-support/washing-machine/washing-machine-vibrates-and-moves" },
  },
  {
    slug: "paltaryuyandan-pis-qoxu-gelir", category: "Nasazlıq", appliance: "Paltaryuyan",
    title: "Təmiz yuyulan paltardan niyə pis qoxu gəlir?",
    excerpt: "Nəm paltar, yuyucu qalığı və qapı rezini: qoxunun mənbəyini ayırmaq və gündəlik qulluğu düzgün qurmaq üçün bələdçi.",
    intro: "Təzə yuyulmuş paltarda nəm qoxusu hiss edəndə daha çox yuyucu əlavə etmək cəlbedici görünür. Lakin artıq yuyucu da qalıq yarada bilər. Qoxunun nə vaxt və haradan gəldiyini anlamaq təsadüfi vasitələr sınamaqdan daha faydalıdır.",
    image: "/images/blog-washer-freshness.webp", alt: "Açıq paltaryuyan qapısının rezini, paslanmaz baraban və pambıq dəsmallar", imageKind: "editorial",
    sections: [
      { id: "qoxu-novu", title: "Nəm qoxusu ilə yanıq qoxusunu qarışdırmayın", text: "Nəm və kifə bənzər qoxu ilə yanıq qoxusu fərqli yanaşma tələb edir. Yanıq qoxusu, tüstü və ya elektrik riski varsa cihazı yenidən işlətməyin, yaş prizə toxunmayın və servisə müraciət edin. Qoxunu ətirli yuyucu ilə gizlətməyin." },
      { id: "gundelik-verdis", title: "İki sadə vərdişə baxın", text: "Yaş paltarı uzun müddət barabanda saxlamaq və normadan artıq yuyucu işlətmək xoşagəlməz qoxuya şərait yarada bilər. Paltarı proqram bitdikdən sonra çıxarın. Dozanı yükə və vasitənin göstərişinə uyğun seçin; daha çox köpük daha təmiz paltar demək deyil." },
      { id: "qulluq", title: "Qapı rezini və yuyucu siyirməsi", text: "Görünən səthlərdə nəm və qalıq olub-olmadığına baxın. Cihaz elektrikdən ayrıldıqdan sonra yalnız modelin icazə verdiyi səthləri təlimata uyğun təmizləyin. Baraban təmizləmə proqramı varsa, onu boş maşında və göstərilən vasitə ilə işlədin. Təmizləyiciləri bir-birinə qarışdırmayın." },
      { id: "qoxu-qalir", title: "Qoxu geri qayıdırsa", text: "Kanalizasiya qoxusu və təkrarlanan problem boşaltma bağlantısının yoxlanmasını tələb edə bilər. Şlanqın hündürlüyü və yerləşməsi modeldən asılıdır; universal ölçüyə əsasən dəyişiklik etməyin. Qulluqdan sonra qoxu qalırsa quraşdırmanı və boşaltma yolunu mütəxəssisə yoxladın." },
    ],
    note: "Qurutmaq üçün qapını aralı saxlamaq yalnız uşaqlar və ev heyvanları üçün təhlükə yaratmadıqda uyğundur. Xlorlu vasitələri turşu, sirkə və digər təmizləyicilərlə qarışdırmayın.",
    source: { label: "Samsung: paltaryuyan və paltardakı pis qoxu haqqında rəsmi bələdçi", url: "https://www.samsung.com/us/support/troubleshoot/TSG10007246/" },
  },
  {
    slug: "paltaryuyan-suyu-bosaltmir", category: "Nasazlıq", appliance: "Paltaryuyan",
    title: "Paltaryuyan suyu boşaltmır: haradan başlamaq lazımdır?",
    excerpt: "Barabanda su qalıb? Mümkün səbəbləri, təhlükəsiz ilkin addımları və ustaya nə vaxt müraciət etməli olduğunuzu öyrənin.",
    intro: "Yuma bitdikdən sonra barabanda su qalması təkbaşına konkret hissənin xarab olduğunu göstərmir. İlk məqsəd cihazı sökmək deyil, əlamətləri düzgün anlamaq və təhlükəsiz növbəti addımı seçməkdir.",
    image: "/images/blog-washer-editorial.webp", alt: "Müasir camaşır otağında açıq paltaryuyanın redaksiya təsviri", imageKind: "editorial",
    sections: [
      { id: "elametler", title: "Əvvəlcə əlamətləri qeyd edin", text: "Problemin hansı mərhələdə yarandığını xatırlayın. Ekrandakı məlumat və müşahidələriniz ilkin qiymətləndirməni asanlaşdırır; bunlar uzaqdan qəti diaqnoz üçün kifayət deyil.", points: ["Ekranda xəta kodu varmı?", "Su heç boşalmır, yoxsa yavaş boşalır?", "Boşaltma zamanı səs eşidilirmi?", "Hansı proqram seçilib və problem nə vaxt başlayıb?"] },
      { id: "sebebler", title: "Səbəb nə ola bilər?", text: "Boşaltma yolunda tıxanma və şlanqın bükülməsi mümkün səbəblər arasındadır. Nasosun və digər hissələrin vəziyyəti isə texniki yoxlama ilə müəyyən edilir. Təkcə barabanda su qalmasına görə nasosun dəyişdirilməsinə qərar verməyin." },
      { id: "tehlukesizlik", title: "Təhlükəsiz yoxlamanın sərhədi", text: "Qapını və filtr qapağını zorla açmayın. Filtrə müdaxilə yalnız konkret modelin istifadəçi təlimatı buna icazə verirsə, cihaz elektrikdən ayrılıbsa və su soyuyubsa nəzərdən keçirilə bilər. Ümumi internet məsləhəti model təlimatını əvəz etmir.", points: ["Yaş elektrik hissələrinə və prizə toxunmayın.", "Sızma, yanıq qoxusu və ya elektrik riski varsa cihazı yenidən işlətməyin.", "Korpusun açılmasını və elektrik hissələrinin yoxlanmasını ustaya həvalə edin."] },
      { id: "ustaya-melumat", title: "Ustaya hansı məlumatları göndərməli?", text: "Cihazın markasını, modelini, xəta kodunu və müşahidə etdiyiniz əlamətləri bildirin. Təhlükəsiz şəraitdə çəkilmiş foto da kömək edə bilər. Şəkil çəkmək üçün cihazı sökməyin və nasazlığı təkrar yaratmağa çalışmayın." },
    ],
    note: "Texniki qaralama: konkret modelin təlimatı və usta baxışı ilə təsdiqlənməlidir. Bu yazı diaqnostikanı əvəz etmir.",
    source: { label: "Bosch: su boşaltma problemi haqqında rəsmi məlumat", url: "https://www.bosch-home.com.sg/service/get-support/washing-machine/washing-machine-is-not-draining" },
  },
  {
    slug: "paltaryuyan-temiri-qiymeti", category: "Qiymət", appliance: "Paltaryuyan",
    title: "Paltaryuyan təmirinin qiyməti nədən asılıdır?",
    excerpt: "Diaqnostika, iş və ehtiyat hissələri: təmirə razılıq verməzdən əvvəl hansı sualları vermək faydalıdır?",
    intro: "Təmir qiymətini aydınlaşdırmaq düzgün suallardan başlayır. Eyni əlamət müxtəlif nasazlıqlarla əlaqəli ola bildiyindən, bütün cihazlar üçün yalnız telefon təsvirinə əsasən vahid məbləğ demək düzgün olmaz.",
    image: "/images/blog-washer-editorial.webp", alt: "Müasir camaşır otağında açıq paltaryuyanın redaksiya təsviri", imageKind: "editorial",
    sections: [
      { id: "diaqnostika", title: "Niyə əvvəlcə diaqnostika?", text: "Dəqiq səbəb müəyyənləşdirildikdən sonra görüləcək işi və tələb olunan hissələri müzakirə etmək mümkündür. Markanı, modeli və əlamətləri öncədən paylaşmaq ilkin danışığı daha faydalı edir." },
      { id: "qiymete-daxil", title: "Qiymətə nələrin daxil olduğunu soruşun", text: "Razılaşdırılan məbləğin hansı işə aid olduğunu dəqiqləşdirin. Diaqnostika, səfər, iş və ehtiyat hissəsi barədə ayrı-ayrı suallar verin; hər birinin şərtini təmir başlamazdan əvvəl öyrənin.", points: ["Diaqnostika haqqı varmı və necə hesablanır?", "İş və ehtiyat hissəsi məbləğə daxildirmi?", "Təmirə razılıq vermədikdə hansı ödəniş yaranır?", "Əlavə iş lazım olarsa əvvəlcədən razılaşdırılacaqmı?"] },
      { id: "razilasma", title: "Şərtləri iş başlamazdan əvvəl razılaşdırın", text: "Təklif olunan həlli, məbləği və mümkün müddəti dəqiqləşdirin. Zəmanət təklif olunursa, onun hansı işə, hansı hissəyə və hansı şərtlərlə aid olduğunu soruşun. Ümumi vəd əvəzinə konkret razılaşmaya üstünlük verin." },
    ],
    note: "Bu yazı qiymət cədvəli deyil. DənizServis-in diaqnostika və xidmət şərtləri müraciət zamanı dəqiqləşdirilir.",
  },
  {
    slug: "bakida-paltaryuyan-ustasi-cagirmaq", category: "Usta çağırışı", appliance: "Paltaryuyan",
    title: "Usta çağırmazdan əvvəl: kiçik hazırlıq siyahısı",
    excerpt: "Model, xəta kodu və ünvan. Bir neçə məlumatla servisə müraciətinizi daha aydın və rahat edin.",
    intro: "Servisə müraciət etmək üçün texniki mütəxəssis olmaq lazım deyil. Cihazınız və görünən problem haqqında bir neçə məlumatı hazırlamaq söhbəti asanlaşdırır və detalların dəqiqləşdirilməsinə kömək edir.",
    image: "/images/hero-technician.png", alt: "Məişət texnikası ilə işləyən servis ustası",
    sections: [
      { id: "cihaz-melumatlari", title: "Cihaz haqqında məlumatları hazırlayın", text: "Marka və modeli, problemin nə vaxt başladığını və ekrandakı xəta kodunu qeyd edin. Modeli bilmək üçün cihazı sökməyin; istifadəçi təlimatına və əlçatan etiketə baxmaq kifayət edə bilər.", points: ["Marka və model", "Problemin qısa təsviri", "Varsa, ekrandakı xəta kodu", "Təhlükəsiz şəraitdə çəkilmiş foto"] },
      { id: "unvan-vaxt", title: "Ünvanı və münasib vaxtı dəqiqləşdirin", text: "Xidmət tələb olunan rayon və ünvanı bildirin. Səfər imkanını və münasib vaxtı servis ilə razılaşdırın. Cihazı özünüz daşımağa və ya nasazlığı göstərmək üçün təhlükəli vəziyyəti təkrar yaratmağa çalışmayın." },
      { id: "xidmet-sertleri", title: "Xidmət şərtlərini əvvəlcədən soruşun", text: "Diaqnostika, qiymətin razılaşdırılması və mümkün zəmanət şərtlərini öyrənin. Təsdiqlənməmiş “ən yaxşı” və “ən ucuz” iddialarından çox, görüləcək işin konkret izahına diqqət edin." },
      { id: "muraciet", title: "Sizə rahat olan əlaqə yolunu seçin", text: "DənizServis-ə zəng, WhatsApp, e-poçt və ya saytdakı müraciət forması ilə yaza bilərsiniz. Cihaz məlumatları və ünvan əsasında xidmətin detallarını birlikdə dəqiqləşdirin." },
    ],
    note: "Bu siyahı müraciətə hazırlıq üçündür. Səfər, diaqnostika və təmirin şərtləri ayrıca razılaşdırılır.",
  },
];

export const blogCategories: BlogCategory[] = ["Xəta kodları", "Nasazlıq", "Qiymət", "Usta çağırışı"];
export const blogPost = (slug: string) => blogPosts.find(post => post.slug === slug);
export const blogPath = (post: BlogPost) => `/blog/${post.slug}`;
// A topic-specific ring gives later pages ordinary HTML incoming links,
// even when a crawler does not interact with client-side pagination.
export function relatedBlogPosts(post: BlogPost) {
  const peers = blogPosts.filter(item => item.appliance === post.appliance);
  const index = peers.findIndex(item => item.slug === post.slug);
  return [...peers.slice(index + 1), ...peers.slice(0, Math.max(0, index))].filter(item => item.slug !== post.slug).slice(0, 2);
}
export function readingMinutes(post: BlogPost) {
  const text = [post.intro, ...post.sections.flatMap(s => [s.title, s.text, ...(s.points ?? []), ...(s.codes ?? []).flatMap(c => [c.code, c.meaning, c.action])])].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 180));
}
