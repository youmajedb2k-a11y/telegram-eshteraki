// Supabase → Project Settings → API. فقط کلید anon / publishable. هرگز کلید service_role یا secret را اینجا نگذارید.
const SUPABASE_URL="https://wnfwwscrcpqyqcoofyhv.supabase.co";
const SUPABASE_KEY="sb_publishable_JtUF7rkulH-nRFpBDF8U_Q_PSiMsasZ";
const CLOUD=Boolean(SUPABASE_URL&&SUPABASE_KEY);
const CAT_NAMES=["رسمی و سازمانی","خبری و رسانه‌ای","سرگرمی و طنز","آموزشی و علمی","تکنولوژی و دیجیتال","اقتصادی و کسب‌وکار","ورزشی","هنری و فرهنگی","سبک زندگی","مذهبی و مناسبتی","دوره رایگان","چت ناشناس","گفتگو و دوستی","پرسش و پاسخ","خرید و فروش","استخدام","گیم","سایر","هوش مصنوعی","دانلودر","ابزار کاربردی","موسیقی","فروشگاهی","مدیریت گروه","پروکسی"];
