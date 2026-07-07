import React from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, CheckCircle, Video, ShieldAlert, Scale, HelpCircle, AlertCircle, ArrowLeft, Clock } from 'lucide-react';

interface TermsOfServiceProps {
  onBackToHome: () => void;
}

export default function TermsOfService({ onBackToHome }: TermsOfServiceProps) {
  const { t, i18n } = useTranslation();

  // Localized terms fallback dictionary
  const content = {
    en: {
      title: 'Terms of Service',
      subtitle: 'Please review our service agreement. By using FBReels Hub, you agree to these fair-use conditions.',
      lastUpdated: 'Last Updated: July 2026',
      acceptTitle: '1. Acceptance of Terms',
      acceptDesc: 'By accessing or using FBReels Hub, you explicitly acknowledge and agree to be bound by these Terms of Service. If you do not consent to any part of these rules, you are strictly prohibited from accessing our media downloader service.',
      descTitle: '2. Description of Service',
      descDesc: 'FBReels Hub is an advanced full-stack utility that allows users to parse and locate direct stream links for publicly available Facebook videos and reels. This service is designed strictly for personal, non-commercial, and offline-archiving use. You may only process media files for which you have explicit legal permissions or the owner\'s consent.',
      limitTitle: '3. Fair Use & Rate Limitations',
      limitDesc: 'To ensure equal access and protect our servers from denial-of-service abuse, we enforce the following fair-use thresholds:',
      limitBullet1: 'The service is restricted to a maximum of 10 completed downloads per IP address per 24-hour cycle.',
      limitBullet2: 'Any automated crawling, automated scraping, bot scripting, or reverse-engineering of our server APIs is strictly prohibited.',
      limitBullet3: 'Attempts to bypass these restrictions using VPN pools, proxies, or rotating headers are grounds for permanent IP blacklisting.',
      ipTitle: '4. Intellectual Property Rights',
      ipDesc: 'FBReels Hub does not claim ownership or control over any media files processed through our downloader. All trademarks, copy rights, and distribution licenses belong exclusively to Facebook, Meta Platforms, and the respective original creator. Users are entirely responsible for ensuring their usage respects intellectual property laws and meta platform guidelines.',
      warrantyTitle: '5. Disclaimer of Warranties',
      warrantyDesc: 'FBReels Hub is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, whether express or implied. We do not guarantee that the service will be continuous, uninterrupted, completely secure, or error-free, as Meta Platforms regularly updates its internal configurations, which may affect downloader compatibility.',
      liabilityTitle: '6. Limitation of Liability',
      liabilityDesc: 'To the maximum extent permitted by applicable law, FBReels Hub, its developers, or affiliates shall not be liable for any direct, indirect, incidental, consequential, special, or exemplary damages, including but not limited to lost data, copyright infringement penalties, or service interruptions arising out of your use or inability to use this utility.',
      governingTitle: '7. Governing Law',
      governingDesc: 'These Terms of Service and any operating regulations established on our site are governed by and construed in accordance with standard international copyright principles and fair-use jurisprudence. Any disputes arising out of your access shall be subject to amicable resolution or standard arbitration.',
      backButton: 'Back to Downloader'
    },
    bn: {
      title: 'সেবার শর্তাবলী',
      subtitle: 'অনুগ্রহ করে আমাদের পরিষেবার নিয়মাবলী পর্যালোচনা করুন। FBReels Hub ব্যবহার করার মাধ্যমে আপনি এই শর্তাবলীতে সম্মতি প্রদান করছেন।',
      lastUpdated: 'সর্বশেষ আপডেট: জুলাই ২০২৬',
      acceptTitle: '১. শর্তাবলীর স্বীকৃতি',
      acceptDesc: 'FBReels Hub ব্যবহার বা অ্যাক্সেস করার মাধ্যমে আপনি এই সেবার শর্তাবলী মেনে চলতে সম্মত হচ্ছেন। আপনি যদি এই শর্তাবলীর কোনো অংশে দ্বিমত পোষণ করেন, তবে আপনার এই ডাউনলোড পরিষেবাটি ব্যবহার করা নিষিদ্ধ।',
      descTitle: '২. পরিষেবার বিবরণ',
      descDesc: 'FBReels Hub একটি উন্নত ফুল-স্ট্যাক ইউটিলিটি যা ব্যবহারকারীদের জনসমক্ষে উপলব্ধ ফেসবুক ভিডিও এবং রিলসের সরাসরি স্ট্রিম লিংক খুঁজে পেতে সহায়তা করে। এই পরিষেবাটি শুধুমাত্র ব্যক্তিগত এবং অফলাইন আর্কাইভিং ব্যবহারের জন্য ডিজাইন করা হয়েছে। আপনি কেবল সেই সমস্ত ভিডিও প্রসেস করতে পারেন যার আইনি অনুমতি আপনার কাছে রয়েছে।',
      limitTitle: '৩. সুষ্ঠু ব্যবহার এবং সীমারেখা',
      limitDesc: 'সার্ভারকে সুরক্ষিত রাখতে এবং সকলের জন্য সমান সুযোগ নিশ্চিত করতে আমরা কঠোর ডাউনলোড সীমা প্রয়োগ করি:',
      limitBullet1: 'প্রতিটি আইপি ঠিকানার জন্য দৈনিক ২৪ ঘণ্টায় সর্বোচ্চ ১০টি ডাউনলোড সীমাবদ্ধ।',
      limitBullet2: 'কোনো প্রকার স্বয়ংক্রিয় ক্রলিং, স্ক্র্যাপিং বা বট ব্যবহার করে আমাদের সার্ভার এপিআই অ্যাক্সেস করা সম্পূর্ণ নিষিদ্ধ।',
      limitBullet3: 'ভিপিএন বা প্রক্সি ব্যবহার করে এই সীমা অতিক্রমের চেষ্টা করলে আইপি স্থায়ীভাবে ব্লক করা হবে।',
      ipTitle: '৪. মেধা সম্পত্তি অধিকার',
      ipDesc: 'FBReels Hub কোনো ভিডিও ফাইলের মালিকানা দাবি করে না। সমস্ত কপিরাইট এবং লাইসেন্স সংশ্লিষ্ট মূল ক্রিয়েটর এবং মেটা প্ল্যাটফর্মের (ফেসবুক) অধীনে সংরক্ষিত। কপিরাইট আইন মেনে চলার জন্য ব্যবহারকারী নিজেই সম্পূর্ণভাবে দায়ী থাকবেন।',
      warrantyTitle: '৫. ওয়ারেন্টি সংক্রান্ত দাবিত্যাগ',
      warrantyDesc: 'FBReels Hub পরিষেবাটি "যেমন আছে" এবং "যেভাবে উপলব্ধ" সেভাবে প্রদান করা হচ্ছে। ফেসবুক তাদের সিস্টেম নিয়মিত পরিবর্তন করে, তাই এই পরিষেবাটি সর্বদা নিরবচ্ছিন্ন বা ত্রুটিহীনভাবে কাজ করবে এমন কোনো গ্যারান্টি আমরা প্রদান করি না।',
      liabilityTitle: '৬. দায়বদ্ধতার সীমাবদ্ধতা',
      liabilityDesc: 'প্রযোজ্য আইনের অধীনে, FBReels Hub বা এর ডেভেলপাররা এই পরিষেবা ব্যবহারের ফলে কোনো ডেটা ক্ষতি, কপিরাইট লঙ্ঘন সংক্রান্ত জরিমানা বা অনাকাঙ্ক্ষিত সমস্যার জন্য কোনোভাবেই দায়ী থাকবেন না।',
      governingTitle: '৭. পরিচালনা আইন',
      governingDesc: 'এই শর্তাবলী আন্তর্জাতিক কপিরাইট আইন এবং সুষ্ঠু ব্যবহার নীতির সাথে সামঞ্জস্য রেখে পরিচালিত হবে। যেকোনো ধরণের বিরোধ প্রথমে পারস্পরিক আলোচনার মাধ্যমে সমাধান করা হবে।',
      backButton: 'ডাউনলোডারে ফিরে যান'
    },
    hi: {
      title: 'सेवा की शर्तें',
      subtitle: 'कृपया हमारे सेवा समझौते की समीक्षा करें। FBReels Hub का उपयोग करके, आप इन उचित-उपयोग शर्तों से सहमत होते हैं।',
      lastUpdated: 'अंतिम अपडेट: जुलाई 2026',
      acceptTitle: '1. शर्तों की स्वीकृति',
      acceptDesc: 'FBReels Hub का उपयोग या उपयोग करके, आप स्पष्ट रूप से इन सेवा शर्तों से बाध्य होने के लिए स्वीकार करते हैं और सहमत होते हैं। यदि आप इन नियमों के किसी भी हिस्से के लिए सहमत नहीं हैं, तो आपको हमारे मीडिया डाउनलोडर सेवा का उपयोग करने की सख्त मनाही है।',
      descTitle: '2. सेवा का विवरण',
      descDesc: 'FBReels Hub एक उन्नत पूर्ण-स्टैक उपयोगिता है जो उपयोगकर्ताओं को सार्वजनिक रूप से उपलब्ध फेसबुक वीडियो और रीलों के लिए सीधे स्ट्रीम लिंक खोजने और पार्स करने की अनुमति देती है। यह सेवा कड़ाई से व्यक्तिगत, गैर-व्यावसायिक और ऑफ़लाइन-संग्रहण उपयोग के लिए डिज़ाइन की गई है। आप केवल उन्हीं मीडिया फ़ाइलों को संसाधित कर सकते हैं जिनके लिए आपके पास स्पष्ट कानूनी अनुमतियां या स्वामी की सहमति है।',
      limitTitle: '3. उचित उपयोग और दर सीमाएं',
      limitDesc: 'समान पहुंच सुनिश्चित करने और हमारे सर्वर को सेवा से इनकार करने के दुरुपयोग से बचाने के लिए, हम निम्नलिखित उचित-उपयोग सीमाओं को लागू करते हैं:',
      limitBullet1: 'सेवा प्रति आईपी पते पर प्रति 24 घंटे के चक्र में अधिकतम 10 सफल डाउनलोड तक सीमित है।',
      limitBullet2: 'हमारे सर्वर एपीआई की किसी भी स्वचालित क्रॉलिंग, स्वचालित स्क्रैपिंग, बॉट स्क्रिप्टिंग या रिवर्स-इंजीनियरिंग की सख्त मनाही है।',
      limitBullet3: 'वीपीएन पूल, प्रॉक्सी या रोटेटिंग हेडर का उपयोग करके इन प्रतिबंधों को बायपास करने का प्रयास स्थायी आईपी ब्लैकलिस्टिंग का आधार है।',
      ipTitle: '4. बौद्धिक संपदा अधिकार',
      ipDesc: 'FBReels Hub हमारे डाउनलोडर के माध्यम से संसाधित किसी भी मीडिया फ़ाइल पर स्वामित्व या नियंत्रण का दावा नहीं करता है। सभी ट्रेडमार्क, कॉपीराइट और वितरण लाइसेंस विशेष रूप से फेसबुक, मेटा प्लेटफॉर्म और संबंधित मूल निर्माता के हैं। उपयोगकर्ता यह सुनिश्चित करने के लिए पूरी तरह से जिम्मेदार हैं कि उनका उपयोग बौद्धिक संपदा कानूनों और मेटा प्लेटफॉर्म दिशानिर्देशों का सम्मान करता है।',
      warrantyTitle: '5. वारंटी का अस्वीकरण',
      warrantyDesc: 'FBReels Hub "जैसा है" और "जैसा उपलब्ध है" के आधार पर बिना किसी प्रकार की वारंटी के प्रदान किया जाता है। हम यह गारंटी नहीं देते हैं कि सेवा निरंतर, निर्बाध, पूरी तरह से सुरक्षित या त्रुटि रहित होगी, क्योंकि मेटा प्लेटफॉर्म नियमित रूप से अपने आंतरिक कॉन्फ़िगरेशन को अपडेट करता है, जो डाउनलोडर संगतता को प्रभावित कर सकता है।',
      liabilityTitle: '6. दायित्व की सीमा',
      liabilityDesc: 'लागू कानून द्वारा अनुमत अधिकतम सीमा तक, FBReels Hub, इसके डेवलपर्स, या सहयोगी किसी भी प्रत्यक्ष, अप्रत्यक्ष, आकस्मिक, परिणामी, विशेष या अनुकरणीय नुकसान के लिए उत्तरदायी नहीं होंगे, जिसमें खोया हुआ डेटा, कॉपीराइट उल्लंघन दंड, या इस उपयोगिता के आपके उपयोग या उपयोग करने की असमर्थता से उत्पन्न सेवा रुकावट शामिल हैं।',
      governingTitle: '7. शासी कानून',
      governingDesc: 'ये सेवा की शर्तें और हमारी साइट पर स्थापित कोई भी परिचालन नियम मानक अंतरराष्ट्रीय कॉपीराइट सिद्धांतों और उचित-योग न्यायशास्त्र के अनुसार शासित और समझे जाते हैं।',
      backButton: 'डाउनलोडर पर वापस जाएं'
    },
    ta: {
      title: 'சேவை விதிமுறைகள்',
      subtitle: 'எங்கள் சேவை ஒப்பந்தத்தை மதிப்பாய்வு செய்யவும். FBReels Hub-ஐப் பயன்படுத்துவதன் மூலம், இந்த நியாயமான பயன்பாட்டு நிலைமைகளை ஏற்கிறீர்கள்.',
      lastUpdated: 'கடைசியாக புதுப்பிக்கப்பட்டது: ஜூலை 2026',
      acceptTitle: '1. விதிமுறைகளை ஏற்றுக்கொள்ளுதல்',
      acceptDesc: 'FBReels Hub-ஐ அணுகுவதன் மூலம் அல்லது பயன்படுத்துவதன் மூலம், இந்த சேவை விதிமுறைகளுக்கு கட்டுப்பட ஒப்புக்கொள்கிறீர்கள். இந்த விதிகளின் எந்தவொரு பகுதியையும் நீங்கள் ஏற்கவில்லை எனில், எங்கள் மீடியா பதிவிறக்கச் சேவையை அணுகுவது கண்டிப்பாக தடைசெய்யப்பட்டுள்ளது.',
      descTitle: '2. சேவையின் விளக்கம்',
      descDesc: 'FBReels Hub என்பது பயனர்கள் பொதுவில் கிடைக்கக்கூடிய பேஸ்புக் வீடியோக்கள் மற்றும் ரீல்களுக்கான நேரடி ஸ்ட்ரீம் இணைப்புகளை பகுப்பாய்வு செய்து கண்டறிய அனுமதிக்கும் மேம்பட்ட முழு-ஸ்டாக் பயன்பாடாகும். இந்த சேவை கண்டிப்பாக தனிப்பட்ட, வணிகமற்ற மற்றும் ஆஃப்லைன்-காப்பக பயன்பாட்டிற்காக வடிவமைக்கப்பட்டுள்ளது. உங்களுக்கு வெளிப்படையான சட்டப்பூர்வ அனுமதிகள் அல்லது உரிமையாளரின் ஒப்புதல் உள்ள மீடியா கோப்புகளை மட்டுமே நீங்கள் செயலாக்க முடியும்.',
      limitTitle: '3. நியாயமான பயன்பாடு & வரம்புகள்',
      limitDesc: 'சமமான அணுகலை உறுதி செய்வதற்கும், எங்கள் சேவையகங்களை துஷ்பிரयोகத்தில் இருந்து பாதுகாப்பதற்கும், பின்வரும் நியாயமான பயன்பாட்டு வரம்புகளை நாங்கள் செயல்படுத்துகிறோம்:',
      limitBullet1: 'சேவையானது 24 மணிநேர சுழற்சிக்கு ஒரு ஐபி முகவரிக்கு அதிகபட்சம் 10 வெற்றிகரமான பதிவிறக்கங்களுக்கு மட்டுமே வரையறுக்கப்பட்டுள்ளது.',
      limitBullet2: 'எங்கள் சர்வர் ஏபிஐ-களை தானியங்கி முறையில் சேகரிப்பது (scraping), பாட் ஸ்கிரிப்டிங் அல்லது ரிவர்ஸ் இன்ஜினியரிங் செய்வது கண்டிப்பாக தடைசெய்யப்பட்டுள்ளது.',
      limitBullet3: 'விபிஎன் (VPN), ப்ராக்ஸிகள் அல்லது சுழலும் தலைப்புகளைப் பயன்படுத்தி இந்த கட்டுப்பாடுகளைத் தவிர்க்க முயற்சிப்பது ஐபியை நிரந்தரமாக முடக்க வழிவகுக்கும்.',
      ipTitle: '4. அறிவுசார் சொத்துரிமை',
      ipDesc: 'எங்கள் பதிவிறக்கி மூலம் செயலாக்கப்படும் எந்தவொரு மீடியா கோப்புகளின் மீதும் FBReels Hub உரிமையையோ அல்லது கட்டுப்பாட்டையோ கோரவில்லை. அனைத்து வர்த்தக முத்திரைகள், பதிப்புரிமைகள் এবং விநியோக உரிமங்கள் பிரத்தியேகமாக Facebook, Meta மற்றும் அசல் படைப்பாளருக்கு சொந்தமானது. பயனர்கள் தங்கள் பயன்பாடு அறிவுசார் சொத்துரிமை சட்டங்கள் மற்றும் கொள்கைகளை மதிப்பதை உறுதி செய்ய முழுப் பொறுப்பாவார்கள்.',
      warrantyTitle: '5. உத்தரவாத மறுப்பு',
      warrantyDesc: 'FBReels Hub எந்தவொரு வெளிப்படையான அல்லது மறைமுகமான உத்தரவாதங்களும் 이ன்றி "உள்ளவாறு" வழங்கப்படுகிறது. மெட்டா தளம் தொடர்ந்து அதன் உள்ளமைவுகளைப் புதுப்பிப்பதால், சேவை தொடர்ச்சியாக, தடையின்றி, முற்றிலும் பாதுகாப்பாக அல்லது பிழையின்றி இருக்கும் என்று நாங்கள் உத்தரவாதம் அளிக்க மாட்டோம்.',
      liabilityTitle: '6. பொறுப்பு வரம்பு',
      liabilityDesc: 'சட்டத்தால் அனுமதிக்கப்பட்ட அதிகபட்ச அளவிற்கு, FBReels Hub, அதன் டெவலப்பர்கள் அல்லது துணை நிறுவனங்கள், இந்த மென்பொருளைப் பயன்படுத்துவதால் ஏற்படும் தரவு இழப்பு, பதிப்புரிமை மீறல் அபராதங்கள் அல்லது சேவை குறுக்கீடுகள் உள்ளிட்ட எந்தவொரு நேரடி அல்லது மறைமுக பாதிப்புகளுக்கும் பொறுப்பாகாது.',
      governingTitle: '7. ஆளும் சட்டம்',
      governingDesc: 'இந்த சேவை விதிமுறைகள் மற்றும் எங்கள் தளத்தில் உள்ள எந்தவொரு செயல்பாட்டு விதிகளும் நிலையான சர்வதேச பதிப்புரிமை கொள்கைகளின்படி நிர்வகிக்கப்படுகின்றன.',
      backButton: 'பதிவிறக்கிக்குத் திரும்பு'
    },
    vi: {
      title: 'Điều khoản dịch vụ',
      subtitle: 'Vui lòng xem lại thỏa thuận dịch vụ của chúng tôi. Bằng cách sử dụng FBReels Hub, bạn đồng ý với các điều kiện sử dụng hợp pháp này.',
      lastUpdated: 'Cập nhật lần cuối: Tháng 7 năm 2026',
      acceptTitle: '1. Chấp nhận các Điều khoản',
      acceptDesc: 'Bằng cách truy cập hoặc sử dụng FBReels Hub, bạn thừa nhận và đồng ý chịu sự ràng buộc của các Điều khoản dịch vụ này. Nếu bạn không đồng ý với bất kỳ phần nào của các quy tắc này, bạn nghiêm cấm truy cập dịch vụ tải xuống phương tiện của chúng tôi.',
      descTitle: '2. Mô tả dịch vụ',
      descDesc: 'FBReels Hub là một công cụ full-stack nâng cao cho phép người dùng phân tích cú pháp và xác định các luồng liên kết trực tiếp cho các video và reels Facebook công khai có sẵn. Dịch vụ này được thiết kế nghiêm ngặt cho mục đích cá nhân, phi thương mại và lưu trữ ngoại tuyến. Bạn chỉ có thể xử lý các tệp phương tiện mà bạn có quyền pháp lý rõ ràng hoặc sự đồng ý của chủ sở hữu.',
      limitTitle: '3. Điều khoản Sử dụng Hợp lý & Giới hạn',
      limitDesc: 'Để đảm bảo quyền truy cập bình đẳng và bảo vệ máy chủ của chúng tôi khỏi lạm dụng từ chối dịch vụ, chúng tôi thực thi các ngưỡng sử dụng hợp lý sau:',
      limitBullet1: 'Dịch vụ bị giới hạn tối đa 10 lượt tải xuống thành công cho mỗi địa chỉ IP trong mỗi chu kỳ 24 giờ.',
      limitBullet2: 'Mọi hoạt động thu thập thông tin tự động, cào tự động, viết kịch bản bot hoặc đảo ngược kỹ thuật các API máy chủ của chúng tôi đều nghiêm cấm.',
      limitBullet3: 'Mọi nỗ lực bỏ qua các hạn chế này bằng cách sử dụng nhóm VPN, proxy hoặc xoay vòng tiêu đề là cơ sở để đưa địa chỉ IP vào danh sách đen vĩnh viễn.',
      ipTitle: '4. Quyền sở hữu trí tuệ',
      ipDesc: 'FBReels Hub không yêu cầu quyền sở hữu hoặc kiểm soát đối với bất kỳ tệp phương tiện nào được xử lý thông qua trình tải xuống của chúng tôi. Tất cả các nhãn hiệu, bản quyền và giấy phép phân phối hoàn toàn thuộc về Facebook, Meta Platforms và người sáng tạo gốc tương ứng. Người dùng hoàn toàn chịu trách nhiệm đảm bảo việc sử dụng của họ tôn trọng luật sở hữu trí tuệ.',
      warrantyTitle: '5. Khước từ bảo hành',
      warrantyDesc: 'FBReels Hub được cung cấp trên cơ sở "NGUYÊN TRẠNG" và "SẴN CÓ" mà không có bất kỳ hình thức bảo hành nào. Chúng tôi không đảm bảo rằng dịch vụ sẽ liên tục, không bị gián đoạn, an toàn hoàn toàn hoặc không có lỗi, vì Meta Platforms thường xuyên cập nhật cấu hình nội bộ của mình, điều này có thể ảnh hưởng đến khả năng tương thích của trình tải xuống.',
      liabilityTitle: '6. Giới hạn trách nhiệm pháp lý',
      liabilityDesc: 'Trong phạm vi tối đa được luật pháp hiện hành cho phép, FBReels Hub, các nhà phát triển hoặc chi nhánh của nó sẽ không chịu trách nhiệm pháp lý cho bất kỳ thiệt hại trực tiếp, gián tiếp, ngẫu nhiên, hệ quả hoặc đặc biệt nào phát sinh từ việc sử dụng hoặc không thể sử dụng công cụ này.',      governingTitle: '7. Luật điều chỉnh',
      governingDesc: 'Các Điều khoản dịch vụ này và bất kỳ quy định hoạt động nào được thiết lập trên trang web của chúng tôi được điều chỉnh và giải thích theo các nguyên tắc bản quyền quốc tế tiêu chuẩn.',
      backButton: 'Quay lại Trình tải xuống'
    },
    zh: {
      title: '服务条款',
      subtitle: '请查阅我们的服务协议。使用 FBReels Hub 即表示您同意这些公平使用条件。',
      lastUpdated: '最后更新：2026年7月',
      acceptTitle: '1. 接受条款',
      acceptDesc: '通过访问或使用 FBReels Hub，您明确承认并同意接受这些服务条款的约束。如果您不同意这些规则的任何部分，则严禁访问我们的媒体下载器服务。',
      descTitle: '2. 服务说明',
      descDesc: 'FBReels Hub 是一个先进的全栈实用工具，允许用户解析和定位公开的 Facebook 视频和 Reels 的直接流媒体链接。本服务严格供个人、非商业和离线归档使用。您只能处理您拥有明确法律许可或所有者同意的媒体文件。',
      limitTitle: '3. 公平使用与速率限制',
      limitDesc: '为确保公平访问并防止我们的服务器受到拒绝服务攻击，我们执行以下公平使用阈值：',
      limitBullet1: '每个 IP 地址在每 24 小时周期内最多可成功下载 10 次。',
      limitBullet2: '严禁对我们的服务器 API 进行任何自动爬取、自动数据刮取、机器人脚本或逆向工程。',
      limitBullet3: '试图使用 VPN 池、代理或旋转请求头来绕过这些限制，将导致 IP 被永久拉黑。',
      ipTitle: '4. 知识产权',
      ipDesc: 'FBReels Hub 不对通过我们的下载器处理的任何媒体文件声明所有权或控制权。所有商标、版权和分发许可均专属于 Facebook、Meta Platforms 及相应的原创作者。用户须完全负责确保其使用行为符合知识产权法律法规。',
      warrantyTitle: '5. 免责声明',
      warrantyDesc: 'FBReels Hub 按“原样”和“可用性”基础提供，不提供任何明示或暗示的保证。我们不保证服务将是连续、无中断、完全安全或无误差的，因为 Meta 平台会定期更新其内部配置，这可能会影响下载器的兼容性。',
      liabilityTitle: '6. 责任限制',
      liabilityDesc: '在适用法律允许的最大范围内，FBReels Hub 及其开发人员或关联公司不对任何直接、间接、附带、特殊或惩罚性损害（包括但不限于数据丢失、版权侵权处罚或因您使用或无法使用本工具而引起的服务中断）承担责任。',
      governingTitle: '7. 适用法律',
      governingDesc: '本服务条款及我们网站上建立的任何运营规则均受标准国际版权原则和公平使用判例管辖并按其解释。',
      backButton: '返回下载器'
    },
    ar: {
      title: 'شروط الخدمة',
      subtitle: 'يرجى مراجعة اتفاقية الخدمة الخاصة بنا. باستخدامك لـ FBReels Hub، فإنك توافق على شروط الاستخدام العادل هذه.',
      lastUpdated: 'آخر تحديث: يوليو 2026',
      acceptTitle: '1. قبول الشروط',
      acceptDesc: 'من خلال الوصول إلى FBReels Hub أو استخدامه، فإنك تقر وتوافق صراحةً على الالتزام بشروط الخدمة هذه. إذا كنت لا توافق على أي جزء من هذه القواعد، فيُحظر عليك تمامًا استخدام خدمة تنزيل الوسائط الخاصة بنا.',
      descTitle: '2. وصف الخدمة',
      descDesc: 'FBReels Hub هو أداة متطورة تتيح للمستخدمين تحليل وتحديد روابط البث المباشرة لمقاطع فيديو وريلز فيسبوك العامة المتاحة. تم تصميم هذه الخدمة خصيصًا للاستخدام الشخصي وغير التجاري والأرشفة دون اتصال بالإنترنت. يجوز لك فقط معالجة ملفات الوسائط التي تملك أذونات قانونية صريحة بشأنها أو موافقة مالكها.',
      limitTitle: '3. الاستخدام العادل وقيود المعدل',
      limitDesc: 'لضمان تكافؤ الفرص في الوصول وحماية خوادمنا من سوء الاستخدام وهجمات حجب الخدمة، فإننا نطبق حدود الاستخدام العادل التالية:',
      limitBullet1: 'تقتصر الخدمة على بحد أقصى 10 عمليات تنزيل ناجحة لكل عنوان IP خلال دورة 24 ساعة.',
      limitBullet2: 'يُحظر تمامًا أي زحف تلقائي، أو كشط تلقائي للبيانات، أو كتابة نصوص برمجية للبوتات، أو هندسة عكسية لواجهات برمجة تطبيقات الخادم لدينا.',
      limitBullet3: 'محاولات تجاوز هذه القيود باستخدام شبكات VPN، أو البروكسيات، أو تدوير العناوين تبرر حظر عنوان IP الخاص بك نهائيًا.',
      ipTitle: '4. حقوق الملكية الفكرية',
      ipDesc: 'لا يدعي FBReels Hub ملكية أو سيطرة على أي ملفات وسائط تتم معالجتها من خلال أداة التنزيل الخاصة بنا. تنتمي جميع العلامات التجارية وحقوق الطبع والنشر وتراخيص التوزيع حصريًا إلى فيسبوك وميتا ومنشئ المحتوى الأصلي المعني. يتحمل المستخدمون المسؤولية الكاملة عن ضمان احترام استخدامهم لقوانين الملكية الفكرية.',
      warrantyTitle: '5. إخلاء المسؤولية عن الضمانات',
      warrantyDesc: 'يتم تقديم FBReels Hub على أساس "كما هو" و "كما هو متاح" دون أي ضمانات من أي نوع، سواء كانت صريحة أو ضمنية. نحن لا نضمن أن الخدمة ستكون مستمرة أو دون انقطاع أو آمنة تمامًا أو خالية من الأخطاء، حيث تقوم منصات ميتا بتحديث تكويناتها الداخلية بانتظام، مما قد يؤثر على توافق أداة التنزيل.',
      liabilityTitle: '6. تحديد المسؤولية',
      liabilityDesc: 'إلى أقصى حد يسمح به القانون المعمول به، لن يكون FBReels Hub أو مطوروه أو الشركات التابعة له مسؤولين عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية أو خاصة (بما في ذلك فقدان البيانات أو عقوبات انتهاك حقوق الطبع والنشر) الناتجة عن استخدامك أو عدم قدرتك على استخدام هذه الأداة.',
      governingTitle: '7. القانون الحاكم',
      governingDesc: 'تخضع شروط الخدمة هذه وأي قواعد تشغيلية منصوص عليها في موقعنا وتفسر وفقًا لمبادئ حقوق الطبع والنشر الدولية القياسية وتشريعات الاستخدام العادل.',
      backButton: 'العودة إلى أداة التنزيل'
    },
    ko: {
      title: '이용약관',
      subtitle: '당사의 서비스 약관을 검토해 주십시오. FBReels Hub를 사용함으로써 귀하는 이러한 공정 사용 조건에 동의하게 됩니다.',
      lastUpdated: '최근 업데이트: 2026년 7월',
      acceptTitle: '1. 약관의 동의',
      acceptDesc: 'FBReels Hub에 접속하거나 사용함으로써 귀하는 본 이용약관의 적용을 받는 것에 동의하게 됩니다. 본 규칙의 어떠한 부분에도 동의하지 않는 경우 미디어 다운로더 서비스 접속이 엄격히 금지됩니다.',
      descTitle: '2. 서비스의 설명',
      descDesc: 'FBReels Hub는 사용자가 공개적으로 사용 가능한 페이스북 비디오 및 릴스의 직접 스트림 링크를 찾을 수 있도록 돕는 고급 풀스택 유틸리티입니다. 본 서비스는 개인적, 비상업적 목적 및 오프라인 아카이브 보관 목적으로만 설계되었습니다. 귀하는 법적 권한이 있거나 소유자의 명시적인 동의를 얻은 미디어 파일만 처리할 수 있습니다.',
      limitTitle: '3. 공정 사용 및 속도 제한',
      limitDesc: '동등한 접근을 보장하고 서버를 보호하기 위해 당사는 다음과 같은 공정 사용 기준을 시행합니다.',
      limitBullet1: '서비스는 24시간당 IP 주소당 최대 10회까지 성공적인 다운로드로 제한됩니다.',
      limitBullet2: '자동 크롤링, 스크래핑, 봇 스크립트 작성 및 서버 API의 리버스 엔지니어링은 엄격히 금지됩니다.',
      limitBullet3: 'VPN, 프록시 등을 이용해 이를 우회하려는 시도는 IP가 영구 차단되는 원인이 됩니다.',
      ipTitle: '4. 지적 재산권',
      ipDesc: 'FBReels Hub는 다운로더를 통해 처리되는 어떠한 미디어 파일에 대해서도 소유권이나 통제권을 주장하지 않습니다. 모든 상표, 저작권 및 유통 라이선스는 전적으로 Facebook, Meta 및 원래 크리에이터에게 귀속됩니다. 사용자는 해당 사용이 지적 재산권 법률을 준수하는지 확인할 책임이 있습니다.',
      warrantyTitle: '5. 보증의 부인',
      warrantyDesc: 'FBReels Hub는 "있는 그대로" 및 "이용 가능한 상태"로 제공되며, 어떠한 종류의 보증도 제공하지 않습니다. 메타 플랫폼은 정기적으로 구성을 업데이트하므로 서비스의 무중단 또는 무오류를 보증하지 않습니다.',
      liabilityTitle: '6. 책임의 제한',
      liabilityDesc: '관련 법령이 허용하는 최대 범위 내에서, FBReels Hub 및 그 개발자 또는 계열사는 본 서비스 사용 또는 사용 불능으로 인해 발생한 데이터 손실, 저작권 침해 벌금 등 일체의 직접적, 간접적 손해에 대해 책임을 지지 않습니다.',
      governingTitle: '7. 준거법',
      governingDesc: '본 약관 및 사이트의 운영 규칙은 표준 국제 저작권 원칙 및 공정 사용 판례에 따라 규율되고 해석됩니다.',
      backButton: '다운로더로 돌아가기'
    },
    es: {
      title: 'Términos de Servicio',
      subtitle: 'Revise nuestro acuerdo de servicio. Al utilizar FBReels Hub, acepta estas condiciones de uso justo.',
      lastUpdated: 'Última actualización: Julio de 2026',
      acceptTitle: '1. Aceptación de los Términos',
      acceptDesc: 'Al acceder o utilizar FBReels Hub, usted reconoce y acepta expresamente estar sujeto a estos Términos de Servicio. Si no acepta alguna parte de estas reglas, se le prohíbe estrictamente acceder a nuestro servicio de descarga de medios.',
      descTitle: '2. Descripción del Servicio',
      descDesc: 'FBReels Hub es una utilidad avanzada de pila completa que permite a los usuarios analizar y localizar enlaces de transmisión directa para videos y reels de Facebook disponibles públicamente. Este servicio está diseñado estrictamente para uso personal, no comercial y archivo sin conexión. Solo puede procesar archivos de medios para los cuales tenga permisos legales explícitos o el consentimiento del propietario.',
      limitTitle: '3. Uso Justo y Limitaciones de Tarifa',
      limitDesc: 'Para garantizar la igualdad de acceso y proteger nuestros servidores de abusos por denegación de servicio, aplicamos los siguientes umbrales de uso justo:',
      limitBullet1: 'El servicio está restringido a un máximo de 10 descargas exitosas por dirección IP por cada ciclo de 24 horas.',
      limitBullet2: 'Queda estrictamente prohibido cualquier rastreo automático, raspado (scraping) automático, secuencias de comandos de bots o ingeniería inversa de nuestras API de servidor.',
      limitBullet3: 'Los intentos de eludir estas restricciones utilizando grupos de VPN, proxies o encabezados giratorios son motivos para la lista negra permanente de IP.',
      ipTitle: '4. Derechos de Propiedad Intelectual',
      ipDesc: 'FBReels Hub no reclama la propiedad ni el control sobre los archivos de medios procesados a través de nuestro descargador. Todas las marcas comerciales, derechos de autor y licencias de distribución pertenecen exclusivamente a Facebook, Meta Platforms y al creador original respectivo. Los usuarios son totalmente responsables de garantizar que su uso respete las leyes de propiedad intelectual.',
      warrantyTitle: '5. Descargo de Responsabilidad de Garantías',
      warrantyDesc: 'FBReels Hub se proporciona "TAL CUAL" y "SEGÚN DISPONIBILIDAD" sin garantías de ningún tipo, ya sean expresas o implícitas. No garantizamos que el servicio sea continuo, ininterrumpido, completamente seguro o libre de errores, ya que Meta Platforms actualiza periódicamente sus configuraciones internas, lo que puede afectar la compatibilidad del descargador.',
      liabilityTitle: '6. Limitación de Responsabilidad',
      liabilityDesc: 'En la medida máxima permitida por la ley aplicable, FBReels Hub, sus desarrolladores o afiliados no serán responsables de ningún daño directo, indirecto, incidental, consecuente, especial o ejemplar, incluidos, entre otros, la pérdida de datos, las sanciones por infracción de derechos de autor o las interrupciones del servicio derivadas de su uso o incapacidad para usar esta utilidad.',
      governingTitle: '7. Ley Aplicable',
      governingDesc: 'Estos Términos de Servicio y cualquier regulación operativa establecida en nuestro sitio se rigen e interpretan de acuerdo con los principios estándar internacionales de derechos de autor y la jurisprudencia de uso justo.',
      backButton: 'Volver al Descargador'
    },
    fr: {
      title: 'Conditions d\'Utilisation',
      subtitle: 'Veuillez lire notre accord de service. En utilisant FBReels Hub, vous acceptez ces conditions d\'utilisation équitable.',
      lastUpdated: 'Dernière mise à jour : Juillet 2026',
      acceptTitle: '1. Acceptation des Conditions',
      acceptDesc: 'En accédant à FBReels Hub ou en l\'utilisant, vous reconnaissez et acceptez expressément d\'être lié par ces conditions d\'utilisation. Si vous ne consentez pas à l\'une de ces règles, l\'accès à notre service de téléchargement vous est strictement interdit.',
      descTitle: '2. Description du Service',
      descDesc: 'FBReels Hub est un outil avancé permettant aux utilisateurs de trouver des liens directs de streaming pour les vidéos et reels Facebook publics. Ce service est conçu strictement pour un usage personnel, non commercial et d\'archivage hors ligne. Vous ne pouvez traiter que les fichiers pour lesquels vous disposez des autorisations légales ou du consentement du propriétaire.',
      limitTitle: '3. Utilisation Équitable et Limites de Débit',
      limitDesc: 'Afin de garantir un accès équitable et de protéger nos serveurs contre les abus, nous appliquons les limites d\'utilisation suivantes :',
      limitBullet1: 'Le service est limité à un maximum de 10 téléchargements réussis par adresse IP et par cycle de 24 heures.',
      limitBullet2: 'Tout crawling automatisé, scraping automatique, script de robot ou ingénierie inverse de nos API de serveur est strictement interdit.',
      limitBullet3: 'Les tentatives de contournement de ces restrictions à l\'aide de VPN, de proxies ou d\'en-têtes tournants entraînent un bannissement permanent de l\'IP.',
      ipTitle: '4. Droits de Propriété Intellectuelle',
      ipDesc: 'FBReels Hub ne revendique aucun droit de propriété ou de contrôle sur les fichiers traités. Toutes les marques, droits d\'auteur et licences de distribution appartiennent exclusivement à Facebook, Meta Platforms et à leurs auteurs d\'origine respectifs. Les utilisateurs sont entièrement responsables du respect des lois sur la propriété intellectuelle.',
      warrantyTitle: '5. Exclusion de Garanties',
      warrantyDesc: 'FBReels Hub est fourni "EN L\'ÉTAT" et "SELON DISPONIBILITÉ", sans aucune garantie d\'aucune sorte. Nous ne garantissons pas que le service sera continu, ininterrompu, sécurisé ou exempt d\'erreur, car Meta met régulièrement à jour ses configurations internes.',
      liabilityTitle: '6. Limitation de Responsabilité',
      liabilityDesc: 'Dans la limite maximale autorisée par la loi, FBReels Hub, ses développeurs ou affiliés ne sauraient être tenus responsables de tout dommage direct, indirect, consécutif ou spécial (perte de données, sanctions pour violation de droits d\'auteur, etc.) découlant de l\'utilisation de cet outil.',
      governingTitle: '7. Loi Applicable',
      governingDesc: 'Ces conditions d\'utilisation et toutes les règles d\'exploitation de notre site sont régies et interprétées conformément aux principes internationaux du droit d\'auteur et d\'utilisation équitable.',
      backButton: 'Retour au Téléchargeur'
    }
  };

  const currentLang = (i18n.language && content[i18n.language as keyof typeof content]) ? i18n.language : 'en';
  const l = content[currentLang as keyof typeof content] || content.en;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-16 animate-fade-in" id="terms-of-service-view">
      
      {/* Back navigation */}
      <button
        onClick={onBackToHome}
        className="mb-8 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 dark:border-slate-800/80 dark:bg-slate-900/40 backdrop-blur-md px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 hover:scale-102 active:scale-98 transition-all"
        id="terms-back-btn"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{l.backButton}</span>
      </button>

      {/* Hero Header Card */}
      <div className="glass-panel overflow-hidden rounded-3xl border border-slate-200/50 dark:border-slate-800/40 bg-gradient-to-br from-white/70 to-white/40 dark:from-slate-950/50 dark:to-slate-950/20 backdrop-blur-xl p-8 sm:p-10 text-center relative mb-8 shadow-xl">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
        
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400">
          <Scale className="h-7 w-7" />
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
          {l.title}
        </h1>
        <p className="mx-auto max-w-xl text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
          {l.subtitle}
        </p>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-900 px-3 py-1 text-[11px] font-mono text-slate-400">
          <Clock className="h-3 w-3" />
          <span>{l.lastUpdated}</span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="space-y-6">
        
        {/* Acceptance of Terms */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <CheckCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.acceptTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.acceptDesc}
          </p>
        </div>

        {/* Description of Service */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Video className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.descTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.descDesc}
          </p>
        </div>

        {/* Fair Use & Rate Limitations */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <ShieldAlert className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.limitTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {l.limitDesc}
          </p>
          <ul className="space-y-3 pl-1">
            {[l.limitBullet1, l.limitBullet2, l.limitBullet3].map((bullet, idx) => (
              <li key={idx} className="flex gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[10px] font-black text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">{idx + 1}</span>
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Intellectual Property */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Scale className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.ipTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.ipDesc}
          </p>
        </div>

        {/* Disclaimer of Warranties */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.warrantyTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.warrantyDesc}
          </p>
        </div>

        {/* Limitation of Liability */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <AlertCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.liabilityTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.liabilityDesc}
          </p>
        </div>

        {/* Governing Law */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Scale className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.governingTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.governingDesc}
          </p>
        </div>

      </div>

    </div>
  );
}
