const questionSets = {
  final: [
    {
      topic: "Imperative · लोट्",
      prompt: "“हे द्वारपाल! त्वम् अत्र अतिथिम् ___।” Choose the correct form of आङ् + नी.",
      promptSa: "हे द्वारपाल! त्वम् अत्र अतिथिम् ___। आङ् + नी धातोः उचितं रूपं चिनुत।",
      options: ["आनयत", "आनय", "आनयात्", "आनयाव"],
      correct: 1,
      explanation: "The subject is त्वम् in the imperative; the singular लोट् form is आनय."
    },
    {
      topic: "Present tense · लट्",
      prompt: "“अहं पुस्तकं ___।” Choose the correct form of पठ्.",
      promptSa: "अहं पुस्तकं ___। पठ्-धातोः उचितं रूपं चिनुत।",
      options: ["पठामि", "पठसि", "पठति", "पठामः"],
      correct: 0,
      explanation: "For अहम्, first-person singular of पठ् in लट् is पठामि."
    },
    {
      topic: "Past tense · लङ्",
      prompt: "“अहं ह्यः मन्दिरम् ___।” Choose the correct form of गम्.",
      promptSa: "अहं ह्यः मन्दिरम् ___। गम्-धातोः उचितं लङ्-रूपं चिनुत।",
      options: ["गच्छामि", "अगच्छाम्", "अगच्छम्", "गच्छिष्यामि"],
      correct: 2,
      explanation: "अहम्, ह्यः and लङ् require the first-person singular past form अगच्छम्."
    },
    {
      topic: "Future tense · लृट्",
      prompt: "“यूयं कुशलाभ्यः उपायनं ___।” Choose the correct form of स्वीकृ.",
      promptSa: "यूयं कुशलाभ्यः उपायनं ___। स्वीकृ-धातोः उचितं लृट्-रूपं चिनुत।",
      options: ["स्वीकरिष्यथ", "स्वीकरिष्यतः", "स्वीकरिष्यामः", "स्वीकरिष्यसि"],
      correct: 0,
      explanation: "स्वीकृ meaning “accept” uses लृट्; for यूयम्, the form is स्वीकरिष्यथ."
    },
    {
      topic: "Potential · विधिलिङ्",
      prompt: "Choose the correct potential form: “बालकाः उद्याने ___।”",
      promptSa: "उचितं विधिलिङ्-रूपं चिनुत: बालकाः उद्याने ___।",
      options: ["क्रीडन्ति", "क्रीडेताम्", "क्रीडेयुः", "क्रीडेम"],
      correct: 2,
      explanation: "The plural third-person subject बालकाः takes क्रीडेयुः in विधिलिङ्."
    },
    {
      topic: "Future · dual",
      prompt: "“युवां बालकाय पुस्तकं ___।” Choose the correct future form of दा.",
      promptSa: "युवां बालकाय पुस्तकं ___। दा-धातोः उचितं लृट्-रूपं चिनुत।",
      options: ["दास्यथः", "दास्यथ", "दास्यावः", "दास्यतः"],
      correct: 0,
      explanation: "For the dual second person, युवाम्, the लृट् form of दा is दास्यथः."
    },
    {
      topic: "Vibhakti · instrumental",
      prompt: "“उद्यानपालकौ द्रोणीभ्यां जलम् ___।” Choose the correct verb.",
      promptSa: "उद्यानपालकौ द्रोणीभ्यां जलम् ___। उचितं क्रियापदं चिनुत।",
      options: ["आनयताम्", "आनयतः", "आनयत", "आनयन्ति"],
      correct: 0,
      explanation: "उद्यानपालकौ is dual, and द्रोणीभ्याम् is instrumental dual. The dual imperative verb is आनयताम्."
    },
    {
      topic: "Vibhakti · dative",
      prompt: "Complete: “माता रुदितवते शिशवे दुग्धं ___।”",
      promptSa: "वाक्यं पूरयत: माता रुदितवते शिशवे दुग्धं ___।",
      options: ["दत्तवती", "ददाति", "ददतु", "ददुः"],
      correct: 0,
      explanation: "The sentence is past tense. रुदितवते and शिशवे are dative forms; दत्तवती agrees with माता."
    },
    {
      topic: "Neuter noun · वस्तु",
      prompt: "Which is the correct instrumental singular form of वस्तु?",
      promptSa: "वस्तु-शब्दस्य तृतीया-एकवचनरूपं किम्?",
      options: ["वस्तुना", "वस्तुम्", "वस्तुनोः", "वस्तुभिः"],
      correct: 0,
      explanation: "The worksheet lists वस्तु, वस्तुम्, वस्तुना, वस्तुनः for nominative, accusative, instrumental and genitive singular."
    },
    {
      topic: "Neuter noun · dual",
      prompt: "Choose the correct pair for “the two objects.”",
      promptSa: "द्वयोः वस्तुनोः कृते उचितं रूपं चिनुत।",
      options: ["वस्तुः वस्तवः", "वस्तुनी", "वस्तूनि", "वस्तुभ्याम्"],
      correct: 1,
      explanation: "वस्तु is neuter and its nominative/accusative dual is वस्तुनी."
    },
    {
      topic: "Sandhi · Ayādi",
      prompt: "In Ayādi Sandhi, what does ओ change to before a following vowel?",
      promptSa: "अयादि-सन्धौ परवर्तिनि स्वरवर्णे ओकारस्य स्थाने किं भवति?",
      options: ["अय्", "अव्", "आय्", "आव्"],
      correct: 1,
      explanation: "The Ayādi substitutions are ए → अय्, ओ → अव्, ऐ → आय्, and औ → आव्."
    },
    {
      topic: "Sandhi · Savarṇa",
      prompt: "Which is the Savarṇa Dīrgha result of यदि + इच्छति?",
      promptSa: "यदि + इच्छति इत्यस्य सवर्णदीर्घसन्धिना निष्पन्नं रूपं किम्?",
      options: ["यदिच्छति", "यदीच्छति", "यद्यिच्छति", "यदेष्छति"],
      correct: 1,
      explanation: "इ + इ combine into the long vowel ई, giving यदीच्छति."
    },
    {
      topic: "Sandhi · Pūrvarūpa",
      prompt: "“हृदये अस्ति” should become:",
      promptSa: "हृदये + अस्ति इत्यस्य उचितं सन्धिरूपं चिनुत।",
      options: ["हृदयाऽस्ति", "हृदयेऽस्ति", "हृदयास्ति", "हृदयवस्ति"],
      correct: 1,
      explanation: "Final ए before short अ takes Pūrvarūpa and is written with avagraha: हृदयेऽस्ति."
    },
    {
      topic: "Compound · गुरु उपदेश",
      prompt: "Which is the correct Sandhi joining गुरु + उपदेशम्?",
      promptSa: "गुरु + उपदेशम् इत्योः सन्धिना निष्पन्नं उचितं रूपं किम्?",
      options: ["गुरू उपदेशम्", "गुवुर् उपदेशम्", "गुरूपदेशम्", "गुरवुपदेशम्"],
      correct: 2,
      explanation: "The exercise gives गुरूपदेशम् as the correct joined form."
    },
    {
      topic: "क्तवतु participle",
      prompt: "Choose the क्तवतु form that agrees with masculine plural बालकाः: बालकाः ___। (क्रीड्)",
      promptSa: "बालकाः इत्यनेन सह सङ्गतं पुल्लिङ्ग-बहुवचनस्य क्तवतु-रूपं चिनुत: बालकाः ___। (क्रीड्)",
      options: ["क्रीडितवन्तः", "क्रीडितवान्", "क्रीडितवती", "क्रीडितवत्"],
      correct: 0,
      explanation: "क्तवतु agrees with its subject. Masculine plural बालकाः takes क्रीडितवन्तः."
    },
    {
      topic: "क्तवतु · case agreement",
      prompt: "“ग्रामे दीर्घकालम् ___ वृद्धेषु अस्माकम् आदरः अस्ति।” Choose the क्तवतु form of नि + वस्.",
      promptSa: "ग्रामे दीर्घकालम् ___ वृद्धेषु अस्माकम् आदरः अस्ति। नि + वस् धातोः क्तवतु-रूपं चिनुत।",
      options: ["निवसितवत्सु", "निवसितवद्भः", "निवसितवती", "निवसितवान्"],
      correct: 0,
      explanation: "वृद्धेषु is masculine locative plural, so निवसितवत्सु agrees in locative plural."
    },
    {
      topic: "Root identification",
      prompt: "The form पश्यति comes from which root?",
      promptSa: "पश्यति इति रूपं कस्मात् धातोः निष्पद्यते?",
      options: ["पश्", "दृश्", "श्य्", "दश्"],
      correct: 1,
      explanation: "पश्यति is derived from the verbal root दृश् (“to see”)."
    },
    {
      topic: "Question words",
      prompt: "The answer is “तौ दूरवाण्यौ.” Which question word is correct?",
      promptSa: "उत्तरं तौ दूरवाण्यौ इति अस्ति। उचितं प्रश्नवाचकपदं चिनुत।",
      options: ["ते के?", "ते कौ?", "तौ के?", "तौ कौ?"],
      correct: 3,
      explanation: "दूरवाण्यौ is a neuter dual; तौ कौ? is the correct dual interrogative match."
    },
    {
      topic: "Sentence agreement",
      prompt: "“बाला प्रातःकाले पञ्चवादने ___।” Which past form agrees with बाला?",
      promptSa: "बाला प्रातःकाले पञ्चवादने ___। बाला इत्यनेन सह सङ्गतं भूतकालिकं रूपं चिनुत।",
      options: ["उदतिष्ठताम्", "उत्तिष्ठितवन्तौ", "उत्थितवती", "उत्तस्थुः"],
      correct: 2,
      explanation: "बाला is feminine singular. उत्थितवती is the appropriate feminine क्तवतु form."
    },
    {
      topic: "Pronouns",
      prompt: "Complete the sequence: अहम् — ___ — वयम्.",
      promptSa: "क्रमं पूरयत: अहम् — ___ — वयम्।",
      options: ["माम्", "आवम्", "अवाम्", "आवाम्"],
      correct: 3,
      explanation: "The pronoun sequence is अहम् — आवाम् — वयम् for first-person singular, dual and plural."
    },
    {
      topic: "Present tense · लट्",
      prompt: "Choose the correct form: “बालकः पाठं ___।” (पठ्)",
      promptSa: "उचितं रूपं चिनुत: बालकः पाठं ___। (पठ्)",
      options: ["पठसि", "पठति", "पठामि", "पठन्ति"],
      correct: 1,
      explanation: "बालकः is third-person singular, so पठ् in लट् is पठति."
    },
    {
      topic: "Present tense · first-person plural",
      prompt: "Complete: “वयं संस्कृतव्याकरणं ___।” (पठ्)",
      promptSa: "वाक्यं पूरयत: वयं संस्कृतव्याकरणं ___। (पठ्)",
      options: ["पठावः", "पठामः", "पठथः", "पठन्ति"],
      correct: 1,
      explanation: "वयम् is first-person plural; the present form of पठ् is पठामः."
    },
    {
      topic: "Present tense · dual agreement",
      prompt: "Complete: “शिक्षकौ युवां ___।” (प्रच्छ्)",
      promptSa: "वाक्यं पूरयत: शिक्षकौ युवां ___। (प्रच्छ्)",
      options: ["पृच्छतः", "पृच्छथः", "पृच्छति", "पृच्छन्ति"],
      correct: 0,
      explanation: "शिक्षकौ is the third-person dual subject; the matching present form is पृच्छतः."
    },
    {
      topic: "Future tense · second-person dual",
      prompt: "Complete: “श्वः युवां देवाय पुष्पाणि ___।” (दा)",
      promptSa: "वाक्यं पूरयत: श्वः युवां देवाय पुष्पाणि ___। (दा)",
      options: ["दास्यथ", "दास्यथः", "दास्यावः", "दास्यतः"],
      correct: 1,
      explanation: "युवाम् is second-person dual; the future form of दा is दास्यथः."
    },
    {
      topic: "Future tense · second-person plural",
      prompt: "Complete: “यूयं विद्यालयं ___।” (गम्)",
      promptSa: "वाक्यं पूरयत: यूयं विद्यालयं ___। (गम्)",
      options: ["गमिष्यथः", "गमिष्यतः", "गमिष्यथ", "गमिष्यत"],
      correct: 2,
      explanation: "यूयम् is second-person plural; the future form of गम् is गमिष्यथ."
    },
    {
      topic: "Past tense · second-person plural",
      prompt: "Complete: “यूयं ह्यः विद्यालयम् ___।” (गम्)",
      promptSa: "वाक्यं पूरयत: यूयं ह्यः विद्यालयम् ___। (गम्)",
      options: ["अगच्छत", "अगच्छथः", "अगच्छताम्", "अगच्छन्"],
      correct: 0,
      explanation: "यूयम् is second-person plural; the लङ् form of गम् is अगच्छत."
    },
    {
      topic: "Imperative · third-person plural",
      prompt: "Complete the instruction: “शिशवः सम्यक् ___।” (हस्)",
      promptSa: "आज्ञावाक्यं पूरयत: शिशवः सम्यक् ___। (हस्)",
      options: ["हसत", "हसन्तु", "हसतु", "हसतम्"],
      correct: 1,
      explanation: "For a third-person plural command, लोट् uses हसन्तु."
    },
    {
      topic: "Potential · first-person plural",
      prompt: "Complete: “वयं सदा सत्यं ___।” (वद्)",
      promptSa: "वाक्यं पूरयत: वयं सदा सत्यं ___। (वद्)",
      options: ["वदेत्", "वदेयम्", "वदेम", "वदेयुः"],
      correct: 2,
      explanation: "वयम् is first-person plural; the विधिलिङ् form is वदेम."
    },
    {
      topic: "Root identification",
      prompt: "Which verbal root gives the present-tense form पिबति?",
      promptSa: "पिबति इति वर्तमानकालिकं रूपं कस्मात् धातोः निष्पद्यते?",
      options: ["पा", "पठ्", "पिब्", "पी"],
      correct: 0,
      explanation: "पिबति is the present form derived from the root पा (“to drink”)."
    },
    {
      topic: "Upasarga · अव",
      prompt: "Complete: “अहं संस्कृतम् ___।” (अव + गम्)",
      promptSa: "वाक्यं पूरयत: अहं संस्कृतम् ___। (अव + गम्)",
      options: ["अवगच्छामि", "अवगच्छति", "अवचिनोमि", "अवगच्छसि"],
      correct: 0,
      explanation: "अहम् is first-person singular, so the correct form is अवगच्छामि."
    },
    {
      topic: "Upasarga · अप",
      prompt: "Choose the verb meaning “removes”: गुरुः शिष्यस्य अज्ञानम् ___।",
      promptSa: "‘दूरीकरोति’ इत्यर्थे उचितं क्रियापदं चिनुत: गुरुः शिष्यस्य अज्ञानम् ___।",
      options: ["उपहरति", "अपहरति", "उपहरतः", "अपहरतः"],
      correct: 1,
      explanation: "अप + हृ forms अपहरति, “takes away/removes”; the singular verb agrees with गुरु:."
    },
    {
      topic: "गुरु · genitive dual",
      prompt: "Complete: “___ आज्ञां श्रुत्वा छात्राः पठन्ति।” (गुरु, two teachers)",
      promptSa: "द्वयोः गुरूणां षष्ठी-द्विवचनरूपेण वाक्यं पूरयत: ___ आज्ञां श्रुत्वा छात्राः पठन्ति।",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरुषु"],
      correct: 2,
      explanation: "The command belongs to two teachers, requiring षष्ठी द्विवचन: गुर्वोः."
    },
    {
      topic: "रवि · dative singular",
      prompt: "Complete the salutation: “ॐ ___ नमः।” (रवि)",
      promptSa: "नमस्कारवाक्यं पूरयत: ॐ ___ नमः। (रवि)",
      options: ["रवेः", "रवये", "रविना", "रविम्"],
      correct: 1,
      explanation: "नमः takes चतुर्थी; the dative singular form of रवि is रवये."
    },
    {
      topic: "इष्टिका · instrumental plural",
      prompt: "Complete: “गृहम् ___ निर्मितम्।” (इष्टिका)",
      promptSa: "वाक्यं पूरयत: गृहम् ___ निर्मितम्। (इष्टिका)",
      options: ["इष्टिकाभिः", "इष्टिकाः", "इष्टिकयोः", "इष्टिकेभ्यः"],
      correct: 0,
      explanation: "The house is built with bricks, so तृतीया बहुवचन इष्टिकाभिः is used."
    },
    {
      topic: "देश · dative singular",
      prompt: "Complete: “सैनिकः ___ जीवनम् अर्पयति।” (देश)",
      promptSa: "वाक्यं पूरयत: सैनिकः ___ जीवनम् अर्पयति। (देश)",
      options: ["देशम्", "देशः", "देशात्", "देशाय"],
      correct: 3,
      explanation: "देश is the recipient of the soldier's dedication; चतुर्थी एकवचन is देशाय."
    },
    {
      topic: "सर्प · ablative singular",
      prompt: "Complete: “मूषकः ___ भीतः।” (सर्प)",
      promptSa: "वाक्यं पूरयत: मूषकः ___ भीतः। (सर्प)",
      options: ["सर्पेण", "सर्पात्", "सर्पे", "सर्पम्"],
      correct: 1,
      explanation: "पञ्चमी expresses the source of fear: सर्पात्."
    },
    {
      topic: "वाणी · instrumental singular",
      prompt: "Complete: “बालिका मधुरया ___ उत्तरं वदति।” (वाणी)",
      promptSa: "वाक्यं पूरयत: बालिका मधुरया ___ उत्तरं वदति। (वाणी)",
      options: ["वाण्या", "वाणीम्", "वाण्यै", "वाणीनाम्"],
      correct: 0,
      explanation: "The voice is the means of speaking, so तृतीया एकवचन is वाण्या."
    },
    {
      topic: "वस्तु · genitive plural",
      prompt: "Which is the genitive plural form meaning “of the objects”?",
      promptSa: "वस्तु-शब्दस्य षष्ठी-बहुवचनरूपं किम्?",
      options: ["वस्तूनि", "वस्तूनाम्", "वस्तुभिः", "वस्तुषु"],
      correct: 1,
      explanation: "वस्तूनाम् is षष्ठी बहुवचन, meaning “of the objects.”"
    },
    {
      topic: "वस्तु · neuter plural",
      prompt: "Choose the nominative/accusative plural form of वस्तु.",
      promptSa: "वस्तु-शब्दस्य प्रथमा-द्वितीया-बहुवचनरूपं चिनुत।",
      options: ["वस्तवः", "वस्तूनि", "वस्तुभिः", "वस्तूनाम्"],
      correct: 1,
      explanation: "For neuter nouns, nominative and accusative plural are identical; वस्तु becomes वस्तूनि."
    },
    {
      topic: "वस्तु · instrumental singular",
      prompt: "Choose the instrumental singular form of वस्तु.",
      promptSa: "वस्तु-शब्दस्य तृतीया-एकवचनरूपं चिनुत।",
      options: ["वस्तुना", "वस्तुम्", "वस्तुनः", "वस्तुभिः"],
      correct: 0,
      explanation: "वस्तुना is तृतीया एकवचन, used for “with/by an object.”"
    },
    {
      topic: "गुरु · nominative dual",
      prompt: "Complete: “___ गुरुकुले स्तः।” (गुरु, two teachers)",
      promptSa: "द्वयोः गुरूणां प्रथमा-द्विवचनरूपेण वाक्यं पूरयत: ___ गुरुकुले स्तः।",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरवः"],
      correct: 0,
      explanation: "The two teachers are the subject, so प्रथमा द्विवचन is गुरू."
    },
    {
      topic: "Adjective agreement",
      prompt: "Complete: “सा ___ शाटिकां धरति।” (सुन्दर)",
      promptSa: "वाक्यं पूरयत: सा ___ शाटिकां धरति। (सुन्दर)",
      options: ["सुन्दरः", "सुन्दरम्", "सुन्दरीं", "सुन्दरे"],
      correct: 2,
      explanation: "शाटिकाम् is feminine accusative singular; its adjective agrees as सुन्दरीं."
    },
    {
      topic: "Pronouns · dual",
      prompt: "Choose the first-person dual pronoun: अहम् — ___ — वयम्.",
      promptSa: "अहम् — ___ — वयम् इति क्रमस्य प्रथमपुरुष-द्विवचन-सर्वनाम चिनुत।",
      options: ["माम्", "आवाम्", "युवाम्", "अस्माकम्"],
      correct: 1,
      explanation: "The first-person pronouns by number are अहम् (singular), आवाम् (dual), वयम् (plural)."
    },
    {
      topic: "Savarṇa Dīrgha",
      prompt: "Choose the correct form: विद्या + आलयः = ___।",
      promptSa: "विद्या + आलयः = ___। उचितं सन्धिरूपं चिनुत।",
      options: ["विद्यायलः", "विद्यालायः", "विद्यालयः", "विद्येालयः"],
      correct: 2,
      explanation: "आ + आ combines as आ: विद्या + आलयः → विद्यालयः."
    },
    {
      topic: "Pūrvarūpa Sandhi",
      prompt: "Join “हृदये + अस्ति” using the appropriate Sandhi.",
      promptSa: "हृदये + अस्ति इत्योः उचितया सन्धिना मेलयत।",
      options: ["हृदयाऽस्ति", "हृदयेऽस्ति", "हृदयास्ति", "हृदयवस्ति"],
      correct: 1,
      explanation: "Final ए before short अ takes Pūrvarūpa; avagraha marks the elided अ: हृदयेऽस्ति."
    },
    {
      topic: "Compound Sandhi",
      prompt: "Choose the joined form of गुरु + उपदेशम्.",
      promptSa: "गुरु + उपदेशम् इत्योः संयुक्तं सन्धिरूपं चिनुत।",
      options: ["गुरू उपदेशम्", "गुवुरुपदेशम्", "गुरूपदेशम्", "गुरवुपदेशम्"],
      correct: 2,
      explanation: "The correct joined form is गुरूपदेशम्."
    },
    {
      topic: "क्तवतु · masculine plural",
      prompt: "Complete: “बालकाः ___।” (क्रीड्, past action)",
      promptSa: "भूतक्रियायाः कृते क्रीड्-धातोः क्तवतु-रूपेण वाक्यं पूरयत: बालकाः ___।",
      options: ["क्रीडितवन्तः", "क्रीडितवान्", "क्रीडितवती", "क्रीडितवत्"],
      correct: 0,
      explanation: "The masculine plural क्तवतु form agrees with बालकाः: क्रीडितवन्तः."
    },
    {
      topic: "क्तवतु · feminine singular",
      prompt: "Choose the feminine singular क्तवतु form: “बालिका ___।” (गै, past action)",
      promptSa: "गै-धातोः भूतक्रियायाः स्त्रीलिङ्ग-एकवचनस्य क्तवतु-रूपं चिनुत: बालिका ___।",
      options: ["गीतवान्", "गीतवन्तः", "गीतवती", "गीतवत्"],
      correct: 2,
      explanation: "क्तवतु agrees with the feminine singular subject बालिका: गीतवती."
    },
    {
      topic: "मातृ · genitive singular",
      prompt: "बालः ___ अनुज्ञां लब्ध्वा क्रीडनक्षेत्रं गच्छति। (मातृ)",
      promptSa: "मातृ-शब्दस्य षष्ठी-एकवचनरूपेण रिक्तस्थानं पूरयत: बालः ___ अनुज्ञां लब्ध्वा क्रीडनक्षेत्रं गच्छति।",
      options: ["मातरम्", "मातुः", "मात्रा", "मात्रे"],
      correct: 1,
      explanation: "The child receives permission from his mother; the genitive singular of मातृ is मातुः."
    },
    {
      topic: "सारथि · genitive singular",
      prompt: "महाभारतयुद्धे अर्जुनस्य ___ नाम भगवान् श्रीकृष्णः। (सारथिः)",
      promptSa: "सारथि-शब्दस्य षष्ठी-एकवचनरूपेण वाक्यं पूरयत: महाभारतयुद्धे अर्जुनस्य ___ नाम भगवान् श्रीकृष्णः।",
      options: ["सारथिनाम्", "सारथिः", "सारथेः", "सारथौ"],
      correct: 2,
      explanation: "The phrase means “the name of Arjuna's charioteer”; षष्ठी एकवचन of सारथि is सारथेः."
    },
    {
      topic: "वस्तु · declension",
      prompt: "Choose the correct four forms of वस्तु in nominative, accusative, instrumental and genitive singular.",
      promptSa: "वस्तु-शब्दस्य प्रथमा, द्वितीया, तृतीया तथा षष्ठी-एकवचनस्य चत्वारि उचितानि रूपाणि चिनुत।",
      options: ["वस्तु, वस्तु, वस्तुना, वस्तुनः", "वस्तु, वस्तुम्, वस्तुना, वस्तुनः", "वस्तु, वस्तुम्, वस्तुने, वस्तुनः", "वस्तु, वस्तुम्, वस्तुने, वस्तुनोः"],
      correct: 1,
      explanation: "The neuter वस्तु forms are वस्तु (प्रथमा), वस्तु (द्वितीया), वस्तुना (तृतीया), and वस्तुनः (षष्ठी) in singular."
    },
    {
      topic: "लङ् · past tense",
      prompt: "Complete: “अहं ह्यः मन्दिरम् ___।”",
      promptSa: "वाक्यं पूरयत: अहं ह्यः मन्दिरम् ___।",
      options: ["अगच्छामि", "अगच्छम्", "अगच्छाम", "गच्छिष्यामि"],
      correct: 1,
      explanation: "The subject अहम् plus ह्यः shows लङ्. The first-person singular past form is अगच्छम्."
    },
    {
      topic: "लङ् · sentence check",
      prompt: "Which sentence uses लङ् correctly?",
      promptSa: "लङ्-लकारस्य उचितः प्रयोगः कस्मिन् वाक्ये अस्ति?",
      options: ["ह्यः त्वं बालकाय पारितोषिकम् अददाम्", "यूयं ह्यः परीक्षायां सम्यक् लेखितुम् अशक्नुवन्", "अहं ह्यः गृहे पाकशालायां मातुः सहाय्यम् अकरवम्", "आवां परह्यः मन्दिरे श्लोकस्पर्धाम् अशृणुव"],
      correct: 2,
      explanation: "अहं अकरवम् is the correct first-person singular लङ् form: “I helped my mother yesterday.”"
    },
    {
      topic: "लृट् · dual future",
      prompt: "Complete: “श्वः युवां देवालयं गत्वा देवाय पुष्पाणि ___।”",
      promptSa: "वाक्यं पूरयत: श्वः युवां देवालयं गत्वा देवाय पुष्पाणि ___।",
      options: ["दास्यतः", "दास्यावः", "दास्यथः", "दास्यथ"],
      correct: 2,
      explanation: "युवाम् is second-person dual, so दा in लृट् takes the dual future ending दास्यथः."
    },
    {
      topic: "लृट् · future plural",
      prompt: "Which form completes “यूयं कुशलाभ्यः उपायनं ___।”?",
      promptSa: "यूयं कुशलाभ्यः उपायनं ___। वाक्यं पूरयितुं उचितं लृट्-रूपं चिनुत।",
      options: ["स्वीकरिष्यथ", "स्वीकरिष्यतः", "स्वीकरिष्यामः", "स्वीकरिष्यसि"],
      correct: 0,
      explanation: "The subject यूयम् is second-person plural, so स्वीकरिष्यथ is the correct लृट् form."
    },
    {
      topic: "विधिलिङ् · plural",
      prompt: "Choose the correct potential form: “बालकाः उद्याने ___।”",
      promptSa: "उचितं विधिलिङ्-रूपं चिनुत: बालकाः उद्याने ___।",
      options: ["क्रीडन्ति", "क्रीडेताम्", "क्रीडेयुः", "क्रीडेम"],
      correct: 2,
      explanation: "बालकाः is third-person plural. In विधिलिङ्, the correct form is क्रीडेयुः."
    },
    {
      topic: "विधिलिङ् · first-person plural",
      prompt: "Complete: “वयं सर्वदा सत्यं ___।”",
      promptSa: "वाक्यं पूरयत: वयं सर्वदा सत्यं ___।",
      options: ["वदेत्", "वदेम", "वदेयुः", "वदेयम्"],
      correct: 1,
      explanation: "For वयम्, first-person plural, the विधिलिङ् form of वद् is वदेम."
    },
    {
      topic: "वृद्धि Sandhi",
      prompt: "Join परम + औचित्यम्.",
      promptSa: "परम + औचित्यम् इत्योः सन्धिं कुरुत।",
      options: ["परमोचित्यम्", "परमौचित्यम्", "परमाचित्यम्", "परमावचित्यम्"],
      correct: 1,
      explanation: "अ + औ combines into the Vṛddhi vowel औ: परम + औचित्यम् → परमौचित्यम्."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "Which is the correct Ayādi result for विष्णो + अव?",
      promptSa: "विष्णो + अव इत्योः उचितं अयादि-सन्धिरूपं किम्?",
      options: ["विष्णोऽव", "विष्णव", "विष्णोअव", "विष्णाऽव"],
      correct: 1,
      explanation: "ओ changes to अव् before a vowel: विष्णो + अव → विष्णव."
    },
    {
      topic: "अयादि Sandhi",
      prompt: "In गो + ईशः, what substitution does ओ undergo before ई?",
      promptSa: "गो + ईशः इत्यत्र ईकारात् पूर्वम् ओकारस्य स्थाने कः आदेशः भवति?",
      options: ["अय्", "आव्", "आय्", "अव्"],
      correct: 3,
      explanation: "In अयादि Sandhi, ओ changes to अव् before a following vowel."
    },
    {
      topic: "कर्तृ · declension",
      prompt: "Choose the nominative, dative and genitive-plural forms of कर्तृ.",
      promptSa: "कर्तृ-शब्दस्य प्रथमा, चतुर्थी तथा षष्ठी-बहुवचनरूपाणि चिनुत।",
      options: ["कर्ता, कर्त्रे, कर्तॄणाम्", "कर्तारः, कर्त्रे, कर्तॄणाम्", "कर्ता, कर्तुः, कर्तॄणाम्", "कर्तारौ, कर्त्रे, कर्तृणाम्"],
      correct: 0,
      explanation: "कर्ता is the nominative singular, कर्त्रे the dative singular, and कर्तॄणाम् the genitive plural of कर्तृ."
    },
    {
      topic: "जामातृ · instrumental",
      prompt: "Complete: “श्वशुरः ___ विना भोजनं न खादति।”",
      promptSa: "जामातृ-शब्दस्य उचितं रूपं योजयित्वा वाक्यं पूरयत: श्वशुरः ___ विना भोजनं न खादति।",
      options: ["जामाता", "जामात्रा", "जामात्रिः", "जामातुः"],
      correct: 1,
      explanation: "विना accepts instrumental in this construction, and the instrumental singular of जामातृ is जामात्रा."
    },
    {
      topic: "वधू · dative singular",
      prompt: "Complete: “गुरुः ___ आशीर्वादं ददाति।”",
      promptSa: "वधू-शब्दस्य चतुर्थी-एकवचनरूपेण वाक्यं पूरयत: गुरुः ___ आशीर्वादं ददाति।",
      options: ["वधूः", "वध्वै", "वध्वाः", "वध्वाम्"],
      correct: 1,
      explanation: "The bride is the recipient of the blessing, so चतुर्थी एकवचन is वध्वै."
    },
    {
      topic: "धेनु · nominative plural",
      prompt: "Which nominative-plural form belongs to धेनु?",
      promptSa: "धेनु-शब्दस्य प्रथमा-बहुवचनरूपं किम्?",
      options: ["धेन्वः", "धेनौ", "धेनूः", "धेनवः"],
      correct: 3,
      explanation: "The nominative plural form of धेनु is धेनवः."
    },
    {
      topic: "द्रोणी · instrumental dual",
      prompt: "Complete: “उद्यानपालकौ ___ जलम् आनयताम्।”",
      promptSa: "द्रोणी-शब्दस्य तृतीया-द्विवचनरूपेण वाक्यं पूरयत: उद्यानपालकौ ___ जलम् आनयताम्।",
      options: ["द्रोण्या", "द्रोणीषु", "द्रोणीभ्याम्", "द्रोणीभिः"],
      correct: 2,
      explanation: "The two gardeners receive the action in instrumental dual, which is द्रोणीभ्याम्."
    },
    {
      topic: "क्तवतु · locative plural",
      prompt: "Choose the form for: “ग्रामे दीर्घकालम् निवस् ___ वृद्धेषु आदरः अस्ति।”",
      promptSa: "ग्रामे दीर्घकालम् निवस् ___ वृद्धेषु आदरः अस्ति। रिक्तस्थाने उचितं क्तवतु-रूपं चिनुत।",
      options: ["निवसितवत्सु", "निवसितविद्भः", "निवसितवती", "निवसितवान्"],
      correct: 0,
      explanation: "वृद्धेषु is masculine locative plural, so निवसितवत्सु agrees with that case and number."
    },
    {
      topic: "Root identification",
      prompt: "Which root gives the form पिबति?",
      promptSa: "पिबति इति रूपं कस्मात् धातोः निष्पद्यते?",
      options: ["पिब्", "पा", "पठ्", "पी"],
      correct: 1,
      explanation: "पिबति comes from the verbal root पा, meaning “to drink.”"
    },
    {
      topic: "उपसर्ग · अव",
      prompt: "Complete: “अहं संस्कृतम् ___।”",
      promptSa: "वाक्यं पूरयत: अहं संस्कृतम् ___।",
      options: ["अवगच्छामि", "अवगच्छसि", "अवगच्छति", "अवचिनोमि"],
      correct: 0,
      explanation: "अव + गम् gives अवगच्छामि for the first-person singular subject अहम्."
    },
    {
      topic: "उपसर्ग · अप",
      prompt: "Complete: “गुरुः शिष्यस्य अज्ञानम् ___।”",
      promptSa: "वाक्यं पूरयत: गुरुः शिष्यस्य अज्ञानम् ___।",
      options: ["अपहरति", "अपहरतः", "उपहरति", "उपहरतः"],
      correct: 0,
      explanation: "अप + हृ gives अपहरति, “removes”; it agrees with the third-person singular गुरु."
    },
    {
      topic: "प्रश्नवाचक · dual",
      prompt: "For the answer “तौ अश्वौ,” which question is correct?",
      promptSa: "तौ अश्वौ इति उत्तरस्य कृते उचितं प्रश्नं चिनुत।",
      options: ["एते के?", "ते के?", "तौ के?", "तौ कौ?"],
      correct: 3,
      explanation: "अश्वौ is masculine or neuter dual; तौ कौ? is the matching dual interrogative."
    }
  ],
  sandhi: [
    {
      topic: "Ayādi Sandhi",
      prompt: "तस्मै + एव → तस्मायेव — which Sandhi?",
      options: ["यण्", "अयादि", "पूर्वरूप", "वृद्धि"],
      correct: 1,
      explanation: "ऐ becomes आय् before the following vowel: तस्मै → तस्माय्, then एव gives तस्मायेव."
    },
    {
      topic: "Pūrvarūpa Sandhi",
      prompt: "वन्दे + अहम् → वन्देऽहम् — which Sandhi?",
      options: ["अयादि", "गुण", "पूर्वरूप", "दीर्घ"],
      correct: 2,
      explanation: "Word-final ए remains before short अ; the अ is represented by avagraha (ऽ)."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "सूर्यचन्द्रौ + इव becomes…",
      options: ["सूर्यचन्द्रैव", "सूर्यचन्द्राविव", "सूर्यचन्द्रौव", "सूर्यचन्द्रेव"],
      correct: 1,
      explanation: "औ changes to आव् before इ: सूर्यचन्द्रौ + इव → सूर्यचन्द्राविव."
    },
    {
      topic: "Pūrvarūpa Sandhi",
      prompt: "मृगो + अस्ति becomes…",
      options: ["मृगवस्ति", "मृगौस्ति", "मृगोऽस्ति", "मृगास्ति"],
      correct: 2,
      explanation: "Final ओ stays before short अ; the अ becomes avagraha: मृगोऽस्ति."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "बालौ + ओजस्विनौ becomes…",
      options: ["बालावोजस्विनौ", "बालोजस्विनौ", "बालौजस्विनौ", "बालायोजस्विनौ"],
      correct: 0,
      explanation: "औ changes to आव् before ओ: बालौ + ओजस्विनौ → बालावोजस्विनौ."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "गुरो + आगच्छ becomes…",
      options: ["गुरोऽगच्छ", "गुरावागच्छ", "गुरवागच्छ", "गुरागच्छ"],
      correct: 2,
      explanation: "ओ changes to अव् before आ: गुरो + आगच्छ → गुरवागच्छ."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "द्वौ + इमौ becomes…",
      options: ["द्वैइमौ", "द्वाविमौ", "द्वोमौ", "द्वेमौ"],
      correct: 1,
      explanation: "औ changes to आव् before इ: द्वौ + इमौ → द्वाविमौ."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "फले + इच्छा becomes…",
      options: ["फलैच्छा", "फलिच्छा", "फलयिच्छा", "फलेच्छा"],
      correct: 2,
      explanation: "ए changes to अय् before इ: फले + इच्छा → फलयिच्छा."
    },
    {
      topic: "Sandhi in sequence",
      prompt: "कूटस्थः + अक्षरः becomes…",
      options: ["कूटस्थाक्षरः", "कूटस्थोऽक्षरः", "कूटस्थायक्षरः", "कूटस्थश्चक्षरः"],
      correct: 1,
      explanation: "Visarga first changes to ओ before अ; then Pūrvarūpa marks the following short अ with avagraha."
    },
    {
      topic: "Sandhi in sequence",
      prompt: "क्षरः + च + अक्षरः becomes…",
      options: ["क्षरश्चाक्षरः", "क्षरोऽक्षरः", "क्षरचाक्षरः", "क्षरश्चेक्षरः"],
      correct: 0,
      explanation: "Visarga becomes स् and then श् before च (Ścutva); next अ + अ combines to आ (Dīrgha)."
    },
    {
      topic: "Visarga and Pūrvarūpa",
      prompt: "कः + अपि becomes…",
      options: ["काऽपि", "कायपि", "कोऽपि", "केऽपि"],
      correct: 2,
      explanation: "The visarga form first becomes को + अपि; word-final ओ before short अ then takes avagraha: कोऽपि."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "देवौ + इति becomes…",
      options: ["देवीति", "देवोति", "देवाविति", "देवयिति"],
      correct: 2,
      explanation: "औ becomes आव् before इ: देवौ + इति → देवाविति. देवी + इति would instead be देवीति."
    },
    {
      topic: "Yan Sandhi",
      prompt: "मातृ + ऐश्वर्यम् becomes…",
      options: ["मात्रैश्वर्यम्", "मातैश्वर्यम्", "मातुरैश्वर्यम्", "मात्रेश्वर्यम्"],
      correct: 0,
      explanation: "ऋ changes to र् before a different vowel: मातृ + ऐश्वर्यम् → मात्रैश्वर्यम्."
    },
    {
      topic: "Yan Sandhi",
      prompt: "नदी + ओघः becomes…",
      options: ["नदीघः", "नद्योघः", "नदावोघः", "नदिओघः"],
      correct: 1,
      explanation: "ई changes to य् before ओ: नदी + ओघः → नद्योघः."
    },
    {
      topic: "Vriddhi Sandhi",
      prompt: "जिह्वा + ओष्ठम् becomes…",
      options: ["जिह्वोदनम्", "जिह्वोष्ठम्", "जिह्वौष्ठम्", "जिह्वयोष्ठम्"],
      correct: 2,
      explanation: "आ + ओ combines as औ: जिह्वा + ओष्ठम् → जिह्वौष्ठम्."
    },
    {
      topic: "Guna Sandhi",
      prompt: "एक + ऊनविंशतिः becomes…",
      options: ["एकूनविंशतिः", "एकोनविंशतिः", "एकाविंशतिः", "एकोनविंशत"],
      correct: 1,
      explanation: "अ + ऊ combines as ओ under Guna Sandhi: एक + ऊनविंशतिः → एकोनविंशतिः."
    },
    {
      topic: "Dīrgha Sandhi",
      prompt: "यदि + इच्छति becomes…",
      options: ["यदिच्छति", "यदीच्छति", "यद्यिच्छति", "यदेष्छति"],
      correct: 1,
      explanation: "इ + इ combines as ई: यदि + इच्छति → यदीच्छति."
    },
    {
      topic: "Pūrvarūpa or Ayādi?",
      prompt: "दीर्घे + अहनि → दीर्घेऽहनि. Why not Ayādi?",
      options: [
        "Final ए is followed by short अ, so Pūrvarūpa applies.",
        "ए always becomes अय् before a vowel.",
        "The two vowels combine as ए.",
        "This is Visarga Sandhi."
      ],
      correct: 0,
      explanation: "Pūrvarūpa applies specifically when final ए or ओ is followed by short अ. Other following vowels trigger Ayādi."
    },
    {
      topic: "Vṛddhi Sandhi",
      prompt: "परम + औचित्यम् becomes…",
      options: ["परमोचित्यम्", "परमौचित्यम्", "परमायचित्यम्", "परमौऔचित्यम्"],
      correct: 1,
      explanation: "अ + औ combines as औ under Vṛddhi Sandhi: परम + औचित्यम् → परमौचित्यम्."
    },
    {
      topic: "Yaṇ Sandhi",
      prompt: "इति + आदि becomes…",
      options: ["इत्यादि", "इतीदि", "इत्यदि", "इतादि"],
      correct: 0,
      explanation: "इ changes to य् before a different vowel: इति + आदि → इत्यादि."
    },
    {
      topic: "Vṛddhi Sandhi",
      prompt: "महा + ऐश्वर्यम् becomes…",
      options: ["महैश्वर्यम्", "महेश्वर्यम्", "महायैश्वर्यम्", "महाऐश्वर्यम्"],
      correct: 0,
      explanation: "आ + ऐ combines as ऐ under Vṛddhi Sandhi: महा + ऐश्वर्यम् → महैश्वर्यम्."
    },
    {
      topic: "Guṇa Sandhi",
      prompt: "देव + इन्द्रः becomes…",
      options: ["देवेन्द्रः", "देवैन्द्रः", "देवयिन्द्रः", "देविन्द्रः"],
      correct: 0,
      explanation: "अ + इ combines as ए under Guṇa Sandhi: देव + इन्द्रः → देवेन्द्रः."
    },
    {
      topic: "Savarṇa Dīrgha",
      prompt: "विद्या + आलयः becomes…",
      options: ["विद्यायलः", "विद्यालायः", "विद्यालयः", "विद्येालयः"],
      correct: 2,
      explanation: "आ + आ combines as आ under Savarṇa Dīrgha: विद्या + आलयः → विद्यालयः."
    },
    {
      topic: "Yaṇ Sandhi",
      prompt: "सु + आगतम् becomes…",
      options: ["सुआगतम्", "स्वागतम्", "सवागतम्", "सौगतम्"],
      correct: 1,
      explanation: "उ changes to व् before a different vowel: सु + आगतम् → स्वागतम्."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "In Ayādi Sandhi, what does ओ change to before a following vowel?",
      options: ["अय्", "अव्", "आय्", "आव्"],
      correct: 1,
      explanation: "The Ayādi substitutions are ए → अय्, ओ → अव्, ऐ → आय्, and औ → आव्."
    }
  ],
  vibhakti: [
    {
      topic: "द्वितीया · object",
      prompt: "अहं ___ सूचयामि। (I inform the two teachers.)",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरुणा"],
      correct: 0,
      explanation: "सूचयामि takes the object in द्वितीया. For गुरु, the accusative dual is गुरू."
    },
    {
      topic: "चतुर्थी · recipient",
      prompt: "आवां ___ धनं दद्वः। (We two give money to the two teachers.)",
      options: ["गुर्वोः", "गुरुभ्याम्", "गुरू", "गुरुभिः"],
      correct: 1,
      explanation: "The recipient of दा is in चतुर्थी. गुरुभ्याम् is the dative dual form."
    },
    {
      topic: "षष्ठी · relationship",
      prompt: "___ आज्ञां श्रुत्वा छात्राः पठन्ति। (Having heard the two teachers' command…)",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरुषु"],
      correct: 2,
      explanation: "The command belongs to the two teachers, so the genitive dual षष्ठी is गुर्वोः."
    },
    {
      topic: "सप्तमी · verb use",
      prompt: "युवां ___ स्निह्यथः। (You two care for the two teachers.)",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरवः"],
      correct: 2,
      explanation: "स्निह् takes सप्तमी for the person loved. गुर्वोः is the locative dual; its form is identical to genitive dual."
    },
    {
      topic: "पञ्चमी · source",
      prompt: "यूयं ___ आशीर्वादं स्वीकुरुथ। (You all receive blessings from the two teachers.)",
      options: ["गुर्वोः", "गुरुभ्याम्", "गुरू", "गुरुषु"],
      correct: 1,
      explanation: "The source is पञ्चमी. गुरुभ्याम् is the ablative dual form (also used for instrumental and dative dual)."
    },
    {
      topic: "विना · accepted cases",
      prompt: "According to the homework, which case set can be used with विना?",
      options: ["Only प्रथमा", "द्वितीया, तृतीया, and पञ्चमी", "Only सप्तमी", "चतुर्थी and षष्ठी"],
      correct: 1,
      explanation: "The exercise accepts द्वितीया, तृतीया, or पञ्चमी with विना; गुरू and गुरुभ्याम् are listed examples."
    },
    {
      topic: "षष्ठी · possession",
      prompt: "वस्तूनाम् is which case and number?",
      options: ["द्वितीया बहुवचन", "षष्ठी बहुवचन", "सप्तमी द्विवचन", "तृतीया बहुवचन"],
      correct: 1,
      explanation: "वस्तूनाम् is the genitive plural: “of the objects.”"
    },
    {
      topic: "तृतीया · instrument",
      prompt: "शिशवः वस्तुभिः क्रीडन्ति। What is the case of वस्तुभिः?",
      options: ["तृतीया बहुवचन", "चतुर्थी बहुवचन", "पञ्चमी एकवचन", "सप्तमी बहुवचन"],
      correct: 0,
      explanation: "वस्तुभिः is instrumental plural, used here for the things the children play with."
    },
    {
      topic: "सप्तमी · location",
      prompt: "वस्तुषु सुगन्धः अस्ति। What is the case of वस्तुषु?",
      options: ["षष्ठी बहुवचन", "सप्तमी बहुवचन", "तृतीया बहुवचन", "प्रथमा बहुवचन"],
      correct: 1,
      explanation: "वस्तुषु is locative plural: सुगन्धः exists “in the objects.”"
    },
    {
      topic: "अस्थि · instrumental",
      prompt: "Choose an instrumental singular form of अस्थि for “with a bone.”",
      options: ["अस्थीनि", "अस्थ्ना", "अस्थिभ्यः", "अस्थ्नः"],
      correct: 1,
      explanation: "The homework lists अस्थ्ना and अस्थिना as instrumental singular forms."
    },
    {
      topic: "नपुंसकलिङ्ग · agreement",
      prompt: "वस्तु is neuter. Which forms are used for both nominative and accusative plural?",
      options: ["वस्तवः", "वस्तूनि", "वस्तुभिः", "वस्तूनाम्"],
      correct: 1,
      explanation: "Neuter nominative and accusative forms are identical; the plural is वस्तूनि."
    },
    {
      topic: "विशेषण agreement",
      prompt: "सा ___ शाटिकां धरति। Choose the adjective form that agrees with शाटिकाम्.",
      options: ["सुन्दरः", "सुन्दरम्", "सुन्दरीं", "सुन्दरे"],
      correct: 2,
      explanation: "शाटिकाम् is feminine accusative singular, so its adjective agrees in gender, case, and number: सुन्दरीं."
    },
    {
      topic: "कर्ता · subject",
      prompt: "In गुरुकुले गुरू स्तः, what case is गुरू?",
      options: ["द्वितीया द्विवचन", "प्रथमा द्विवचन", "षष्ठी द्विवचन", "सप्तमी बहुवचन"],
      correct: 1,
      explanation: "गुरू is the dual subject of स्तः, so it is प्रथमा द्विवचन."
    },
    {
      topic: "वचन agreement",
      prompt: "सुरभीणि कुतः आगच्छन्ति? Why is आगच्छन्ति used?",
      options: [
        "The subject is द्विवचन.",
        "The subject is प्रथमा बहुवचन and the verb agrees with it.",
        "The subject is सप्तमी बहुवचन.",
        "The verb is an imperative."
      ],
      correct: 1,
      explanation: "सुरभीणि is neuter nominative plural, so the verb must be plural: आगच्छन्ति, not the dual आगच्छतः."
    },
    {
      topic: "चतुर्थी · recipient",
      prompt: "In शिक्षकः छात्राय ज्ञानं ददाति, which role does छात्राय express?",
      options: ["The giver (प्रथमा)", "The recipient (चतुर्थी)", "The object (द्वितीया)", "The source (पञ्चमी)"],
      correct: 1,
      explanation: "छात्राय is dative singular and identifies the recipient of the knowledge."
    },
    {
      topic: "तृतीया · means",
      prompt: "गृहम् ___ निर्मितम्। Choose the instrumental plural form of इष्टिका.",
      options: ["इष्टिकाभिः", "इष्टिकाः", "इष्टिकेभ्यः", "इष्टिकयोः"],
      correct: 0,
      explanation: "The bricks are the means by which the house is built, so तृतीया बहुवचन इष्टिकाभिः is used."
    },
    {
      topic: "चतुर्थी · recipient",
      prompt: "माता ___ बालकाभ्यां मोदकं ददाति। Choose the agreeing form of उत्तम.",
      options: ["उत्तमौ", "उत्तमाभ्याम्", "उत्तमेभ्यः", "उत्तमानाम्"],
      correct: 1,
      explanation: "बालकाभ्याम् is dative dual, so the adjective must also be dative dual: उत्तमाभ्याम्."
    },
    {
      topic: "पञ्चमी · source",
      prompt: "फलानि ___ वृक्षेभ्यः पतन्ति। Choose the agreeing form of उन्नत.",
      options: ["उन्नतानाम्", "उन्नताभ्याम्", "उन्नतेभ्यः", "उन्नतैः"],
      correct: 2,
      explanation: "वृक्षेभ्यः is ablative plural, so its adjective agrees: उन्नतेभ्यः."
    },
    {
      topic: "चतुर्थी · recipient",
      prompt: "सैनिकः ___ जीवनम् अर्पयति। Choose the correct form of देश.",
      options: ["देशम्", "देशः", "देशात्", "देशाय"],
      correct: 3,
      explanation: "The country is the recipient of the soldier's dedication; चतुर्थी एकवचन is देशाय."
    },
    {
      topic: "पञ्चमी · cause or source",
      prompt: "मूषकः ___ भीतः। Choose the correct form of सर्प.",
      options: ["सर्पेण", "सर्पात्", "सर्पे", "सर्पम्"],
      correct: 1,
      explanation: "भीतः takes पञ्चमी to express the source of fear: सर्पात्."
    },
    {
      topic: "तृतीया · instrument",
      prompt: "बालिका मधुरया ___ उत्तरं वदति। Choose the correct form of वाणी.",
      options: ["वाण्या", "वाणीम्", "वाण्यै", "वाणीनाम्"],
      correct: 0,
      explanation: "The answer is spoken with a sweet voice, so वाणी is तृतीया एकवचन: वाण्या."
    },
    {
      topic: "चतुर्थी · नमः",
      prompt: "ॐ ___ नमः। Choose the correct dative form of रवि.",
      options: ["रवेः", "रवये", "रविना", "रविम्"],
      correct: 1,
      explanation: "नमः takes चतुर्थी for the one being saluted: रवये."
    },
    {
      topic: "षष्ठी · possession",
      prompt: "अध्यापिका ___ परिशीलनं करोति। Choose the genitive plural of उत्तरपत्रिका.",
      options: ["उत्तरपत्रिकाः", "उत्तरपत्रिकया", "उत्तरपत्रिकाणाम्", "उत्तरपत्रिकाभ्यः"],
      correct: 2,
      explanation: "The review is of the answer sheets, so षष्ठी बहुवचन is उत्तरपत्रिकाणाम्."
    },
    {
      topic: "द्वितीया · object",
      prompt: "कविः ___ रचयति। Choose the accusative plural of कविता.",
      options: ["कविताभिः", "कवितानाम्", "कविताः", "कवितायाम्"],
      correct: 2,
      explanation: "कविता is the object of रचयति, so द्वितीया बहुवचन is कविताः."
    },
    {
      topic: "सप्तमी · location",
      prompt: "अन्नं ___ अस्ति। Choose the locative dual of स्थालिका.",
      options: ["स्थालिकानाम्", "स्थालिकाभ्याम्", "स्थालिकयोः", "स्थालिके"],
      correct: 2,
      explanation: "The food is in two containers; सप्तमी द्विवचन is स्थालिकयोः."
    }
  ]
};

