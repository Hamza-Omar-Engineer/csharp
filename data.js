// كل بيانات المحاضرات — يتم قراءتها من app.js لبناء الصفحة
const LECTURES = [

// ================= المحاضرة 1 =================
{
  num: 1, title: "المحاضرة الأولى", tags: ["نظري","عملي"],
  topics: [
    {
      title: "مقدمة في لغة #C",
      html: `
        <p>#C لغة <strong>Strongly Typed</strong> — أي نوع كل متغير محدد وقت الكتابة (compile time)، ولازم تصرّح عن نوع المتغير قبل استخدامه.</p>
        <div class="code-block"><div class="code-label">Program.cs</div><pre><span class="kw">using</span> System;

<span class="kw">class</span> <span class="tp">Program</span>
{
    <span class="kw">static</span> <span class="kw">void</span> <span class="mt">Main</span>()
    {
        <span class="tp">Console</span>.<span class="mt">WriteLine</span>(<span class="st">"Hello World"</span>);
    }
}</pre></div>
        <p>كل برنامج #C لازم فيه <strong>Main()</strong> — هي نقطة البداية اللي الكمبايلر يبدأ التنفيذ منها.</p>
      `
    },
    {
      title: "أنواع البيانات والتحويل (Data Types & Conversion)",
      html: `
        <table class="rule-table">
          <tr><th>النوع</th><th>يخزن</th><th>مثال</th></tr>
          <tr><td>int</td><td>عدد صحيح</td><td class="mono">int x = 10;</td></tr>
          <tr><td>double</td><td>عدد عشري (دقة عالية)</td><td class="mono">double d = 3.14;</td></tr>
          <tr><td>float</td><td>عدد عشري (دقة أقل)</td><td class="mono">float f = 3.14f;</td></tr>
          <tr><td>bool</td><td>true / false</td><td class="mono">bool b = true;</td></tr>
          <tr><td>char</td><td>حرف واحد</td><td class="mono">char c = 'A';</td></tr>
          <tr><td>string</td><td>سلسلة نصية</td><td class="mono">string s = "hi";</td></tr>
        </table>
        <p><strong>التحويل</strong> بين الأنواع نوعان: <strong>ضمني (Implicit)</strong> يصير تلقائي بدون خسارة بيانات، و<strong>صريح (Explicit)</strong> لازم تكتبه يدوياً لأنه ممكن يخسر بيانات.</p>
      `
    },
    {
      title: "التحويل الضمني والصريح (Implicit vs Explicit)",
      html: `
        <div class="code-block"><div class="code-label">implicit-explicit.cs</div><pre><span class="c1">// ضمني: من نوع أصغر إلى أكبر — آمن، تلقائي</span>
<span class="kw">int</span> a = <span class="nm">10</span>;
<span class="kw">double</span> b = a; <span class="c1">// int → double تلقائياً</span>

<span class="c1">// صريح: من نوع أكبر إلى أصغر — ممكن يخسر بيانات، لازم Cast</span>
<span class="kw">double</span> x = <span class="nm">9.7</span>;
<span class="kw">int</span> y = (<span class="kw">int</span>)x; <span class="c1">// y = 9 (يقص الكسر)</span></pre></div>
        <div class="box warn"><span class="ico">!</span><span class="txt">التحويل الصريح ممكن يفقدك بيانات (زي فقدان الفاصلة العشرية) أو يرمي Exception إذا الرقم كبير جداً على النوع الجديد.</span></div>
      `
    },
    {
      title: "Convert, Parse, TryParse",
      html: `
        <table class="rule-table">
          <tr><th>الطريقة</th><th>متى تستخدمها</th></tr>
          <tr><td>Convert.ToInt32()</td><td>يقبل null (يرجع 0)، يحول أي نوع</td></tr>
          <tr><td>int.Parse()</td><td>يحول من string فقط، يرمي Exception لو فشل</td></tr>
          <tr><td>int.TryParse()</td><td>آمن — يرجع true/false بدل ما يرمي Exception</td></tr>
        </table>
        <div class="code-block"><div class="code-label">conversion-methods.cs</div><pre><span class="kw">string</span> input = <span class="st">"25"</span>;

<span class="kw">int</span> a = <span class="tp">Convert</span>.<span class="mt">ToInt32</span>(input);
<span class="kw">int</span> b = <span class="tp">int</span>.<span class="mt">Parse</span>(input);

<span class="kw">bool</span> ok = <span class="tp">int</span>.<span class="mt">TryParse</span>(input, <span class="kw">out</span> <span class="kw">int</span> result);
<span class="kw">if</span> (ok)
    <span class="tp">Console</span>.<span class="mt">WriteLine</span>(result);</pre></div>
        <div class="box tip"><span class="ico">i</span><span class="txt"><strong>TryParse</strong> هو الأفضل عملياً لأنه ما يكسر البرنامج إذا المستخدم كتب نص غلط.</span></div>
      `
    },
    {
      title: "Casting بين الأنواع",
      html: `
        <p><strong>Casting</strong> يعني تجبر الكمبايلر يحول قيمة من نوع لنوع آخر باستخدام الأقواس <span class="mono">()</span>.</p>
        <div class="code-block"><div class="code-label">casting.cs</div><pre><span class="kw">object</span> obj = <span class="st">"Hello"</span>;
<span class="kw">string</span> s = (<span class="kw">string</span>)obj; <span class="c1">// casting من object إلى string</span></pre></div>
      `
    }
  ],
  review: ["Implicit = تلقائي وآمن، Explicit = يدوي وممكن يخسر بيانات","TryParse أأمن من Parse لأنه ما يرمي Exception","Convert يتعامل مع null، Parse لا"]
},

// ================= المحاضرة 2 =================
{
  num: 2, title: "المحاضرة الثانية", tags: ["نظري","عملي"],
  topics: [
    {
      title: "المترجمات (Compilers) والمفسرات (Interpreters)",
      html: `
        <table class="rule-table">
          <tr><th></th><th>Compiler</th><th>Interpreter</th></tr>
          <tr><td>الطريقة</td><td>يترجم كل الكود دفعة وحدة لملف تنفيذي</td><td>ينفذ الكود سطر سطر مباشرة</td></tr>
          <tr><td>السرعة</td><td>أسرع في التنفيذ</td><td>أبطأ لأنه يترجم أثناء التشغيل</td></tr>
          <tr><td>اكتشاف الأخطاء</td><td>قبل التشغيل (compile time)</td><td>أثناء التشغيل (runtime)</td></tr>
          <tr><td>مثال</td><td>#C, C++</td><td>Python (جزئياً), JavaScript</td></tr>
        </table>
        <div class="box tip"><span class="ico">i</span><span class="txt">#C فعلياً hybrid: الكمبايلر يحوّل الكود إلى <strong>IL (Intermediate Language)</strong>، وبعدين الـ CLR يشغّله باستخدام JIT (تحويل فوري وقت التشغيل).</span></div>
      `
    },
    {
      title: "البرمجة الكائنية OOP",
      html: `
        <p>OOP تعتمد على تنظيم الكود حول <strong>Objects</strong> بدل الدوال المنفصلة. أربع ركائز أساسية:</p>
        <ul>
          <li><strong>Encapsulation</strong> — تغليف البيانات وحمايتها (private + properties)</li>
          <li><strong>Inheritance</strong> — الوراثة بين الكلاسات</li>
          <li><strong>Polymorphism</strong> — تعدد الأشكال (Overloading/Overriding)</li>
          <li><strong>Abstraction</strong> — إخفاء التفاصيل المعقدة وإظهار الأساسي فقط</li>
        </ul>
      `
    },
    {
      title: "الصفوف والكائنات (Classes & Objects)",
      html: `
        <p><strong>Class</strong> هو القالب (Blueprint)، و<strong>Object</strong> هو النسخة الفعلية المُنشأة من هذا القالب.</p>
        <div class="code-block"><div class="code-label">Student.cs</div><pre><span class="kw">class</span> <span class="tp">Student</span>
{
    <span class="kw">public</span> <span class="kw">string</span> Name;
    <span class="kw">public</span> <span class="kw">int</span> Age;
}

<span class="c1">// إنشاء Object من Class</span>
<span class="tp">Student</span> s1 = <span class="kw">new</span> <span class="tp">Student</span>();
s1.Name = <span class="st">"Ahmad"</span>;
s1.Age = <span class="nm">20</span>;</pre></div>
      `
    },
    {
      title: "الدوال (Methods)",
      html: `
        <p>الدالة كتلة كود لها اسم، تُنفَّذ عند استدعائها، وممكن ترجع قيمة أو لا (void).</p>
        <div class="code-block"><div class="code-label">methods.cs</div><pre><span class="kw">public</span> <span class="kw">int</span> <span class="mt">Add</span>(<span class="kw">int</span> a, <span class="kw">int</span> b)
{
    <span class="kw">return</span> a + b;
}

<span class="kw">public</span> <span class="kw">void</span> <span class="mt">PrintName</span>(<span class="kw">string</span> name)
{
    <span class="tp">Console</span>.<span class="mt">WriteLine</span>(name);
}</pre></div>
      `
    },
    {
      title: "معدلات الوصول (Access Modifiers)",
      html: `
        <table class="rule-table">
          <tr><th>Modifier</th><th>الوصول</th></tr>
          <tr><td>public</td><td>من أي مكان</td></tr>
          <tr><td>private</td><td>داخل نفس الكلاس فقط</td></tr>
          <tr><td>protected</td><td>الكلاس ومشتقاته (inheritance)</td></tr>
          <tr><td>internal</td><td>داخل نفس المشروع (Assembly) فقط</td></tr>
        </table>
      `
    }
  ],
  review: ["Class = قالب، Object = نسخة فعلية","الأركان الأربعة لـ OOP: Encapsulation, Inheritance, Polymorphism, Abstraction","private أكثر أماناً — استخدمه دائماً مع Properties"]
},

// ================= المحاضرة 3 =================
{
  num: 3, title: "المحاضرة الثالثة", tags: ["نظري","عملي"],
  topics: [
    {
      title: "استدعاء الدوال (Calling Methods)",
      html: `
        <div class="code-block"><div class="code-label">calling.cs</div><pre><span class="kw">static</span> <span class="kw">void</span> <span class="mt">Main</span>()
{
    <span class="kw">int</span> result = <span class="mt">Add</span>(<span class="nm">5</span>, <span class="nm">3</span>); <span class="c1">// استدعاء الدالة</span>
    <span class="tp">Console</span>.<span class="mt">WriteLine</span>(result);
}

<span class="kw">static</span> <span class="kw">int</span> <span class="mt">Add</span>(<span class="kw">int</span> x, <span class="kw">int</span> y)
{
    <span class="kw">return</span> x + y;
}</pre></div>
        <p>الدالة لازم تكون معرّفة قبل ما تستدعيها (أو بأي مكان في نفس الكلاس، #C ما تهتم بترتيب التعريف داخل الكلاس نفسه).</p>
      `
    },
    {
      title: "تمرير المعاملات (Passing Parameters)",
      html: `
        <table class="rule-table">
          <tr><th>الطريقة</th><th>السلوك</th></tr>
          <tr><td>افتراضي (by value)</td><td>يُنسخ المتغير، أي تعديل داخل الدالة لا يؤثر بالأصل</td></tr>
          <tr><td>ref</td><td>يمرر مرجع — التعديل داخل الدالة يؤثر بالأصل، لازم يكون معرّف مسبقاً</td></tr>
          <tr><td>out</td><td>مثل ref لكن لا يحتاج تهيئة مسبقة، ولازم تُعيّن قيمة داخل الدالة</td></tr>
        </table>
        <div class="code-block"><div class="code-label">ref-out.cs</div><pre><span class="kw">void</span> <span class="mt">Change</span>(<span class="kw">ref</span> <span class="kw">int</span> x) { x = <span class="nm">100</span>; }
<span class="kw">void</span> <span class="mt">GetValue</span>(<span class="kw">out</span> <span class="kw">int</span> y) { y = <span class="nm">50</span>; }

<span class="kw">int</span> a = <span class="nm">10</span>;
<span class="mt">Change</span>(<span class="kw">ref</span> a);      <span class="c1">// a أصبحت 100</span>

<span class="kw">int</span> b;              <span class="c1">// بدون تهيئة</span>
<span class="mt">GetValue</span>(<span class="kw">out</span> b);   <span class="c1">// b أصبحت 50</span></pre></div>
      `
    },
    {
      title: "return statement",
      html: `
        <p>الـ <strong>return</strong> ينهي تنفيذ الدالة فوراً ويرجع قيمة (إذا الدالة مو void). أي كود بعد return داخل نفس المسار لن ينفَّذ.</p>
        <div class="code-block"><div class="code-label">return.cs</div><pre><span class="kw">int</span> <span class="mt">CheckAge</span>(<span class="kw">int</span> age)
{
    <span class="kw">if</span> (age < <span class="nm">18</span>)
        <span class="kw">return</span> <span class="nm">0</span>; <span class="c1">// يوقف هنا لو صغير</span>

    <span class="kw">return</span> <span class="nm">1</span>;
}</pre></div>
      `
    },
    {
      title: "برنامج آلة حاسبة متكامل (تطبيق عملي)",
      html: `
        <div class="code-block"><div class="code-label">Calculator.cs</div><pre><span class="kw">using</span> System;

<span class="kw">class</span> <span class="tp">Calculator</span>
{
    <span class="kw">static</span> <span class="kw">double</span> <span class="mt">Calculate</span>(<span class="kw">double</span> a, <span class="kw">double</span> b, <span class="kw">char</span> op)
    {
        <span class="kw">switch</span> (op)
        {
            <span class="kw">case</span> <span class="st">'+'</span>: <span class="kw">return</span> a + b;
            <span class="kw">case</span> <span class="st">'-'</span>: <span class="kw">return</span> a - b;
            <span class="kw">case</span> <span class="st">'*'</span>: <span class="kw">return</span> a * b;
            <span class="kw">case</span> <span class="st">'/'</span>:
                <span class="kw">if</span> (b == <span class="nm">0</span>) <span class="kw">throw</span> <span class="kw">new</span> <span class="tp">DivideByZeroException</span>();
                <span class="kw">return</span> a / b;
            <span class="kw">default</span>: <span class="kw">throw</span> <span class="kw">new</span> <span class="tp">Exception</span>(<span class="st">"عملية غير معروفة"</span>);
        }
    }

    <span class="kw">static</span> <span class="kw">void</span> <span class="mt">Main</span>()
    {
        <span class="kw">double</span> result = <span class="mt">Calculate</span>(<span class="nm">10</span>, <span class="nm">5</span>, <span class="st">'+'</span>);
        <span class="tp">Console</span>.<span class="mt">WriteLine</span>(result); <span class="c1">// 15</span>
    }
}</pre></div>
      `
    }
  ],
  review: ["ref = يحتاج تهيئة مسبقة، out = لا يحتاج","return ينهي الدالة فوراً","switch جيد للحالات المتعددة الثابتة (زي عمليات الآلة الحاسبة)"]
},

// ================= المحاضرة 4 =================
{
  num: 4, title: "المحاضرة الرابعة", tags: ["نظري","عملي"],
  topics: [
    {
      title: "params مع المصفوفات",
      html: `
        <p><strong>params</strong> يسمح بتمرير عدد غير محدد من القيم لدالة واحدة، وتُجمَّع تلقائياً بمصفوفة.</p>
        <div class="code-block"><div class="code-label">params.cs</div><pre><span class="kw">int</span> <span class="mt">Sum</span>(<span class="kw">params</span> <span class="kw">int</span>[] numbers)
{
    <span class="kw">int</span> total = <span class="nm">0</span>;
    <span class="kw">foreach</span> (<span class="kw">int</span> n <span class="kw">in</span> numbers)
        total += n;
    <span class="kw">return</span> total;
}

<span class="mt">Sum</span>(<span class="nm">1</span>, <span class="nm">2</span>);          <span class="c1">// 3</span>
<span class="mt">Sum</span>(<span class="nm">1</span>, <span class="nm">2</span>, <span class="nm">3</span>, <span class="nm">4</span>);    <span class="c1">// 10</span></pre></div>
        <div class="box warn"><span class="ico">!</span><span class="txt">params لازم يكون آخر معامل بالدالة، وما ينفع يكون فيها أكثر من params وحدة.</span></div>
      `
    },
    {
      title: "التحميل الزائد (Overloading)",
      html: `
        <p>يعني تعريف أكثر من دالة بنفس الاسم لكن باختلاف عدد أو نوع المعاملات.</p>
        <div class="code-block"><div class="code-label">overloading.cs</div><pre><span class="kw">int</span> <span class="mt">Add</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) => a + b;
<span class="kw">double</span> <span class="mt">Add</span>(<span class="kw">double</span> a, <span class="kw">double</span> b) => a + b;
<span class="kw">int</span> <span class="mt">Add</span>(<span class="kw">int</span> a, <span class="kw">int</span> b, <span class="kw">int</span> c) => a + b + c;</pre></div>
        <p>الكمبايلر يختار النسخة الصح حسب <strong>عدد ونوع</strong> المعاملات المُمرَّرة وقت الاستدعاء.</p>
      `
    },
    {
      title: "المصفوفات والدوال (Arrays & Methods)",
      html: `
        <div class="code-block"><div class="code-label">arrays.cs</div><pre><span class="kw">void</span> <span class="mt">PrintArray</span>(<span class="kw">int</span>[] arr)
{
    <span class="kw">foreach</span> (<span class="kw">int</span> item <span class="kw">in</span> arr)
        <span class="tp">Console</span>.<span class="mt">WriteLine</span>(item);
}

<span class="kw">int</span>[] numbers = { <span class="nm">1</span>, <span class="nm">2</span>, <span class="nm">3</span> };
<span class="mt">PrintArray</span>(numbers);</pre></div>
        <p>المصفوفات تُمرَّر للدوال دائماً <strong>by reference</strong> (كـ Reference Type) — أي تعديل عنصر داخل الدالة يؤثر على المصفوفة الأصلية.</p>
      `
    },
    {
      title: "Pass by Value مقابل Pass by Reference",
      html: `
        <table class="rule-table">
          <tr><th></th><th>Value Types (int, double, bool, struct)</th><th>Reference Types (array, class, object)</th></tr>
          <tr><td>يُمرَّر</td><td>نسخة من القيمة</td><td>مرجع (عنوان) لنفس الكائن</td></tr>
          <tr><td>التعديل بالدالة</td><td>لا يؤثر على الأصل</td><td>يؤثر على الأصل مباشرة</td></tr>
        </table>
        <div class="box tip"><span class="ico">i</span><span class="txt">هذا الفرق سؤال كلاسيكي بالامتحانات — احفظ: <strong>Value = نسخة، Reference = نفس الكائن</strong>.</span></div>
      `
    }
  ],
  review: ["params لجمع عدد غير محدد من القيم بمصفوفة واحدة","Overloading = نفس الاسم، اختلاف بالتوقيع (Signature)","Array = Reference Type دائماً، حتى لو ما فيها ref"]
},

// ================= المحاضرة 5 =================
{
  num: 5, title: "المحاضرة الخامسة", tags: ["نظري","عملي"],
  topics: [
    {
      title: "الحقول (Fields)",
      html: `
        <p><strong>Field</strong> متغير يُعرَّف مباشرة داخل الكلاس ويخزّن حالة الكائن (Object State).</p>
        <div class="code-block"><div class="code-label">fields.cs</div><pre><span class="kw">class</span> <span class="tp">Car</span>
{
    <span class="kw">private</span> <span class="kw">string</span> _model; <span class="c1">// Field (عادة private)</span>
}</pre></div>
        <p>غالباً تكون <strong>private</strong> حماية للبيانات، ويتم الوصول لها من الخارج عن طريق <strong>Properties</strong>.</p>
      `
    },
    {
      title: "الخصائص (Properties)",
      html: `
        <p><strong>Property</strong> غلاف حول Field يتحكم بطريقة القراءة (get) والكتابة (set)، وهي أساس مبدأ Encapsulation.</p>
        <div class="code-block"><div class="code-label">properties.cs</div><pre><span class="kw">class</span> <span class="tp">Person</span>
{
    <span class="kw">private</span> <span class="kw">int</span> _age;

    <span class="kw">public</span> <span class="kw">int</span> <span class="tp">Age</span>
    {
        <span class="kw">get</span> { <span class="kw">return</span> _age; }
        <span class="kw">set</span>
        {
            <span class="kw">if</span> (value >= <span class="nm">0</span>)
                _age = value;
        }
    }
}</pre></div>
        <div class="box tip"><span class="ico">i</span><span class="txt">الميزة الأساسية للـ Property: تقدر تضيف <strong>Validation</strong> (تحقق من صحة القيمة) داخل الـ set — وهذا شيء ما تقدر تسويه مع Field عادي.</span></div>
      `
    },
    {
      title: "Full Property مقابل Auto Property",
      html: `
        <table class="rule-table">
          <tr><th>Full Property</th><th>Auto Property</th></tr>
          <tr><td>عندها Field خاص واضح (_age)</td><td>الكمبايلر يولّد الـ Field تلقائياً بالخفاء</td></tr>
          <tr><td>تقدر تضيف منطق داخل get/set</td><td>get/set بدون أي منطق إضافي</td></tr>
        </table>
        <div class="code-block"><div class="code-label">auto-property.cs</div><pre><span class="c1">// Auto Property — مختصرة</span>
<span class="kw">public</span> <span class="kw">string</span> <span class="tp">Name</span> { <span class="kw">get</span>; <span class="kw">set</span>; }

<span class="c1">// نفس الشي لكن Full Property</span>
<span class="kw">private</span> <span class="kw">string</span> _name;
<span class="kw">public</span> <span class="kw">string</span> <span class="tp">Name</span>
{
    <span class="kw">get</span> { <span class="kw">return</span> _name; }
    <span class="kw">set</span> { _name = value; }
}</pre></div>
      `
    },
    {
      title: "this keyword",
      html: `
        <p><strong>this</strong> يشير إلى الكائن الحالي نفسه، غالباً يُستخدم لما اسم المعامل نفس اسم الـ Field.</p>
        <div class="code-block"><div class="code-label">this.cs</div><pre><span class="kw">class</span> <span class="tp">Student</span>
{
    <span class="kw">private</span> <span class="kw">string</span> name;

    <span class="kw">public</span> <span class="tp">Student</span>(<span class="kw">string</span> name)
    {
        <span class="kw">this</span>.name = name; <span class="c1">// this.name = الـ Field, name = المعامل</span>
    }
}</pre></div>
      `
    }
  ],
  review: ["Field يخزّن البيانات، Property تتحكم بالوصول إليها","Auto Property = اختصار لما ما تحتاج منطق إضافي","this.x يميّز بين Field والمعامل لما يكون لهم نفس الاسم"]
},

// ================= المحاضرة 6 =================
{
  num: 6, title: "المحاضرة السادسة", tags: ["نظري","عملي"],
  topics: [
    {
      title: "Partial Classes",
      html: `
        <p><strong>Partial Class</strong> تسمح تقسّم تعريف كلاس واحد على أكثر من ملف، والكمبايلر يجمعهم كأنهم كلاس واحد وقت الترجمة.</p>
        <div class="code-block"><div class="code-label">Part1.cs</div><pre><span class="kw">partial</span> <span class="kw">class</span> <span class="tp">Employee</span>
{
    <span class="kw">public</span> <span class="kw">string</span> Name;
}</pre></div>
        <div class="code-block"><div class="code-label">Part2.cs</div><pre><span class="kw">partial</span> <span class="kw">class</span> <span class="tp">Employee</span>
{
    <span class="kw">public</span> <span class="kw">void</span> <span class="mt">Print</span>() => <span class="tp">Console</span>.<span class="mt">WriteLine</span>(Name);
}</pre></div>
        <div class="box tip"><span class="ico">i</span><span class="txt">مفيدة بالمشاريع الكبيرة أو الكود المولَّد تلقائياً (auto-generated)، عشان تفصل الكود اليدوي عن التلقائي.</span></div>
      `
    },
    {
      title: "Static Fields",
      html: `
        <p><strong>Static Field</strong> تنتمي للكلاس نفسه مش لكل Object على حدة — كل الكائنات تشترك بنفس القيمة.</p>
        <div class="code-block"><div class="code-label">static-field.cs</div><pre><span class="kw">class</span> <span class="tp">Counter</span>
{
    <span class="kw">public</span> <span class="kw">static</span> <span class="kw">int</span> Count = <span class="nm">0</span>;

    <span class="kw">public</span> <span class="tp">Counter</span>()
    {
        Count++; <span class="c1">// يزيد مع كل Object جديد</span>
    }
}

<span class="kw">new</span> <span class="tp">Counter</span>(); <span class="kw">new</span> <span class="tp">Counter</span>();
<span class="tp">Console</span>.<span class="mt">WriteLine</span>(<span class="tp">Counter</span>.Count); <span class="c1">// 2</span></pre></div>
      `
    },
    {
      title: "Constructors (المنشئات)",
      html: `
        <p><strong>Constructor</strong> دالة خاصة تُستدعى تلقائياً عند إنشاء Object جديد، غالباً تُستخدم لتهيئة القيم الأولية.</p>
        <div class="code-block"><div class="code-label">constructor.cs</div><pre><span class="kw">class</span> <span class="tp">Book</span>
{
    <span class="kw">public</span> <span class="kw">string</span> Title;

    <span class="c1">// Constructor — نفس اسم الكلاس، بدون return type</span>
    <span class="kw">public</span> <span class="tp">Book</span>(<span class="kw">string</span> title)
    {
        Title = title;
    }
}

<span class="tp">Book</span> b = <span class="kw">new</span> <span class="tp">Book</span>(<span class="st">"Clean Code"</span>);</pre></div>
        <ul>
          <li><strong>Default Constructor</strong>: بدون معاملات، يولّده الكمبايلر تلقائياً إذا ما عرّفت أي Constructor</li>
          <li><strong>Parameterized Constructor</strong>: يقبل معاملات لتهيئة القيم</li>
        </ul>
      `
    },
    {
      title: "this Constructor Chaining",
      html: `
        <p>تقدر تستدعي Constructor من داخل Constructor آخر بنفس الكلاس باستخدام <span class="mono">: this(...)</span>، لتجنب تكرار الكود.</p>
        <div class="code-block"><div class="code-label">chaining.cs</div><pre><span class="kw">class</span> <span class="tp">Product</span>
{
    <span class="kw">public</span> <span class="kw">string</span> Name;
    <span class="kw">public</span> <span class="kw">double</span> Price;

    <span class="kw">public</span> <span class="tp">Product</span>(<span class="kw">string</span> name) : <span class="kw">this</span>(name, <span class="nm">0</span>)
    {
    }

    <span class="kw">public</span> <span class="tp">Product</span>(<span class="kw">string</span> name, <span class="kw">double</span> price)
    {
        Name = name;
        Price = price;
    }
}</pre></div>
        <div class="box warn"><span class="ico">!</span><span class="txt">دايماً الـ Constructor اللي فيه أكثر معاملات هو اللي ينفَّذ فعلياً أولاً بالترتيب المنطقي — الـ chaining بس يوجّه الاستدعاء.</span></div>
      `
    }
  ],
  review: ["Partial Class = تقسيم كلاس واحد على أكثر من ملف","Static Field مشتركة بين كل الكائنات، مش نسخة لكل Object","Constructor = دالة تشتغل تلقائياً عند new، بدون return type","this(...) تربط بين Constructors بنفس الكلاس"]
},

// ================= المحاضرة 7 =================
{
  num: 7, title: "المحاضرة السابعة", tags: ["نظري","عملي"],
  topics: [
    {
      title: "تهيئة الكائنات بالخصائص (Object Initializer)",
      html: `
        <p>طريقة مختصرة لتعيين قيم الخصائص مباشرة وقت إنشاء الكائن، بدون كتابة Constructor لكل حالة.</p>
        <div class="code-block"><div class="code-label">object-initializer.cs</div><pre><span class="kw">class</span> <span class="tp">Point</span>
{
    <span class="kw">public</span> <span class="kw">int</span> X { <span class="kw">get</span>; <span class="kw">set</span>; }
    <span class="kw">public</span> <span class="kw">int</span> Y { <span class="kw">get</span>; <span class="kw">set</span>; }
}

<span class="tp">Point</span> p = <span class="kw">new</span> <span class="tp">Point</span> { X = <span class="nm">5</span>, Y = <span class="nm">10</span> };</pre></div>
        <div class="box tip"><span class="ico">i</span><span class="txt">يشتغل فقط مع Properties عندها set (سواء عادي أو init)، ويستدعي أي Constructor فاضي بالخلفية أولاً.</span></div>
      `
    },
    {
      title: "return و break",
      html: `
        <table class="rule-table">
          <tr><th></th><th>return</th><th>break</th></tr>
          <tr><td>ينهي</td><td>الدالة كاملة</td><td>أقرب حلقة (loop) أو switch فقط</td></tr>
          <tr><td>يرجّع قيمة</td><td>نعم (إذا الدالة مو void)</td><td>لا</td></tr>
        </table>
        <div class="code-block"><div class="code-label">return-break.cs</div><pre><span class="kw">for</span> (<span class="kw">int</span> i = <span class="nm">0</span>; i < <span class="nm">10</span>; i++)
{
    <span class="kw">if</span> (i == <span class="nm">5</span>)
        <span class="kw">break</span>; <span class="c1">// يوقف الحلقة فقط</span>
    <span class="tp">Console</span>.<span class="mt">WriteLine</span>(i);
}</pre></div>
      `
    },
    {
      title: "معدلات الوصول التفصيلية (Access Modifiers)",
      html: `
        <table class="rule-table">
          <tr><th>Modifier</th><th>المدى</th></tr>
          <tr><td>public</td><td>وصول كامل من أي مكان</td></tr>
          <tr><td>private</td><td>داخل نفس الكلاس فقط (الافتراضي للـ Fields)</td></tr>
          <tr><td>protected</td><td>الكلاس + الكلاسات الوارثة منه</td></tr>
          <tr><td>internal</td><td>داخل نفس المشروع/الـ Assembly</td></tr>
          <tr><td>protected internal</td><td>نفس المشروع أو أي كلاس وارث حتى بمشروع آخر</td></tr>
          <tr><td>private protected</td><td>نفس الكلاس أو كلاس وارث بنفس المشروع فقط</td></tr>
        </table>
        <div class="box tip"><span class="ico">i</span><span class="txt">القاعدة الذهبية: خلّي الـ Fields <strong>private</strong> دائماً، واكشف الوصول عن طريق <strong>public Properties</strong> — هذا جوهر Encapsulation.</span></div>
      `
    }
  ],
  review: ["Object Initializer = { Prop = value } اختصار بدون Constructor مخصص","break يوقف الحلقة، return يوقف الدالة كلها","private + public Property = Encapsulation صحيحة"]
},

// ================= المحاضرة 8 =================
{
  num: 8, title: "المحاضرة الثامنة", tags: ["نظري","عملي"],
  topics: [
    {
      title: "السلاسل النصية (Strings)",
      html: `
        <p><strong>string</strong> بـ #C هو <strong>Immutable</strong> — أي عملية تعديل على string تنشئ نسخة جديدة كاملة بالذاكرة، ما تعدّل الأصل.</p>
        <div class="code-block"><div class="code-label">strings.cs</div><pre><span class="kw">string</span> s = <span class="st">"Hello"</span>;
s = s + <span class="st">" World"</span>; <span class="c1">// أنشأ string جديد بالكامل</span></pre></div>
        <div class="box warn"><span class="ico">!</span><span class="txt">لو عندك تعديلات كثيرة على نص بحلقة، استخدم <strong>StringBuilder</strong> بدل الجمع المباشر (+) عشان الأداء.</span></div>
      `
    },
    {
      title: "IndexOf, Substring, Split",
      html: `
        <div class="code-block"><div class="code-label">string-methods-1.cs</div><pre><span class="kw">string</span> text = <span class="st">"Hello World"</span>;

<span class="kw">int</span> pos = text.<span class="mt">IndexOf</span>(<span class="st">"World"</span>);     <span class="c1">// 6</span>
<span class="kw">string</span> part = text.<span class="mt">Substring</span>(<span class="nm">0</span>, <span class="nm">5</span>);   <span class="c1">// "Hello"</span>
<span class="kw">string</span>[] words = text.<span class="mt">Split</span>(<span class="st">' '</span>);      <span class="c1">// ["Hello", "World"]</span></pre></div>
        <table class="rule-table">
          <tr><th>الدالة</th><th>الوظيفة</th></tr>
          <tr><td>IndexOf(x)</td><td>موقع أول ظهور لـ x، أو -1 لو ما وجد</td></tr>
          <tr><td>Substring(start, len)</td><td>يقتطع جزء من النص</td></tr>
          <tr><td>Split(char)</td><td>يقسّم النص لمصفوفة حسب فاصل معين</td></tr>
        </table>
      `
    },
    {
      title: "ToLower, ToUpper, Trim",
      html: `
        <div class="code-block"><div class="code-label">string-methods-2.cs</div><pre><span class="kw">string</span> s = <span class="st">"  Hello  "</span>;

s.<span class="mt">ToLower</span>();   <span class="c1">// "  hello  "</span>
s.<span class="mt">ToUpper</span>();   <span class="c1">// "  HELLO  "</span>
s.<span class="mt">Trim</span>();      <span class="c1">// "Hello" (يشيل الفراغات من الطرفين فقط)</span></pre></div>
      `
    },
    {
      title: "StartsWith, Replace, Remove",
      html: `
        <div class="code-block"><div class="code-label">string-methods-3.cs</div><pre><span class="kw">string</span> s = <span class="st">"Hello World"</span>;

s.<span class="mt">StartsWith</span>(<span class="st">"Hello"</span>);      <span class="c1">// true</span>
s.<span class="mt">Replace</span>(<span class="st">"World"</span>, <span class="st">"C#"</span>);  <span class="c1">// "Hello C#"</span>
s.<span class="mt">Remove</span>(<span class="nm">5</span>);                <span class="c1">// "Hello" (يحذف من index 5 للنهاية)</span></pre></div>
      `
    },
    {
      title: "Compare, Length",
      html: `
        <div class="code-block"><div class="code-label">string-methods-4.cs</div><pre><span class="kw">string</span> a = <span class="st">"apple"</span>;
<span class="kw">string</span> b = <span class="st">"banana"</span>;

<span class="kw">int</span> result = <span class="kw">string</span>.<span class="mt">Compare</span>(a, b); <span class="c1">// قيمة سالبة لأن a < b أبجدياً</span>
<span class="kw">int</span> len = a.Length;              <span class="c1">// 5</span></pre></div>
        <div class="box tip"><span class="ico">i</span><span class="txt">Compare يرجّع: <strong>سالب</strong> لو الأول أصغر، <strong>صفر</strong> لو متساويين، <strong>موجب</strong> لو الأول أكبر.</span></div>
      `
    }
  ],
  review: ["string غير قابل للتعديل (Immutable) — كل عملية تنشئ نسخة جديدة","Substring(start, length) لاقتطاع جزء من النص","Trim يشيل الفراغات من الأطراف فقط، مو من النص كامل"]
},

// ================= المحاضرة 9 =================
{
  num: 9, title: "المحاضرة التاسعة", tags: ["نظري","عملي"],
  topics: [
    {
      title: "FileStream",
      html: `
        <p><strong>FileStream</strong> يمثّل تدفق بيانات خام (raw bytes) للتعامل المباشر مع الملفات — قراءة أو كتابة على مستوى البايتات.</p>
        <div class="code-block"><div class="code-label">filestream.cs</div><pre><span class="kw">using</span> (<span class="tp">FileStream</span> fs = <span class="kw">new</span> <span class="tp">FileStream</span>(<span class="st">"data.txt"</span>, <span class="tp">FileMode</span>.Open, <span class="tp">FileAccess</span>.Read))
{
    <span class="c1">// قراءة/كتابة بايتات مباشرة</span>
}</pre></div>
      `
    },
    {
      title: "FileAccess و FileMode",
      html: `
        <table class="rule-table">
          <tr><th>FileMode</th><th>الوظيفة</th></tr>
          <tr><td>Create</td><td>ينشئ ملف جديد، يستبدل الموجود لو فيه</td></tr>
          <tr><td>Open</td><td>يفتح ملف موجود، خطأ لو مو موجود</td></tr>
          <tr><td>OpenOrCreate</td><td>يفتحه لو موجود، أو ينشئه لو مو موجود</td></tr>
          <tr><td>Append</td><td>يفتح ويضيف بالنهاية بدون حذف المحتوى</td></tr>
        </table>
        <table class="rule-table">
          <tr><th>FileAccess</th><th>الوظيفة</th></tr>
          <tr><td>Read</td><td>قراءة فقط</td></tr>
          <tr><td>Write</td><td>كتابة فقط</td></tr>
          <tr><td>ReadWrite</td><td>قراءة وكتابة معاً</td></tr>
        </table>
      `
    },
    {
      title: "القراءة والكتابة بالبايتات",
      html: `
        <div class="code-block"><div class="code-label">bytes-io.cs</div><pre><span class="kw">byte</span>[] data = <span class="tp">Encoding</span>.UTF8.<span class="mt">GetBytes</span>(<span class="st">"Hello"</span>);

<span class="kw">using</span> (<span class="tp">FileStream</span> fs = <span class="kw">new</span> <span class="tp">FileStream</span>(<span class="st">"file.bin"</span>, <span class="tp">FileMode</span>.Create))
{
    fs.<span class="mt">Write</span>(data, <span class="nm">0</span>, data.Length);
}</pre></div>
      `
    },
    {
      title: "StreamReader و StreamWriter",
      html: `
        <p>هذول أسهل وأشيع من FileStream للتعامل مع <strong>نصوص</strong> (بدل بايتات خام).</p>
        <div class="code-block"><div class="code-label">stream-writer-reader.cs</div><pre><span class="c1">// كتابة</span>
<span class="kw">using</span> (<span class="tp">StreamWriter</span> writer = <span class="kw">new</span> <span class="tp">StreamWriter</span>(<span class="st">"notes.txt"</span>))
{
    writer.<span class="mt">WriteLine</span>(<span class="st">"Hello File"</span>);
}

<span class="c1">// قراءة</span>
<span class="kw">using</span> (<span class="tp">StreamReader</span> reader = <span class="kw">new</span> <span class="tp">StreamReader</span>(<span class="st">"notes.txt"</span>))
{
    <span class="kw">string</span> line = reader.<span class="mt">ReadLine</span>();
    <span class="tp">Console</span>.<span class="mt">WriteLine</span>(line);
}</pre></div>
      `
    }
  ],
  review: ["FileStream = بايتات خام، StreamReader/Writer = نصوص","FileMode يحدد كيف يُفتح الملف، FileAccess يحدد صلاحية القراءة/الكتابة","استخدم using دايماً مع أي Stream لضمان إغلاقه صح"]
},

// ================= المحاضرة 10 =================
{
  num: 10, title: "المحاضرة العاشرة", tags: ["نظري"],
  topics: [
    {
      title: "مفهوم Stream العام",
      html: `
        <p><strong>Stream</strong> هو تجريد (Abstraction) يمثّل تدفق بيانات متسلسل — ممكن يكون من ملف، شبكة، ذاكرة، أو أي مصدر آخر. كل أنواع الـ I/O بـ #C مبنية فوق الـ Stream.</p>
        <div class="box tip"><span class="ico">i</span><span class="txt">فكّر بالـ Stream كـ "أنبوب" بيانات تقدر تقرأ منه أو تكتب فيه، بدون ما تهتم بمصدر البيانات الحقيقي.</span></div>
      `
    },
    {
      title: "StreamWriter بالتفصيل",
      html: `
        <div class="code-block"><div class="code-label">streamwriter-detail.cs</div><pre><span class="kw">using</span> (<span class="tp">StreamWriter</span> sw = <span class="kw">new</span> <span class="tp">StreamWriter</span>(<span class="st">"log.txt"</span>, <span class="kw">append</span>: <span class="kw">true</span>))
{
    sw.<span class="mt">WriteLine</span>(<span class="st">"سطر جديد"</span>);
    sw.<span class="mt">Write</span>(<span class="st">"بدون سطر جديد"</span>);
    sw.<span class="mt">Flush</span>(); <span class="c1">// يجبر الكتابة الفعلية للملف فوراً</span>
}</pre></div>
        <table class="rule-table">
          <tr><th>الدالة</th><th>الوظيفة</th></tr>
          <tr><td>WriteLine()</td><td>يكتب نص + سطر جديد</td></tr>
          <tr><td>Write()</td><td>يكتب نص بدون سطر جديد</td></tr>
          <tr><td>Flush()</td><td>يفرغ الـ buffer فوراً للملف</td></tr>
          <tr><td>Close() / Dispose()</td><td>يغلق الملف ويحرر الموارد</td></tr>
        </table>
      `
    },
    {
      title: "StreamReader بالتفصيل",
      html: `
        <div class="code-block"><div class="code-label">streamreader-detail.cs</div><pre><span class="kw">using</span> (<span class="tp">StreamReader</span> sr = <span class="kw">new</span> <span class="tp">StreamReader</span>(<span class="st">"log.txt"</span>))
{
    <span class="kw">string</span> line;
    <span class="kw">while</span> ((line = sr.<span class="mt">ReadLine</span>()) != <span class="kw">null</span>)
    {
        <span class="tp">Console</span>.<span class="mt">WriteLine</span>(line);
    }

    <span class="c1">// أو قراءة كل الملف دفعة وحدة</span>
    <span class="kw">string</span> all = sr.<span class="mt">ReadToEnd</span>();
}</pre></div>
        <table class="rule-table">
          <tr><th>الدالة</th><th>الوظيفة</th></tr>
          <tr><td>ReadLine()</td><td>يقرأ سطر واحد، يرجّع null بنهاية الملف</td></tr>
          <tr><td>ReadToEnd()</td><td>يقرأ كل محتوى الملف كنص واحد</td></tr>
          <tr><td>Peek()</td><td>يتحقق إذا فيه بيانات متبقية بدون ما يتقدم بالقراءة</td></tr>
        </table>
      `
    },
    {
      title: "using statement",
      html: `
        <p><strong>using</strong> يضمن إغلاق الـ Stream وتحرير موارده تلقائياً بعد الانتهاء، حتى لو صار Exception بالمنتصف — يعادل try/finally مع استدعاء Dispose().</p>
        <div class="code-block"><div class="code-label">using-statement.cs</div><pre><span class="c1">// الطريقة القديمة — عرضة لتسريب الموارد لو صار خطأ</span>
<span class="tp">StreamWriter</span> sw = <span class="kw">new</span> <span class="tp">StreamWriter</span>(<span class="st">"file.txt"</span>);
sw.<span class="mt">WriteLine</span>(<span class="st">"data"</span>);
sw.<span class="mt">Close</span>(); <span class="c1">// لو صار Exception فوق، هذا السطر ما ينفَّذ!</span>

<span class="c1">// الطريقة الصحيحة — using يضمن الإغلاق دائماً</span>
<span class="kw">using</span> (<span class="tp">StreamWriter</span> sw2 = <span class="kw">new</span> <span class="tp">StreamWriter</span>(<span class="st">"file.txt"</span>))
{
    sw2.<span class="mt">WriteLine</span>(<span class="st">"data"</span>);
} <span class="c1">// Dispose() يُستدعى تلقائياً هنا</span></pre></div>
        <div class="box warn"><span class="ico">!</span><span class="txt">أي كلاس يستخدم موارد خارجية (ملفات، اتصالات شبكة) وبنفذ <strong>IDisposable</strong> لازم يُستخدم مع using — قاعدة مهمة جداً بالامتحان.</span></div>
      `
    }
  ],
  review: ["Stream = تجريد عام لأي تدفق بيانات","StreamWriter.Flush() يفرغ الـ buffer فوراً، Close/Dispose يغلق المورد","using = try/finally تلقائي لضمان Dispose() حتى مع الأخطاء"]
}
];
