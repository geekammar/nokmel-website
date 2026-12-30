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
  path: '/data-deletion',
  emailSubject: 'Data deletion request — Nokmel',
  ar: {
    title: 'حذف البيانات',
    intro: 'كيفية طلب حذف بياناتك المرتبطة بموقع نكمّل أو أحد متاجره.',
    sections: [
      { heading: '1. حدّد البيانات المعنية', body: 'اذكر إن كان الطلب يخص الموقع الرسمي، حساب التاجر، أو محادثة مع متجر. إذا كنت مشتريًا، اذكر اسم المتجر وقناة المحادثة ومرجع الطلب إن توفر. يمكنك طلب حذف البيانات المرتبطة بحساب أو محادثة عبر Facebook Messenger عند إتاحة هذا التكامل.' },
      { heading: '2. أرسل طلبك', body: 'استخدم بريد التواصل الرسمي أدناه عند توفره. أرسل فقط المعلومات اللازمة لتحديد طلبك. لا ترسل كلمة مرور أو رمز تحقق أو رمز وصول أو بيانات بطاقة دفع أو صور وثائق حساسة في رسالتك الأولى.' },
      { heading: '3. التحقق والمتابعة', body: 'تخضع الطلبات للتحقق من الهوية والصلاحية ونطاق البيانات. لا يبدأ حذف تلقائي بمجرد فتح هذه الصفحة أو إرسال بريد. قد يلزم الاحتفاظ بسجلات بسبب التزامات قانونية أو نزاع أو حاجة أمنية؛ تُراجع تلك الحالات قبل اتخاذ الإجراء. إزالة اتصال Facebook أو إلغاء صلاحية التطبيق وحده لا يؤكد حذف البيانات المخزنة لدى نكمّل أو التاجر.' },
    ],
  },
  en: {
    title: 'Data deletion',
    intro: 'How to request deletion of data associated with Nokmel or a store using Nokmel.',
    sections: [
      { heading: '1. Identify the relevant data', body: 'Specify whether your request concerns the website, a merchant account, or a store conversation. If you are a buyer, include the store name, messaging channel and order reference if available. Requests may also concern data associated with a Facebook Messenger account or conversation once this integration is available.' },
      { heading: '2. Send your request', body: 'Use the official contact email below when available. Include only information necessary to locate your request. Do not send passwords, verification codes, access tokens, card details or sensitive identity documents in the initial message.' },
      { heading: '3. Verification and follow-up', body: 'Requests are subject to identity, authorization and scope verification. Visiting this page or sending an email does not automatically delete data. Records may need to be retained for legal obligations, disputes or security reasons; such cases must be reviewed before action. Disconnecting Facebook or revoking app access alone does not confirm deletion of records held by Nokmel or a merchant.' },
    ],
  },
};

export const securityContent: TrustContent = {
  path: '/security',
  emailSubject: 'Security report — Nokmel',
  ar: {
    title: 'الأمان والثقة',
    intro: 'مبادئ استخدام الخدمة بشكل آمن وطريقة الإبلاغ عن مشكلة أمنية.',
    sections: [
      { heading: 'حماية الحساب والمتجر', body: 'لا تشارك كلمات المرور أو رموز التحقق أو مفاتيح البوت والصفحات. اربط فقط القنوات التي تملك صلاحية إدارتها. يجب أن تظل بيانات كل متجر محصورة في الأشخاص المصرح لهم.' },
      { heading: 'ربط القنوات الخارجية', body: 'هدف نكمّل هو استخدام وسائل الربط الرسمية مع أقل الصلاحيات اللازمة والتحقق من الأحداث الواردة. تكامل Messenger قيد الدراسة والاختبار، ولا يُعد معلنًا كتكامل متاح أو معتمد من Meta حتى اجتياز المتطلبات اللازمة.' },
      { heading: 'الإبلاغ عن مشكلة أمنية', body: 'يمكنك إرسال وصف مختصر للمشكلة وطريقة إعادة ظهورها عبر بريد التواصل الرسمي. استخدم أدلة مُنقّحة لا تحتوي على أسرار أو معلومات شخصية. لا تحاول الوصول إلى حسابات أو متاجر أو بيانات الآخرين.' },
    ],
  },
  en: {
    title: 'Security & trust',
    intro: 'Principles for using Nokmel safely and guidance on reporting a security concern.',
    sections: [
      { heading: 'Account and store protection', body: 'Do not share passwords, verification codes or bot and page credentials. Connect only channels that you are authorized to manage. Store information must remain restricted to authorized people.' },
      { heading: 'External channel connections', body: 'Nokmel aims to use official integrations, least necessary permissions and verification of incoming events. Messenger integration is under evaluation and testing; it is not represented as available or approved by Meta until the applicable requirements have been met.' },
      { heading: 'Reporting a security concern', body: 'Send a short description and reproduction steps to the official contact email. Use redacted evidence without credentials or personal information. Do not attempt to access other people’s accounts, stores or data.' },
    ],
  },
};
