export type CustomerReview = {
  id: string;
  name: string;
  initials: string;
  text: string;
};

// Owner-supplied testimonials only. No invented ratings, dates or verification claims.
export const customerReviews: readonly CustomerReview[] = [
  {
    id: "sevinc-osmanova",
    name: "Sevinc Osmanova",
    initials: "SO",
    text: "İlk dəfə müraciət etdik, xidmət səviyyəsi xoşumuza gəldi. Yenidən ehtiyac olsa, müraciət edəcəyik.",
  },
  {
    id: "ilqar-musayev",
    name: "İlqar Musayev",
    initials: "İM",
    text: "Samsung paltaryuyan maşınımızdakı nasazlıq aradan qaldırıldı. Çox sağ olun!",
  },
  { id: "elvin-memmedov", name: "Elvin Məmmədov", initials: "EM", text: "Paltaryuyan maşınım suyu boşaltmırdı. Usta vaxtında gəldi, problemi qısa müddətdə həll etdi. Çox razı qaldım." },
  { id: "aysel-huseynova", name: "Aysel Hüseynova", initials: "AH", text: "Qabyuyan maşınım əvvəlki kimi təmiz yumurdu. Təmirdən sonra əla işləyir. Təşəkkür edirəm." },
  { id: "nigar-eliyeva", name: "Nigar Əliyeva", initials: "NƏ", text: "Həm qiymətdən, həm də göstərilən xidmətdən razı qaldım. Tövsiyə edirəm." },
  { id: "resad-hesenov", name: "Rəşad Həsənov", initials: "RH", text: "Paltaryuyan maşından güclü səs gəlirdi. Problemi aradan qaldırdılar, indi səssiz işləyir." },
  { id: "gunay-ismayilova", name: "Günay İsmayılova", initials: "Gİ", text: "Çox mədəni və işini bilən ustadır. Hər şey üçün çox sağ olun." },
  { id: "orxan-quliyev", name: "Orxan Quliyev", initials: "OQ", text: "Qabyuyan maşınım ümumiyyətlə işləmirdi. Bir gün ərzində təmir etdilər. Əla xidmət!" },
  { id: "leyla-rzayeva", name: "Leyla Rzayeva", initials: "LR", text: "Zəng etdiyim gün gəldilər. Qiymət də münasib oldu. Razı qaldım." },
  { id: "murad-abbasov", name: "Murad Abbasov", initials: "MA", text: "Paltaryuyan maşınımın su sızdırma problemini həll etdilər. İşlərini səliqəli görürlər." },
  { id: "konul-agayeva", name: "Könül Ağayeva", initials: "KA", text: "Uzun müddətdir belə məsuliyyətli usta ilə rastlaşmamışdım. Çox təşəkkür edirəm." },
  { id: "tural-seferov", name: "Tural Səfərov", initials: "TS", text: "Qabyuyan maşının su qızdırma problemini aradan qaldırdılar. Hazırda problemsiz işləyir." },
  { id: "fidan-kerimova", name: "Fidan Kərimova", initials: "FK", text: "Operativ xidmət, münasib qiymət və xoş münasibət. Hər kəsə məsləhət görürəm." },
  { id: "samir-ehmedov", name: "Samir Əhmədov", initials: "SƏ", text: "Usta nasazlığın səbəbini ətraflı izah etdi. Gördüyü işdən razıyam." },
  { id: "sevinc-nesirova", name: "Sevinc Nəsirova", initials: "SN", text: "Paltaryuyan maşınım sıxma rejimində işləmirdi. İndi heç bir problem yoxdur. Əllərinizə sağlıq." },
  { id: "vusal-ibrahimov", name: "Vüsal İbrahimov", initials: "Vİ", text: "Vaxtında gəldilər, əlavə vaxt itirmədən təmir etdilər. Peşəkar xidmət göstərirlər." },
  { id: "leman-mustafayeva", name: "Ləman Mustafayeva", initials: "LM", text: "Qabyuyan maşınımda su qalırdı. Problemi tez bir zamanda həll etdilər. Çox sağ olun." },
  { id: "nicat-ceferov", name: "Nicat Cəfərov", initials: "NC", text: "Qiyməti əvvəlcədən dedilər, sonradan əlavə ödəniş istəmədilər. Xidmətdən razıyam." },
  { id: "sebine-mahmudova", name: "Səbinə Mahmudova", initials: "SM", text: "Paltaryuyan maşınımı dəyişmək istəyirdim, amma təmirdən sonra yenisi kimi işləyir." },
  { id: "emil-aslanov", name: "Emil Aslanov", initials: "EA", text: "Keyfiyyətli və etibarlı xidmət. Ehtiyac olsa, yenə müraciət edərəm." },
];
