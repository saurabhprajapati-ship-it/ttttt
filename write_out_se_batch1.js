const fs = require('fs');

const mcqs = [
  {
    "q": "The earth _______ round the sun.",
    "options": [
      "moves (घूमती है)",
      "moved (घूमी)",
      "is moving (घूम रही है)",
      "move (घूमना)"
    ],
    "ans": 0,
    "explanation": "**Answer:** moves (घूमती है)\n\n**Grammar Rule:** चिरंतन सत्य (Universal Truth) या स्थायी कार्य-व्यापार (Permanent Activity) को व्यक्त करने के लिए हमेशा Simple Present Tense का प्रयोग होता है। 'The earth' एकवचन (singular subject) है, इसलिए क्रिया में s/es (moves - V5) का प्रयोग होगा।\n\n**Example:** The sun rises in the east. (सूर्य पूर्व में उदय होता है।)\n\n**Identification Trick:** जो बातें हमेशा सच रहती हैं (जैसे पृथ्वी सूर्य के चक्कर लगाती है), उनके लिए हमेशा Simple Present (V1/V5) का प्रयोग होता अभिनय है।\n\n**Caution:** 'The earth' एकवचन (singular) है, इसलिए इसके साथ बहुवचन क्रिया 'move' (V1) का प्रयोग करना व्याकरण सम्मत नहीं है।",
    "elimination": "**moved (घूमी):** यह Simple Past (V2) है। यह दर्शाता है कि पृथ्वी केवल भूतकाल में सूर्य के चक्कर लगाती थी, जबकि यह आज भी एक सार्वभौमिक सत्य है।\n\n**is moving (घूम रही है):** यह Present Continuous Tense है। यह तात्कालिक क्रिया को दर्शाता है, लेकिन सार्वभौमिक सत्य के लिए केवल Simple Present का प्रयोग होता है।\n\n**move (घूमना):** यह क्रिया का 1st form (Plural Verb) है। 'The earth' एकवचन कर्ता है, इसलिए इसके साथ बहुवचन क्रिया का प्रयोग गलत है।"
  },
  {
    "q": "I _______ him yesterday.",
    "options": [
      "saw (देखा)",
      "have seen (देखा है)",
      "see (देखता हूँ)",
      "had seen (देखा था)"
    ],
    "ans": 0,
    "explanation": "**Answer:** saw (देखा)\n\n**Grammar Rule:** जब वाक्य में भूतकाल के किसी निश्चित समय (जैसे yesterday, ago, last year आदि) का उल्लेख हो, तो Simple Past Tense (V2) का प्रयोग किया जाता है।\n\n**Example:** I met him yesterday. (मैं उससे कल मिला था।)\n\n**Identification Trick:** वाक्य में 'yesterday' शब्द दिखने पर हमेशा Simple Past Tense (Verb की 2nd form) का प्रयोग करें।\n\n**Caution:** 'yesterday' वाले वाक्यों में Present Perfect (have seen) का प्रयोग करना व्याकरण के अनुसार गलत है।",
    "elimination": "**have seen (देखा है):** यह Present Perfect Tense है। निश्चित भूतकाल के समय 'yesterday' के साथ Present Perfect का प्रयोग व्याकरण के नियमों के विरुद्ध है।\n\n**see (देखता हूँ):** यह Simple Present (V1) है। 'yesterday' बीते हुए कल को दर्शाता है, इसलिए वर्तमान काल का प्रयोग गलत है।\n\n**had seen (देखा था):** यह Past Perfect Tense है। जब तक वाक्य में भूतकाल के किसी दूसरे कार्य का संदर्भ न हो, तब तक केवल 'yesterday' के साथ Past Perfect का प्रयोग नहीं किया जाता।"
  },
  {
    "q": "He _______ to Delhi tomorrow.",
    "options": [
      "went (गया)",
      "will go (जाएगा)",
      "goes (जाता है)",
      "going (जा रहा)"
    ],
    "ans": 1,
    "explanation": "**Answer:** will go (जाएगा)\n\n**Grammar Rule:** भविष्य में सामान्य रूप से होने वाले कार्य-व्यापार के लिए Simple Future Tense (shall/will + V1) का प्रयोग किया जाता है। 'He' के साथ 'will' का प्रयोग होता है।\n\n**Example:** I shall go to Patna tomorrow. (मैं कल पटना जाऊँगा।)\n\n**Identification Trick:** वाक्य में 'tomorrow', 'next month', 'next year' जैसे भविष्य काल सूचक शब्द होने पर Simple Future Tense का प्रयोग करें।\n\n**Caution:** 'tomorrow' वाले वाक्यों में 'went' (Simple Past) का प्रयोग भूलकर भी न करें।",
    "elimination": "**went (गया):** यह Simple Past (V2) है, जो बीते हुए समय को दर्शाता है, जबकि 'tomorrow' आने वाले कल को दर्शाता है।\n\n**goes (जाता है):** यद्यपि पूर्व-निर्धारित योजना के लिए Simple Present का प्रयोग भी होता है, लेकिन यहाँ सामान्य भविष्य काल के लिए 'will go' ही सबसे सटीक और प्राथमिक उत्तर है।\n\n**going (जा रहा):** यह V-ing रूप है जो बिना किसी सहायक क्रिया (is/am/are) के वाक्य को पूरा नहीं कर सकता।"
  },
  {
    "q": "It _______ for two hours.",
    "options": [
      "is raining (बारिश हो रही है)",
      "rained (बारिश हुई)",
      "has been raining (बारिश होती रही है / हो रही है)",
      "rains (बारिश होती है)"
    ],
    "ans": 2,
    "explanation": "**Answer:** has been raining (बारिश होती रही है / हो रही है)\n\n**Grammar Rule:** जब कोई कार्य भूतकाल में शुरू होकर वर्तमान समय तक जारी हो और उसके साथ समय अवधि (for/since) दी गई हो, तो Present Perfect Continuous Tense (has/have + been + V-ing) का प्रयोग किया जाता है।\n\n**Example:** He has been sleeping for two hours. (वह दो घंटे से सो रहा है।)\n\n**Identification Trick:** वाक्य में 'for + time duration' (जैसे for two hours) होने पर Present Perfect Continuous Tense का चुनाव करें।\n\n**Caution:** समय सूचक 'for/since' वाले वाक्यों में साधारण Present Continuous (is raining) का प्रयोग अशुद्ध माना जाता है।",
    "elimination": "**is raining (बारिश हो रही है):** यह Present Continuous Tense है। 'for two hours' समय अवधि होने के कारण यहाँ Continuous के स्थान पर Perfect Continuous का प्रयोग होगा।\n\n**rained (बारिश हुई):** यह Simple Past है। यह क्रिया के भूतकाल में समाप्त होने को दिखाता है, जबकि समय अवधि 'for two hours' वर्तमान से जुड़ाव को दर्शाती है।\n\n**rains (बारिश होती है):** यह Simple Present है, जो आदत या दैनिक क्रिया को दिखाता है, समय अवधि के साथ चल रही क्रिया को नहीं।"
  },
  {
    "q": "I shall go before the sun _______.",
    "options": [
      "sets (अस्त होता है)",
      "will set (अस्त होगा)",
      "set (अस्त होना)",
      "is setting (अस्त हो रहा है)"
    ],
    "ans": 0,
    "explanation": "**Answer:** sets (अस्त होता है)\n\n**Grammar Rule:** यदि मुख्य उपवाक्य (Main Clause) Future Tense (shall/will + V1) में हो, तो समय दर्शाने वाले 'before' या 'after' क्लॉज (Subordinate Clause) में हमेशा Simple Present Tense (V1/V5) का प्रयोग किया जाता है। 'The sun' एकवचन कर्ता है, इसलिए 'sets' (V5) का प्रयोग होगा।\n\n**Example:** The patient will have died before the doctor comes. (डॉक्टर के आने से पहले रोगी मर चुका होगा।)\n\n**Identification Trick:** वाक्य के एक हिस्से में 'shall/will' हो और बीच में 'before' हो, तो 'before' के बाद वाले हिस्से में Simple Present Tense (s/es वाली क्रिया) लगाएं।\n\n**Caution:** हिंदी में भले ही \"सूरज ढलने से पहले\" बोला जाए, लेकिन अंग्रेजी में 'before' के बाद 'will set' का प्रयोग करना व्याकरणिक त्रुटि है।",
    "elimination": "**will set (अस्त होगा):** Future clause (shall go) के साथ conditional/time clause में दोबारा Future tense (will/shall) का प्रयोग करना व्याकरण के अनुसार गलत है।\n\n**set (अस्त होना):** 'The sun' एकवचन कर्ता है, इसलिए इसके साथ बहुवचन क्रिया 'set' (V1) का प्रयोग गलत है।\n\n**is setting (अस्त हो रहा है):** यह Present Continuous है। यहाँ 'before' के बाद तात्कालिक continuous क्रिया नहीं बल्कि Simple Present का प्रयोग उचित है।"
  },
  {
    "q": "If you help me, I _______ you.",
    "options": [
      "shall help (मदद करूँगा/करूँगी)",
      "help (मदद करता हूँ)",
      "helped (मदद की)",
      "would help (मदद करता)"
    ],
    "ans": 0,
    "explanation": "**Answer:** shall help (मदद करूँगा/करूँगी)\n\n**Grammar Rule:** First Conditional sentence में यदि 'If' से शुरू होने वाला शर्त क्लॉज (Conditional Clause) Simple Present Tense (help) में हो, तो मुख्य क्लॉज (Main Clause/परिणाम) हमेशा Simple Future Tense (shall/will + V1) में होता है। 'I' के साथ 'shall' का प्रयोग होता है।\n\n**Example:** If he runs fast, he will win. (यदि वह तेज दौड़ेगा, तो वह जीत जाएगा।)\n\n**Identification Trick:** 'If' क्लॉज में Present Simple (help) होने पर मुख्य क्लॉज में 'shall/will + V1' का प्रयोग करें।\n\n**Caution:** 'If' वाले हिस्से में simple present होने पर मुख्य क्लॉज में 'would' का प्रयोग न करें।",
    "elimination": "**help (मदद करता हूँ):** यह Simple Present है। यहाँ परिणाम भविष्य काल (shall help) में होगा क्योंकि शर्त वर्तमान में है।\n\n**helped (मदद की):** यह Simple Past है। शर्त वर्तमान में होने पर परिणाम भूतकाल में नहीं हो सकता।\n\n**would help (मदद करता):** इसका प्रयोग Second Conditional (काल्पनिक वाक्यों, जैसे 'If you helped me, I would...') में होता है, यहाँ नहीं।"
  },
  {
    "q": "Who _______ America?",
    "options": [
      "discovers (खोजता है)",
      "discovered (खोजा)",
      "has discovered (खोजा है)",
      "was discovering (खोज रहा था)"
    ],
    "ans": 1,
    "explanation": "**Answer:** discovered (खोजा)\n\n**Grammar Rule:** भूतकाल के किसी ऐतिहासिक कार्य या तथ्य (historical event) को व्यक्त करने के लिए Simple Past Tense (Verb की 2nd form) का प्रयोग किया जाता है। अमेरिका की खोज भूतकाल की एक ऐतिहासिक घटना है।\n\n**Example:** Newton discovered the laws of gravitation. (न्यूटन ने गुरुत्वाकर्षण के नियमों की खोज की।)\n\n**Identification Trick:** ऐतिहासिक घटनाओं (जैसे अमेरिका की खोज, भारत की आज़ादी) के लिए हमेशा Simple Past (V2) का ही प्रयोग होता है।\n\n**Caution:** ऐतिहासिक घटनाओं के लिए Present Perfect (has discovered) का प्रयोग न करें क्योंकि वे वर्तमान से सीधे जुड़ी नहीं हैं।",
    "elimination": "**discovers (खोजता है):** यह Simple Present (V5) है। इसका अर्थ होगा कि अमेरिका रोज़ खोजा जाता है, जो कि बिल्कुल अतार्किक है।\n\n**has discovered (खोजा है):** यह Present Perfect है। ऐतिहासिक घटनाओं को वर्तमान से नहीं जोड़ा जाता, इसलिए V2 का ही प्रयोग सही है।\n\n**was discovering (खोज रहा था):** यह Past Continuous है, जो दर्शाता है कि खोज की क्रिया चल रही थी, जबकि यह घटना पूरी हो चुकी है।"
  },
  {
    "q": "The patient _______ before the doctor came.",
    "options": [
      "died (मरा)",
      "had died (मर चुका था)",
      "has died (मर चुका है)",
      "was dying (मर रहा था)"
    ],
    "ans": 1,
    "explanation": "**Answer:** had died (मर चुका था)\n\n**Grammar Rule:** जब भूतकाल में दो कार्य हुए हों, तो पहले समाप्त होने वाले कार्य के लिए Past Perfect Tense (had + V3) और बाद में समाप्त होने वाले कार्य के लिए Simple Past Tense (V2) का प्रयोग करते हैं। रोगी का मरना पहले हुआ और डॉक्टर का आना बाद में हुआ।\n\n**Example:** I had reached school before the bell rang. (घंटी बजने से पहले मैं स्कूल पहुँच चुका था।)\n\n**Identification Trick:** वाक्य में 'before' के बाद Simple Past (came - V2) हो, तो 'before' के पहले Past Perfect (had + V3) का प्रयोग करें।\n\n**Caution:** 'before' वाले वाक्यों में दोनों तरफ Simple Past का प्रयोग न करें जब दोनों कार्यों के समय में स्पष्ट अंतर हो।",
    "elimination": "**died (मरा):** यह Simple Past है। चूँकि यह काम पहले ही समाप्त हो चुका था, इसलिए यहाँ Past Perfect (had died) होना चाहिए।\n\n**has died (मर चुका है):** यह Present Perfect है, जो कि भूतकाल की घटना 'came' (V2) के साथ मेल नहीं खाता।\n\n**was dying (मर रहा था):** यह Past Continuous है। यह दर्शाता है कि डॉक्टर के आने के समय रोगी मर रहा था, जबकि डॉक्टर के आने से पहले ही वह पूरी तरह मर चुका था।"
  },
  {
    "q": "If I _______ a king, I would be happy.",
    "options": [
      "was (था)",
      "am (हूँ)",
      "were (होता)",
      "would be (होगा)"
    ],
    "ans": 2,
    "explanation": "**Answer:** were (होता)\n\n**Grammar Rule:** Second Conditional (काल्पनिक या अवास्तविक वाक्यों) में, 'If' क्लॉज के साथ 'be' क्रिया का रूप हमेशा 'were' होता है, चाहे कर्ता (Subject) एकवचन (I, He, She) हो या बहुवचन।\n\n**Example:** If I were a bird, I would fly. (यदि मैं पक्षी होता, तो मैं उड़ता।)\n\n**Identification Trick:** यदि वाक्य में 'If' हो और परिणाम वाले भाग में 'would + V1' (would be) हो, तो 'If' वाले भाग में 'were' का प्रयोग करें।\n\n**Caution:** बोलचाल में लोग 'I was' का प्रयोग कर देते हैं, लेकिन परीक्षाओं में व्याकरण के अनुसार केवल 'were' ही सही है।",
    "elimination": "**was (था):** यद्यपि 'I' के साथ सामान्यतः 'was' आता है, लेकिन काल्पनिक वाक्यों में मानक व्याकरण में 'were' का ही प्रयोग होता है.\n\n**am (हूँ):** यह वास्तविक वर्तमान काल है, जबकि यह एक काल्पनिक स्थिति है (मैं वास्तव में राजा नहीं हूँ).\n\n**would be (होगा):** 'If' वाले हिस्से में 'would' का प्रयोग नहीं किया जाता जब तक कि वह परिणामी क्लॉज न हो।"
  },
  {
    "q": "I wish I _______ a king.",
    "options": [
      "was (था)",
      "were (होता)",
      "am (हूँ)",
      "would be (होगा)"
    ],
    "ans": 1,
    "explanation": "**Answer:** were (होता)\n\n**Grammar Rule:** 'I wish' (मेरी इच्छा है/काश) के साथ जब हम वर्तमान की कोई अवास्तविक या असंभव इच्छा व्यक्त करते हैं, तो हमेशा Subjunctive Mood (were) का प्रयोग करते हैं, चाहे कर्ता कोई भी हो।\n\n**Example:** I wish he were the leader of my party. (काश वह मेरी पार्टी का नेता होता।)\n\n**Identification Trick:** वाक्य की शुरुआत 'I wish' से हो, तो अवास्तविक इच्छा के लिए हमेशा 'were' का चुनाव करें।\n\n**Caution:** 'I' के साथ साधारणतः 'was' लगता है, लेकिन 'I wish' के बाद 'was' का प्रयोग व्याकरण के अनुसार गलत माना जाता है।",
    "elimination": "**was (था):** काल्पनिक इच्छाओं को दर्शाने के लिए व्याकरणिक रूप से 'were' को 'was' से बेहतर और मानक माना जाता है।\n\n**am (हूँ):** यह वास्तविक वर्तमान स्थिति को दिखाता है, जबकि यह अवास्तविक इच्छा है।\n\n**would be (होगा):** यह भविष्य की संभावना को दिखाता है, वर्तमान की अवास्तविक स्थिति को नहीं।"
  },
  {
    "q": "I _______ here since 1980.",
    "options": [
      "am living (रह रहा हूँ)",
      "have been living (रहता आ रहा हूँ / रह रहा हूँ)",
      "lived (रहा)",
      "live (रहता हूँ)"
    ],
    "ans": 1,
    "explanation": "**Answer:** have been living (रहता आ रहा हूँ / रह रहा हूँ)\n\n**Grammar Rule:** जब कोई कार्य भूतकाल में शुरू हुआ हो और वर्तमान समय तक जारी हो, और उसके साथ 'since' या 'for' लगा हो, तो Present Perfect Continuous Tense (has/have + been + V-ing) का प्रयोग किया जाता है।\n\n**Example:** It has been raining since morning. (सुबह से वर्षा हो रही है।)\n\n**Identification Trick:** वाक्य में 'since + starting point of time' (जैसे since 1980) होने पर Present Perfect Continuous Tense का प्रयोग करें।\n\n**Caution:** 'since' या 'for' वाले वाक्य में Present Continuous (am living) का प्रयोग व्याकरण के नियमों के अनुसार सर्वथा अशुद्ध है।",
    "elimination": "**am living (रह रहा हूँ):** यह Present Continuous है। 'since 1980' समय सूचक शब्द होने के कारण यहाँ continuous tense नहीं आ सकता।\n\n**lived (रहा):** यह Simple Past है। यह क्रिया को भूतकाल में ही समाप्त दिखाता है, जबकि 'since 1980' दिखाता है कि रहना अभी भी जारी है।\n\n**live (रहता हूँ):** यह Simple Present है। यह वर्तमान की सामान्य आदत दिखाता है, समय के साथ जारी कार्य को नहीं।"
  },
  {
    "q": "He _______ yet.",
    "options": [
      "has not returned (अभी तक नहीं लौटा है)",
      "did not return (नहीं लौटा)",
      "does not return (नहीं लौटता है)",
      "had not returned (नहीं लौटा था)"
    ],
    "ans": 0,
    "explanation": "**Answer:** has not returned (अभी तक नहीं लौटा है)\n\n**Grammar Rule:** 'yet' (अभी तक) का प्रयोग सामान्यतः Present Perfect Tense के नकारात्मक (negative) या प्रश्नवाचक (interrogative) वाक्यों में किया जाता है, जो यह दर्शाता है कि कोई अपेक्षित कार्य अभी तक पूरा नहीं हुआ है।\n\n**Example:** She has not come yet. (वह अभी तक नहीं आई है।)\n\n**Identification Trick:** वाक्य के अंत में 'yet' होने पर Present Perfect Tense (has/have + V3) का प्रयोग करें।\n\n**Caution:** 'yet' के साथ Simple Past Tense (did not return) का प्रयोग मानक अंग्रेजी में गलत माना जाता है।",
    "elimination": "**did not return (नहीं लौटा):** यह Simple Past है। 'yet' के साथ भूतकाल की क्रिया का प्रयोग व्याकरण के नियमों के अनुसार अनुचित है।\n\n**does not return (नहीं लौटता है):** यह Simple Present है। यह सामान्य आदत को दिखाता है, जबकि 'yet' वर्तमान में अपेक्षित कार्य की अपूर्णता को दर्शाता है।\n\n**had not returned (नहीं लौटा था):** यह Past Perfect है, जो भूतकाल में किसी अन्य समय से पहले के संदर्भ को दिखाता है।"
  },
  {
    "q": "She _______ the television now.",
    "options": [
      "watches (देखती है)",
      "is watching (देख रही है)",
      "watched (देखा)",
      "has watched (देख चुकी है)"
    ],
    "ans": 1,
    "explanation": "**Answer:** is watching (देख रही है)\n\n**Grammar Rule:** Present Continuous Tense (is/am/are + V-ing) का प्रयोग उन कार्यों के लिए होता है जो बोलने के समय (at the time of speaking) चल रहे हों।\n\n**Example:** I am reading a newspaper now. (मैं अब अखबार पढ़ रहा हूँ।)\n\n**Identification Trick:** वाक्य में 'now', 'at present', या 'at this moment' जैसे शब्द दिखने पर Present Continuous Tense का प्रयोग करें।\n\n**Caution:** 'now' (अब) तात्कालिकता को दर्शाता है, इसलिए इसके साथ आदत दर्शाने वाले Simple Present (watches) का प्रयोग न करें।",
    "elimination": "**watches (देखती है):** यह Simple Present है, जो रोज़मर्रा की आदत को दर्शाता है, वर्तमान क्षण की क्रिया को नहीं।\n\n**watched (देखा):** यह Simple Past है, जो भूतकाल की क्रिया को दर्शाता है, जबकि वाक्य में 'now' वर्तमान को दर्शा रहा है।\n\n**has watched (देख चुकी है):** यह Present Perfect है, जो क्रिया के समाप्त होने को दिखाता है, जबकि क्रिया अभी जारी है।"
  },
  {
    "q": "She _______ me for a long time.",
    "options": [
      "does not see (नहीं देखती है)",
      "has not seen (नहीं देखा है)",
      "did not see (नहीं देखा)",
      "is not seeing (नहीं देख रही है)"
    ],
    "ans": 1,
    "explanation": "**Answer:** has not seen (नहीं देखा है)\n\n**Grammar Rule:** जब कोई स्थिति या कार्य भूतकाल से लेकर वर्तमान तक जारी न हुआ हो या घटित न हुआ हो, और वाक्य में 'for + time duration' (जैसे for a long time) लगा हो, तो Present Perfect Tense (has/have + V3) का प्रयोग होता है। 'see' (मिलने/देखने के अर्थ में) का प्रयोग Continuous tense में नहीं होता।\n\n**Example:** We have known each other for ten years. (हम एक-दूसरे को दस वर्षों से जानते हैं।)\n\n**Identification Trick:** वाक्य में 'for a long time' होने पर Present Perfect (has/have + V3) का प्रयोग करें।\n\n**Caution:** 'for/since' वाले नकारात्मक वाक्यों में भी Simple Present (does not see) का प्रयोग गलत है।",
    "elimination": "**does not see (नहीं देखती है):** यह Simple Present है। 'for a long time' के साथ वर्तमान काल की इस सामान्य क्रिया का प्रयोग अनुचित है।\n\n**did not see (नहीं देखा):** यह Simple Past है। यह केवल भूतकाल की बात करता है, वर्तमान से कोई जुड़ाव नहीं दिखाता।\n\n**is not seeing (नहीं देख रही है):** 'see' एक stative verb (मानसिक या संवेदी क्रिया) है जिसका प्रयोग continuous tense में सामान्यतः नहीं किया जाता।"
  },
  {
    "q": "They _______ here a month ago.",
    "options": [
      "came (आए)",
      "have come (आए हैं)",
      "come (आते हैं)",
      "had come (आए थे)"
    ],
    "ans": 0,
    "explanation": "**Answer:** came (आए)\n\n**Grammar Rule:** जब वाक्य में भूतकाल के किसी निश्चित समय या समय अवधि के बाद 'ago' (जैसे a month ago) का प्रयोग हो, तो हमेशा Simple Past Tense (V2) का ही प्रयोग किया जाता है।\n\n**Example:** He left the city two days ago. (वह दो दिन पहले शहर से चला गया।)\n\n**Identification Trick:** वाक्य में 'ago' शब्द देखते ही सीधे Verb की 2nd form (came) का चयन करें।\n\n**Caution:** 'ago' के साथ Present Perfect (have come) का प्रयोग व्याकरण की दृष्टि से पूर्णतः वर्जित है।",
    "elimination": "**have come (आए हैं):** यह Present Perfect Tense है, जिसका प्रयोग निश्चित भूतकाल सूचक शब्द 'ago' के साथ नहीं किया जा सकता।\n\n**come (आते हैं):** यह Simple Present है, जो वर्तमान को दर्शाता है, जबकि 'a month ago' भूतकाल का समय है।\n\n**had come (आए थे):** यह Past Perfect है। सामान्य रूप से 'ago' के साथ Past Perfect का प्रयोग तब तक नहीं होता जब तक भूतकाल के किसी अन्य संदर्भ की तुलना न हो।"
  },
  {
    "q": "She _______ to the movies every Sunday.",
    "options": [
      "goes (जाती है)",
      "is going (जा रही है)",
      "went (गई)",
      "go (जाना)"
    ],
    "ans": 0,
    "explanation": "**Answer:** goes (जाती है)\n\n**Grammar Rule:** जब कोई कार्य नियमित रूप से, अभ्यासगत रूप से या हर निश्चित अंतराल पर होता हो (habitual or repeated action), तो उसके लिए Simple Present Tense (V1/V5) का प्रयोग किया जाता है। 'She' (एकवचन कर्ता) के साथ 'goes' (V5) का प्रयोग होगा।\n\n**Example:** I get up everyday at five o'clock. (मैं रोज़ पाँच बजे उठता हूँ।)\n\n**Identification Trick:** वाक्य में 'every Sunday', 'every day', 'usually' जैसे शब्द होने पर Simple Present Tense का चुनाव करें।\n\n**Caution:** आदत दर्शाने वाले 'every Sunday' के साथ continuous tense (is going) का प्रयोग अनुचित है।",
    "elimination": "**is going (जा रही है):** यह Present Continuous Tense है। यह तात्कालिक कार्य को दिखाता है, न कि नियमित रविवार की आदत को।\n\n**went (गई):** यह Simple Past है। यह भूतकाल की एक घटना को दिखाता है, जबकि 'every Sunday' नियमित आदत को दर्शाता है।\n\n**go (जाना):** यह Verb की 1st form (Plural Verb) है। 'She' एकवचन कर्ता है, इसलिए 'go' का प्रयोग व्याकरण के अनुसार गलत है।"
  },
  {
    "q": "My father _______ seventy next month.",
    "options": [
      "will be (होंगे)",
      "is (हैं)",
      "would be (होते)",
      "was (थे)"
    ],
    "ans": 0,
    "explanation": "**Answer:** will be (होंगे)\n\n**Grammar Rule:** भविष्य में किसी निश्चित समय पर होने वाली किसी सामान्य स्थिति या तथ्य (future fact) को दर्शाने के लिए Simple Future Tense (will/shall + be) का प्रयोग किया जाता है।\n\n**Example:** He will be twenty next year. (वह अगले वर्ष बीस वर्ष का होगा।)\n\n**Identification Trick:** वाक्य में 'next month', 'next year', 'tomorrow' होने पर भविष्य काल की क्रिया 'will be' का प्रयोग करें।\n\n**Caution:** 'next month' भविष्य का सूचक है, इसलिए यहाँ वर्तमान काल (is) का प्रयोग नहीं किया जाना चाहिए।",
    "elimination": "**is (हैं):** यह Simple Present है। चूँकि घटना अगले महीने (next month) होने वाली है, इसलिए वर्तमान की क्रिया गलत है।\n\n**would be (होते):** यह काल्पनिक या भूतकाल के भविष्य को दर्शाता है, जबकि यह एक वास्तविक भविष्य का तथ्य है।\n\n**was (थे):** यह Simple Past है, जो भूतकाल को दर्शाता है, जबकि 'next month' आने वाले समय को दिखाता है।"
  },
  {
    "q": "He _______ the train last night.",
    "options": [
      "has missed (छोड़ चुका है)",
      "missed (छूट गई / छोड़ दी)",
      "misses (छोड़ता है)",
      "had missed (छोड़ चुका था)"
    ],
    "ans": 1,
    "explanation": "**Answer:** missed (छूट गई / छोड़ दी)\n\n**Grammar Rule:** जब वाक्य में भूतकाल के किसी निश्चित समय (जैसे last night, yesterday, in 1947 आदि) का उल्लेख हो, तो वाक्य में Simple Past Tense (V2) का प्रयोग किया जाता है।\n\n**Example:** She missed the train last night. (कल रात उसकी ट्रेन छूट गई थी।)\n\n**Identification Trick:** वाक्य में 'last night', 'last week', 'last year' दिखने पर सीधे Simple Past Tense (Verb की 2nd form) का प्रयोग करें।\n\n**Caution:** 'last night' जैसे निश्चित समय सूचक शब्दों के साथ Present Perfect (has missed) का प्रयोग बिल्कुल न करें।",
    "elimination": "**has missed (छोड़ चुका है):** यह Present Perfect है। 'last night' जैसे भूतकाल के निश्चित समय के साथ Present Perfect का प्रयोग व्याकरण के अनुसार गलत है।\n\n**misses (छोड़ता है):** यह Simple Present (V5) है। 'last night' अतीत की बात है, इसलिए वर्तमान काल गलत है।\n\n**had missed (छोड़ चुका था):** यह Past Perfect है। जब तक भूतकाल के किसी अन्य कार्य का उल्लेख न हो, तब तक केवल 'last night' के साथ Past Perfect का प्रयोग नहीं किया जाता।"
  }
];

fs.writeFileSync('C:/Users/Desktop/.gemini/antigravity/scratch/out_se_batch1.json', JSON.stringify(mcqs, null, 2), 'utf8');
console.log('Successfully wrote out_se_batch1.json');
