/* OUR MEMORIES — السعر والقاعدة، من مكان واحد.
   كل صفحة بتقول نفس الكلام: الصفحة الرئيسية، الأسعار، شاشة النشر، الأسئلة، والشروط.
   لو غيرت رقم أو جملة، بتتغير في كل حتة مع بعض. مفيش نسختين من القاعدة.

   model:
     'prepaid'  = الدعوة بتتدفع مرة واحدة قبل التسليم (النظام اللي شغال دلوقتي)
     'after5'   = التصميم والنشر وأول ٥ ردود مجانًا، وبعدها دفعة واحدة
   الاتنين مش بيشتغلوا مع بعض. سطر واحد بيتغير وقت ما شاشة النشر والردود تخلص. */
(function (w) {
  'use strict';

  var P = {
    model: 'after5',
    freeReplies: 5,
    currency: 'جنيه',
    payMethods: 'فودافون كاش أو إنستاباي',

    /* الأسعار الافتراضية. لو قاعدة البيانات فيها أسعار تانية، الصفحة بتاخد منها
       (same source as the dashboard) — الرقم اللي العميلة بتدفعه هو الرقم اللي بتقراه. */
    occasions: [
      { id: 'wedding',    ar: 'فرح',          price: 200, sample: 'أحمد و سارة',    hint: 'الظرف، الأقواس، حكايتكم، وبرنامج اليوم' },
      { id: 'katb',       ar: 'كتب كتاب',     price: 200, sample: 'محمود و ندى',    hint: 'وقار وهدوء، وآية في أول الدعوة' },
      { id: 'engagement', ar: 'خطوبة وشبكة',  price: 200, sample: 'كريم و مريم',    hint: 'ألوان مبهجة، وصور الشبكة' },
      { id: 'henna',      ar: 'حنة',          price: 150, sample: 'حنة هبة',        hint: 'ليلة الحنة بشكلها، من غير ما تشبه الفرح' },
      { id: 'sebou',      ar: 'سبوع',         price: 150, sample: 'سبوع يوسف',      hint: 'ألوان هادية، وكلام السبوع' },
      { id: 'birthday',   ar: 'عيد ميلاد',    price: 150, sample: 'عيد ميلاد ليلى', hint: 'عدّاد للعمر، وصور وذكريات' },
      { id: 'graduation', ar: 'تخرج',         price: 150, sample: 'تخرج عمر',       hint: 'برنامج الحفل، ومكان التصوير' },
      { id: 'opening',    ar: 'افتتاح',       price: 250, sample: 'افتتاح كافيه النيل', hint: 'شكل الشركة، والبرنامج، وخريطة المكان' }
    ],

    includes: [
      'لينك واحد على واتساب — من غير تطبيق ومن غير طباعة',
      'كل التصميمات والحركات، والظرف بالشمع',
      'الموسيقى والخريطة والعدّاد والبرنامج',
      'ردود غير محدودة، في مكان واحد، وزر واتساب لكل ضيف',
      'حايط الأمنيات لشاشة القاعة',
      'ملف الردود (CSV) لو حبيتي تطبعيه',
      'تعديل لحد يوم المناسبة، وكل تعديل بيبان عليه «تم التحديث»'
    ]
  };

  /* ---------- الجملة الواحدة اللي بتتقال في كل حتة ---------- */
  function rule() {
    if (P.model === 'after5') {
      return 'التصميم والنشر وأول ' + arNum(P.freeReplies) + ' ردود من الضيوف مجانًا. بعد كده دفعة واحدة للمناسبة (' +
        priceRange() + ') بتفتح الردود كلها، وكل التصميمات والحركات، والموسيقى والخريطة، وحايط الأمنيات، ' +
        'وتعديل لحد يوم المناسبة. مفيش اشتراك ومفيش أي مبلغ تاني.';
    }
    return 'التصميم مجاني. بتدفعي مرة واحدة للمناسبة (' + priceRange() + ') بعد ما تتأكدي إن الدعوة زي ما تحبي. ' +
      'الدفعة بتشمل اللينك النهائي وكل حاجة في الدعوة، وتعديل لحد يوم المناسبة. مفيش اشتراك ومفيش أي مبلغ تاني.';
  }
  function ruleShort() {
    if (P.model === 'after5') {
      return 'التصميم والنشر وأول ' + arNum(P.freeReplies) + ' ردود مجانًا.';
    }
    return 'التصميم مجاني، وبتدفعي مرة واحدة بس.';
  }
  /* الجملة القصيرة اللي بتتكتب فوق في أول شاشة */
  function ruleLine() {
    if (P.model === 'after5') {
      return 'التصميم والنشر مجانًا · أول ' + arNum(P.freeReplies) + ' ردود علينا · بعدها ' +
        priceRangeShort() + ' مرة واحدة';
    }
    return 'التصميم مجاني · الدعوة ' + priceRangeShort() + ' مرة واحدة';
  }
  function priceRange() {
    var min = null, max = null;
    P.occasions.forEach(function (o) {
      if (min === null || o.price < min) min = o.price;
      if (max === null || o.price > max) max = o.price;
    });
    return 'من ' + arNum(min) + ' لـ ' + arNum(max) + ' ' + P.currency + ' حسب المناسبة';
  }
  function priceRangeShort() {
    var min = null, max = null;
    P.occasions.forEach(function (o) {
      if (min === null || o.price < min) min = o.price;
      if (max === null || o.price > max) max = o.price;
    });
    return 'من ' + arNum(min) + ' لـ ' + arNum(max) + ' ' + P.currency;
  }
  function arNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function priceOf(id) {
    var o = P.occasions.filter(function (x) { return x.id === id; })[0];
    return o ? o.price : null;
  }
  function priceText(id) {
    var v = priceOf(id);
    return v == null ? '' : arNum(v) + ' ' + P.currency;
  }

  /* ---------- بيحط النصوص في أي صفحة فيها العناصر دي ---------- */
  function render(root) {
    root = root || document;
    function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
    each('[data-om="rule"]', function (el) { el.textContent = rule(); });
    each('[data-om="rule-short"]', function (el) { el.textContent = ruleShort(); });
    each('[data-om="rule-line"]', function (el) { el.textContent = ruleLine(); });
    each('[data-om="pay-methods"]', function (el) { el.textContent = P.payMethods; });
    each('[data-om="free-replies"]', function (el) { el.textContent = arNum(P.freeReplies); });
    each('[data-om="price"]', function (el) {
      var id = el.getAttribute('data-occ');
      el.textContent = priceText(id);
    });
    each('[data-om="price-range"]', function (el) { el.textContent = priceRange(); });
    each('[data-om="price-range-short"]', function (el) { el.textContent = priceRangeShort(); });
    each('[data-om="includes"]', function (el) {
      el.innerHTML = P.includes.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------- الأسعار الحقيقية من قاعدة البيانات ---------- */
  /* واحد بس بيقرأ: نفس الجدول اللي اللوحة بتعدله، عشان السعر اللي العميلة بتقراه
     هو السعر اللي بيتحسب في الطلب. لو الشبكة قطعت، الافتراضي فوق بيفضل مكانه. */
  function syncFromDb() {
    var c = w.OM_CONFIG || {};
    if (!c.supabaseUrl || !c.supabaseKey) return Promise.resolve(false);
    var url = String(c.supabaseUrl).replace(/\/$/, '') + '/rest/v1/occasions?select=id,price,active';
    return fetch(url, { headers: { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        if (!rows || !rows.length) return false;
        rows.forEach(function (row) {
          if (row.active === false) return;
          P.occasions.forEach(function (o) {
            if (o.id === row.id && row.price != null) o.price = Number(row.price);
          });
        });
        render();
        return true;
      })
      .catch(function () { return false; });
  }

  P.rule = rule; P.ruleShort = ruleShort; P.ruleLine = ruleLine; P.priceRange = priceRange; P.priceRangeShort = priceRangeShort;
  P.priceOf = priceOf; P.priceText = priceText; P.arNum = arNum;
  P.render = render; P.syncFromDb = syncFromDb;
  w.OM_PRICING = P;
})(window);