const tabs = Array.from(document.querySelectorAll(".quiz-tab"));
const panel = document.getElementById("quiz-panel");
const questionCount = document.getElementById("question-count");
const scoreCount = document.getElementById("score-count");
const progressTrack = document.querySelector(".quiz-progress-track");
const progressValue = document.getElementById("progress-value");
const questionArea = document.getElementById("question-area");
const finalQuizArea = document.getElementById("final-quiz-area");
const topic = document.getElementById("question-topic");
const prompt = document.getElementById("question-prompt");
const instruction = document.getElementById("question-instruction");
const optionsContainer = document.getElementById("answer-options");
const feedback = document.getElementById("answer-feedback");
const results = document.getElementById("quiz-results");
const nextButton = document.getElementById("next-question");
const restartButton = document.getElementById("restart-quiz");

let activeQuiz = "sandhi";
let questionIndex = 0;
let score = 0;
let answered = false;
let missedQuestions = [];
let finalAnswers = [];

function renderQuestion() {
  if (activeQuiz === "final") {
    renderFinalQuiz();
    return;
  }

  questionArea.hidden = false;
  finalQuizArea.hidden = true;
  const questions = questionSets[activeQuiz];
  questionIndex = Math.min(questionIndex, questions.length - 1);
  const question = questions[questionIndex];
  questionCount.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  scoreCount.textContent = `Score ${score}`;
  const percent = Math.round((questionIndex / questions.length) * 100);
  progressTrack.setAttribute("aria-valuenow", String(percent));
  progressValue.style.width = `${percent}%`;
  topic.textContent = question.topic;
  prompt.textContent = question.prompt;
  instruction.textContent = "Choose one answer:";
  feedback.replaceChildren();
  feedback.hidden = true;
  optionsContainer.replaceChildren();
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = "Choose an answer";

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(optionIndex));
    optionsContainer.append(button);
  });
}

