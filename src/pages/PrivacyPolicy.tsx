import React from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, Eye, Lock, Server, Globe, Cookie, Mail, FileText, ArrowLeft, Clock } from 'lucide-react';

interface PrivacyPolicyProps {
  onBackToHome: () => void;
}

export default function PrivacyPolicy({ onBackToHome }: PrivacyPolicyProps) {
  const { t, i18n } = useTranslation();

  // Localized title & description fallback dictionary
  const content = {
    en: {
      title: 'Privacy Policy',
      subtitle: 'Your privacy and security are our top priorities. Learn how we manage and protect your data.',
      lastUpdated: 'Last Updated: July 2026',
      introTitle: '1. Introduction',
      introDesc: 'Welcome to FBReels Hub. We are committed to protecting your personal privacy. This Privacy Policy outlines the types of information we collect when you use our website, how we use it, and how we keep it secure.',
      collectTitle: '2. Information We Collect',
      collectDesc: 'FBReels Hub is designed to be a highly private and secure utility. We only collect the minimal data necessary to provide and secure our downloader service:',
      collectBullet1: 'User IP Address: Stored temporarily to enforce our daily rate limits (10 downloads per day) and prevent service abuse.',
      collectBullet2: 'Browser Metadata: Information such as browser type, operating system, and language preferences to optimize display layouts.',
      collectBullet3: 'Parsed Video URLs: The public Facebook video or reel URLs you submit are processed on-the-fly to extract the direct media streams.',
      useTitle: '3. How We Use Information',
      useDesc: 'We use the collected information solely for service delivery, system maintenance, and security enforcement:',
      useBullet1: 'To calculate real-time download quotas and prevent denial-of-service (DoS) attacks.',
      useBullet2: 'To optimize server processing and media stream fetching.',
      useBullet3: 'To detect and mitigate malicious bot traffic or scrapers.',
      retentionTitle: '4. Data Retention Policy',
      retentionDesc: 'We practice strict data minimization. FBReels Hub operates as a temporary transient pipeline. We do not host, store, or cache any downloaded video or audio files on our servers. When you click Download, the stream is securely proxied in real-time from Facebook servers to your device. Any temporary transaction logs are automatically purged within 24 hours.',
      thirdPartyTitle: '5. Third-Party Services',
      thirdPartyDesc: 'We do not sell, trade, or transfer your personal data to third parties. We may integrate standard, privacy-compliant analytical or hosting tools (such as Cloud Run) to maintain app speed. These platforms do not have access to any identifying personal details.',
      cookieTitle: '6. Cookie & Storage Policy',
      cookieDesc: 'We do not use tracking or advertising cookies. We utilize standard browser LocalStorage solely to persist your user-end application state:',
      cookieBullet1: 'Theme preference (Light/Dark mode).',
      cookieBullet2: 'Your private search/download logs (kept entirely client-side, we never upload this list).',
      cookieBullet3: 'Daily download count timestamps to enforce the client-side speed barrier.',
      contactTitle: '7. Contact Information',
      contactDesc: 'If you have any questions about this Privacy Policy, your data rights, or compliance metrics, please get in touch with our security officer:',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'Back to Downloader'
    },
    bn: {
      title: 'গোপনীয়তা নীতি',
      subtitle: 'আপনার গোপনীয়তা এবং নিরাপত্তা আমাদের সর্বোচ্চ অগ্রাধিকার। আমরা কীভাবে আপনার ডেটা পরিচালনা এবং সুরক্ষা করি তা জানুন।',
      lastUpdated: 'সর্বশেষ আপডেট: জুলাই ২০২৬',
      introTitle: '১. ভূমিকা',
      introDesc: 'FBReels Hub-এ আপনাকে স্বাগতম। আমরা আপনার ব্যক্তিগত গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ। এই গোপনীয়তা নীতি আমাদের ওয়েবসাইট ব্যবহারের সময় সংগৃহীত তথ্যের ধরণ, ব্যবহারের পদ্ধতি এবং সুরক্ষার বিবরণ প্রদান করে।',
      collectTitle: '২. সংগৃহীত তথ্য',
      collectDesc: 'FBReels Hub একটি অত্যন্ত নিরাপদ ও ব্যক্তিগত ইউটি利টি হিসেবে ডিজাইন করা হয়েছে। সেবা প্রদানের জন্য আমরা শুধুমাত্র নিম্নোক্ত ন্যূনতম তথ্য সংগ্রহ করি:',
      collectBullet1: 'ব্যবহারকারীর আইপি অ্যাড্রেস: দৈনিক ডাউনলোডের সীমা (১০টি ডাউনলোড) প্রয়োগ করতে এবং অপব্যবহার রোধে সাময়িকভাবে সংরক্ষিত হয়।',
      collectBullet2: 'ব্রাউজার মেটাডেটা: স্ক্রিন লেআউট অপ্টিমাইজ করতে ব্রাউজারের ধরণ, অপারেটিং সিস্টেম এবং ভাষা সম্পর্কিত তথ্য।',
      collectBullet3: 'ইউআরএল বিশ্লেষণ: মিডিয়া ফাইল নিষ্কাশনের জন্য আপনার সাবমিট করা পাবলিক ফেসবুক ভিডিও বা রিলস ইউআরএল প্রক্রিয়াকরণ করা হয়।',
      useTitle: '৩. তথ্যের ব্যবহার',
      useDesc: 'আমরা সংগৃহীত তথ্য শুধুমাত্র সেবা প্রদান এবং নিরাপত্তা বজায় রাখার উদ্দেশ্যে ব্যবহার করি:',
      useBullet1: 'রিয়েল-টাইম ডাউনলোডের কোটা গণনা করতে এবং সার্ভার হ্যাকিং প্রতিরোধে।',
      useBullet2: 'মিডিয়া স্ট্রিম প্রক্রিয়াকরণ দ্রুত করতে।',
      useBullet3: 'ক্ষতিকারক রোবট বা বট ট্র্যাফিক সনাক্ত করতে।',
      retentionTitle: '৪. ডেটা সংরক্ষণ নীতি',
      retentionDesc: 'আমরা কোনো ভিডিও বা অডিও ফাইল আমাদের সার্ভারে সংরক্ষণ বা ক্যাশ করি না। যখন আপনি ডাউনলোডে ক্লিক করেন, তখন ফাইলটি সরাসরি ফেসবুক সার্ভার থেকে আপনার ডিভাইসে রিয়েল-টাইমে প্রক্সি হিসেবে স্থানান্তরিত হয়। সাময়িক ট্রানজেকশন লগ ২৪ ঘণ্টার মধ্যে স্বয়ংক্রিয়ভাবে মুছে ফেলা হয়।',
      thirdPartyTitle: '৫. তৃতীয় পক্ষের পরিষেবা',
      thirdPartyDesc: 'আমরা আপনার ব্যক্তিগত ডেটা কোনো তৃতীয় পক্ষের কাছে বিক্রি বা স্থানান্তর করি না। দ্রুত সেবা নিশ্চিত করতে আমরা গুগল ক্লাউড রানের মতো নিরাপদ প্ল্যাটফর্ম ব্যবহার করি, যা কোনো ব্যক্তিগত ডেটা অ্যাক্সেस করতে পারে না।',
      cookieTitle: '৬. কুকি এবং স্টোরেজ নীতি',
      cookieDesc: 'আমরা কোনো বিজ্ঞাপন ট্র্যাকিং কুকি ব্যবহার করি না। শুধুমাত্র আপনার ব্রাউজার লোকাল স্টোরেজ ব্যবহার করা হয় নিম্নোক্ত সুবিধার জন্য:',
      cookieBullet1: 'থিম পছন্দ (লাইট/ডার্ক মোড)।',
      cookieBullet2: 'আপনার নিজস্ব ডাউনলোড ইতিহাস (যা সম্পূর্ণ ক্লায়েন্ট-সাইডে সংরক্ষিত থাকে এবং কখনো সার্ভারে আপলোড হয় না)।',
      cookieBullet3: 'দৈনিক ডাউনলোডের সীমা গণনা ট্র্যাকিং।',
      contactTitle: '৭. যোগাযোগ করুন',
      contactDesc: 'এই গোপনীয়তা নীতি বা ডেটা সুরক্ষার বিষয়ে কোনো প্রশ্ন থাকলে সরাসরি যোগাযোগ করুন:',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'ডাউনলোডারে ফিরে যান'
    },
    hi: {
      title: 'गोपनीयता नीति',
      subtitle: 'आपकी गोपनीयता और सुरक्षा हमारी सर्वोच्च प्राथमिकताएं हैं। जानें कि हम आपके डेटा का प्रबंधन और सुरक्षा कैसे करते हैं।',
      lastUpdated: 'अंतिम अपडेट: जुलाई 2026',
      introTitle: '1. परिचय',
      introDesc: 'FBReels Hub में आपका स्वागत है। हम आपकी व्यक्तिगत गोपनीयता की रक्षा के लिए प्रतिबद्ध हैं। यह गोपनीयता नीति उन प्रकार की सूचनाओं को रेखांकित करती है जो हम आपके हमारी वेबसाइट का उपयोग करने पर एकत्र करते हैं, हम इसका उपयोग कैसे करते हैं, और हम इसे कैसे सुरक्षित रखते हैं।',
      collectTitle: '2. जानकारी जो हम एकत्र करते हैं',
      collectDesc: 'FBReels Hub को अत्यधिक निजी और सुरक्षित उपयोगिता के रूप में डिज़ाइन किया गया है। हम केवल अपनी डाउनलोडर सेवा प्रदान करने और सुरक्षित करने के लिए आवश्यक न्यूनतम डेटा एकत्र करते हैं:',
      collectBullet1: 'उपयोगकर्ता आईपी पता: हमारी दैनिक दर सीमाओं (प्रति दिन 10 डाउनलोड) को लागू करने और सेवा के दुरुपयोग को रोकने के लिए अस्थायी रूप से संग्रहीत किया जाता है।',
      collectBullet2: 'ब्राउज़र मेटाडेटा: डिस्प्ले लेआउट को अनुकूलित करने के लिए ब्राउज़र प्रकार, ऑपरेटिंग सिस्टम और भाषा प्राथमिकताओं जैसी जानकारी।',
      collectBullet3: 'पार्स किए गए वीडियो यूआरएल: आपके द्वारा सबमिट किए जाने वाले सार्वजनिक फेसबुक वीडियो या रील यूआरएल को सीधे मीडिया स्ट्रीम निकालने के लिए तत्काल संसाधित किया जाता है।',
      useTitle: '3. हम जानकारी का उपयोग कैसे करते हैं',
      useDesc: 'हम एकत्र की गई जानकारी का उपयोग पूरी तरह से सेवा वितरण, सिस्टम रखरखाव और सुरक्षा प्रवर्तन के लिए करते हैं:',
      useBullet1: 'वास्तविक समय में डाउनलोड कोटा की गणना करने और सेवा से इनकार (DoS) हमलों को रोकने के लिए।',
      useBullet2: 'सर्वर प्रोसेसिंग और मीडिया स्ट्रीम लाने को अनुकूलित करने के लिए।',
      useBullet3: 'दुर्भावनापूर्ण बॉट ट्रैफ़िक या स्क्रैपर्स का पता लगाने और उन्हें कम करने के लिए।',
      retentionTitle: '4. डेटा अवधारण नीति',
      retentionDesc: 'हम सख्त डेटा न्यूनतमकरण का अभ्यास करते हैं। FBReels Hub एक अस्थायी क्षणिक पाइपलाइन के रूप में संचालित होता है। हम अपने सर्वर पर किसी भी डाउनलोड किए गए वीडियो या ऑडियो फ़ाइलों को होस्ट, संग्रहीत या कैश नहीं करते हैं। जब आप डाउनलोड पर क्लिक करते हैं, तो स्ट्रीम को वास्तविक समय में फेसबुक सर्वर से आपके डिवाइस पर सुरक्षित रूप से प्रॉक्सी किया जाता है। कोई भी अस्थायी लेनदेन लॉग 24 घंटों के भीतर स्वचालित रूप से हटा दिया जाता है।',
      thirdPartyTitle: '5. तृतीय-पक्ष सेवाएं',
      thirdPartyDesc: 'हम आपके व्यक्तिगत डेटा को तीसरे पक्ष को बेचते, व्यापार या स्थानांतरित नहीं करते हैं। ऐप की गति बनाए रखने के लिए हम मानक, गोपनीयता-अनुरूप विश्लेषणात्मक या होस्टिंग टूल (जैसे क्लाउड रन) को एकीकृत कर सकते हैं। इन प्लेटफार्मों के पास किसी भी पहचान योग्य व्यक्तिगत विवरण तक पहुंच नहीं है।',
      cookieTitle: '6. कुकी और संग्रहण नीति',
      cookieDesc: 'हम ट्रैकिंग या विज्ञापन कुकीज़ का उपयोग नहीं करते हैं। हम आपके उपयोगकर्ता-अंत एप्लिकेशन स्थिति को बनाए रखने के लिए पूरी तरह से मानक ब्राउज़र LocalStorage का उपयोग करते हैं:',
      cookieBullet1: 'थीम प्राथमिकता (लाइट/डार्क मोड)।',
      cookieBullet2: 'आपका निजी खोज/डाउनलोड लॉग (पूरी तरह से क्लाइंट-साइड रखा जाता है, हम इस सूची को कभी अपलोड नहीं करते हैं)।',
      cookieBullet3: 'क्लाइंट-साइड गति बाधा को लागू करने के लिए दैनिक डाउनलोड गणना टाइमस्टैम्प।',
      contactTitle: '7. संपर्क जानकारी',
      contactDesc: 'यदि इस गोपनीयता नीति, आपके डेटा अधिकारों या अनुपालन मेट्रिक्स के बारे में आपके कोई प्रश्न हैं, तो कृपया हमारे सुरक्षा अधिकारी से संपर्क करें:',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'डाउनलोडर पर वापस जाएं'
    },
    ta: {
      title: 'தனியுரிமைக் கொள்கை',
      subtitle: 'உங்கள் தனியுரிமை மற்றும் பாதுகாப்பு எங்கள் முதன்மையான முன்னுரிமைகள். உங்கள் தரவை நாங்கள் எவ்வாறு நிர்வகிக்கிறோம் மற்றும் பாதுகாக்கிறோம் என்பதை அறியவும்.',
      lastUpdated: 'கடைசியாக புதுப்பிக்கப்பட்டது: ஜூலை 2026',
      introTitle: '1. அறிமுகம்',
      introDesc: 'FBReels Hub-க்கு உங்களை வரவேற்கிறோம். உங்கள் தனிப்பட்ட தனியுரிமையைப் பாதுகாக்க நாங்கள் கடமைப்பட்டுள்ளோம். இந்த தனியுரிமைக் கொள்கை, எங்கள் வலைத்தளத்தைப் பயன்படுத்தும்போது நாங்கள் சேகரிக்கும் தகவல்களின் வகைகள், அதை எவ்வாறு பயன்படுத்துகிறோம் மற்றும் எவ்வாறு பாதுகாப்பாக வைத்திருக்கிறோம் என்பதை விவரிக்கிறது.',
      collectTitle: '2. நாங்கள் சேகரிக்கும் தகவல்கள்',
      collectDesc: 'FBReels Hub மிகவும் பாதுகாப்பான மற்றும் தனியுரிமையான பயன்பாடாக வடிவமைக்கப்பட்டுள்ளது. எங்கள் சேவையை வழங்கத் தேவையான குறைந்தபட்சத் தரவை மட்டுமே நாங்கள் சேகரிக்கிறோம்:',
      collectBullet1: 'பயனர் ஐபி முகவரி: தினசரி பதிவிறக்க வரம்புகளை (ஒரு நாளைக்கு 10 பதிவிறக்கங்கள்) செயல்படுத்தவும் மற்றும் முறைகேடுகளைத் தடுக்கவும் தற்காலிகமாகச் சேமிக்கப்படுகிறது.',
      collectBullet2: 'உலாவி மெட்டாடேட்டா: உலாவி வகை, இயக்க முறைமை மற்றும் மொழி விருப்பங்கள் போன்ற தகவல்கள் காட்சி தளவமைப்புகளை மேம்படுத்த உதவுகிறது.',
      collectBullet3: 'பகுப்பாய்வு செய்யப்பட்ட வீடியோ முகவரிகள்: நீங்கள் சமர்ப்பிக்கும் பொதுவான பேஸ்புக் வீடியோ அல்லது ரீல் முகவரிகள் நேரடியாக மீடியா ஸ்ட்ரீம்களைப் பிரித்தெடுக்க உடனுக்குடன் செயலாக்கப்படுகின்றன.',
      useTitle: '3. தகவல்களை எவ்வாறு பயன்படுத்துகிறோம்',
      useDesc: 'நாங்கள் சேகரித்த தகவல்களை சேவை வழங்கல், அமைப்பு பராமரிப்பு மற்றும் பாதுகாப்பு அமலாக்கத்திற்காக மட்டுமே பயன்படுத்துகிறோம்:',
      useBullet1: 'பதிவிறக்க வரம்புகளைக் கணக்கிடவும் மற்றும் சேவை மறுப்பு (DoS) தாக்குதல்களைத் தடுக்கவும்.',
      useBullet2: 'சர்வர் செயலாக்கம் மற்றும் மீடியா ஸ்ட்ரீம் மீட்டெடுப்பை மேம்படுத்த.',
      useBullet3: 'தீங்கிழைக்கும் பாட் ட்ராஃபிக் அல்லது ஸ்கிராப்பர்களைக் கண்டறிந்து தடுக்க.',
      retentionTitle: '4. தரவு தக்கவைப்புக் கொள்கை',
      retentionDesc: 'நாங்கள் கடுமையான தரவுக் குறைப்பைக் கடைப்பிடிக்கிறோம். FBReels Hub ஒரு தற்காலிக போக்குவரத்துப் பாதையாகச் செயல்படுகிறது. எங்கள் சேவையகங்களில் பதிவிறக்கம் செய்யப்பட்ட வீடியோ அல்லது ஆ디오 கோப்புகளை நாங்கள் ஹோஸ்ட் செய்யவோ, சேமிக்கவோ அல்லது தற்காலிகமாகச் சேமிக்கவோ மாட்டோம். நீங்கள் பதிவிறக்கு என்பதைக் கிளிக் செய்யும்போது, பேஸ்புக் சேவையகங்களிலிருந்து உங்கள் சாதனத்திற்கு ஸ்ட்ரீம் நேரடியாகவும் பாதுகாப்பாகவும் மாற்றப்படுகிறது. தற்காலிக பரிவர்த்தனை பதிவுகள் 24 மணி நேரத்திற்குள் தானாகவே அழிக்கப்படும்.',
      thirdPartyTitle: '5. மூன்றாம் தரப்பு சேவைகள்',
      thirdPartyDesc: 'உங்கள் தனிப்பட்ட தரவை நாங்கள் மூன்றாம் தரப்பினருக்கு விற்கவோ, வர்த்தகம் செய்யவோ அல்லது மாற்றவோ மாட்டோம். பயன்பாட்டின் வேகத்தை பராமரிக்க நிலையான, தனியுரிமைக்கு இணங்கக்கூடிய பகுப்பாய்வு அல்லது ஹோஸ்டிங் கருவிகளை (Cloud Run போன்றவை) நாங்கள் பயன்படுத்தலாம். இந்த தளங்களுக்கு உங்களை அடையாளம் காணக்கூடிய தனிப்பட்ட விவரங்கள் எதுவும் அணுக முடியாது.',
      cookieTitle: '6. குக்கீ மற்றும் சேமிப்பகக் கொள்கை',
      cookieDesc: 'We do not use tracking or advertising cookies. நாங்கள் உங்கள் உலாவி LocalStorage-ஐ மட்டுமே உங்கள் பயனர் தரவைச் சேமிக்கப் பயன்படுத்துகிறோம்:',
      cookieBullet1: 'தீம் விருப்பத்தேர்வு (ஒளி/இருண்ட பயன்முறை).',
      cookieBullet2: 'உங்கள் தனிப்பட்ட தேடல்/பதிவிறக்கப் பதிவுகள் (முற்றிலும் கிளையண்ட் தரப்பில் வைக்கப்படும், இந்த பட்டியலை நாங்கள் ஒருபோதும் பதிவேற்ற மாட்டோம்).',
      cookieBullet3: 'பதிவிறக்க வரம்புகளைக் கண்காணிக்க தினசரி பதிவிறக்க எண்ணிக்கை நேர முத்திரைகள்.',
      contactTitle: '7. தொடர்புத் தகவல்',
      contactDesc: 'இந்த தனியுரிமைக் கொள்கை, உங்கள் தரவு உரிமைகள் அல்லது இணக்க அளவீடுகள் குறித்து ஏதேனும் கேள்விகள் இருந்தால், தயவுசெய்து எங்கள் பாதுகாப்பு அதிகாரியைத் தொடர்பு கொள்ளவும்:',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'பதிவிறக்கிக்குத் திரும்பு'
    },
    vi: {
      title: 'Chính sách bảo mật',
      subtitle: 'Quyền riêng tư và bảo mật của bạn là ưu tiên hàng đầu của chúng tôi. Tìm hiểu cách chúng tôi quản lý và bảo vệ dữ liệu của bạn.',
      lastUpdated: 'Cập nhật lần cuối: Tháng 7 năm 2026',
      introTitle: '1. Giới thiệu',
      introDesc: 'Chào mừng bạn đến với FBReels Hub. Chúng tôi cam kết bảo vệ quyền riêng tư cá nhân của bạn. Chính sách bảo mật này phác thảo các loại thông tin chúng tôi thu thập khi bạn sử dụng trang web của chúng tôi, cách chúng tôi sử dụng và cách chúng tôi giữ an toàn cho thông tin đó.',
      collectTitle: '2. Thông tin chúng tôi thu thập',
      collectDesc: 'FBReels Hub được thiết kế để trở thành một công cụ bảo mật và riêng tư cao. Chúng tôi chỉ thu thập dữ liệu tối thiểu cần thiết để cung cấp và bảo mật dịch vụ tải xuống của mình:',
      collectBullet1: 'Địa chỉ IP của người dùng: Được lưu trữ tạm thời để thực thi giới hạn lưu lượng hàng ngày của chúng tôi (10 lượt tải xuống mỗi ngày) và ngăn ngừa lạm dụng dịch vụ.',
      collectBullet2: 'Siêu dữ liệu trình duyệt: Thông tin như loại trình duyệt, hệ điều hành và tùy chọn ngôn ngữ để tối ưu hóa bố cục hiển thị.',
      collectBullet3: 'URL video được phân tích cú pháp: Các URL video hoặc reels Facebook công khai mà bạn gửi sẽ được xử lý trực tiếp để trích xuất các luồng phương tiện trực tiếp.',
      useTitle: '3. Cách chúng tôi sử dụng thông tin',
      useDesc: 'Chúng tôi chỉ sử dụng thông tin thu thập được cho việc cung cấp dịch vụ, bảo trì hệ thống và thực thi bảo mật:',
      useBullet1: 'Để tính toán hạn mức tải xuống theo thời gian thực và ngăn chặn các cuộc tấn công từ chối dịch vụ (DoS).',
      useBullet2: 'Để tối ưu hóa quá trình xử lý của máy chủ và tìm nạp luồng phương tiện.',
      useBullet3: 'Để phát hiện và giảm thiểu lưu lượng truy cập bot độc hại hoặc trình thu thập thông tin.',
      retentionTitle: '4. Chính sách lưu trữ dữ liệu',
      retentionDesc: 'Chúng tôi thực hành giảm thiểu dữ liệu nghiêm ngặt. FBReels Hub hoạt động như một đường ống trung chuyển tạm thời. Chúng tôi không lưu trữ, lưu trữ hoặc lưu bộ nhớ đệm bất kỳ tệp video hoặc âm thanh nào được tải xuống trên máy chủ của mình. Khi bạn nhấp vào Tải xuống, luồng dữ liệu được proxy an toàn theo thời gian thực từ máy chủ Facebook đến thiết bị của bạn. Mọi nhật ký giao dịch tạm thời sẽ tự động bị xóa trong vòng 24 giờ.',
      thirdPartyTitle: '5. Dịch vụ bên thứ ba',
      thirdPartyDesc: 'Chúng tôi không bán, trao đổi hoặc chuyển giao dữ liệu cá nhân của bạn cho bên thứ ba. Chúng tôi có thể tích hợp các công cụ phân tích hoặc lưu trữ tiêu chuẩn, tuân thủ quyền riêng tư (chẳng hạn như Cloud Run) để duy trì tốc độ ứng dụng. Các nền t gian này không có quyền truy cập vào bất kỳ chi tiết cá nhân nhận dạng nào.',
      cookieTitle: '6. Chính sách cookie và lưu trữ',
      cookieDesc: 'Chúng tôi không sử dụng cookie theo dõi hoặc quảng cáo. Chúng tôi chỉ sử dụng LocalStorage trình duyệt tiêu chuẩn để lưu trạng thái ứng dụng phía người dùng của bạn:',
      cookieBullet1: 'Tùy chọn giao diện (Chế độ Sáng/Tối).',
      cookieBullet2: 'Nhật ký tìm kiếm/tải xuống riêng tư của bạn (được lưu hoàn toàn ở phía máy khách, chúng tôi không bao giờ tải danh sách này lên).',
      cookieBullet3: 'Dấu thời gian số lượng tải xuống hàng ngày để thực thi rào cản tốc độ phía máy khách.',
      contactTitle: '7. Thông tin liên hệ',
      contactDesc: 'Nếu bạn có bất kỳ câu hỏi nào về Chính sách bảo mật này, quyền dữ liệu của bạn hoặc các chỉ số tuân thủ, vui lòng liên hệ với nhân viên bảo mật của chúng tôi:',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'Quay lại Trình tải xuống'
    },
    zh: {
      title: '隐私政策',
      subtitle: '您的隐私和安全是我们的重中之重。了解我们如何管理和保护您的数据。',
      lastUpdated: '最后更新：2026年7月',
      introTitle: '1. 简介',
      introDesc: '欢迎来到 FBReels Hub。我们致力于保护您的个人隐私。本隐私政策概述了您使用我们网站时我们收集的信息类型、我们如何使用这些信息以及我们如何确保其安全。',
      collectTitle: '2. 我们收集的信息',
      collectDesc: 'FBReels Hub 旨在成为一个高度私密且安全的工具。我们仅收集提供和保障下载服务所必需的最少数据：',
      collectBullet1: '用户 IP 地址：临时存储，用于执行我们的每日下载限制（每天 10 次下载）并防止服务滥用。',
      collectBullet2: '浏览器元数据：浏览器类型、操作系统和语言偏好等信息，以优化显示布局。',
      collectBullet3: '解析的视频 URL：您提交的公开 Facebook 视频或 Reel URL 会被即时处理，以提取直接媒体流。',
      useTitle: '3. 我们如何使用信息',
      useDesc: '我们收集的信息仅用于服务提供、系统维护和安全保障：',
      useBullet1: '计算实时下载配额并防止拒绝服务（DoS）攻击。',
      useBullet2: '优化服务器处理和媒体流获取。',
      useBullet3: '检测和缓解恶意机器人流量或爬虫。',
      retentionTitle: '4. 数据保留政策',
      retentionDesc: '我们实行严格的数据最小化。FBReels Hub 作为一个临时传输通道运作。我们不在服务器上托管、存储或缓存任何下载的视频或音频文件。当您点击“下载”时，媒体流会从 Facebook 服务器实时安全地代理到您的设备。任何临时交易日志都会在 24 小时内自动清除。',
      thirdPartyTitle: '5. 第三方服务',
      thirdPartyDesc: '我们不会向第三方出售、交易或转让您的个人数据。我们可能会集成符合隐私标准的分析或托管工具（如 Cloud Run）来维持应用速度。这些平台无法访问任何可识别身份的个人详细信息。',
      cookieTitle: '6. Cookie 与存储政策',
      cookieDesc: '我们不使用追踪或广告 Cookie。我们仅使用标准浏览器 LocalStorage 来保留您的客户端应用状态：',
      cookieBullet1: '主题偏好（亮色/暗色模式）。',
      cookieBullet2: '您的私有搜索/下载记录（完全保存在客户端，我们绝不会上传此列表）。',
      cookieBullet3: '每日下载次数的时间戳，以执行客户端速率限制。',
      contactTitle: '7. 联系信息',
      contactDesc: '如果您对本隐私政策、您的数据权利或合规性指标有任何疑问，请联系我们的安全官：',
      contactEmail: 'support@fbreelshub.com',
      backButton: '返回下载器'
    },
    ar: {
      title: 'سياسة الخصوصية',
      subtitle: 'خصوصيتك وأمانك هما أهم أولوياتنا. تعرف على كيفية إدارة بياناتك وحمايتها.',
      lastUpdated: 'آخر تحديث: يوليو 2026',
      introTitle: '1. مقدمة',
      introDesc: 'مرحبًا بك في FBReels Hub. نحن ملتزمون بحماية خصوصيتك الشخصية. توضح سياسة الخصوصية هذه أنواع المعلومات التي نجمعها عند استخدام موقعنا الإلكتروني، وكيفية استخدامها، وكيفية الحفاظ على أمانها.',
      collectTitle: '2. المعلومات التي نجمعها',
      collectDesc: 'تم تصميم FBReels Hub ليكون أداة خاصة وآمنة للغاية. نحن نجمع فقط الحد الأدنى من البيانات اللازمة لتقديم خدمة التنزيل وتأمينها:',
      collectBullet1: 'عنوان IP للمستخدم: يتم تخزينه مؤقتًا لفرض حدود التنزيل اليومية (10 تنزيلات يوميًا) ومنع إساءة استخدام الخدمة.',
      collectBullet2: 'بيانات المتصفح الوصفية: معلومات مثل نوع المتصفح ونظام التشغيل وتفضيلات اللغة لتحسين تخطيطات العرض.',
      collectBullet3: 'روابط الفيديو التي تم تحليلها: يتم معالجة روابط فيديوهات وريلز فيسبوك العامة التي ترسلها فورًا لاستخراج روابط البث المباشرة.',
      useTitle: '3. كيف نستخدم المعلومات',
      useDesc: 'نحن نستخدم المعلومات التي نجمعها فقط لتقديم الخدمة وصيانة النظام وفرض الأمن:',
      useBullet1: 'لحساب حصص التنزيل في الوقت الفعلي ومنع هجمات حجب الخدمة (DoS).',
      useBullet2: 'لتحسين معالجة الخادم وجلب بث الوسائط.',
      useBullet3: 'لاكتشاف والحد من زيارات البوتات الضارة أو أدوات الكشط.',
      retentionTitle: '4. سياسة الاحتفاظ بالبيانات',
      retentionDesc: 'نحن نطبق سياسة تقليل البيانات بشكل صارم. يعمل FBReels Hub كقناة نقل مؤقتة. نحن لا نستضيف أو نخزن أو نخزن مؤقتًا أي ملفات فيديو أو صوت تم تنزيلها على خوادمنا. عند النقر فوق تنزيل، يتم وكالة البث بأمان وفي الوقت الفعلي من خوادم فيسبوك إلى جهازك. يتم تصفية أي سجلات معاملات مؤقتة تلقائيًا في غضون 24 ساعة.',
      thirdPartyTitle: '5. خدمات الطرف الثالث',
      thirdPartyDesc: 'نحن لا نبيع بياناتك الشخصية أو نتاجر بها أو ننقلها إلى أطراف خارجية. قد ندمج أدوات تحليلية أو استضافة قياسية متوافقة مع الخصوصية (مثل Cloud Run) للحفاظ على سرعة التطبيق. لا تتمتع هذه المنصات بإمكانية الوصول إلى أي تفاصيل شخصية تحدد الهوية.',
      cookieTitle: '6. سياسة ملفات تعريف الارتباط والتخزين',
      cookieDesc: 'نحن لا نستخدم ملفات تعريف الارتباط للتتبع أو الإعلانات. نحن نستخدم LocalStorage القياسي للمتصفح فقط للاحتفاظ بحالة التطبيق الخاصة بك:',
      cookieBullet1: 'تفضيل المظهر (الوضع الفاتح/الداكن).',
      cookieBullet2: 'سجلات البحث/التنزيل الخاصة بك (يتم الاحتفاظ بها بالكامل على جهازك، ولا نقوم برفع هذه القائمة أبدًا).',
      cookieBullet3: 'الطوابع الزمنية لعدد التنزيلات اليومية لفرض حد التنزيل من جهة العميل.',
      contactTitle: '7. معلومات الاتصال',
      contactDesc: 'إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، أو حقوق بياناتك، يرجى الاتصال بمسؤول الأمن لدينا:',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'العودة إلى أداة التنزيل'
    },
    ko: {
      title: '개인정보 처리방침',
      subtitle: '귀하의 개인정보와 보안은 우리의 최우선 과제입니다. 당사가 데이터를 관리하고 보호하는 방법을 알아보십시오.',
      lastUpdated: '최근 업데이트: 2026년 7월',
      introTitle: '1. 소개',
      introDesc: 'FBReels Hub에 오신 것을 환영합니다. 당사는 귀하의 개인정보를 보호하기 위해 최선을 다하고 있습니다. 본 개인정보 처리방침은 귀하가 당사 웹사이트를 이용할 때 수집되는 정보의 유형, 이용 목적 및 보안 유지 방법을 설명합니다.',
      collectTitle: '2. 수집하는 정보',
      collectDesc: 'FBReels Hub는 매우 안전하고 비공개적인 유틸리티로 설계되었습니다. 당사는 다운로더 서비스를 제공하고 보호하는 데 필요한 최소한의 데이터만 수집합니다.',
      collectBullet1: '사용자 IP 주소: 일일 다운로드 제한(하루 10회)을 적용하고 서비스 악용을 방지하기 위해 일시적으로 저장됩니다.',
      collectBullet2: '브라우저 메타데이터: 디스플레이 레이아웃을 최적화하기 위한 브라우저 유형, 운영 체제 및 언어 기본 설정과 같은 정보입니다.',
      collectBullet3: '분석된 비디오 URL: 귀하가 제출한 공개 페이스북 비디오 또는 릴스 URL은 직접 미디어 스트림을 추출하기 위해 실시간으로 처리됩니다.',
      useTitle: '3. 정보 이용 목적',
      useDesc: '당사는 수집된 정보를 서비스 제공, 시스템 유지 관리 및 보안 적용만을 위해 사용합니다.',
      useBullet1: '실시간 다운로드 할당량을 계산하고 서비스 거부(DoS) 공격을 방지하기 위해.',
      useBullet2: '서버 처리 및 미디어 스트림 페칭을 최적화하기 위해.',
      useBullet3: '악성 봇 트래픽 또는 스크레이퍼를 감지하고 차단하기 위해.',
      retentionTitle: '4. 데이터 보유 정책',
      retentionDesc: '당사는 엄격한 데이터 최소화를 준수합니다. FBReels Hub는 일시적인 전송 파이프라인으로 작동합니다. 당사는 다운로드된 어떠한 비디오 또는 오디오 파일도 서버에 호스팅, 저장 또는 캐싱하지 않습니다. 다운로드를 클릭하면 스트림이 페이스북 서버에서 귀하의 기기로 실시간으로 안전하게 프록시됩니다. 모든 임시 트랜잭션 로그는 24시간 이내에 자동으로 영구 삭제됩니다.',
      thirdPartyTitle: '5. 제3자 서비스',
      thirdPartyDesc: '당사는 귀하의 개인 데이터를 제3자에게 판매, 거래 또는 이전하지 않습니다. 앱 속도를 유지하기 위해 표준적인 개인정보 보호 준수 분석 또는 호스팅 도구(예: Cloud Run)를 통합할 수 있습니다. 이러한 플랫폼은 어떠한 식별 가능한 개인 정보에도 액세스할 수 없습니다.',
      cookieTitle: '6. 쿠키 및 저장 정책',
      cookieDesc: '당사는 추적 또는 광고 쿠키를 사용하지 않습니다. 당사는 오직 사용자단 애플리케이션 상태를 유지하기 위해 표준 브라우저 LocalStorage만을 사용합니다.',
      cookieBullet1: '테마 기본 설정 (라이트/다크 모드).',
      cookieBullet2: '귀하의 비공개 검색/다운로드 기록 (완전히 클라이언트 측에 보관되며, 당사는 이 목록을 업로드하지 않습니다).',
      cookieBullet3: '클라이언트 측 속도 제한을 적용하기 위한 일일 다운로드 횟수 타임스탬프.',
      contactTitle: '7. 문의 정보',
      contactDesc: '본 개인정보 처리방침, 데이터 권리 또는 준수 지표에 대해 질문이 있는 경우 보안 담당자에게 문의하십시오.',
      contactEmail: 'support@fbreelshub.com',
      backButton: '다운로더로 돌아가기'
    },
    es: {
      title: 'Política de Privacidad',
      subtitle: 'Su privacidad y seguridad son nuestras principales prioridades. Conozca cómo gestionamos y protegemos sus datos.',
      lastUpdated: 'Última actualización: Julio de 2026',
      introTitle: '1. Introducción',
      introDesc: 'Bienvenido a FBReels Hub. Estamos comprometidos a proteger su privacidad personal. Esta Política de Privacidad describe los tipos de información que recopilamos cuando utiliza nuestro sitio web, cómo la usamos y cómo la mantenemos segura.',
      collectTitle: '2. Información que recopilamos',
      collectDesc: 'FBReels Hub está diseñado para ser una utilidad altamente privada y segura. Solo recopilamos los datos mínimos necesarios para proporcionar y asegurar nuestro servicio de descarga:',
      collectBullet1: 'Dirección IP del usuario: Se almacena temporalmente para hacer cumplir nuestros límites de velocidad diarios (10 descargas por día) y evitar el abuso del servicio.',
      collectBullet2: 'Metadatos del navegador: Información como el tipo de navegador, el sistema operativo y las preferencias de idioma para optimizar los diseños de pantalla.',
      collectBullet3: 'URL de video analizadas: Las URL públicas de videos o reels de Facebook que envía se procesan en tiempo real para extraer los flujos de medios directos.',
      useTitle: '3. Cómo utilizamos la información',
      useDesc: 'Utilizamos la información recopilada únicamente para la prestación del servicio, el mantenimiento del sistema y la aplicación de la seguridad:',
      useBullet1: 'Para calcular las cuotas de descarga en tiempo real y evitar ataques de denegación de servicio (DoS).',
      useBullet2: 'Para optimizar el procesamiento del servidor y la obtención del flujo de medios.',
      useBullet3: 'Para detectar y mitigar el tráfico de bots maliciosos o rastreadores.',
      retentionTitle: '4. Política de retención de datos',
      retentionDesc: 'Practicamos una estricta minimización de datos. FBReels Hub funciona como una canalización de transferencia de datos temporal. No alojamos, almacenamos ni almacenamos en caché ningún archivo de video o audio descargado en nuestros servidores. Cuando hace clic en Descargar, el flujo se transmite de forma segura y en tiempo real desde los servidores de Facebook a su dispositivo. Cualquier registro de transacciones temporales se purga automáticamente en 24 horas.',
      thirdPartyTitle: '5. Servicios de terceros',
      thirdPartyDesc: 'No vendemos, comercializamos ni transferimos sus datos personales a terceros. Podemos integrar herramientas de análisis o alojamiento estándar que cumplan con la privacidad (como Cloud Run) para mantener la velocidad de la aplicación. Estas plataformas no tienen acceso a ningún detalle personal identificable.',
      cookieTitle: '6. Política de cookies y almacenamiento',
      cookieDesc: 'No utilizamos cookies de seguimiento o publicidad. Utilizamos el almacenamiento local (LocalStorage) estándar del navegador únicamente para mantener el estado de su aplicación de usuario:',
      cookieBullet1: 'Preferencia de tema (modo claro/oscuro).',
      cookieBullet2: 'Sus registros privados de búsqueda/descarga (se mantienen completamente en el lado del cliente, nunca subimos esta lista).',
      cookieBullet3: 'Marcas de tiempo de recuento de descargas diarias para hacer cumplir el límite de velocidad en el lado del cliente.',
      contactTitle: '7. Información de contacto',
      contactDesc: 'Si tiene alguna pregunta sobre esta Política de Privacidad, sus derechos de datos o las métricas de cumplimiento, póngase en contacto con nuestro oficial de seguridad:',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'Volver al Descargador'
    },
    fr: {
      title: 'Politique de Confidentialité',
      subtitle: 'Votre vie privée et votre sécurité sont nos priorités absolues. Découvrez comment nous gérons et protégeons vos données.',
      lastUpdated: 'Dernière mise à jour : Juillet 2026',
      introTitle: '1. Introduction',
      introDesc: 'Bienvenue sur FBReels Hub. Nous nous engageons à protéger votre vie privée. Cette politique de confidentialité décrit les types d\'informations que nous collectons lorsque vous utilisez notre site Web, comment nous les utilisons et comment nous les protégeons.',
      collectTitle: '2. Informations que nous collectons',
      collectDesc: 'FBReels Hub est conçu pour être un outil hautement privé et sécurisé. Nous ne collectons que les données minimales nécessaires pour fournir et sécuriser notre service de téléchargement :',
      collectBullet1: 'Adresse IP de l\'utilisateur : Stockée temporairement pour appliquer nos limites quotidiennes (10 téléchargements par jour) et éviter les abus.',
      collectBullet2: 'Métadonnées du navigateur : Informations telles que le type de navigateur, le système d\'exploitation et les préférences linguistiques pour optimiser l\'affichage.',
      collectBullet3: 'URL de vidéos soumises : Les URL publiques des vidéos ou reels Facebook que vous soumettez sont traitées à la volée pour extraire les flux de médias directs.',
      useTitle: '3. Comment nous utilisons les informations',
      useDesc: 'Nous utilisons les informations collectées uniquement pour la fourniture du service, la maintenance du système et la sécurité :',
      useBullet1: 'Pour calculer les quotas de téléchargement en temps réel et prévenir les attaques par déni de service (DoS).',
      useBullet2: 'Pour optimiser le traitement du serveur et la récupération des flux de médias.',
      useBullet3: 'Pour détecter et atténuer le trafic de robots malveillants ou de scrapers.',
      retentionTitle: '4. Politique de conservation des données',
      retentionDesc: 'Nous pratiquons une minimisation stricte des données. FBReels Hub fonctionne comme un canal de transfert temporaire. Nous n\'hébergeons, ne stockons ni ne mettons en cache aucun fichier vidéo ou audio téléchargé sur nos serveurs. Lorsque vous cliquez sur Télécharger, le flux est transféré en temps réel et de manière sécurisée des serveurs de Facebook vers votre appareil. Tous les journaux de transactions temporaires sont automatiquement purgés dans les 24 heures.',
      thirdPartyTitle: '5. Services tiers',
      thirdPartyDesc: 'We do not sell, trade, or transfer your personal data to third parties. Nous pouvons intégrer des outils d\'analyse ou d\'hébergement standard conformes à la confidentialité (tels que Cloud Run) pour maintenir la vitesse de l\'application. Ces plateformes n\'ont accès à aucun détail personnel identifiable.',
      cookieTitle: '6. Politique de cookies et de stockage',
      cookieDesc: 'Nous n\'utilisons pas de cookies de suivi ou de publicité. Nous utilisons uniquement le stockage local (LocalStorage) standard du navigateur pour conserver l\'état de votre application :',
      cookieBullet1: 'Préférence de thème (mode clair/sombre).',
      cookieBullet2: 'Vos journaux de recherche/téléchargement privés (conservés entièrement côté client, nous ne téléchargeons jamais cette liste).',
      cookieBullet3: 'Horodatages des téléchargements quotidiens pour appliquer la limite de vitesse côté client.',
      contactTitle: '7. Coordonnées de contact',
      contactDesc: 'Si vous avez des questions concernant cette politique de confidentialité, vos droits sur les données ou les mesures de conformité, veuillez contacter notre responsable de la sécurité :',
      contactEmail: 'support@fbreelshub.com',
      backButton: 'Retour au Téléchargeur'
    }
  };

  const currentLang = (i18n.language && content[i18n.language as keyof typeof content]) ? i18n.language : 'en';
  const l = content[currentLang as keyof typeof content] || content.en;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-16 animate-fade-in" id="privacy-policy-view">
      
      {/* Back navigation */}
      <button
        onClick={onBackToHome}
        className="mb-8 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 dark:border-slate-800/80 dark:bg-slate-900/40 backdrop-blur-md px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 hover:scale-102 active:scale-98 transition-all"
        id="privacy-back-btn"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{l.backButton}</span>
      </button>

      {/* Hero Header Card */}
      <div className="glass-panel overflow-hidden rounded-3xl border border-slate-200/50 dark:border-slate-800/40 bg-gradient-to-br from-white/70 to-white/40 dark:from-slate-950/50 dark:to-slate-950/20 backdrop-blur-xl p-8 sm:p-10 text-center relative mb-8 shadow-xl">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
        
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400">
          <Shield className="h-7 w-7" />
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
        
        {/* Intro */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Eye className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.introTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.introDesc}
          </p>
        </div>

        {/* Data Collection */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Lock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.collectTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {l.collectDesc}
          </p>
          <ul className="space-y-3 pl-1">
            {[l.collectBullet1, l.collectBullet2, l.collectBullet3].map((bullet, idx) => (
              <li key={idx} className="flex gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[10px] font-black text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">{idx + 1}</span>
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Information Use */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Server className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.useTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {l.useDesc}
          </p>
          <ul className="space-y-3 pl-1">
            {[l.useBullet1, l.useBullet2, l.useBullet3].map((bullet, idx) => (
              <li key={idx} className="flex gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[10px] font-black text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">✓</span>
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Retention Policy */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <FileText className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.retentionTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.retentionDesc}
          </p>
        </div>

        {/* Third Party */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Globe className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.thirdPartyTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {l.thirdPartyDesc}
          </p>
        </div>

        {/* Cookies */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300">
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Cookie className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.cookieTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {l.cookieDesc}
          </p>
          <ul className="space-y-3 pl-1">
            {[l.cookieBullet1, l.cookieBullet2, l.cookieBullet3].map((bullet, idx) => (
              <li key={idx} className="flex gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[10px] font-black text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">#</span>
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="glass-panel rounded-2xl border border-slate-200/40 bg-white/60 dark:border-slate-800/40 dark:bg-slate-950/20 backdrop-blur-xl p-6 sm:p-8 hover:shadow-md transition-all duration-300 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-5 dark:opacity-10">
            <Mail className="h-44 w-44 text-indigo-600" />
          </div>
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 mb-4">
            <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            {l.contactTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            {l.contactDesc}
          </p>
          <a
            href={`mailto:${l.contactEmail}`}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 text-sm font-bold shadow-md hover:shadow-lg hover:scale-102 active:scale-98 transition-all"
          >
            <Mail className="h-4 w-4" />
            <span>{l.contactEmail}</span>
          </a>
        </div>

      </div>

    </div>
  );
}
