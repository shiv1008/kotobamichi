# KotobaMichi v3.0 (言葉道) — Complete Japanese Reader, Dojo & Live Voice Tutor

An advanced, offline-capable mobile-first Japanese learning app (Zero to JLPT N3 + Specified Skilled Worker SSW) designed for GitHub Pages PWA installation and one-click Android `.apk` builds via GitHub Actions.

## What's New in v3.0
1. **Home & Guided 15-Minute Daily Plan (`Home`)**: Actionable 4-step daily checklist, Due SRS badge, and a 28-day study heatmap calendar.
2. **Deep Episodic Reader & Shadowing Studio (`Read`)**:
   - **16 Serialized Stories** across Foundations (4), JLPT N5 *"A New Week in Tokyo"* (4), JLPT N4 *"Life & Work in Japan"* (4), and JLPT N3 *"Finding Your Voice"* (4) with cultural notes.
   - **Smart Adaptive Furigana** (`All` / `Smart` hides furigana on mastered words / `Tap` reveal).
   - **Inline Grammar Notes**: Tap amber-underlined grammar expressions inside stories for structure, nuance, and polite vs. casual audio.
   - **Shadowing Studio (`🎧 Shadow`)**: Sentence looping, pause-to-repeat gap, blind script listening toggle, and `0.65x–1.15x` speed control.
3. **Upgraded Real-Time Voice Tutor (`Talk`)**:
   - **10 Real-Life Scenarios**: Konbini, Cafe, Train Station, Clinic, Post Office, Asking Boss for Leave, N3 Team Meeting, SSW Hotel, SSW Kaigo, and SSW Factory Safety.
   - **Instant Sentence Coaching ("Why?")** after every turn + toggleable Furigana/English blur + **Gemini Live 1** full-duplex real-time audio.
4. **6-Mode Practice Hub (`Practice`)**:
   - **True Timed SRS Queue** (`10m → 1d → 3d → 7d → 21d → Mastered` with `Again / Hard / Good / Easy`).
   - **4 Quiz Modes**: Kanji & Reading, Listening Comprehension Dialogues, Sentence Builder (tile order), and Particles & Grammar.
   - **Timed Mini-Mock Exams**: Countdown JLPT N5, N4, N3, and JFT-Basic (SSW A2 200/250 scale) with weak-area diagnosis.
   - **Grammar Dojo (32 patterns) + Verb/Adj Conjugation Trainer** + **Interactive Kana Studio (Hiragana & Katakana)**.
5. **Expanded Modular Library (`Library`)**:
   - **164 Core + 24 SSW Curated Entries** with Kanji Radicals, Mnemonics, and Example Sentences stored cleanly in `data/`.
   - **3 Plug-and-Play SSW Industry Packs**: Hospitality & Food Service, Nursing Care (Kaigo), and Manufacturing & Workplace Safety.
   - **Community JSON Pack Importer / Exporter**.
6. **Clean Node 24 GitHub Actions**: Upgraded `deploy-pages.yml` and `build-apk.yml` (eliminating deprecation warnings) and automatic `data/` bundling into Android APKs.