function renderFinalQuiz() {
  const questions = questionSets.final;
  finalAnswers = Array(questions.length).fill(null);
  questionArea.hidden = true;
  finalQuizArea.hidden = false;
  questionCount.textContent = `Final review · ${questions.length} questions`;
  finalQuizArea.replaceChildren();

  const directions = document.createElement("p");
  directions.className = "quiz-instruction";
  directions.textContent = "Answer every question. Your mark and explanations will appear after you submit.";
  const questionList = document.createElement("ol");
  questionList.className = "final-question-list";

  questions.forEach((question, questionIndex) => {
    const item = document.createElement("li");
    const fieldset = document.createElement("fieldset");
    fieldset.className = "final-question";

    const legend = document.createElement("legend");
    const heading = document.createElement("span");
    heading.className = "final-question-heading";
    heading.textContent = `Question ${questionIndex + 1} · ${question.topic}`;
    legend.append(heading);
    fieldset.append(legend, createBilingualPrompt(question));

    const options = document.createElement("div");
    options.className = "final-options";
    question.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "final-answer-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `final-answer-${questionIndex}`;
      input.value = String(optionIndex);
      input.addEventListener("change", () => {
        finalAnswers[questionIndex] = optionIndex;
        updateFinalProgress();
      });
      const answer = document.createElement("span");
      answer.textContent = option;
      label.append(input, answer);
      options.append(label);
    });

    fieldset.append(options);
    item.append(fieldset);
    questionList.append(item);
  });

  finalQuizArea.append(directions, questionList);
  updateFinalProgress();
}

