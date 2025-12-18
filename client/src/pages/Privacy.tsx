import { useLanguage } from "@/lib/i18n";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Privacy() {
  const { t, language } = useLanguage();

  const privacyContentEn = `
## 1. Information We Collect
We collect information you provide directly to us, including:
- Name and contact information
- Email address and phone number
- Booking preferences and special requests
- Payment information

## 2. How We Use Your Information
We use the information we collect to:
- Process and manage your reservations
- Send booking confirmations and updates
- Respond to your inquiries and requests
- Improve our services and website

## 3. Information Sharing
We do not sell, trade, or rent your personal information to third parties. We may share information with:
- Service providers who assist in our operations
- Legal authorities when required by law

## 4. Data Security
We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.

## 5. Cookies
Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings.

## 6. Your Rights
You have the right to:
- Access your personal information
- Request correction of inaccurate data
- Request deletion of your data
- Opt-out of marketing communications

## 7. Data Retention
We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.

## 8. Changes to This Policy
We may update this privacy policy from time to time. Changes will be posted on this page with an updated effective date.

## 9. Contact Us
If you have questions about this privacy policy, please contact us through the Contact page.
  `;

  const privacyContentAr = `
## 1. المعلومات التي نجمعها
نجمع المعلومات التي تقدمها لنا مباشرة، بما في ذلك:
- الاسم ومعلومات الاتصال
- عنوان البريد الإلكتروني ورقم الهاتف
- تفضيلات الحجز والطلبات الخاصة
- معلومات الدفع

## 2. كيف نستخدم معلوماتك
نستخدم المعلومات التي نجمعها من أجل:
- معالجة وإدارة حجوزاتك
- إرسال تأكيدات الحجز والتحديثات
- الرد على استفساراتك وطلباتك
- تحسين خدماتنا وموقعنا الإلكتروني

## 3. مشاركة المعلومات
نحن لا نبيع أو نتاجر أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك المعلومات مع:
- مقدمي الخدمات الذين يساعدون في عملياتنا
- السلطات القانونية عند الطلب بموجب القانون

## 4. أمن البيانات
نطبق تدابير أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التغيير أو الإفصاح أو التدمير.

## 5. ملفات تعريف الارتباط
قد يستخدم موقعنا ملفات تعريف الارتباط لتحسين تجربة التصفح. يمكنك اختيار تعطيل ملفات تعريف الارتباط من خلال إعدادات المتصفح.

## 6. حقوقك
لديك الحق في:
- الوصول إلى معلوماتك الشخصية
- طلب تصحيح البيانات غير الدقيقة
- طلب حذف بياناتك
- إلغاء الاشتراك في الاتصالات التسويقية

## 7. الاحتفاظ بالبيانات
نحتفظ بمعلوماتك الشخصية طالما كان ذلك ضرورياً لتحقيق الأغراض المبينة في هذه السياسة، ما لم يكن القانون يتطلب فترة احتفاظ أطول.

## 8. تغييرات على هذه السياسة
قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سيتم نشر التغييرات على هذه الصفحة مع تاريخ سريان محدث.

## 9. اتصل بنا
إذا كانت لديك أسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بنا من خلال صفحة الاتصال.
  `;

  return (
    <Layout>
      <section className="py-16 bg-background min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-3xl" data-testid="text-privacy-title">
                  {t.privacy.title}
                </CardTitle>
                <p className="text-muted-foreground">
                  {t.privacy.lastUpdated}: {language === "ar" ? "ديسمبر 2024" : "December 2024"}
                </p>
              </CardHeader>
              <CardContent className="prose prose-sm md:prose dark:prose-invert max-w-none">
                <div 
                  className="whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ 
                    __html: (language === "ar" ? privacyContentAr : privacyContentEn)
                      .replace(/## /g, '<h2 class="text-xl font-semibold mt-8 mb-4">')
                      .replace(/\n\n/g, '</h2><p class="mb-4">')
                      .replace(/- /g, '<br/>• ')
                  }} 
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
