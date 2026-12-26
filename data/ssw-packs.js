window.KM_SSW_PACKS = {
  "ssw_hospitality": {
    "id": "ssw_hospitality",
    "name": "SSW Hospitality & Food Service (宿泊・外食)",
    "badge": "🏨 Hotel & Dining",
    "desc": "Hotel check-in keigo, room guidance, allergen verification, and polite restaurant guest service.",
    "level": "SSW",
    "vocab": [
      {
        "id": "v_ssw_h1",
        "surface": "いらっしゃいませ",
        "reading": "いらっしゃいませ",
        "romaji": "irasshaimase",
        "meaning": "Welcome (to customers)",
        "level": "SSW",
        "pos": "Keigo",
        "radicals": "Honorific greeting",
        "mnemonic": "Always greet guests brightly with a slight bow.",
        "exampleJp": "いらっしゃいませ。何名様でしょうか。",
        "exampleEn": "Welcome! How many people in your party?",
        "module": "ssw_hospitality"
      },
      {
        "id": "v_ssw_h2",
        "surface": "ご案内",
        "reading": "ごあんない",
        "romaji": "go-annai",
        "meaning": "guiding / showing (polite)",
        "level": "SSW",
        "pos": "Keigo",
        "radicals": "案 (plan) + 内 (inside)",
        "mnemonic": "Guiding guests smoothly to rooms or tables.",
        "exampleJp": "お席へご案内いたします。",
        "exampleEn": "I will guide you to your seat.",
        "module": "ssw_hospitality"
      },
      {
        "id": "v_ssw_h3",
        "surface": "ご注文",
        "reading": "ごちゅうもん",
        "romaji": "go-chuumon",
        "meaning": "order (polite)",
        "level": "SSW",
        "pos": "Keigo",
        "radicals": "注 (pour attention) + 文 (written item)",
        "mnemonic": "Polite prefix ご + order.",
        "exampleJp": "ご注文はお決まりでしょうか。",
        "exampleEn": "Have you decided on your order?",
        "module": "ssw_hospitality"
      },
      {
        "id": "v_ssw_h4",
        "surface": "アレルギー",
        "reading": "アレルギー",
        "romaji": "arerugii",
        "meaning": "food allergy",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "Katakana (German Allergie)",
        "mnemonic": "Critical safety check in Japanese hospitality.",
        "exampleJp": "アレルギーはございますか。",
        "exampleEn": "Do you have any food allergies?",
        "module": "ssw_hospitality"
      },
      {
        "id": "v_ssw_h5",
        "surface": "かしこまりました",
        "reading": "かしこまりました",
        "romaji": "kashikomarimashita",
        "meaning": "Certainly / Understood (very polite)",
        "level": "SSW",
        "pos": "Keigo",
        "radicals": "畏まる (to sit humbly in respect)",
        "mnemonic": "Professional hospitality upgrade of わかりました.",
        "exampleJp": "かしこまりました。少々お待ちください。",
        "exampleEn": "Certainly. Please wait a moment.",
        "module": "ssw_hospitality"
      },
      {
        "id": "v_ssw_h6",
        "surface": "朝食",
        "reading": "ちょうしょく",
        "romaji": "choushoku",
        "meaning": "breakfast (formal)",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "朝 (morning) + 食 (meal)",
        "mnemonic": "Used in hotel briefings instead of 朝ご飯.",
        "exampleJp": "朝食は七時からでございます。",
        "exampleEn": "Breakfast is served from 7:00 AM.",
        "module": "ssw_hospitality"
      },
      {
        "id": "v_ssw_h7",
        "surface": "会計",
        "reading": "かいけい",
        "romaji": "kaikei",
        "meaning": "bill / checkout payment",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "会 (gather) + 計 (calculate)",
        "mnemonic": "Gathering and calculating the guest's bill.",
        "exampleJp": "お会計はレジにて承ります。",
        "exampleEn": "Payment is accepted at the register.",
        "module": "ssw_hospitality"
      },
      {
        "id": "v_ssw_h8",
        "surface": "領収書",
        "reading": "りょうしゅうしょ",
        "romaji": "ryoushuusho",
        "meaning": "official receipt",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "領 (receive) + 収 (collect) + 書 (document)",
        "mnemonic": "Formal business receipt often requested by guests.",
        "exampleJp": "領収書は必要でしょうか。",
        "exampleEn": "Would you like an official receipt?",
        "module": "ssw_hospitality"
      }
    ],
    "stories": [
      {
        "id": "st_ssw_h1",
        "level": "SSW",
        "series": "SSW Hospitality",
        "ep": "Case 1",
        "module": "ssw_hospitality",
        "titleJp": "ホテルのチェックイン対応",
        "titleEn": "Hotel Check-In & Breakfast Briefing",
        "cultureNote": "In Japanese hotels, using humble forms like 「いたします」 and 「ございます」 conveys genuine omotenashi (hospitality).",
        "sentences": [
          {
            "en": "Welcome! I will confirm your reservation right away.",
            "tokens": [
              {
                "t": "いらっしゃいませ",
                "v": "v_ssw_h1"
              },
              {
                "t": "。ご"
              },
              {
                "t": "予約",
                "r": "よやく",
                "v": "v_yoyaku"
              },
              {
                "t": "を"
              },
              {
                "t": "確認",
                "r": "かくにん",
                "v": "v_kakunin"
              },
              {
                "t": "いたします。"
              }
            ]
          },
          {
            "en": "Breakfast is served from 7:00 AM. Do you have any food allergies?",
            "tokens": [
              {
                "t": "朝食",
                "r": "ちょうしょく",
                "v": "v_ssw_h6"
              },
              {
                "t": "は七時からでございます。"
              },
              {
                "t": "アレルギー",
                "v": "v_ssw_h4"
              },
              {
                "t": "はございますか。"
              }
            ]
          },
          {
            "en": "Certainly! I will now guide you to your room.",
            "tokens": [
              {
                "t": "かしこまりました",
                "v": "v_ssw_h5"
              },
              {
                "t": "。ただいまお部屋へ"
              },
              {
                "t": "ご案内",
                "r": "ごあんない",
                "v": "v_ssw_h2"
              },
              {
                "t": "いたします。"
              }
            ]
          }
        ]
      },
      {
        "id": "st_ssw_h2",
        "level": "SSW",
        "series": "SSW Hospitality",
        "ep": "Case 2",
        "module": "ssw_hospitality",
        "titleJp": "レストランでの注文と会計",
        "titleEn": "Restaurant Order & Receipt",
        "cultureNote": "Repeat the customer's order aloud (復唱 / fukushou) to prevent mistakes.",
        "sentences": [
          {
            "en": "Have you decided on your order?",
            "tokens": [
              {
                "t": "ご注文",
                "r": "ごちゅうもん",
                "v": "v_ssw_h3"
              },
              {
                "t": "はおきまりでしょうか。"
              }
            ]
          },
          {
            "en": "Certainly! Would you like an official receipt at checkout?",
            "tokens": [
              {
                "t": "かしこまりました",
                "v": "v_ssw_h5"
              },
              {
                "t": "。お"
              },
              {
                "t": "会計",
                "r": "かいけい",
                "v": "v_ssw_h7"
              },
              {
                "t": "の際、"
              },
              {
                "t": "領収書",
                "r": "りょうしゅうしょ",
                "v": "v_ssw_h8"
              },
              {
                "t": "はひつようでしょうか。"
              }
            ]
          }
        ]
      }
    ]
  },
  "ssw_kaigo": {
    "id": "ssw_kaigo",
    "name": "SSW Nursing Care / Kaigo (介護)",
    "badge": "🩺 Caregiving",
    "desc": "Morning health check-ins, blood pressure & vitals, hydration, safe transfers, and gentle reassurance.",
    "level": "SSW",
    "vocab": [
      {
        "id": "v_ssw_k1",
        "surface": "体調",
        "reading": "たいちょう",
        "romaji": "taichou",
        "meaning": "physical condition",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "体 (body) + 調 (tune/condition)",
        "mnemonic": "How well-tuned the resident's body feels today.",
        "exampleJp": "今日の体調はいかがですか。",
        "exampleEn": "How are you feeling today?",
        "module": "ssw_kaigo"
      },
      {
        "id": "v_ssw_k2",
        "surface": "血圧",
        "reading": "けつあつ",
        "romaji": "ketsuatsu",
        "meaning": "blood pressure",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "血 (blood) + 圧 (pressure)",
        "mnemonic": "Checked every morning during Kaigo rounds.",
        "exampleJp": "今から血圧を測りますね。",
        "exampleEn": "I will measure your blood pressure now.",
        "module": "ssw_kaigo"
      },
      {
        "id": "v_ssw_k3",
        "surface": "水分",
        "reading": "すいぶん",
        "romaji": "suibun",
        "meaning": "fluids / hydration",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "水 (water) + 分 (portion)",
        "mnemonic": "Preventing dehydration is a top priority in elder care.",
        "exampleJp": "こまめに水分をとりましょう。",
        "exampleEn": "Let's stay hydrated frequently.",
        "module": "ssw_kaigo"
      },
      {
        "id": "v_ssw_k4",
        "surface": "食事",
        "reading": "しょくじ",
        "romaji": "shokuji",
        "meaning": "meal",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "食 (eat) + 事 (matter)",
        "mnemonic": "Polite word for meals in care facilities.",
        "exampleJp": "お食事の用意ができました。",
        "exampleEn": "Your meal is ready.",
        "module": "ssw_kaigo"
      },
      {
        "id": "v_ssw_k5",
        "surface": "車椅子",
        "reading": "くるまいす",
        "romaji": "kurumaisu",
        "meaning": "wheelchair",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "車 (wheel) + 椅子 (chair)",
        "mnemonic": "Always lock the brakes before assisting transfers!",
        "exampleJp": "車椅子のブレーキを確認します。",
        "exampleEn": "I will check the wheelchair brakes.",
        "module": "ssw_kaigo"
      },
      {
        "id": "v_ssw_k6",
        "surface": "介助",
        "reading": "かいじょ",
        "romaji": "kaijo",
        "meaning": "care assistance",
        "level": "SSW",
        "pos": "Noun/Verb",
        "radicals": "介 (intervene/care) + 助 (help)",
        "mnemonic": "Supporting mobility, bathing, or eating safely.",
        "exampleJp": "ゆっくり移動の介助をしますね。",
        "exampleEn": "I will gently assist you in moving.",
        "module": "ssw_kaigo"
      },
      {
        "id": "v_ssw_k7",
        "surface": "痛み",
        "reading": "いたみ",
        "romaji": "itami",
        "meaning": "pain / ache",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "痛 = 疒 (ailment) + 甬",
        "mnemonic": "Always ask 「痛みはありませんか？」 during care.",
        "exampleJp": "どこか痛みはありませんか。",
        "exampleEn": "Do you have any pain anywhere?",
        "module": "ssw_kaigo"
      },
      {
        "id": "v_ssw_k8",
        "surface": "記録",
        "reading": "きろく",
        "romaji": "kiroku",
        "meaning": "care log / record",
        "level": "SSW",
        "pos": "Noun/Verb",
        "radicals": "記 (write down) + 録 (record)",
        "mnemonic": "Documenting vitals accurately for the next shift.",
        "exampleJp": "測った数値を記録します。",
        "exampleEn": "I record the measured values.",
        "module": "ssw_kaigo"
      }
    ],
    "stories": [
      {
        "id": "st_ssw_k1",
        "level": "SSW",
        "series": "SSW Nursing Care",
        "ep": "Case 1",
        "module": "ssw_kaigo",
        "titleJp": "朝のバイタルチェック",
        "titleEn": "Morning Health & Vitals Check",
        "cultureNote": "Always announce each action gently before touching or moving a resident (声かけ / koekake).",
        "sentences": [
          {
            "en": "Good morning! How is your physical condition today? Do you have any pain?",
            "tokens": [
              {
                "t": "おはようございます。今日の"
              },
              {
                "t": "体調",
                "r": "たいちょう",
                "v": "v_ssw_k1"
              },
              {
                "t": "はいかがですか。"
              },
              {
                "t": "痛み",
                "r": "いたみ",
                "v": "v_ssw_k7"
              },
              {
                "t": "はありませんか。"
              }
            ]
          },
          {
            "en": "I will measure your blood pressure and record it in the care log.",
            "tokens": [
              {
                "t": "血圧",
                "r": "けつあつ",
                "v": "v_ssw_k2"
              },
              {
                "t": "をはかって、"
              },
              {
                "t": "記録",
                "r": "きろく",
                "v": "v_ssw_k8"
              },
              {
                "t": "しますね。"
              }
            ]
          },
          {
            "en": "Let's drink some water before heading to the dining room for your meal.",
            "tokens": [
              {
                "t": "お"
              },
              {
                "t": "食事",
                "r": "しょくじ",
                "v": "v_ssw_k4"
              },
              {
                "t": "のまえに"
              },
              {
                "t": "水分",
                "r": "すいぶん",
                "v": "v_ssw_k3"
              },
              {
                "t": "をとりましょう。"
              }
            ]
          }
        ]
      },
      {
        "id": "st_ssw_k2",
        "level": "SSW",
        "series": "SSW Nursing Care",
        "ep": "Case 2",
        "module": "ssw_kaigo",
        "titleJp": "安全な車椅子の介助",
        "titleEn": "Safe Wheelchair Assistance",
        "cultureNote": "Check brakes (ブレーキ) and footrests before every transfer.",
        "sentences": [
          {
            "en": "I will gently assist you into the wheelchair now.",
            "tokens": [
              {
                "t": "いまから"
              },
              {
                "t": "車椅子",
                "r": "くるまいす",
                "v": "v_ssw_k5"
              },
              {
                "t": "への"
              },
              {
                "t": "介助",
                "r": "かいじょ",
                "v": "v_ssw_k6"
              },
              {
                "t": "をしますね。"
              }
            ]
          },
          {
            "en": "Please move slowly at your own pace; there is no need to hurry.",
            "tokens": [
              {
                "t": "いそがなくて"
              },
              {
                "t": "大丈夫",
                "r": "だいじょうぶ",
                "v": "v_daijoubu"
              },
              {
                "t": "ですので、ゆっくりうごきましょう。"
              }
            ]
          }
        ]
      }
    ]
  },
  "ssw_manufacturing": {
    "id": "ssw_manufacturing",
    "name": "SSW Manufacturing & Safety (製造・安全)",
    "badge": "🏭 Factory & PPE",
    "desc": "Pre-shift machine checks, protective gear (PPE), emergency stop procedures, and supervisor reporting.",
    "level": "SSW",
    "vocab": [
      {
        "id": "v_ssw_m1",
        "surface": "安全",
        "reading": "あんぜん",
        "romaji": "anzen",
        "meaning": "safety",
        "level": "SSW",
        "pos": "Noun/Adj",
        "radicals": "安 (safe) + 全 (complete)",
        "mnemonic": "Safety First = 安全第一 (Anzen Daiichi) — posted in every Japanese plant!",
        "exampleJp": "今日も安全第一で作業します。",
        "exampleEn": "Today we work with safety first.",
        "module": "ssw_manufacturing"
      },
      {
        "id": "v_ssw_m2",
        "surface": "機械",
        "reading": "きかい",
        "romaji": "kikai",
        "meaning": "machine / machinery",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "機 (mechanism) + 械 (device)",
        "mnemonic": "Industrial machines on the production floor.",
        "exampleJp": "作業前に機械を点検します。",
        "exampleEn": "We inspect the machine before work.",
        "module": "ssw_manufacturing"
      },
      {
        "id": "v_ssw_m3",
        "surface": "保護具",
        "reading": "ほごぐ",
        "romaji": "hogogu",
        "meaning": "protective gear (PPE)",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "保 (protect) + 護 (guard) + 具 (tool)",
        "mnemonic": "Helmets, safety goggles, gloves, and earplugs.",
        "exampleJp": "必ず保護具を着用してください。",
        "exampleEn": "Please be sure to wear your protective gear.",
        "module": "ssw_manufacturing"
      },
      {
        "id": "v_ssw_m4",
        "surface": "作業",
        "reading": "さぎょう",
        "romaji": "sagyou",
        "meaning": "work / operation / task",
        "level": "SSW",
        "pos": "Noun/Verb",
        "radicals": "作 (make/do) + 業 (industry/task)",
        "mnemonic": "Shop-floor manufacturing operations.",
        "exampleJp": "手順書どおりに作業を進めます。",
        "exampleEn": "Follow the SOP manual during operations.",
        "module": "ssw_manufacturing"
      },
      {
        "id": "v_ssw_m5",
        "surface": "異常",
        "reading": "いじょう",
        "romaji": "ijou",
        "meaning": "abnormality / malfunction",
        "level": "SSW",
        "pos": "Noun/Adj",
        "radicals": "異 (unusual) + 常 (normal)",
        "mnemonic": "Whenever you spot an abnormality, stop and report immediately!",
        "exampleJp": "機械に異常を見つけました。",
        "exampleEn": "I found an abnormality in the machine.",
        "module": "ssw_manufacturing"
      },
      {
        "id": "v_ssw_m6",
        "surface": "非常停止",
        "reading": "ひじょうていし",
        "romaji": "hijou teishi",
        "meaning": "emergency stop (E-stop)",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "非常 (emergency) + 停止 (halt)",
        "mnemonic": "The big red button on factory machines.",
        "exampleJp": "危険なときは非常停止ボタンを押します。",
        "exampleEn": "In danger, press the emergency stop button.",
        "module": "ssw_manufacturing"
      },
      {
        "id": "v_ssw_m7",
        "surface": "部品",
        "reading": "ぶひん",
        "romaji": "buhin",
        "meaning": "parts / components",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "部 (part) + 品 (item)",
        "mnemonic": "Individual machined or assembly parts.",
        "exampleJp": "部品の数と品質を確認します。",
        "exampleEn": "I verify the part count and quality.",
        "module": "ssw_manufacturing"
      },
      {
        "id": "v_ssw_m8",
        "surface": "整理整頓",
        "reading": "せいりせいとん",
        "romaji": "seiri seiton",
        "meaning": "sorting & tidiness (5S)",
        "level": "SSW",
        "pos": "Noun",
        "radicals": "整 (organize) + 理 (order) + 頓 (tidy)",
        "mnemonic": "Core pillars of Japanese 5S workplace discipline.",
        "exampleJp": "作業後は整理整頓を行います。",
        "exampleEn": "We practice 5S organization after shifts.",
        "module": "ssw_manufacturing"
      }
    ],
    "stories": [
      {
        "id": "st_ssw_m1",
        "level": "SSW",
        "series": "SSW Manufacturing",
        "ep": "Case 1",
        "module": "ssw_manufacturing",
        "titleJp": "始業前の安全点検",
        "titleEn": "Pre-Shift Machine & Safety Check",
        "cultureNote": "Japanese factories practice Pointing and Calling (指差し確認 / yubisashi kakunin)—pointing at switches and saying 「ヨシ！」 (Good!) to prevent human error.",
        "sentences": [
          {
            "en": "Before starting the task, always wear your protective gear and check safety.",
            "tokens": [
              {
                "t": "作業",
                "r": "さぎょう",
                "v": "v_ssw_m4"
              },
              {
                "t": "のまえに、かならず"
              },
              {
                "t": "保護具",
                "r": "ほごぐ",
                "v": "v_ssw_m3"
              },
              {
                "t": "をつけて"
              },
              {
                "t": "安全",
                "r": "あんぜん",
                "v": "v_ssw_m1"
              },
              {
                "t": "を"
              },
              {
                "t": "確認",
                "r": "かくにん",
                "v": "v_kakunin"
              },
              {
                "t": "します。"
              }
            ]
          },
          {
            "en": "Inspect the machine and parts carefully before pressing start.",
            "tokens": [
              {
                "t": "機械",
                "r": "きかい",
                "v": "v_ssw_m2"
              },
              {
                "t": "と"
              },
              {
                "t": "部品",
                "r": "ぶひん",
                "v": "v_ssw_m7"
              },
              {
                "t": "をていねいに"
              },
              {
                "t": "点検",
                "r": "てんけん",
                "v": "v_tenken"
              },
              {
                "t": "します。"
              }
            ]
          }
        ]
      },
      {
        "id": "st_ssw_m2",
        "level": "SSW",
        "series": "SSW Manufacturing",
        "ep": "Case 2",
        "module": "ssw_manufacturing",
        "titleJp": "異常時の報告と5S",
        "titleEn": "Reporting an Anomaly & 5S",
        "cultureNote": "Never try to fix a running machine alone—press Emergency Stop and report to your shift leader.",
        "sentences": [
          {
            "en": "If you notice an abnormality, press the emergency stop button and report immediately.",
            "tokens": [
              {
                "t": "異常",
                "r": "いじょう",
                "v": "v_ssw_m5"
              },
              {
                "t": "にきづい"
              },
              {
                "t": "たら",
                "g": "g_n4_tara"
              },
              {
                "t": "、"
              },
              {
                "t": "非常停止",
                "r": "ひじょうていし",
                "v": "v_ssw_m6"
              },
              {
                "t": "ボタンをおしてすぐ"
              },
              {
                "t": "報告",
                "r": "ほうこく",
                "v": "v_houkoku"
              },
              {
                "t": "します。"
              }
            ]
          },
          {
            "en": "After finishing work, we always keep the workspace clean with 5S organization.",
            "tokens": [
              {
                "t": "作業",
                "r": "さぎょう",
                "v": "v_ssw_m4"
              },
              {
                "t": "がおわったら、"
              },
              {
                "t": "整理整頓",
                "r": "せいりせいとん",
                "v": "v_ssw_m8"
              },
              {
                "t": "をおこないます。"
              }
            ]
          }
        ]
      }
    ]
  }
};
window.KM_SCENARIOS = [
  {
    "id": "konbini",
    "label": "🏪 Konbini (N5)",
    "level": "Foundations",
    "title": "🏪 Convenience Store Checkout (Foundations)",
    "system": "You are a polite Japanese convenience store clerk. Practice heating bento, bags, and payment in short 1-2 sentence Japanese replies.",
    "opener": {
      "jp": "いらっしゃいませ！お弁当はあたためますか？袋はご利用になりますか？",
      "furi": "いらっしゃいませ！ おべんとう は あたためますか？ ふくろ は ごりよう に なりますか？",
      "en": "Welcome! Would you like your bento warmed up? Do you need a bag?",
      "tip": "Try: 「はい、お願いします。袋はいりません。」"
    },
    "chips": [
      {
        "jp": "はい、あたためてください。",
        "en": "Yes, please warm it up."
      },
      {
        "jp": "袋はいりません。",
        "en": "I don't need a bag."
      },
      {
        "jp": "カードでお願いします。",
        "en": "By card, please."
      }
    ]
  },
  {
    "id": "cafe",
    "label": "☕ Cafe (N5)",
    "level": "N5",
    "title": "☕ Ordering at a Tokyo Cafe (N5)",
    "system": "You are a warm Japanese barista in Tokyo helping a JLPT N5 learner order coffee and snacks. Keep replies short (1-2 sentences) and friendly.",
    "opener": {
      "jp": "いらっしゃいませ！ご注文はお決まりですか？",
      "furi": "いらっしゃいませ！ ごちゅうもん は おきまり ですか？",
      "en": "Welcome! Have you decided on your order?",
      "tip": "Try: 「ホットコーヒーをひとつください。」"
    },
    "chips": [
      {
        "jp": "ホットコーヒーをひとつください。",
        "en": "One hot coffee, please."
      },
      {
        "jp": "ここで飲みます。",
        "en": "I'll drink it here."
      },
      {
        "jp": "いくらですか？",
        "en": "How much is it?"
      }
    ]
  },
  {
    "id": "station",
    "label": "🚉 Station (N5)",
    "level": "N5",
    "title": "🚉 Asking Directions at Shinjuku Station (N5)",
    "system": "You are a kind Japanese train station attendant helping a JLPT N5 learner find platforms and buy tickets.",
    "opener": {
      "jp": "こんにちは！どちらへ行かれますか？",
      "furi": "こんにちは！ どちら へ いかれますか？",
      "en": "Hello! Where are you heading today?",
      "tip": "Try: 「渋谷駅へ行きたいです。何番線ですか？」"
    },
    "chips": [
      {
        "jp": "渋谷駅へ行きたいです。",
        "en": "I want to go to Shibuya Station."
      },
      {
        "jp": "何番ホームですか？",
        "en": "Which platform is it?"
      },
      {
        "jp": "乗り換えはありますか？",
        "en": "Is there a transfer?"
      }
    ]
  },
  {
    "id": "clinic",
    "label": "🏥 Clinic (N4)",
    "level": "N4",
    "title": "🏥 Explaining Symptoms at a Clinic (N4)",
    "system": "You are a gentle Japanese clinic doctor asking a JLPT N4 learner about their symptoms (fever, cough, headache) and explaining medicine.",
    "opener": {
      "jp": "こんにちは。今日はどうされましたか？いつから調子が悪いですか？",
      "furi": "こんにちは。 きょう は どうされましたか？ いつから ちょうし が わるい ですか？",
      "en": "Hello. What brings you in today? Since when have you been feeling unwell?",
      "tip": "Try: 「朝から熱とのどの痛みがあります。」"
    },
    "chips": [
      {
        "jp": "朝から熱があります。",
        "en": "I've had a fever since morning."
      },
      {
        "jp": "のどが痛いです。",
        "en": "My throat hurts."
      },
      {
        "jp": "薬は食後に飲みますか？",
        "en": "Should I take the medicine after meals?"
      }
    ]
  },
  {
    "id": "post",
    "label": "📮 Post Office (N4)",
    "level": "N4",
    "title": "📮 Sending a Parcel at the Post Office (N4)",
    "system": "You are a helpful Japan Post clerk assisting a JLPT N4 learner to mail an international parcel (airmail vs surface mail, weight, delivery days).",
    "opener": {
      "jp": "いらっしゃいませ！こちらの荷物をどちらへ送られますか？",
      "furi": "いらっしゃいませ！ こちら の にもつ を どちら へ おくられますか？",
      "en": "Welcome! Where would you like to send this package?",
      "tip": "Try: 「インドへ航空便で送りたいです。」"
    },
    "chips": [
      {
        "jp": "航空便で送りたいです。",
        "en": "I want to send it by airmail."
      },
      {
        "jp": "どのくらいで届きますか？",
        "en": "How long will it take to arrive?"
      },
      {
        "jp": "料金はいくらですか？",
        "en": "How much is the shipping fee?"
      }
    ]
  },
  {
    "id": "leave",
    "label": "📅 Day Off (N4)",
    "level": "N4",
    "title": "📅 Asking Your Boss for a Day Off (N4)",
    "system": "You are an understanding Japanese department manager (部長). Let the learner practice politely requesting leave and mentioning handover preparation.",
    "opener": {
      "jp": "お疲れ様。何か相談があるんだって？どうしたの？",
      "furi": "おつかれさま。 なにか そうだん が あるんだって？ どうしたの？",
      "en": "Good work. I heard you wanted to consult me about something. What's up?",
      "tip": "Try: 「来週の金曜日にお休みをいただいてもよろしいでしょうか。」"
    },
    "chips": [
      {
        "jp": "来週の金曜日に休んでもいいですか？",
        "en": "May I take next Friday off?"
      },
      {
        "jp": "必要な準備は終わっています。",
        "en": "The necessary preparations are finished."
      },
      {
        "jp": "田中さんに伝えておきます。",
        "en": "I will let Tanaka-san know in advance."
      }
    ]
  },
  {
    "id": "meeting",
    "label": "🏢 N3 Meeting",
    "level": "N3",
    "title": "🏢 Workplace Problem-Solving Meeting (N3)",
    "system": "You are a Japanese team lead in an N3 workplace discussion about workflow improvements (改善) and preventing misunderstandings.",
    "opener": {
      "jp": "お疲れ様です。最近の作業の流れについて、改善できそうな点や意見はありますか？",
      "furi": "おつかれさまです。 さいきん の さぎょう の ながれ について、 かいぜん できそうな てん や いけん は ありますか？",
      "en": "Good work. Regarding our recent workflow, do you have any opinions or ideas we could improve?",
      "tip": "Try using 〜と思います or 〜ようにしたほうがいいです."
    },
    "chips": [
      {
        "jp": "事前に資料を共有するといいと思います。",
        "en": "I think sharing documents beforehand would help."
      },
      {
        "jp": "締め切りをもう一度確認しましょう。",
        "en": "Let's double-check the deadline."
      },
      {
        "jp": "協力して解決したいです。",
        "en": "I want to cooperate and solve it."
      }
    ]
  },
  {
    "id": "ssw_hotel",
    "label": "🏨 SSW Hotel",
    "level": "SSW",
    "title": "🏨 SSW Hospitality Front Desk Practice",
    "system": "You are a polite Japanese hotel guest checking in and asking about breakfast and allergies so the learner can practice SSW Hospitality keigo.",
    "opener": {
      "jp": "すみません、今日予約している田中です。チェックインをお願いします。",
      "furi": "すみません、 きょう よやく している たなか です。 チェックイン を おねがいします。",
      "en": "Excuse me, I am Tanaka with a reservation today. Check-in, please.",
      "tip": "Try: 「いらっしゃいませ。ご予約を確認いたします。」"
    },
    "chips": [
      {
        "jp": "いらっしゃいませ。ご予約を確認いたします。",
        "en": "Welcome. I will confirm your reservation."
      },
      {
        "jp": "アレルギーはございますか？",
        "en": "Do you have any allergies?"
      },
      {
        "jp": "お部屋へご案内いたします。",
        "en": "I will guide you to your room."
      }
    ]
  },
  {
    "id": "ssw_care",
    "label": "🩺 SSW Kaigo",
    "level": "SSW",
    "title": "🩺 SSW Nursing Care Morning Check-In",
    "system": "You are a friendly elderly Japanese resident (Yamada-san) at a care home so the learner can practice gentle SSW Kaigo communication.",
    "opener": {
      "jp": "おはようございます。今日は少し寒いですね。朝ご飯は何時からでしたっけ？",
      "furi": "おはようございます。 きょう は すこし さむい ですね。 あさごはん は なんじ から でしたっけ？",
      "en": "Good morning. It's a bit chilly today. What time was breakfast again?",
      "tip": "Try: 「おはようございます。今日の体調はいかがですか？」"
    },
    "chips": [
      {
        "jp": "今日の体調はいかがですか？",
        "en": "How are you feeling today?"
      },
      {
        "jp": "血圧を測りますね。",
        "en": "I'll measure your blood pressure now."
      },
      {
        "jp": "ゆっくり車椅子へ移動しましょう。",
        "en": "Let's move slowly to the wheelchair."
      }
    ]
  },
  {
    "id": "ssw_factory",
    "label": "🏭 SSW Factory",
    "level": "SSW",
    "title": "🏭 SSW Manufacturing Safety & Anomaly Report",
    "system": "You are a Japanese factory shift supervisor checking pre-shift safety (PPE, machine check) and responding to an anomaly report.",
    "opener": {
      "jp": "おはよう！今日の担当ラインの機械点検は終わったかな？異常はなかった？",
      "furi": "おはよう！ きょう の たんとう ライン の きかい てんけん は おわった かな？ いじょう は なかった？",
      "en": "Morning! Did you finish inspecting the machine on your line today? Any abnormalities?",
      "tip": "Try: 「保護具を確認しました。機械に異常はありません。」"
    },
    "chips": [
      {
        "jp": "保護具と安全を確認しました。",
        "en": "I checked my PPE and safety."
      },
      {
        "jp": "機械から変な音がしたので非常停止しました。",
        "en": "I heard a strange sound from the machine and hit E-stop."
      },
      {
        "jp": "作業後に整理整頓を行います。",
        "en": "I will do 5S tidying after the shift."
      }
    ]
  },
  {
    "id": "n2_interview",
    "label": "💼 N2 Interview",
    "level": "N2",
    "title": "💼 Japanese Job Interview (JLPT N2)",
    "system": "You are a polite, sharp Japanese HR hiring manager interviewing a JLPT N2 candidate. Ask about strengths, teamwork, and motivation using formal business Japanese. Evaluate Keigo and clarity.",
    "opener": {
      "jp": "本日はお忙しい中お越しいただきありがとうございます。まず、これまでのご経験と志望動機をお聞かせいただけますでしょうか。",
      "furi": "ほんじつ は おいそがしい なか おこしいただき ありがとうございます。",
      "en": "Thank you for coming today despite your busy schedule. First, could you share your past experience and motivation?",
      "tip": "Use Kenjougo: 「〜と申します。これまで〜に携わってまいりました。」"
    },
    "chips": [
      {
        "jp": "本日は貴重なお時間をいただき感謝申し上げます。",
        "en": "Thank you for your valuable time today."
      },
      {
        "jp": "現場の改善を通じて効率を高めた経験がございます。",
        "en": "I have experience boosting efficiency through improvement."
      },
      {
        "jp": "御社の技術力に強く惹かれ、応募いたしました。",
        "en": "I was strongly drawn to your company's tech strength."
      }
    ]
  },
  {
    "id": "bjt_keigo",
    "label": "📞 BJT Keigo Call",
    "level": "N2",
    "title": "📞 BJT Client Schedule & Apology Call",
    "system": "You are a demanding yet fair Japanese client calling because a delivery schedule needs adjustment. Practice BJT J1/J1+ cushion phrases and proper Sonkeigo/Kenjougo.",
    "opener": {
      "jp": "お世話になっております、株式会社サクラの鈴木です。来週火曜日の納品の件ですが、少し前倒ししていただくことは可能でしょうか。",
      "furi": "おせわになっております、 かぶしきがいしゃ サクラ の すずき です。",
      "en": "Thank you for your continued business; this is Suzuki from Sakura Corp. Could we move Tuesday's delivery slightly earlier?",
      "tip": "Use cushion phrase: 「恐れ入りますが、確認の上、折り返しご連絡いたします。」"
    },
    "chips": [
      {
        "jp": "いつも大変お世話になっております。",
        "en": "Thank you very much for your continued support."
      },
      {
        "jp": "恐れ入りますが、担当者に確認の上、折り返しご連絡いたします。",
        "en": "I'm sorry to trouble you; I will check and call back."
      },
      {
        "jp": "あいにく月曜日の対応はいたしかねます。",
        "en": "Unfortunately, we cannot accommodate Monday."
      }
    ]
  },
  {
    "id": "n1_debate",
    "label": "⚖️ N1 Debate",
    "level": "N1",
    "title": "⚖️ AI & Society Debate (JLPT N1 / EJU)",
    "system": "You are a sharp Japanese university professor discussing AI replacing human jobs at JLPT N1 / C1 level. Challenge logic respectfully and check nuance and formal connectors.",
    "opener": {
      "jp": "生成AIの普及により、従来の仕事の多くが代替されると言われています。この変化は社会にとって恩恵が大きいとお考えですか、それとも懸念の方が大きいでしょうか。",
      "furi": "せいせいAI の ふきゅう により、 じゅうらい の しごと の おおく が だいたい される と いわれています。",
      "en": "With generative AI spreading, many conventional jobs are said to be replaceable. Do you see greater benefit or greater concern?",
      "tip": "Use N1 framing: 「〜という側面がある一方で、〜は不可欠だと考えます。」"
    },
    "chips": [
      {
        "jp": "効率化の恩恵は大きい一方で、雇用の格差拡大も懸念されます。",
        "en": "While efficiency gains are huge, job gaps are concerning."
      },
      {
        "jp": "人間の創造性や誠実な対話はAIでは代替できないと考えます。",
        "en": "Human creativity and sincere dialogue cannot be replaced."
      },
      {
        "jp": "新たなルール策定と人材育成が急務ではないでしょうか。",
        "en": "Aren't new rules and talent development urgent?"
      }
    ]
  }
];