function createBilingualPrompt(question) {
  const container = document.createElement("div");
  container.className = "bilingual-prompt";
  [
    ["sa", "संस्कृतम्", question.promptSa],
    ["en", "English", question.prompt]
  ].forEach(([language, labelText, text]) => {
    const paragraph = document.createElement("p");
    paragraph.className = `bilingual-prompt-${language}`;
    paragraph.lang = language;
    const label = document.createElement("strong");
    label.className = "bilingual-prompt-label";
    label.textContent = labelText;
    const content = document.createElement("span");
    content.textContent = text;
    paragraph.append(label, content);
    container.append(paragraph);
  });
  return container;
}

function updateFinalProgress() {
  const total = questionSetLength();
  const answeredCount = finalAnswers.filter((answer) => answer !== null).length;
  const percent = Math.round((answeredCount / total) * 100);
  scoreCount.textContent = `${answeredCount} of ${total} answered`;
  progressTrack.setAttribute("aria-valuenow", String(percent));
  progressValue.style.width = `${percent}%`;
  nextButton.disabled = answeredCount !== total;
  nextButton.textContent = answeredCount === total
    ? "Submit final quiz"
    : `Answer all questions (${answeredCount}/${total})`;
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const question = questionSets[activeQuiz][questionIndex];
  const correct = selectedIndex === question.correct;
  if (correct) {
    score += 1;
  } else {
    missedQuestions.push(question);
  }

  Array.from(optionsContainer.children).forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("is-correct");
    if (index === selectedIndex && !correct) button.classList.add("is-incorrect");
  });

  const title = document.createElement("strong");
  title.textContent = correct ? "Correct!" : "Not quite";
  const detail = document.createElement("span");
  detail.textContent = correct
    ? question.explanation
    : `Correct answer: ${question.options[question.correct]}. ${question.explanation}`;
  feedback.className = `answer-feedback ${correct ? "feedback-correct" : "feedback-incorrect"}`;
  feedback.append(title, detail);
  feedback.hidden = false;
  scoreCount.textContent = `Score ${score}`;
  nextButton.disabled = false;
  nextButton.textContent = questionIndex === questionSetLength() - 1 ? "See results" : "Next question";
  nextButton.focus();
}

