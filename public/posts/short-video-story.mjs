const paragraph = (fa, en) => ({type: 'paragraph', fa, en});
const section = (id, fa, en, blocks) => ({id, fa: {title: fa}, en: {title: en}, blocks});
const frame = (id, fa, en) => ({
  id,
  src: 'assets/blog/lunch-cut-' + id + '.webp',
  fa: {label: fa[0], title: fa[1], shot: fa[2], reason: fa[3], alt: fa[4]},
  en: {label: en[0], title: en[1], shot: en[2], reason: en[3], alt: en[4]}
});

const editingDesk = {
  type: 'editing-strip', id: 'lunch-cut',
  fa: {legend: 'قاب‌های فیلم ناهار', hint: 'یک قاب را انتخاب کن و ببین چه چیزی به داستان اضافه می‌کند.'},
  en: {legend: 'The lunchbox cut', hint: 'Pick a shot to see what it adds to the story.'},
  frames: [
    frame('stop',
      ['مکث', 'کدام را برای ناهار برمی‌داری؟', 'دو ساندویچ یکسان را کنار ظرف کوچک سس بگذار. هر سه از همان قاب اول دیده شوند.', 'تماشاگر با یک انتخاب آشنا روبه‌رو می‌شود. هنوز نمی‌داند سس چه فرقی در ناهار ایجاد می‌کند.', 'دو ساندویچ کنار ظرف سس روی میز صبحانه'],
      ['Stop', 'Which one would you pack?', 'Put two matching sandwiches beside a small sauce pot. Get all three into the opening shot.', 'Packing lunch is familiar. What the sauce will do by lunchtime is still an open question.', 'Two sandwiches and a small sauce pot on the breakfast table']),
    frame('stay',
      ['ماندن', 'فقط جای سس را عوض کن', 'سس را روی نان اول بریز. سهم ساندویچ دوم را توی ظرف دربسته بگذار. روی تصویر بنویس «ظهر بازشان می‌کنم».', 'حالا تماشاگر هم فرق دو بسته را می‌داند، هم می‌داند جواب را کی می‌گیرد.', 'قاشق بالای یکی از ساندویچ‌ها و ظرف کوچک سس کنار دیگری'],
      ['Stay', 'Change just the sauce', 'Spoon sauce onto the first sandwich. Pack the second portion in a sealed pot. Tell us you’ll open both at lunch.', 'The viewer knows what changed and when the answer is coming.', 'A spoon over one sandwich, with a separate sauce pot beside the other']),
    frame('feel',
      ['هم‌حسی', 'ناهار قرار است توی کیف بماند', 'ساندویچ‌ها را بپیچ و کنار دفتر کارت بگذار. برای این نما همان صدای تا خوردن کاغذ کافی است.', 'کسی که صبح ناهارش را می‌بندد، حالا موقعیت خودش را می‌بیند. یک حرکت دست کار چند صفت تبلیغاتی را انجام می‌دهد.', 'دست‌ها در حال پیچیدن ساندویچ برای بردن به محل کار'],
      ['Feel', 'Lunch has a commute', 'Wrap the sandwiches and pack them beside a work notebook. Keep the sound of the paper folding.', 'Someone who packs lunch can picture their own morning. One hand movement gives the choice a consequence.', 'Hands wrapping the sandwiches for the trip to work']),
    frame('finish',
      ['پایان', 'وقت باز کردن هر دو بسته است', 'ظهر هر دو را در یک نور برش بزن. سطح نان‌ها را کنار هم بگیر و بگذار نتیجه همان روز دیده شود.', 'تصویر آخر باید جواب سؤال اول را بدهد. اگر تفاوتی ندیدی، همان هم پایان معتبری برای فیلم است.', 'دو برش ساندویچ روی میز کار برای مقایسه بافت نان'],
      ['Finish', 'Open both at lunchtime', 'Cut both in the same light. Film the cut faces side by side and hold the shot long enough to compare them.', 'This shot settles the opening question. Finding no visible difference would be a perfectly good ending.', 'Both cut sandwiches on a desk with their bread visible for comparison']),
    frame('send',
      ['فرستادن', 'حالا یاد چه کسی افتادی؟', 'فیلم را با دست همکاری تمام کن که یکی را برای ناهار برمی‌دارد. در کپشن بپرس «تو سس را جدا می‌بری؟»', 'کسی که هر روز با او ناهار می‌خوری دلیل مشخصی برای دیدن این فیلم دارد. موقع تدوین، همان یک نفر را در ذهن داشته باش.', 'دست یک همکار که برای برداشتن ناهار جلو آمده است'],
      ['Send', 'Who came to mind?', 'End on a colleague reaching for lunch. Try a caption you might actually text them: “Do you pack the sauce separately?”', 'A lunch companion has a reason to care about the answer. Edit for someone you can picture receiving the clip.', 'A colleague reaching across the table for lunch'])
  ]
};

