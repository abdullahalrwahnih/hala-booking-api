import { useLanguage } from "@/lib/i18n";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Terms() {
  const { t, language } = useLanguage();

  const termsContentEn = `
## 1. Acceptance of Terms
By accessing and using our hotel services and website, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.

## 2. Reservation and Booking
- All reservations are subject to availability
- A valid payment certificate must be uploaded at the time of booking
- Reservations must be made at least 2 hours in advance
- The booking is confirmed only after admin approval

## 3. Booking Types
**Daily Booking**: Available from 11:00 AM to 9:00 PM
**Night Reservation**: From 10:00 PM to 9:00 AM the next day
**Full Day**: From 11:00 AM to 9:00 AM the next day

## 4. Payment Terms
- Full payment is required to confirm your reservation
- Payment must be made via bank transfer
- Payment proof must be uploaded during the booking process

## 5. Cancellation Policy
- Cancellations made 24 hours before the reservation date are eligible for a full refund
- Cancellations made less than 24 hours before are subject to a 50% charge
- No-shows will be charged the full amount

## 6. Guest Conduct
- Guests must respect the property and other visitors
- No smoking in designated non-smoking areas
- No loud music or disturbance after 10:00 PM
- Management reserves the right to refuse service

## 7. Liability
- The hotel is not responsible for personal belongings
- Guests are responsible for any damages caused during their stay
- The hotel reserves the right to charge for damages

## 8. Privacy
Your personal information is protected according to our Privacy Policy. We do not share your information with third parties without consent.

## 9. Changes to Terms
We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated date.

## 10. Contact
For questions about these terms, please contact us through the Contact page.
  `;

  const termsContentAr = `
## 1. قبول الشروط
باستخدام خدماتنا الفندقية وموقعنا الإلكتروني، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.

## 2. الحجز والحجوزات
- جميع الحجوزات تخضع للتوفر
- يجب تحميل شهادة دفع صالحة وقت الحجز
- يجب إجراء الحجوزات قبل ساعتين على الأقل
- يتم تأكيد الحجز فقط بعد موافقة الإدارة

## 3. أنواع الحجوزات
**الحجز اليومي**: متاح من الساعة 11:00 صباحاً حتى 9:00 مساءً
**الحجز الليلي**: من الساعة 10:00 مساءً حتى 9:00 صباحاً في اليوم التالي
**اليوم الكامل**: من الساعة 11:00 صباحاً حتى 9:00 صباحاً في اليوم التالي

## 4. شروط الدفع
- الدفع الكامل مطلوب لتأكيد الحجز
- يجب الدفع عن طريق التحويل البنكي
- يجب تحميل إثبات الدفع أثناء عملية الحجز

## 5. سياسة الإلغاء
- الإلغاء قبل 24 ساعة من موعد الحجز مؤهل لاسترداد كامل المبلغ
- الإلغاء قبل أقل من 24 ساعة يخضع لخصم 50%
- عدم الحضور سيتم تحصيل المبلغ كاملاً

## 6. سلوك الضيوف
- يجب على الضيوف احترام العقار والزوار الآخرين
- ممنوع التدخين في المناطق المخصصة لغير المدخنين
- ممنوع الموسيقى الصاخبة أو الإزعاج بعد الساعة 10:00 مساءً
- تحتفظ الإدارة بحق رفض الخدمة

## 7. المسؤولية
- الفندق غير مسؤول عن الممتلكات الشخصية
- الضيوف مسؤولون عن أي أضرار تحدث أثناء إقامتهم
- يحتفظ الفندق بحق فرض رسوم على الأضرار

## 8. الخصوصية
معلوماتك الشخصية محمية وفقاً لسياسة الخصوصية الخاصة بنا. نحن لا نشارك معلوماتك مع أطراف ثالثة بدون موافقة.

## 9. تغييرات على الشروط
نحتفظ بحق تعديل هذه الشروط في أي وقت. سيتم نشر التغييرات على هذه الصفحة مع تاريخ محدث.

## 10. الاتصال
للأسئلة حول هذه الشروط، يرجى الاتصال بنا من خلال صفحة الاتصال.
  `;

  return (
    <Layout>
      <section className="py-16 bg-background min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="font-serif text-3xl" data-testid="text-terms-title">
                  {t.terms.title}
                </CardTitle>
                <p className="text-muted-foreground">
                  {t.terms.lastUpdated}: {language === "ar" ? "ديسمبر 2024" : "December 2024"}
                </p>
              </CardHeader>
              <CardContent className="prose prose-sm md:prose dark:prose-invert max-w-none">
                <div 
                  className="whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ 
                    __html: (language === "ar" ? termsContentAr : termsContentEn)
                      .replace(/## /g, '<h2 class="text-xl font-semibold mt-8 mb-4">')
                      .replace(/\n\n/g, '</h2><p class="mb-4">')
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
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