function questionSetLength() {
  return questionSets[activeQuiz].length;
}

function showResults() {
  const total = questionSetLength();
  const percent = Math.round((score / total) * 100);
  questionArea.hidden = true;
  finalQuizArea.hidden = true;
  results.replaceChildren();
  const mark = document.createElement("span");
  mark.className = "result-mark";
  mark.textContent = percent >= 80 ? "✓" : "↻";
  const heading = document.createElement("h2");
  heading.textContent = percent >= 80 ? "Excellent work!" : "Keep practising";
  const summary = document.createElement("p");
  summary.className = "result-score";
  summary.textContent = `You scored ${score} out of ${total} (${percent}%).`;
  const encouragement = document.createElement("p");
  encouragement.textContent = activeQuiz === "final"
    ? "Review every question below to see your answer, the correct choice, and why."
    : missedQuestions.length
      ? "Review the questions below, then restart the quiz to try again."
      : "Perfect score. You can restart for another round or switch quiz topics.";
  results.append(mark, heading, summary, encouragement);

  if (activeQuiz === "final") {
    const review = document.createElement("ol");
    review.className = "final-review-list";
    questionSets.final.forEach((question, questionIndex) => {
      const correct = finalAnswers[questionIndex] === question.correct;
      const item = document.createElement("li");
      item.className = `final-review-item ${correct ? "is-correct" : "is-incorrect"}`;

      const title = document.createElement("h3");
      title.textContent = `Question ${questionIndex + 1} · ${question.topic}`;
      const bilingualPrompt = createBilingualPrompt(question);
      bilingualPrompt.classList.add("final-review-bilingual-prompt");
      const status = document.createElement("p");
      status.className = "final-review-status";
      status.textContent = correct ? "Correct" : "Incorrect";

      const options = document.createElement("ul");
      options.className = "final-review-options";
      question.options.forEach((option, optionIndex) => {
        const answer = document.createElement("li");
        answer.className = "final-review-option";
        if (optionIndex === question.correct) answer.classList.add("is-correct");
        if (optionIndex === finalAnswers[questionIndex]) answer.classList.add("is-selected");

        const answerText = document.createElement("span");
        answerText.textContent = option;
        answer.append(answerText);
        if (optionIndex === question.correct) {
          const correctMarker = document.createElement("strong");
          correctMarker.textContent = "Correct answer";
          answer.append(correctMarker);
        }
        if (optionIndex === finalAnswers[questionIndex]) {
          const selectedMarker = document.createElement("span");
          selectedMarker.className = "final-answer-marker";
          selectedMarker.textContent = "Your answer";
          answer.append(selectedMarker);
        }
        options.append(answer);
      });

      const explanation = document.createElement("p");
      explanation.className = "final-review-explanation";
      explanation.textContent = `Why: ${question.explanation}`;
      item.append(title, bilingualPrompt, status, options, explanation);
      review.append(item);
    });
    results.append(review);
  } else if (missedQuestions.length) {
    const review = document.createElement("div");
    review.className = "missed-review";
    const reviewTitle = document.createElement("h3");
    reviewTitle.textContent = "Review these topics";
    review.append(reviewTitle);
    missedQuestions.forEach((question) => {
      const item = document.createElement("p");
      item.textContent = `${question.topic}: ${question.options[question.correct]} — ${question.explanation}`;
      review.append(item);
    });
    results.append(review);
  }

  progressTrack.setAttribute("aria-valuenow", "100");
  progressValue.style.width = "100%";
  questionCount.textContent = "Quiz complete";
  scoreCount.textContent = `Score ${score} / ${total}`;
  nextButton.disabled = true;
  nextButton.textContent = "Quiz complete";
  results.hidden = false;
}

function advanceQuestion() {
  if (activeQuiz === "final") {
    submitFinalQuiz();
    return;
  }
  if (!answered) return;
  if (questionIndex === questionSetLength() - 1) {
    showResults();
    return;
  }
  questionIndex += 1;
  renderQuestion();
}

function submitFinalQuiz() {
  if (finalAnswers.some((answer) => answer === null)) return;
  score = finalAnswers.reduce(
    (total, answer, index) => total + Number(answer === questionSets.final[index].correct),
    0
  );
  showResults();
}

function setQuiz(quizName) {
  activeQuiz = quizName;
  questionIndex = 0;
  score = 0;
  answered = false;
  missedQuestions = [];
  finalAnswers = [];
  tabs.forEach((tab) => {
    const selected = tab.dataset.quiz === quizName;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", `tab-${quizName}`);
  results.hidden = true;
  questionArea.hidden = false;
  finalQuizArea.hidden = true;
  renderQuestion();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setQuiz(tab.dataset.quiz));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    const target = tabs.find((candidate) => candidate !== tab);
    target.focus();
    setQuiz(target.dataset.quiz);
  });
});

nextButton.addEventListener("click", advanceQuestion);
restartButton.addEventListener("click", () => setQuiz(activeQuiz));

renderQuestion();
