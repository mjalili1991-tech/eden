# پست ۳ — پرامپت جفت تصویر اسلاید ۵ («ارزون» و «گرون»)

هر دو تصویر را **خودتان** بسازید و از یک سوژه‌ی واحد استفاده کنید تا تنها تفاوت، کارگردانی هنری باشد. از کار استودیو یا هنرمند دیگری به‌عنوان «ارزون» استفاده نکنید (هم بی‌احترامی است و هم مشکل حقوقی دارد).

سوژه‌ی پیشنهادی: یک دسر روی بشقاب (هم به رستوران‌های خاص می‌خورد و هم با قطره‌ی سس پست ۱ هم‌خوان است).

- **مدل:** Nano Banana 2 (`gemini-3.1-flash-image`)
- **نسبت:** 4:5 (همان نسبت قاب‌های اسلاید)، نسخه‌ی نهایی 2K
- بعد از ساخت: فایل‌ها را با نام `cheap.jpg` و `expensive.jpg` در پوشه‌ی `post-3/assets/` بگذارید و `node _build/render.js` را اجرا کنید؛ اسلاید ۵ خودکار با تصویرها پر می‌شود. (یا در Canva/Photoshop تصویرها را دقیقاً روی دو قاب نقطه‌چین بگذارید: قاب راست «ارزون»، قاب چپ «گرون»؛ هر قاب ۴۲۰×۵۲۵ پیکسل.)

## تصویر «ارزون» — `cheap.jpg`

```text
Create a 4:5 photograph of a dark chocolate dessert with a red berry sauce on a round white plate, shot the generic way: straight-on at eye level with on-camera flash, flat frontal light with a hard shadow behind the plate, oversaturated glossy colours, a busy beige restaurant table with a fork, a napkin, a salt shaker and a blurry bright window in the background, a sprinkle of mint leaves and powdered sugar scattered evenly, the plate centred with no thought for negative space, slightly overexposed highlights and an over-smooth plastic look on the chocolate. The image carries no text or logos.
```

## تصویر «گرون» — `expensive.jpg`

```text
Create a 4:5 photograph of the same dark chocolate dessert on a plain white porcelain plate #F2F0EC, art-directed: the plate placed low in the frame on a near-black table #0A0A0B, two thirds of the image dark empty space above it. One soft cold light from above and slightly right sculpts the dessert and leaves the plate rim falling into shadow. A single glossy disc of deep wine red #6B0F1A sauce sits beside the dessert, with one thin tail, the only saturated colour in the image. The chocolate shows a fine matte surface with one clean cut revealing a dense interior. Nothing else on the table. Fine film grain, natural contrast, quiet restrained luxury. The image carries no text or logos.
```

نکته: اگر تصویر «ارزون» بیش از حد زشت و کاریکاتوری شد، یک قدم عقب بروید (مثلاً فلاش را نگه دارید ولی میز را خلوت کنید). هدف «معمولی و بی‌فکر» است، نه «مضحک»؛ مقایسه باید منصفانه به نظر برسد.

*روش پرامپت‌نویسی برگرفته از ai-keyframes، نوشته‌ی Serge Shima، مجوز CC BY 4.0 (github.com/smixs/visual-skills).*
