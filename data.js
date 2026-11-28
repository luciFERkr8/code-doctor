/* قاعدة معرفة الأخطاء — كل خطأ فيه: إزاي نتعرف عليه، معناه بالبلدي، أسبابه، حله، وكود غلط/صح */

export const LANGS = {
  javascript: { label: 'JavaScript', color: '#f0db4f' },
  python: { label: 'Python', color: '#4b8bbe' },
  web: { label: 'HTML / CSS', color: '#e34c26' }
};

export const ERRORS = [
  /* ================= JavaScript ================= */
  {
    id: 'js-read-undefined',
    lang: 'javascript',
    title: 'بتقرأ خاصية من قيمة مش موجودة',
    signature: "TypeError: Cannot read properties of undefined (reading 'name')",
    patterns: [/cannot read propert(y|ies) of (undefined|null)/i, /cannot read property '?[a-z_$]+'? of (undefined|null)/i],
    keywords: ['undefined', 'null'],
    simple: 'الكود بيحاول يفتح حاجة جوه متغير لسه فاضي (undefined) أو بيساوي null. يعني بتدور على كتاب في مكتبة مش موجودة أصلاً، فالخطأ بيطلع عند أول محاولة قراءة.',
    causes: [
      'المتغير جاي من دالة رجّعت undefined (زي find لما مفيش نتيجة).',
      'الداتا من API لسه مجتش، أو الطلب فشل، والكود بيستخدمها قبل ما توصل.',
      'اسم الخاصية متكتب غلط أو مختلف عن اسم الحقل في الداتا (firstName بدل firstname).',
      'بتقرأ من array فاضي أو index غلط، فالعنصر بيرجع undefined.'
    ],
    fixes: [
      'اطبع المتغير قبل السطر اللي بيرمي الخطأ: console.log(user) وشوف قيمته الحقيقية.',
      'اتأكد إن الداتا وصلت قبل ما تستخدمها: if (!user) return;',
      'استخدم optional chaining: user?.name — لو user فاضي بيرجع undefined بدل ما يرمي خطأ.',
      'حط قيمة افتراضية: const name = user?.name ?? "ضيف";'
    ],
    bad: [
      'const user = users.find(u => u.id === 5);',
      'console.log(user.name); // user ممكن يكون undefined'
    ],
    good: [
      'const user = users.find(u => u.id === 5);',
      '',
      'if (!user) {',
      '  console.log("المستخدم مش موجود");',
      '} else {',
      '  console.log(user.name);',
      '}'
    ],
    tip: 'أي خطأ فيه كلمة undefined معناه إن المشكلة قبل السطر ده، مش فيه. دوّر على المكان اللي المفروض المتغير يتعين فيه.'
  },
  {
    id: 'js-not-a-function',
    lang: 'javascript',
    title: 'بتستدعي حاجة مش دالة',
    signature: 'TypeError: user.getName is not a function',
    patterns: [/is not a function/i],
    keywords: ['function'],
    simple: 'انت حاطط أقواس () بعد اسم حاجة، والجافاسكريبت بتقول: ده مش دالة، فمش عارف أشغّله. يا إما الاسم غلط، يا إما القيمة دي نوعها مش دالة (نص، رقم، undefined).',
    causes: [
      'اسم الدالة متكتب غلط (getname بدل getName) — الجافاسكريبت حساسة لحالة الحروف.',
      'الدالة جوه object وانت بتناديها من مكان تاني من غير object.',
      'المتغير قيمته undefined لأن الملف اللي فيه الدالة مش متحمّل قبل الكود.',
      'بتستخدم دالة على نوع غلط، زي .map على object بدل array.'
    ],
    fixes: [
      'اطبع نوع القيمة: console.log(typeof user.getName) — لو مش function يبقى الاسم أو المصدر غلط.',
      'راجع اسم الدالة حرف بحرف في الملف اللي عرّفتها فيه.',
      'لو الدالة جوه object ناديها صح: user.getName() مش getName().',
      'اتأكد من ترتيب الـ script tags إن الملف اللي فيه الدالة بيتحمّل الأول.'
    ],
    bad: [
      'const user = { name: "Ali", getName: () => "Ali" };',
      'console.log(user.getname()); // حرف N صغير'
    ],
    good: [
      'const user = { name: "Ali", getName: () => "Ali" };',
      'console.log(user.getName());'
    ],
    tip: 'لو الرسالة فيها اسم ملف زي "app.js:12" يبقى السطر 12 هو مكان النداء، بس السبب غالباً في تعريف الدالة.'
  },
  {
    id: 'js-not-defined',
    lang: 'javascript',
    title: 'اسم مش متعرّف خالص',
    signature: "ReferenceError: total is not defined",
    patterns: [/is not defined/i, /referenceerror/i],
    keywords: ['referenceerror'],
    simple: 'الكود بيستخدم اسم مش موجود في النطاق اللي هو فيه. يا إما نسيت تعرّفه، يا إما عرّفته جوه دالة وبتحاول تستخدمه برّاها.',
    causes: [
      'نسيت تكتب const / let قبل المتغير.',
      'المتغير متعرّف جوه function وانت بتستخدمه خارجها (scope).',
      'غلطة إملائية في الاسم (totl بدل total).',
      'مكتبة خارجية مش متحمّلة قبل الكود اللي بيستخدمها.'
    ],
    fixes: [
      'دوّر على الاسم في الملف: لو مش موجود يبقى محتاج تعرّفه بـ let أو const.',
      'لو متعرّف جوه دالة، رجّعه بـ return أو عرّفه في نطاق أعلى.',
      'قارن الاسم بالحرف في كل مكان مستخدم فيه.',
      'لو الاسم من مكتبة، اتأكد إن الـ script بتاعها فوق الكود بتاعك.'
    ],
    bad: [
      'function sum(a, b) {',
      '  total = a + b; // من غير تعريف',
      '}',
      'sum(2, 3);',
      'console.log(total);'
    ],
    good: [
      'function sum(a, b) {',
      '  const total = a + b;',
      '  return total;',
      '}',
      'const result = sum(2, 3);',
      'console.log(result);'
    ],
    tip: 'الفرق بين "is not defined" و"is not a function": الأولى الاسم مش موجود أصلاً، والتانية الاسم موجود بس قيمته مش دالة.'
  },
  {
    id: 'js-unexpected-token',
    lang: 'javascript',
    title: 'علامة مش متوقعة في الكود',
    signature: 'SyntaxError: Unexpected token <',
    patterns: [/unexpected token/i, /syntaxerror/i],
    keywords: ['unexpected token', 'syntaxerror'],
    simple: 'الجافاسكريبت قارئة الكود ووقفت عند علامة مش منطقية في المكان ده. غالباً قوس أو فاصلة أو علامة تنصيص ناقصة قبلها، أو إن الكود اللي بيتحمّل مش جافاسكريبت أصلاً (زي صفحة HTML بترجع بدل JSON).',
    causes: [
      'قوس أو قوس معقوف مش مقفول: ( { [ — العداد مش متساوي.',
      'فاصلة أو نقطة زيادة، أو فاصلة منقوطة جوه مكان غلط.',
      'بتحمّل ملف غلط، أو الـ fetch راجع HTML (صفحة خطأ 404) وانت بتعمله JSON.parse.',
      'بتستخدم ميزة جديدة في متصفح قديم.'
    ],
    fixes: [
      'بص على السطر اللي قبله، مش السطر اللي في الرسالة — الغلطة غالباً هناك.',
      'استخدم محرر فيه تلوين أقواس (VS Code) واضغط على القوس عشان تشوف اللي بيقابله.',
      'لو الرسالة جاية من fetch، اطبع النص الخام: const text = await res.text(); console.log(text).',
      'شغّل الكود على Node أو في الـ console عشان يوريك السطر بالظبط.'
    ],
    bad: [
      'const user = {',
      '  name: "Ali",',
      '  age: 20',
      '// القوس المعقوف مش مقفول',
      'console.log(user.name);'
    ],
    good: [
      'const user = {',
      '  name: "Ali",',
      '  age: 20',
      '};',
      'console.log(user.name);'
    ],
    tip: 'Unexpected token < معناه في 90% من الحالات إنك بتقرأ صفحة HTML على إنها JSON — يعني الرابط غلط أو السيرفر رجّع صفحة خطأ.'
  },
  {
    id: 'js-json-end',
    lang: 'javascript',
    title: 'JSON ناقص أو فاضي',
    signature: 'SyntaxError: Unexpected end of JSON input',
    patterns: [/unexpected end of json/i, /json.*position \d+/i],
    keywords: ['json'],
    simple: 'انت بتطلب من JSON.parse إنها تحوّل نص، والنص ده فاضي أو ناقص. التحويل بيحتاج JSON كامل، مش نص مقطوع.',
    causes: [
      'الـ response فاضي (204 أو body فاضي) وانت بتحاول تعمله parse.',
      'الطلب فشل والسيرفر رجّع نص فاضي أو صفحة خطأ.',
      'بتقرأ من localStorage مفتاح مش موجود، فبيرجع null.',
      'نص الـ JSON متقطع (stream لسه مخلصش).'
    ],
    fixes: [
      'اتأكد إن في body الأول: if (!text) return null;',
      'اطبع الـ status: console.log(res.status, await res.text()).',
      'اتأكد إن localStorage.getItem رجّع قيمة قبل الـ parse.',
      'استخدم try/catch حوالين الـ parse وارجع قيمة افتراضية.'
    ],
    bad: [
      'const data = JSON.parse(localStorage.getItem("user"));'
    ],
    good: [
      'const raw = localStorage.getItem("user");',
      'let data = null;',
      '',
      'if (raw) {',
      '  try {',
      '    data = JSON.parse(raw);',
      '  } catch (e) {',
      '    console.warn("داتا قديمة/تالفة، هتتجاهل");',
      '  }',
      '}'
    ],
    tip: 'قبل أي JSON.parse اسأل نفسك: هل النص ده مضمون إنه JSON كامل؟ لو مش متأكد، لفّه في try/catch.'
  },
  {
    id: 'js-stack-overflow',
    lang: 'javascript',
    title: 'الدالة بتنادي نفسها بلا توقف',
    signature: 'RangeError: Maximum call stack size exceeded',
    patterns: [/maximum call stack/i, /stack size exceeded/i],
    keywords: ['call stack', 'recursion'],
    simple: 'في دالة بتنده نفسها من غير شرط يوقفها، فالمتصفح بيوقف بعد آلاف النداءات. زي واحد بيسأل نفسه سؤال ويرد عليه بسؤال تاني للأبد.',
    causes: [
      'دالة recursive من غير شرط توقف (base case).',
      'شرط التوقف موجود بس مش بيتحقق أبداً (المتغير مش بيتغير).',
      'getter أو setter بينادي نفسه بالغلط (this.name = this.name).',
      'دالتين بينادوا بعض في حلقة مقفولة.'
    ],
    fixes: [
      'حط شرط توقف واضح في أول الدالة: if (n <= 0) return;',
      'اتأكد إن المتغير اللي بيتقارن في الشرط بيتغير فعلاً مع كل نداء.',
      'في الـ classes استخدم حقل داخلي مختلف (_name) بدل ما الـ setter ينادي نفسه.',
      'لو الحلقة مش مقصودة، استبدلها بـ loop عادي (for / while).'
    ],
    bad: [
      'function count(n) {',
      '  console.log(n);',
      '  count(n + 1); // مفيش شرط توقف',
      '}',
      'count(1);'
    ],
    good: [
      'function count(n) {',
      '  if (n > 5) return; // شرط التوقف',
      '  console.log(n);',
      '  count(n + 1);',
      '}',
      'count(1);'
    ],
    tip: 'كل دالة recursive لازم يكون فيها سؤال واحد: إمتى أقف؟ لو مش لاقي إجابة واضحة، يبقى مش محتاج recursion.'
  },
  {
    id: 'js-set-null',
    lang: 'javascript',
    title: 'بتكتب في عنصر مش موجود في الصفحة',
    signature: "TypeError: Cannot set properties of null (setting 'textContent')",
    patterns: [/cannot set propert(y|ies) of (null|undefined)/i],
    keywords: ['cannot set'],
    simple: 'الكود بيدور على عنصر في الصفحة بـ querySelector ومش لاقيه، فبيرجع null، وبعدين بتحاول تحط فيه قيمة. يعني بتكتب على حاجة مش موجودة.',
    causes: [
      'الـ id أو الـ class في querySelector مش مطابق للـ HTML.',
      'السكربت بيتنفذ قبل ما العنصر يتولد (السكربت فوق العنصر أو من غير defer).',
      'العنصر بيتولد بعدين بـ JavaScript، فمش موجود وقت التنفيذ.',
      'غلطة في حالة الحروف: #Submit بدل #submit.'
    ],
    fixes: [
      'اتأكد من الاسم في الـ HTML وقارنه بالكود حرف بحرف.',
      'حط السكربت في آخر الـ body أو استخدم defer في الـ script tag.',
      'افحص إن العنصر موجود: console.log(document.querySelector("#msg")).',
      'شغّل الكود بعد ما الصفحة تحمّل: document.addEventListener("DOMContentLoaded", ...).'
    ],
    bad: [
      '<script src="app.js"></script>',
      '<h1 id="title">أهلاً</h1>',
      '',
      '// app.js',
      'document.querySelector("#title").textContent = "أهلاً بيك";'
    ],
    good: [
      '<h1 id="title">أهلاً</h1>',
      '<script src="app.js" defer></script>',
      '',
      '// app.js',
      'const title = document.querySelector("#title");',
      'if (title) title.textContent = "أهلاً بيك";'
    ],
    tip: 'لو رسالة الخطأ فيها null يبقى العنصر مش موجود في اللحظة دي. لو undefined يبقى انت بتدور على حاجة جوه نتيجة فاضية.'
  },
  {
    id: 'js-const-assign',
    lang: 'javascript',
    title: 'بتغيّر قيمة ثابت',
    signature: 'TypeError: Assignment to constant variable.',
    patterns: [/assignment to constant/i],
    keywords: ['const'],
    simple: 'انت عرّفت المتغير بـ const وبعدين بتحاول تغيّر قيمته. const معناها إن الاسم ده مربوط بقيمة واحدة ومينفعش يتبدل.',
    causes: [
      'استخدمت const لمتغير محتاج يتغير (عداد، مجموع).',
      'بتعيد تعيين المتغير في loop.',
      'بتحاول تغيّر المتغير نفسه بدل خاصية جواه.'
    ],
    fixes: [
      'استخدم let لو القيمة هتتغير.',
      'لو بتغيّر خاصية جوه object، const مسموحة: obj.name = "Ali" شغالة.',
      'لو محتاج تجمع قيم، استخدم مصفوفة و push بدل إعادة التعيين.'
    ],
    bad: [
      'const count = 0;',
      'count = count + 1; // خطأ'
    ],
    good: [
      'let count = 0;',
      'count = count + 1;',
      '',
      '// أو لو object:',
      'const user = { name: "Ali" };',
      'user.name = "Omar"; // مسموح'
    ],
    tip: 'القاعدة العملية: const افتراضياً، وlet بس لما تعرف إن القيمة هتتغير. كده بتقلل الأخطاء.'
  },
  {
    id: 'js-redeclare',
    lang: 'javascript',
    title: 'عرّفت نفس الاسم مرتين',
    signature: "SyntaxError: Identifier 'data' has already been declared",
    patterns: [/already been declared/i],
    keywords: ['already been declared'],
    simple: 'في نفس النطاق، الاسم ده متعرّف قبل كده بـ let أو const. مش مسموح تعيد تعريفه بنفس الاسم في نفس المكان.',
    causes: [
      'نسخت سطر التعريف مرتين (كوبي بيست).',
      'دمجت ملفين كل واحد فيهم نفس الاسم في نفس النطاق.',
      'عرّفت المتغير في switch بدون بلوك {}.'
    ],
    fixes: [
      'دوّر على الاسم في الملف واحتفظ بتعريف واحد.',
      'غيّر اسم واحد منهم لاسم أوضح (userData / formData).',
      'في switch حط كل case جوه بلوك { } لو فيه تعريفات.',
      'لو الملفين مشتركين، استخدم modules (import/export) بدل scripts عامة.'
    ],
    bad: [
      'let data = await getUsers();',
      'let data = await getPosts(); // نفس الاسم'
    ],
    good: [
      'let users = await getUsers();',
      'let posts = await getPosts();'
    ],
    tip: 'رسالة already declared مش بتقولك فين التعريف الأول. استخدم Ctrl+F على الاسم في الملف كله.'
  },
  {
    id: 'js-fetch-cors',
    lang: 'javascript',
    title: 'الطلب فشل (شبكة أو CORS)',
    signature: 'TypeError: Failed to fetch',
    patterns: [/failed to fetch/i, /cors/i, /net::err/i, /blocked by cors policy/i],
    keywords: ['fetch', 'cors'],
    simple: 'المتصفح حاول يعمل طلب ومقدرش يكمله. يا إما مفيش نت أو الرابط غلط، يا إما السيرفر مش مسموح للمتصفح إنه يقرأ الرد (CORS).',
    causes: [
      'الرابط غلط أو السيرفر واقف.',
      'السيرفر مش بيبعت هيدر Access-Control-Allow-Origin.',
      'بتستخدم http بدل https، أو العكس.',
      'الطلب بيتبعت من ملف مفتوح مباشرة (file://) مش من سيرفر.'
    ],
    fixes: [
      'جرّب الرابط في تاب جديد أو في Postman — لو شغال هناك يبقى المشكلة CORS.',
      'لو انت صاحب السيرفر، ضيف الهيدر: Access-Control-Allow-Origin: *.',
      'شغّل المشروع على سيرفر محلي (Live Server) مش file://.',
      'شوف الـ status في Network tab: 404 يعني الرابط غلط، وCORS بيظهر في الـ Console بس.'
    ],
    bad: [
      'const res = await fetch("http://localhost:3000/users");',
      'const data = await res.json();'
    ],
    good: [
      'const res = await fetch("http://localhost:3000/users");',
      '',
      'if (!res.ok) {',
      '  throw new Error("الطلب فشل: " + res.status);',
      '}',
      '',
      'const data = await res.json();'
    ],
    tip: 'fetch مش بيرمي خطأ لما السيرفر يرد 404 أو 500. لازم تفحص res.ok بنفسك.'
  },
  {
    id: 'js-nan',
    lang: 'javascript',
    title: 'النتيجة بقت NaN',
    signature: 'NaN (Not a Number)',
    patterns: [/nan/i],
    keywords: ['nan'],
    simple: 'NaN معناها "مش رقم": حصلت عملية حسابية على قيمة مش رقم (زي نص أو undefined)، فالنتيجة بقت رقم غير صالح وبتنتشر في باقي الحسابات.',
    causes: [
      'بتجمع نص مع رقم من غير تحويل: "5" + 3 بتدي "53"، و"abc" * 2 بتدي NaN.',
      'بتقرأ قيمة من input من غير Number() أو parseFloat.',
      'بتستخدم خاصية مش موجودة في object (undefined + 5 = NaN).',
      'JSON فيه قيم نصية بدل أرقام.'
    ],
    fixes: [
      'حوّل القيمة قبل الحساب: const price = Number(input.value).',
      'افحص المدخلات: if (Number.isNaN(price)) { ... }.',
      'استخدم parseInt(value, 10) أو parseFloat للأرقام العشرية.',
      'اطبع القيم قبل العملية: console.log(a, b, typeof a, typeof b).'
    ],
    bad: [
      'const qty = document.querySelector("#qty").value;',
      'const total = qty * 20; // qty نص'
    ],
    good: [
      'const qty = Number(document.querySelector("#qty").value);',
      '',
      'if (!Number.isFinite(qty)) {',
      '  console.log("الكمية مش رقم صحيح");',
      '} else {',
      '  const total = qty * 20;',
      '}'
    ],
    tip: 'NaN عمرها ما بتتساوي بأي حاجة، حتى بنفسها. استخدم Number.isNaN(x) مش x === NaN.'
  },
  {
    id: 'js-missing-paren',
    lang: 'javascript',
    title: 'قوس أو فاصلة ناقصة في النداء',
    signature: "SyntaxError: missing ) after argument list",
    patterns: [/missing \) after argument/i, /unexpected identifier/i, /unexpected string/i],
    keywords: ['missing )', 'unexpected identifier'],
    simple: 'انت بتنادي دالة وفيها حاجة ناقصة: قوس مقفول، فاصلة، أو علامة تنصيص. الجافاسكريبت مش عارفة تقرأ النداء كامل.',
    causes: [
      'قوس مقفول ناقص في آخر النداء.',
      'فاصلة ناقصة بين الـ arguments.',
      'علامة تنصيص مفتوحة ومش مقفولة جوه النص.',
      'سطر طويل فيه template literal فيه ${ } مش مقفول.'
    ],
    fixes: [
      'اقرأ النداء من الآخر للأول وعدّ الأقواس.',
      'قسّم السطر لأسطر قصيرة — الأخطاء بتظهر أسرع.',
      'في VS Code اضغط على القوس وشوف اللي بيقابله بيتلوّن.',
      'لو الرسالة على سطر مش واضح، شيل النص الطويل وجرّب نداء بسيط الأول.'
    ],
    bad: [
      'console.log("السعر: " + price;'
    ],
    good: [
      'console.log("السعر: " + price);'
    ],
    tip: 'لما الرسالة تقول missing ) يبقى فيه قوس مفتوح في سطر قبلها. دوّر على آخر ( مش مقفول.'
  },
  {
    id: 'js-promise-reject',
    lang: 'javascript',
    title: 'خطأ جوه Promise محدش استلمه',
    signature: 'Uncaught (in promise) TypeError: ...',
    patterns: [/uncaught \(in promise\)/i, /unhandled promise rejection/i],
    keywords: ['promise'],
    simple: 'دالة async حصل فيها خطأ، ومفيش حد استقبل الخطأ ده. الـ Promise رفضت (rejected) وانت مش عاملة catch، فالمتصفح بيقولك إن الخطأ ضاع.',
    causes: [
      'نسيت try/catch جوه دالة async.',
      'بتستدعي دالة async من غير await أو .catch.',
      'بتستخدم then من غير .catch في الآخر.',
      'الخطأ حصل جوه callback مش متغطي.'
    ],
    fixes: [
      'لف الكود في try/catch جوه الدالة الـ async.',
      'لو بتنادي دالة async، استنى عليها بـ await أو ضيف .catch.',
      'في then سلسلة، حط .catch في الآخر دايماً.',
      'اتأكد إن السطر اللي بيرمي الخطأ هو اللي جوه try، مش بعد القوس.'
    ],
    bad: [
      'async function load() {',
      '  const res = await fetch("/api/users");',
      '  return res.json(); // لو فشلت، الخطأ بيضيع',
      '}',
      'load();'
    ],
    good: [
      'async function load() {',
      '  try {',
      '    const res = await fetch("/api/users");',
      '    if (!res.ok) throw new Error("status " + res.status);',
      '    return await res.json();',
      '  } catch (err) {',
      '    console.error("فشل تحميل المستخدمين:", err.message);',
      '  }',
      '}',
      'load();'
    ],
    tip: 'كل async function محتاجة try/catch، وكل نداء ليها محتاج await. الاتنين دول بيغطوا معظم أخطاء الـ promises.'
  },
  {
    id: 'js-dollar-undefined',
    lang: 'javascript',
    title: '$ is not defined (مكتبة مش متحمّلة)',
    signature: "Uncaught ReferenceError: $ is not defined",
    patterns: [/\$ is not defined/i, /jquery/i],
    keywords: ['$', 'jquery'],
    simple: 'كودك بيستخدم $ (jQuery) بس المكتبة نفسها مش متحمّلة قبل الكود. المتصفح بيقرأ الكود بالترتيب، فلازم المكتبة تكون فوق.',
    causes: [
      'الـ script بتاع jQuery مش موجود في الصفحة أصلاً.',
      'موجود بس تحت الكود بتاعك.',
      'لينك الـ CDN غلط أو محجوب.',
      'بتشغّل الكود في صفحة تانية مفيهاش jQuery.'
    ],
    fixes: [
      'حط الـ script بتاع jQuery في الـ head أو قبل ملفك.',
      'استخدم defer على الملفين بنفس الترتيب.',
      'اتأكد من اللينك في Network tab إنه رجع 200.',
      'لو مش محتاج jQuery، اكتبها بجافاسكريبت عادي: document.querySelector.'
    ],
    bad: [
      '<script src="app.js"></script>',
      '<!-- jQuery لسه مش متحمّل -->'
    ],
    good: [
      '<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>',
      '<script src="app.js" defer></script>'
    ],
    tip: 'نفس الفكرة لأي مكتبة: لو الرسالة بتقول اسم مش متعرّف زي $ أو _ أو axios، يبقى الـ script بتاعها مش متحمّل.'
  },

  /* ================= Python ================= */
  {
    id: 'py-indentation',
    lang: 'python',
    title: 'مسافات زيادة أو ناقصة (Indentation)',
    signature: 'IndentationError: unexpected indent',
    patterns: [/indentationerror/i, /unexpected indent/i, /expected an indented block/i],
    keywords: ['indent'],
    simple: 'بايثون بتعرف بنية الكود من المسافات، مش من الأقواس. سطر فيه مسافات زيادة، أو سطر المفروض يكون جوه بلوك ومش متزحزح، بيوقف البرنامج.',
    causes: [
      'سطر متزحزح زيادة من غير سبب.',
      'بلوك if أو for أو def مفيهوش أي سطر متزحزح بعده.',
      'خلط مسافات (space) وTabs في نفس الملف.',
      'كوبي بيست من موقع خلط المسافات.'
    ],
    fixes: [
      'استخدم 4 مسافات لكل مستوى، ومتعملش Tab خالص.',
      'في VS Code شغّل Convert Indentation to Spaces.',
      'شوف السطر اللي قبله: لو فيه if أو for أو def لازم يتبعه سطر متزحزح.',
      'لو البلوك لسه فاضي، حط pass مؤقتاً.'
    ],
    bad: [
      'for i in range(3):',
      'print(i)  # مفيش زحزحة'
    ],
    good: [
      'for i in range(3):',
      '    print(i)'
    ],
    tip: 'IndentationError غالباً مش في السطر اللي الرسالة بتقول عليه، بس في السطر اللي قبله. بص على البلوك كله.'
  },
  {
    id: 'py-syntax',
    lang: 'python',
    title: 'صيغة غلط في سطر الكود',
    signature: 'SyntaxError: invalid syntax',
    patterns: [/syntaxerror/i, /invalid syntax/i],
    keywords: ['syntax'],
    simple: 'بايثون مش قادرة تفهم السطر ده كصيغة صحيحة: ناقص نقطتين، أو = بدل ==، أو قوس مش مقفول، أو كلمة مفتاحية غلط.',
    causes: [
      'نسيت : بعد if / for / def / while.',
      'استخدمت = في الشرط بدل ==.',
      'قوس أو علامة تنصيص مش مقفولة.',
      'سطر فاضي أو تعليق في مكان غلط جوه بلوك.'
    ],
    fixes: [
      'بص على السطر اللي قبل الرسالة، هو اللي فيه المشكلة غالباً.',
      'اتأكد إن كل if / for / def / while آخره :',
      'اتأكد إن الشرط فيه == مش =.',
      'جرّب الكود في REPL أو محرر بيوريك الأقواس.'
    ],
    bad: [
      'if age > 18',
      '    print("بالغ")'
    ],
    good: [
      'if age > 18:',
      '    print("بالغ")'
    ],
    tip: 'الرسالة بتقول "line 5" لكن الغلطة كتير بتكون في سطر 4. بايثون بتكتشف المشكلة بعد ما تعديه.'
  },
  {
    id: 'py-name',
    lang: 'python',
    title: 'اسم متغير مش موجود',
    signature: "NameError: name 'totl' is not defined",
    patterns: [/nameerror/i, /is not defined/i],
    keywords: ['nameerror'],
    simple: 'بايثون بتدور على اسم ومش لاقياه: يا إما غلطة إملائية، يا إما نسيت تعرّفه، يا إما متعرّف جوه دالة وبتستخدمه برّاها.',
    causes: [
      'غلطة إملائية في الاسم (totl بدل total).',
      'استخدمت المتغير قبل ما تعرّفه.',
      'المتغير محلي جوه دالة وبتستخدمه خارجها.',
      'نسيت تستورد دالة من مكتبة.'
    ],
    fixes: [
      'قارن الاسم بالحرف في كل مكان.',
      'عرّف المتغير قبل أول استخدام.',
      'لو محتاج قيمة من دالة، رجّعها بـ return.',
      'لو الاسم دالة من مكتبة، ضيف import في أول الملف.'
    ],
    bad: [
      'def total(a, b):',
      '    result = a + b',
      '',
      'total(2, 3)',
      'print(result)'
    ],
    good: [
      'def total(a, b):',
      '    return a + b',
      '',
      'result = total(2, 3)',
      'print(result)'
    ],
    tip: 'NameError و TypeError بيختلفوا: NameError الاسم نفسه مش موجود، TypeError الاسم موجود بس نوعه مش مناسب للعملية.'
  },
  {
    id: 'py-unsupported-operand',
    lang: 'python',
    title: 'بتجمع نوعين مش متوافقين',
    signature: "TypeError: unsupported operand type(s) for +: 'int' and 'str'",
    patterns: [/unsupported operand/i, /can only concatenate/i],
    keywords: ['operand', 'concatenate'],
    simple: 'بايثون مش بتجمع رقم مع نص أوتوماتيك. لازم تحوّل واحد منهم للتاني الأول.',
    causes: [
      'input() بترجع نص دايماً، حتى لو المستخدم كتب رقم.',
      'قيمة من ملف أو API جاية كنص.',
      'بتجمع list مع رقم.'
    ],
    fixes: [
      'حوّل المدخل: age = int(input("السن: ")).',
      'استخدم f-string للعرض بدل الجمع: f"السن: {age}".',
      'لو الرقم ممكن يكون عشري، استخدم float().',
      'لو مش متأكد من النوع، اطبع type(x).'
    ],
    bad: [
      'age = input("السن: ")',
      'print(age + 5)'
    ],
    good: [
      'age = int(input("السن: "))',
      'print(age + 5)',
      '',
      '# أو للعرض فقط:',
      'print(f"السن: {age}")'
    ],
    tip: 'input() في بايثون بترجع str دايماً. أي حساب على مدخل لازم تحويل الأول.'
  },
  {
    id: 'py-index',
    lang: 'python',
    title: 'بتقرأ عنصر برّه حدود القائمة',
    signature: 'IndexError: list index out of range',
    patterns: [/indexerror/i, /index out of range/i],
    keywords: ['index'],
    simple: 'بتطلب العنصر رقم كذا من list، والقائمة مفيهاش العنصر ده. لو القائمة فيها 3 عناصر، فآخر index هو 2 مش 3.',
    causes: [
      'نسيت إن العد في بايثون يبدأ من 0.',
      'القائمة فاضية والكود بيقرأ العنصر الأول.',
      'الـ loop بتوصل لـ len(items) بدل len(items) - 1.',
      'الداتا رجعت أقل من المتوقع.'
    ],
    fixes: [
      'اطبع الطول الأول: print(len(items)).',
      'استخدم for item in items بدل index.',
      'لو محتاج index، استخدم for i, item in enumerate(items).',
      'افحص القائمة قبل القراءة: if items: ...'
    ],
    bad: [
      'names = ["Ali", "Sara", "Omar"]',
      'print(names[3])'
    ],
    good: [
      'names = ["Ali", "Sara", "Omar"]',
      '',
      'for name in names:',
      '    print(name)',
      '',
      '# أو آخر عنصر:',
      'print(names[-1])'
    ],
    tip: 'الـ index الأخير في أي list هو len(list) - 1. و -1 معناها آخر عنصر من الآخر.'
  },
  {
    id: 'py-key',
    lang: 'python',
    title: 'بتقرأ مفتاح مش موجود في dict',
    signature: "KeyError: 'email'",
    patterns: [/keyerror/i],
    keywords: ['keyerror'],
    simple: 'بتدور على مفتاح في dictionary مش موجود فيه. الـ dict بيرمي KeyError بدل ما يرجع None.',
    causes: [
      'اسم المفتاح مختلف (Email بدل email).',
      'الداتا ناقصة من المصدر (API أو ملف).',
      'بتقرأ مفتاح بعد ما حذفته.'
    ],
    fixes: [
      'اطبع المفاتيح المتاحة: print(data.keys()).',
      'استخدم get: data.get("email", "غير متاح").',
      'استخدم if "email" in data قبل القراءة.',
      'لو المفتاح اختياري، استخدم defaultdict أو القيمة الافتراضية.'
    ],
    bad: [
      'user = {"name": "Ali"}',
      'print(user["email"])'
    ],
    good: [
      'user = {"name": "Ali"}',
      '',
      'email = user.get("email", "غير متاح")',
      'print(email)',
      '',
      'if "email" in user:',
      '    print(user["email"])'
    ],
    tip: 'الفرق بين [] و get: الأولى بترمي KeyError، والتانية بترجع None أو القيمة اللي تختارها.'
  },
  {
    id: 'py-value',
    lang: 'python',
    title: 'نص مش رقم',
    signature: "ValueError: invalid literal for int() with base 10: 'abc'",
    patterns: [/valueerror/i, /invalid literal/i],
    keywords: ['valueerror'],
    simple: 'الدالة استلمت القيمة الصح من حيث النوع (نص) بس مش قادرة تحوّلها لرقم. يعني المستخدم كتب حاجة مش رقم.',
    causes: [
      'المستخدم كتب حروف مكان رقم.',
      'في مسافة زيادة أو فاصلة في النص.',
      'بتقرأ من ملف فيه عنوان أو سطر فاضي.',
      'رقم عشري بفاصلة (, بدل .).'
    ],
    fixes: [
      'لف التحويل في try/except ValueError.',
      'نضّف النص الأول: value.strip().',
      'لو محتاج أرقام عشرية استخدم float مش int.',
      'اطبع القيمة اللي بتتحول: print(repr(value)).'
    ],
    bad: [
      'age = int(input("السن: "))  # لو كتب "abc" البرنامج بيقف'
    ],
    good: [
      'raw = input("السن: ").strip()',
      '',
      'try:',
      '    age = int(raw)',
      'except ValueError:',
      '    print("لازم تكتب رقم")',
      '    age = None'
    ],
    tip: 'أي تحويل من نص لرقم في بايثون لازم يكون جوه try/except، لأن المستخدم مش مضمون.'
  },
  {
    id: 'py-attribute',
    lang: 'python',
    title: 'بتستخدم خاصية مش موجودة',
    signature: "AttributeError: 'str' object has no attribute 'append'",
    patterns: [/attributeerror/i],
    keywords: ['attributeerror'],
    simple: 'النوع اللي عندك مش فيه الخاصية أو الدالة دي. زي إنك تحاول تعمل append على نص، وappend دي بتاعة list مش str.',
    causes: [
      'النوع غلط (str بدل list، أو list بدل dict).',
      'نسيت استدعاء الدالة: بتستخدم obj.method بدل obj.method().',
      'الدالة رجّعت None وانت بتكمل عليها.',
      'اسم الخاصية غلط أو مختلف في الإصدار ده من المكتبة.'
    ],
    fixes: [
      'اطبع النوع: print(type(value)).',
      'راجع توثيق النوع اللي عندك: str عندها split، list عندها append.',
      'اتأكد إنك مستدعي الدالة بأقواس.',
      'لو القيمة من دالة، اطبعها قبل ما تستخدمها.'
    ],
    bad: [
      'name = "Ali"',
      'name.append("!")'
    ],
    good: [
      'name = "Ali"',
      'name = name + "!"',
      '',
      'items = []',
      'items.append("Ali")'
    ],
    tip: 'لو الرسالة فيها NoneType، يبقى الدالة اللي قبله رجّعت None — ده أشهر سبب في بايثون.'
  },
  {
    id: 'py-none-subscript',
    lang: 'python',
    title: 'قيمة None جاية من دالة',
    signature: "TypeError: 'NoneType' object is not subscriptable",
    patterns: [/nonetype.*not subscriptable/i, /nonetype.*has no attribute/i],
    keywords: ['nonetype'],
    simple: 'الدالة اللي استخدمتها رجّعت None بدل الداتا اللي متوقعها، وبعدين الكود بيحاول يقرأ منها. أشهر حالة: دالة بتطبع بس ومفيهاش return.',
    causes: [
      'دالة مفيهاش return، أو فيها return من غير قيمة.',
      'دالة بتعدّل list في مكانها وبترجع None (زي sort في بعض الحالات).',
      'دالة بحث مفيهاش نتيجة.',
      'نسيت تحفظ ناتج الدالة في متغير.'
    ],
    fixes: [
      'اطبع نتيجة الدالة الأول: print(result).',
      'اتأكد إن الدالة فيها return القيمة المطلوبة.',
      'لو الدالة بتعدّل في مكانها، استخدم المتغير الأصلي مش الناتج.',
      'افحص None قبل الاستخدام: if result is None: ...'
    ],
    bad: [
      'def load():',
      '    data = [1, 2, 3]  # مفيش return',
      '',
      'items = load()',
      'print(items[0])'
    ],
    good: [
      'def load():',
      '    data = [1, 2, 3]',
      '    return data',
      '',
      'items = load()',
      'print(items[0])'
    ],
    tip: 'القاعدة: أي دالة المفروض ترجّع حاجة لازم يكون فيها return صريح. من غير return، بايثون بترجع None بصمت.'
  },
  {
    id: 'py-module',
    lang: 'python',
    title: 'مكتبة مش متسطّبة',
    signature: "ModuleNotFoundError: No module named 'requests'",
    patterns: [/modulenotfounderror/i, /no module named/i, /importerror/i],
    keywords: ['module'],
    simple: 'بايثون مش لاقية المكتبة دي في البيئة اللي بتشغّل فيها. يا إما مش متسطّبة، يا إما مسطّبة في بيئة تانية.',
    causes: [
      'المكتبة مش متسطّبة: pip install ناقص.',
      'مسطّبة في Python تاني (venv مختلف).',
      'اسم المكتبة مختلف عن اسم الاستيراد (pip install pillow / import PIL).',
      'ملف بمسمى المكتبة في فولدرك بيعمل تعارض.'
    ],
    fixes: [
      'سطّبها: pip install requests.',
      'اتأكد إنك شغال في نفس البيئة: which python و pip -V.',
      'لو في venv، فعّله الأول: source venv/bin/activate.',
      'راجع اسم الاستيراد في توثيق المكتبة.'
    ],
    bad: [
      'import requests  # من غير تثبيت'
    ],
    good: [
      '# في التيرمنال:',
      '# pip install requests',
      '',
      'import requests'
    ],
    tip: 'كل مشروع يبقى ليه venv خاص. ده بيمنع 90% من مشاكل "المكتبة متسطّبة بس مش موجودة".'
  },
  {
    id: 'py-divzero',
    lang: 'python',
    title: 'قسمة على صفر',
    signature: 'ZeroDivisionError: division by zero',
    patterns: [/zerodivisionerror/i, /division by zero/i],
    keywords: ['division'],
    simple: 'الكود بيقسم على صفر. رياضياً مفيش نتيجة، وبايثون بترفض العملية.',
    causes: [
      'المقام جاي من داتا فاضية أو صفر.',
      'متوسط على list فاضية (len = 0).',
      'قسمة على متغير لسه مش متحسب.'
    ],
    fixes: [
      'افحص المقام قبل القسمة: if b != 0: ...',
      'لف العملية في try/except ZeroDivisionError.',
      'لو بتحسب متوسط، اتأكد إن القائمة مش فاضية.',
      'حدد قيمة افتراضية لو المقام صفر.'
    ],
    bad: [
      'average = total / len(items)'
    ],
    good: [
      'if items:',
      '    average = total / len(items)',
      'else:',
      '    average = 0'
    ],
    tip: 'أي قسمة على قيمة جاية من المستخدم أو من داتا خارجية محتاجة فحص للصفر.'
  },

  /* ================= HTML / CSS ================= */
  {
    id: 'web-image',
    lang: 'web',
    title: 'الصورة مش ظاهرة',
    signature: 'صورة مكسورة (broken image icon) أو مساحة فاضية',
    patterns: [/broken image/i, /img.*404/i, /صورة/i],
    keywords: ['img', 'src', 'image'],
    simple: 'المتصفح مش لاقي ملف الصورة في المسار المكتوب. يا المسار غلط، يا اسم الملف مختلف في الحروف، يا الملف مش مرفوع أصلاً.',
    causes: [
      'المسار نسبي غلط: images/img.png وانت جوه فولدر تاني.',
      'اختلاف حالة الحروف: IMG.PNG مقابل img.png (السيرفر حساس).',
      'الملف مش مرفوع مع المشروع على GitHub Pages.',
      'امتداد غلط: .jpg والملف الحقيقي .jpeg.'
    ],
    fixes: [
      'افتح الـ Console وشوف الرابط اللي المتصفح بيطلبه بالظبط.',
      'قارن اسم الملف حرف بحرف مع اللي في الفولدر.',
      'استخدم ./ للفولدر الحالي و../ للفولدر الأب.',
      'اتأكد إن الصورة مرفوعة في نفس المسار على GitHub.'
    ],
    bad: [
      '<img src="Images/photo.PNG" alt="صورة">',
      '<!-- الفولدر اسمه images والملف photo.png -->'
    ],
    good: [
      '<img src="./images/photo.png" alt="صورة">'
    ],
    tip: 'في GitHub Pages الحروف حساسة: photo.png و Photo.png حاجتين مختلفين. خلي كل الأسماء حروف صغيرة.'
  },
  {
    id: 'web-css-not-applied',
    lang: 'web',
    title: 'التنسيق مش بيتطبق',
    signature: 'قاعدة CSS مكتوبة بس مش ظاهرة على الصفحة',
    patterns: [/css.*not.*appl/i, /style.*not.*work/i, /تنسيق/i],
    keywords: ['css', 'style'],
    simple: 'القاعدة موجودة، بس حاجة تانية أقوى منها بتكسب، أو الملف نفسه مش متحمّل. الـ CSS بيتنفذ بقواعد الأولوية والترتيب.',
    causes: [
      'لينك الـ CSS غلط أو الملف مش متحمّل (شوف Network).',
      'محدد تاني أقوى (id أقوى من class، و!important بتكسب الكل).',
      'القاعدة مكتوبة قبل قاعدة تانية بتلغيها.',
      'غلطة إملائية في اسم الـ class بين HTML وCSS.'
    ],
    fixes: [
      'افتح DevTools → Elements → Styles وشوف القاعدة مشطوبة ولا لأ.',
      'اتأكد إن الـ class في HTML مطابق للي في CSS.',
      'قلل الاعتماد على !important وحلّها بمحدد أوضح.',
      'تأكد إن <link> جوه <head> والمسار صح.'
    ],
    bad: [
      '.card { color: red; }',
      '#main .card { color: blue; } /* دي أقوى وبتكسب */'
    ],
    good: [
      '/* استخدم نفس مستوى التحديد */',
      '.card--alert { color: red; }'
    ],
    tip: 'لو القاعدة مشطوبة في DevTools يبقى في حد أقوى. لو مش موجودة خالص يبقى الملف مش متحمّل.'
  },
  {
    id: 'web-center',
    lang: 'web',
    title: 'العنصر مش عايز يتوسّط',
    signature: 'العنصر واقف على الشمال أو فوق بدل ما يكون في النص',
    patterns: [/center/i, /flex/i, /توسيط/i],
    keywords: ['center', 'flex', 'grid'],
    simple: 'التوسيط محتاج الأب يكون flex أو grid، وبعدين توزّع الاتجاهين. لو الأب مش flex، margin: auto لوحده مش كفاية.',
    causes: [
      'الأب مش عليه display: flex.',
      'مستخدم justify-content بس من غير align-items (أو العكس).',
      'العنصر عنده width ثابت فبيبان مش متوسّط.',
      'الأب ملوش height، فالتوسيط الرأسي مش ظاهر.'
    ],
    fixes: [
      'حط على الأب: display: flex; justify-content: center; align-items: center;',
      'لو محتاج توسيط رأسي كامل، الأب محتاج height (مثلاً min-height: 100vh).',
      'في grid: place-items: center;',
      'لو عنصر واحد، جرب margin: 0 auto مع width محدد.'
    ],
    bad: [
      '.parent { height: 300px; }',
      '.child { margin: auto; }'
    ],
    good: [
      '.parent {',
      '  display: flex;',
      '  justify-content: center;',
      '  align-items: center;',
      '  min-height: 300px;',
      '}'
    ],
    tip: 'flex بتوسّط أفقي بـ justify-content ورأسي بـ align-items. عكسهم في grid: place-items بيظبط الاتنين.'
  },
  {
    id: 'web-zindex',
    lang: 'web',
    title: 'z-index مش شغال',
    signature: 'عنصر فوق عنصر تاني رغم إن z-index أعلى',
    patterns: [/z-index/i, /zindex/i],
    keywords: ['z-index', 'zindex'],
    simple: 'الـ z-index بيقارن جوه نفس السياق (stacking context). لو الأب عنده position أو transform أو opacity، أبناؤه بيتحاكموا جوه الأب ده، مش على مستوى الصفحة.',
    causes: [
      'العنصر ملوش position (static) فالـ z-index بيتجاهل.',
      'الأب بيعمل stacking context جديد (transform, filter, opacity أقل من 1).',
      'الأب عنده z-index أقل من العنصر التاني، فكل أبنائه تحته.',
      'نفس القيمة z-index في عنصرين، فالترتيب في HTML بيحكم.'
    ],
    fixes: [
      'حط position: relative (أو absolute/fixed) على العنصر اللي عليه z-index.',
      'شوف الأب: لو عنده transform أو opacity، ارفع z-index الأب نفسه.',
      'استخدم قيم متباعدة (10, 100, 1000) عشان الترتيب يبقى واضح.',
      'اختبر بـ DevTools وشوف شجرة الطبقات.'
    ],
    bad: [
      '.modal { z-index: 9999; } /* من غير position */'
    ],
    good: [
      '.modal {',
      '  position: fixed;',
      '  z-index: 1000;',
      '}'
    ],
    tip: 'z-index بيشتغل بس على عناصر متحددة الموضع. لو مش شغال، أول سؤال: هو فيه position؟'
  },
  {
    id: 'web-viewport',
    lang: 'web',
    title: 'الموقع مش متظبط على الموبايل',
    signature: 'الصفحة بتظهر مصغّرة أو فيها سكرول أفقي على الموبايل',
    patterns: [/viewport/i, /responsive/i, /موبايل/i],
    keywords: ['viewport', 'responsive', 'media'],
    simple: 'المتصفح على الموبايل بيفترض إن الصفحة معمولة للديسكتوب وبيصغّرها. سطر الـ viewport هو اللي بيقوله إن التصميم متجاوب.',
    causes: [
      'مفيش <meta name="viewport"> في الـ head.',
      'في عنصر بعرض ثابت أكبر من الشاشة (width: 1200px).',
      'صورة كبيرة من غير max-width: 100%.',
      'مفيش media queries للشاشات الصغيرة.'
    ],
    fixes: [
      'ضيف في الـ head: <meta name="viewport" content="width=device-width, initial-scale=1">.',
      'خلي العرض max-width: 100% بدل عرض ثابت.',
      'استخدم max-width: 100% على الصور.',
      'اختبر بـ DevTools وضع الموبايل وقلل العرض لـ 360px.'
    ],
    bad: [
      '<head>',
      '  <title>موقعي</title>',
      '</head>'
    ],
    good: [
      '<head>',
      '  <meta charset="UTF-8">',
      '  <meta name="viewport" content="width=device-width, initial-scale=1">',
      '  <title>موقعي</title>',
      '</head>'
    ],
    tip: 'سطر الـ viewport هو أول حاجة تتأكد منها في أي مشروع HTML. من غيره أي CSS متجاوب مش هيبان على الموبايل.'
  }
];

