export type TrustLanguageContent = {
  title: string;
  intro: string;
  sections: readonly { heading: string; body: string }[];
};

export type TrustContent = {
  path: '/data-deletion' | '/security';
  ar: TrustLanguageContent;
  en: TrustLanguageContent;
  emailSubject: string;
};

export const deletionContent: TrustContent = {
  "path": "/data-deletion",
  "emailSubject": "Data deletion request — Nokmel",
  "ar": {
    "title": "حذف البيانات",
    "intro": "يمكنك طلب حذف بياناتك الشخصية المرتبطة بموقع نكمّل أو حسابك أو أحد متاجر المحادثة.",
    "sections": [
      {
        "heading": "1. أرسل طلب حذف البيانات",
        "body": "راسل البريد الرسمي الموضح أدناه بعنوان «طلب حذف البيانات». اذكر هل الطلب متعلق بالموقع أو حساب التاجر أو محادثة مع متجر، واسم المتجر والقناة ومعرّف الطلب أو الحساب إن توفر، وحدد البيانات المراد حذفها. لا ترسل كلمات مرور أو رموز تحقق أو مفاتيح ربط أو بيانات بطاقة أو وثائق هوية حساسة في الرسالة الأولى."
      },
      {
        "heading": "2. التحقق ومعالجة الطلب",
        "body": "نتحقق من هويتك وصلاحيتك بأقل قدر من المعلومات، ونراجع نطاق الطلب ونرد وفق المدد القانونية المطبقة. إذا كانت البيانات تحت مسؤولية تاجر، نساعده في معالجة الطلب أو نحيلك إليه بحسب الحالة. عند ثبوت الحق في الحذف نحذف البيانات المشمولة أو نزيل هويتها وفق الإجراءات المعمول بها، ونوضح لك أي بيانات يلزم الاحتفاظ بها بسبب التزام قانوني أو نزاع أو أمان. قد تبقى نسخ احتياطية مقيدة حتى انتهاء دورة الاحتفاظ."
      },
      {
        "heading": "3. بيانات القنوات الخارجية ومتابعة الطلب",
        "body": "إذا استخدمت Telegram أو Facebook Messenger عند إتاحته، يمكنك تحديد القناة والحساب أو الصفحة والمتجر في الطلب لحذف البيانات التي تحتفظ بها نكمّل. يمكنك أيضًا إلغاء تفويض التكامل عبر إعدادات القناة المتاحة لك. إلغاء التفويض لا يحذف تلقائيًا جميع البيانات المخزنة؛ وإرسال الطلب ليس حذفًا فوريًا. نتابع نتيجة الطلب عبر البريد، أما البيانات التي تحتفظ بها القناة أو التاجر بصورة مستقلة فتخضع لإجراءاتهم الخاصة."
      }
    ]
  },
  "en": {
    "title": "Data deletion",
    "intro": "You may request deletion of personal data associated with the Nokmel website, your account or a conversational store.",
    "sections": [
      {
        "heading": "1. Submit a deletion request",
        "body": "Email the official address below with the subject “Data deletion request”. Identify whether your request concerns the website, merchant account or a store conversation, and provide the store name, channel and order or account reference if available. Specify the data to delete. Do not include passwords, verification codes, integration secrets, card details or sensitive identity documents in the initial message."
      },
      {
        "heading": "2. Verification and processing",
        "body": "We verify your identity and authorization with minimal information, review the scope and respond within applicable statutory deadlines. For data controlled by a merchant, we assist them in handling the request or refer you to them as appropriate. When the right to deletion applies, we delete or de-identify the relevant data under applicable procedures and explain any necessary retention for legal obligations, disputes or security. Restricted backups may remain until their retention cycle expires."
      },
      {
        "heading": "3. External channel data and follow-up",
        "body": "If you use Telegram or Facebook Messenger when available, identify the channel, account or page and store in your request to remove data held by Nokmel. You can also revoke integration authorization in the channel settings available to you. Revocation does not automatically delete all stored data; submitting a request is not immediate deletion. We follow up by email. Data retained independently by a channel or merchant is subject to their own procedures."
      }
    ]
  }
};

export const securityContent: TrustContent = {
  "path": "/security",
  "emailSubject": "Security report — Nokmel",
  "ar": {
    "title": "الأمان والثقة",
    "intro": "تلتزم نكمّل بمبادئ حماية البيانات وتقليل الصلاحيات والتعامل المسؤول مع البلاغات الأمنية.",
    "sections": [
      {
        "heading": "حماية الحسابات والبيانات",
        "body": "نعمل على تقييد الوصول وفق الصلاحيات وفصل بيانات المتاجر وحماية بيانات الاعتماد وتقليل البيانات اللازمة للتشغيل. تُدار إجراءات الأمان وفق مخاطر الخدمة، ولا يعني ذلك ضمان خلوها من المخاطر. احمِ حسابك ووسائل استرداده، ولا تشارك كلمات المرور أو رموز التحقق أو مفاتيح البوت والصفحات. أبلغنا فور الاشتباه في وصول غير مصرح به."
      },
      {
        "heading": "أمان ربط القنوات",
        "body": "نعتمد مبدأ الربط عبر الآليات الرسمية وأقل صلاحية لازمة والتحقق من مصادر الأحداث. لا تربط إلا القنوات التي تملك حق إدارتها. يمكن إلغاء التفويض عند عدم الحاجة. تكامل Messenger ليس معلنًا كخدمة متاحة أو معتمدة من Meta قبل استيفاء متطلباتها؛ وسيلتزم في مرحلته الأولى بالرد على تفاعلات المستخدم ضمن نافذة الرسائل المسموح بها. تنطبق سياسات القنوات المستقلة على استخدامها."
      },
      {
        "heading": "الإبلاغ المسؤول والاستجابة",
        "body": "أرسل إلى البريد الرسمي أدناه وصفًا للمشكلة والجزء المتأثر وخطوات إعادة ظهورها إن أمكن، مع أدلة منقحة من الأسرار والبيانات الشخصية. لا تختبر حسابات الآخرين ولا تستخرج بياناتهم أو تعطل الخدمة. نراجع البلاغات ونتخذ خطوات الاستجابة المناسبة، ونخطر الأطراف والجهات المختصة عند وجوب ذلك قانونًا. لا ندعي حصولنا على شهادة أمنية أو تدقيق مستقل غير موثق."
      }
    ]
  },
  "en": {
    "title": "Security & trust",
    "intro": "Nokmel is committed to data protection principles, limited permissions and responsible handling of security reports.",
    "sections": [
      {
        "heading": "Account and data protection",
        "body": "We work to restrict access according to permissions, isolate store data, protect credentials and minimize data needed for operation. Security measures are managed according to service risks; this does not guarantee a risk-free service. Protect your account and recovery methods. Never share passwords, verification codes, bot or page secrets. Report suspected unauthorized access promptly."
      },
      {
        "heading": "Secure channel connections",
        "body": "Our principles are official connection mechanisms, least necessary permissions and verification of event sources. Connect only channels you are authorized to manage and revoke authorization when no longer needed. Messenger is not represented as an available or Meta-approved integration before applicable requirements are met. Its initial scope will be responses to user interactions within the permitted messaging window. External channel policies apply independently."
      },
      {
        "heading": "Responsible reporting and response",
        "body": "Email the official address below with a description, affected component and reproduction steps where possible. Redact credentials and personal information. Do not test other people’s accounts, extract their data or disrupt service. We review reports and take appropriate response measures, notifying affected parties and competent authorities where legally required. We do not claim undocumented security certification or independent audits."
      }
    ]
  }
};