const restaurantViews = {
  type: 'reported-views',
  fa: {title: 'بازدید دو ویدیو با قالب پرسش از آشپز', earlier: 'ویدیوهای قبلی معمولاً حدود ۲۰۰ تا ۳۰۰ بازدید داشتند.', unit: 'بازدید', table: 'جدول اعداد و مبنای مقایسه'},
  en: {title: 'Views on the two ask-the-chef videos', earlier: 'The earlier videos typically drew about 200–300 views.', unit: 'views', table: 'Figures and comparison method'},
  observations: [
    {value: 1800000, fa: 'ویدیوی اول', en: 'First video'},
    {value: 2000000, fa: 'ویدیوی دوم', en: 'Second video'}
  ],
  faMethod: 'هر میله بازدید یک ویدیو را روی محوری از صفر تا دو میلیون نشان می‌دهد. برای ویدیوهای قبلی فقط یک بازه تقریبی داریم. منبع هر سه عدد، روایت خود توآن له است.',
  enMethod: 'Both bars start at zero and end on the same two-million-view scale. The earlier videos have only an approximate range. All figures come from Tuan Le’s account.'
};

export const post = {
  slug: 'short-video-story', status: 'published', date: '2026-11-30', reviewed: '2026-11-30',
  layout: 'journal-reading',
  bannerPair: {id: 'butter-oxblood', position: 2},
  cover: {
    fa: {src: 'assets/blog/short-video-story-fa.webp', width: 1600, height: 900, alt: 'جلد «این ویدیو را برای کی می‌فرستی؟» با نوار فیلم، ساندویچ و ظرف سس'},
    en: {src: 'assets/blog/short-video-story-en.webp', width: 1600, height: 900, alt: 'Cover of Who Would You Send This Video To? with a film strip, sandwiches and a sauce pot'}
  },
  art: {
    src: 'assets/blog/short-video-story-film.webp', width: 1008, height: 672,
    fa: 'روی میز تدوین، نوار فیلم دور دو ساندویچ و ظرف سس پیچیده است.',
    en: 'A strip of film curls around two packed sandwiches and a little sauce pot.'
  },
  fa: {
    title: 'این ویدیو را برای کی می‌فرستی؟', titleLines: ['این ویدیو را', 'برای کی می‌فرستی؟'],
    seoTitle: 'این ویدیو را برای کی می‌فرستی؟ پنج تصمیم در تدوین ویدیوی کوتاه',
    subtitle: 'پنج تصمیم در تدوین ویدیوی کوتاه', category: 'روایت و تولید محتوا', readTime: '۵ دقیقه با تمرین',
    excerpt: 'بین یک نمای زیبا از غذا و ویدیویی که موقع ناهار برای همکارت می‌فرستی چه فرقی هست؟ از آشپزخانه یک رستوران شروع کن و پشت میز تدوین، خودت پنج قاب را کنار هم بگذار.',
    sourceNote: 'مثال رستوران و آمار بازدید از توآن له است. داستان ناهار و عکس‌های بازسازی‌شده برای تمرین همین مقاله ساخته شده‌اند.'
  },
  en: {
    title: 'Who Would You Send This Video To?', titleLines: ['Who Would You', 'Send This Video To?'],
    seoTitle: 'Who Would You Send This Video To? Five Short-Video Editing Decisions',
    subtitle: 'Five editing decisions for a short video', category: 'Storytelling & content', readTime: '5 min with the exercise',
    excerpt: 'What separates a beautiful shot of food from a clip you text a colleague at lunch? Start in a restaurant kitchen, then take a seat at the editing desk and try five cuts yourself.',
    sourceNote: 'The restaurant account and view counts come from Tuan Le. The lunchbox sequence and its staged illustrations were made for this exercise.'
  },
  sections: [
    section('chef', 'یک سؤال جلوی پیشخوان', 'A question at the counter', [
      paragraph('توآن له برای یک رستوران ژاپنی ویدیو تدوین می‌کرد. از غذاها نماهای دقیق می‌گرفت و رویشان موسیقی می‌گذاشت. بیننده می‌توانست با تماشای همان چند ثانیه اول بفهمد بشقاب چقدر زیباست و رد شود. یک روز شروع فیلم را عوض کردند. کسی جلوی دوربین سراغ آشپز رفت و از او خواست همان‌جا چیزی مخصوص برایش درست کند.',
        'Tuan Le used to edit videos for a Japanese restaurant. The food looked beautiful and the music fit. A viewer could appreciate the plate at a glance and scroll on. Then the team tried a different opening. Someone walked up to the chef and asked him to make something special.'),
      paragraph('غذا هنوز موضوع فیلم بود، اما این بار جواب پیش آشپز بود. تماشاگر می‌دانست چه اتفاقی را دنبال کند و برای فهمیدن جواب باید می‌ماند. توآن له این تجربه را با دو عدد تعریف می‌کند.',
        'The food still mattered. This time, though, the chef held an answer the viewer didn’t have. There was a reason to watch the next shot. Le gives two figures for what happened.'),
      restaurantViews,
      paragraph('این اختلاف ارزش بررسی دارد. از روی بازدید نمی‌شود فهمید چند نفر تا آخر ماندند، فیلم را فرستادند یا به رستوران رفتند. نویسنده درباره هزینه پخش، بازه شمارش و فروش عددی نداده است. چیزی که می‌شود از این تجربه قرض گرفت، **سؤال اول فیلم** است.',
        'Those numbers make the opening worth examining. A view count doesn’t tell us who finished, shared the clip or visited the restaurant. Le gives no distribution spend, counting window or sales data. What an editor can borrow is the **question in the opening shot**.')
    ]),
    section('first-shot', 'قبل از ضبط، جواب را پیدا کن', 'Find the ending before you shoot', [
      paragraph('فرض کن می‌خواهی از بستن ناهار برای محل کار فیلم بگیری. «امروز دو ساندویچ درست می‌کنم» موضوع را معرفی می‌کند. «اگر سس یکی را از صبح بریزم و سس دیگری را ظهر اضافه کنم، نانشان موقع ناهار چه فرقی دارد؟» برای فیلم یک پایان قابل ضبط می‌سازد. حالا می‌دانی ظهر باید هر دو را با خودت داشته باشی.',
        'Suppose you’re filming tomorrow’s packed lunch. “I’m making two sandwiches” names a subject. “What happens to the bread if I sauce one now and the other at lunch?” gives you an ending you can actually film. You already know you’ll need both sandwiches at noon.'),
      paragraph('جورج لوونستاین در مقاله‌اش درباره کنجکاوی توضیح می‌دهد چطور فهمیدن اینکه چیزی را نمی‌دانیم می‌تواند ما را دنبال جواب بکشاند. در تدوین، کاربردش ساده است. هر دو ساندویچ و ظرف سس را نشان بده تا مخاطب بفهمد دقیقاً منتظر فهمیدن چیست.',
        'George Loewenstein describes curiosity as a response to noticing a gap in what we know. There’s a practical editing choice here. Show both sandwiches and the sauce pot so the viewer can tell exactly which question is open.')
    ]),
    section('editing-desk', 'پنج قاب روی میز تدوین', 'Five shots on the editing desk', [
      paragraph('توآن له مسیر تماشا را به پنج تصمیم تقسیم می‌کند. اینجا هر تصمیم را با یک نمای پیشنهادی از همان ناهار امتحان کن. عکس‌ها طرح فیلم‌اند. نتیجه مقایسه را روز ضبط مشخص می‌کنی.',
        'Le describes five decisions a viewer makes on the way to sharing a video. Try editing for each one using the same lunch. The images below are a proposed shot list. The real sandwiches get the final say on shoot day.'),
      editingDesk
    ]),
    section('cut-test', 'اگر یک نما جا مانده باشد', 'When one shot is missing', [
      paragraph('فرض کن نمای صبح را داری، پیچیدن ناهار را هم گرفته‌ای و آخر فیلم همکارت را می‌بینیم که یک ساندویچ برمی‌دارد. برای یک برداشت دیگر وقت داری.',
        'You have the breakfast setup, the wrapping and a colleague taking lunch at the end. There’s time for one pickup shot.'),
      {type: 'quiz', fa: 'کدام برداشت جواب سؤال اول فیلم را کامل می‌کند؟', en: 'Which pickup would answer the question you opened with?', options: [
        {fa: {label: 'نمای نزدیک هر دو برش نان موقع ناهار', feedback: 'همین نما کم است. هر دو را هم‌زمان و در نور یکسان بگیر تا تماشاگر خودش بافت نان را مقایسه کند.'}, en: {label: 'Both cut faces in the same light at lunch', feedback: 'That’s the missing shot. Hold the two cut faces together so viewers can compare the bread for themselves.'}},
        {fa: {label: 'نمای آهسته ریختن سس در صبح', feedback: 'این نما علت تفاوت احتمالی را نشان می‌دهد. هنوز باید نشان بدهی ظهر بر سر نان هر کدام چه آمد.'}, en: {label: 'Slow motion of sauce being poured that morning', feedback: 'That shows what you changed. We still need to see what happened to each sandwich by lunch.'}},
        {fa: {label: 'لبخند همکار بعد از اولین گاز', feedback: 'حس همکارت را می‌فهمیم. از این لبخند نمی‌شود فهمید دو روش بسته‌بندی چه فرقی ایجاد کرده‌اند.'}, en: {label: 'A colleague smiling after the first bite', feedback: 'We learn that your colleague liked lunch. The smile leaves the comparison between the two sandwiches unresolved.'}}
      ]}
    ]),
    section('after-publishing', 'بعد از انتشار، کجا را دوباره نگاه کنی؟', 'What to check after publishing', [
      paragraph('اگر ابزار انتشار نمودار ماندگاری دارد، لحظه افت را با همان ثانیه در فیلم تطبیق بده. مثلاً اگر افت درست بعد از بسته شدن کیف است، ببین چند نما بین آن لحظه و باز کردن ناهار گذاشته‌ای. در یک تدوین آزمایشی فقط یکی از نماهای تکراری را بردار.',
        'If the platform gives you a retention curve, match a drop to the actual edit. Say it happens just after the bag closes. Count how many shots sit between that moment and opening lunch. Try removing one repeated beat in a second cut.'),
      paragraph('قبل از مقایسه، برای هر دو نسخه یک بازه یکسان انتخاب کن. اگر هدف فرستادن برای دیگری است، **تعداد ارسال به ازای هر هزار بازدید** را بخوان. برای سنجش تماشای پایان، نسبت تماشای کامل را جدا ببین. این دو سؤال می‌توانند جواب‌های متفاوت داشته باشند.',
        'Set the same observation window for both cuts. If you care about people sending the clip, compare **sends per 1,000 views**. Read the completion rate separately to learn how many reached the ending. Those measures can point in different directions.'),
      {type: 'details', fa: {title: 'ارسال به ازای هزار بازدید را چطور حساب کنم؟', text: 'تعداد ارسال ثبت‌شده را بر تعداد بازدید همان ویدیو در همان بازه تقسیم کن و در ۱۰۰۰ ضرب کن. اگر بازدید صفر است، نسبت تعریف نمی‌شود. اگر پلتفرم فقط «اشتراک‌گذاری» کلی می‌دهد، همین عنوان را گزارش کن. مقایسه دو انتشار عادی می‌تواند سرنخ بدهد، اما مخاطب و شیوه پخش هم روی نتیجه اثر دارند.'}, en: {title: 'How do I calculate sends per 1,000 views?', text: 'Divide recorded sends by views of that video in the same period, then multiply by 1,000. With zero views the rate is undefined. If your platform reports total shares, use that label. Comparing two ordinary posts gives you a lead to follow, while audience and distribution can also affect the result.'}},
      paragraph('جونا برگر و کاترین میلکمن رابطه احساسات و اشتراک‌گذاری را روی مقاله‌های نیویورک تایمز مطالعه کردند. برای ویدیوی ناهار نرخ ارسال از پیش معلوم نیست. قبل از انتشار فیلم را برای یک همکار پخش کن. بعد از تمام شدن فقط بپرس «اگر قرار بود این را برای کسی بفرستی، کی به ذهنت می‌رسید؟» دلیل انتخابش را بشنو.',
        'Jonah Berger and Katherine Milkman studied emotion and sharing in New York Times articles. That work can’t supply a share rate for a lunch video. Before publishing, play your cut for one colleague. When it ends, ask who came to mind as someone they might send it to. Listen for the reason.')
    ])
  ],
  sources: [
    {id: 'tuan-le', publisher: 'Tuan Le', date: '2026-11-29', kind: 'analysis', url: 'https://x.com/tuanle/status/2127094045239566601',
      fa: {title: 'روایت توآن له از تدوین ویدیوی کوتاه', note: 'منبع پنج مرحله، مثال آشپز و آمار بازدید دو ویدیو. این اعداد را خود سازنده گزارش کرده است.'},
      en: {title: 'A Masterclass on the Psychology Behind Addictive Storytelling', note: 'Le’s first-person account supplies the five stages, the chef example and the two view counts.'}},
    {id: 'curiosity', publisher: 'Psychological Bulletin · 1994', kind: 'research', url: 'https://doi.org/10.1037/0033-2909.116.1.75',
      fa: {title: 'جورج لوونستاین و نقش شکاف اطلاعاتی در کنجکاوی', note: 'مرور پژوهش‌های کنجکاوی و صورت‌بندی نظری شکاف اطلاعاتی.'},
      en: {title: 'George Loewenstein on the psychology of curiosity', note: 'A review of curiosity research and an account of the information gap.'}},
    {id: 'sharing', publisher: 'Journal of Marketing Research · 2012', kind: 'research', url: 'https://doi.org/10.1509/jmr.10.0353',
      fa: {title: 'چه چیزی محتوا را میان خوانندگان می‌گرداند؟', note: 'مطالعه برگر و میلکمن درباره احساسات و اشتراک‌گذاری مقاله‌ها. داده‌های این مطالعه مربوط به ویدیوهای رستوران نیست.'},
      en: {title: 'What Makes Online Content Viral?', note: 'Berger and Milkman’s study examined emotion and the sharing of articles. The restaurant clips were outside that dataset.'}}
  ],
  related: [{target: 'post:ai-video-production',
    fa: {title: 'از ایده تا تدوین نهایی ویدیو', description: 'وقتی فهرست نماها آماده شد، روند تولید ویدیوی بعدی‌ات را بچین.'},
    en: {title: 'From an idea to a final cut', description: 'Once you have a shot list, plan the production work that turns it into a finished video.'}}]
};