export const ROADMAP = [
  {
    id: 'stage-1',
    title: 'المرحلة 1: إزاي الكود بيشتغل',
    note: 'قبل أي لغة، افهم إيه اللي بيحصل لما بتكتب سطر.',
    items: [
      { id: 's1-1', title: 'يعني إيه متغير ونوع بيانات (رقم، نص، boolean)' },
      { id: 's1-2', title: 'الفرق بين = و == و ===' },
      { id: 's1-3', title: 'إزاي تقرأ رسالة خطأ: نوع الخطأ + السطر + الرسالة' },
      { id: 's1-4', title: 'تستخدم console.log / print عشان تشوف القيم' },
      { id: 's1-5', title: 'تعرف تفتح DevTools وتشوف الـ Console والـ Network' }
    ]
  },
  {
    id: 'stage-2',
    title: 'المرحلة 2: HTML — هيكل الصفحة',
    note: 'الهيكل الأول، الشكل بعدين.',
    items: [
      { id: 's2-1', title: 'الوسوم الأساسية: h1, p, a, img, ul, li' },
      { id: 's2-2', title: 'الفورمز: input, button, label' },
      { id: 's2-3', title: 'semantic tags: header, main, section, footer' },
      { id: 's2-4', title: 'الـ id والـ class والفرق بينهم' },
      { id: 's2-5', title: 'سطر الـ viewport والـ meta' }
    ]
  },
  {
    id: 'stage-3',
    title: 'المرحلة 3: CSS — الشكل',
    note: 'التنسيق هو اللي بيخلي المشروع يبان محترم.',
    items: [
      { id: 's3-1', title: 'المحددات: عنصر، class، id' },
      { id: 's3-2', title: 'الـ box model: margin, padding, border' },
      { id: 's3-3', title: 'Flexbox: display, justify-content, align-items, gap' },
      { id: 's3-4', title: 'Grid للأقسام الكبيرة' },
      { id: 's3-5', title: 'المتغيرات: :root و var(--color)' },
      { id: 's3-6', title: 'Media queries للموبايل' }
    ]
  },
  {
    id: 'stage-4',
    title: 'المرحلة 4: JavaScript — المنطق',
    note: 'هنا بتبدأ الصفحة تتفاعل مع المستخدم.',
    items: [
      { id: 's4-1', title: 'المتغيرات: const و let' },
      { id: 's4-2', title: 'الدوال وreturn' },
      { id: 's4-3', title: 'الشروط: if / else' },
      { id: 's4-4', title: 'المصفوفات: map, filter, find' },
      { id: 's4-5', title: 'الـ DOM: querySelector وaddEventListener' },
      { id: 's4-6', title: 'fetch و async/await وtry/catch' },
      { id: 's4-7', title: 'localStorage لحفظ بيانات المستخدم' }
    ]
  },
  {
    id: 'stage-5',
    title: 'المرحلة 5: Git و GitHub',
    note: 'من غير Git، شغلك مش محفوظ ومش منشور.',
    items: [
      { id: 's5-1', title: 'يعني إيه repository وcommit' },
      { id: 's5-2', title: 'git init / add / commit' },
      { id: 's5-3', title: 'git push وربط المشروع بـ GitHub' },
      { id: 's5-4', title: 'تنشر على GitHub Pages' },
      { id: 's5-5', title: 'README بسيط يشرح المشروع' }
    ]
  },
  {
    id: 'stage-6',
    title: 'المرحلة 6: مشاريع صغيرة (أهم مرحلة)',
    note: 'كل مشروع بيعلّمك أكتر من 10 فيديوهات.',
    items: [
      { id: 's6-1', title: 'آلة حاسبة بسيطة' },
      { id: 's6-2', title: 'قائمة مهام (To-do) بـ localStorage' },
      { id: 's6-3', title: 'موقع بيسحب داتا من API ويعرضها' },
      { id: 's6-4', title: 'مشروعك ده نفسه: طوّره وأضيف فيه ميزة' }
    ]
  }
];

export const SAMPLES = [
  { label: "Cannot read properties of undefined", lang: 'javascript', text: "TypeError: Cannot read properties of undefined (reading 'name')" },
  { label: 'Failed to fetch', lang: 'javascript', text: 'TypeError: Failed to fetch' },
  { label: 'IndentationError', lang: 'python', text: 'IndentationError: unexpected indent' },
  { label: "KeyError: 'email'", lang: 'python', text: "KeyError: 'email'" },
  { label: "NoneType is not subscriptable", lang: 'python', text: "TypeError: 'NoneType' object is not subscriptable" },
  { label: 'z-index مش شغال', lang: 'web', text: 'z-index مش شغال والعنصر مش ظاهر فوق التاني' }
];
