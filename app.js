/* ==========================================================
   Zeitwert – Budget, Zeitwert & Freiheit für Vanessa
   Mit Liebe gebaut von Murat. 100 % lokal (localStorage).
   ========================================================== */
'use strict';
(() => {

  /* ---------------- Konstanten ---------------- */
  const KEY = 'zeitwert.v1';
  const NICKS = ['Pookie', 'Baby', 'Princess', 'Wifey', 'Cutie'];
  const COL = { fix: '#CDBFB6', f: '#8E7F78', v: '#E8B4BC', j: '#E9C9A0' };
  const TAX = 0.26375;
  const FREQ = { m: 1, q: 1 / 3, y: 1 / 12 };
  const PRESETS = [
    ['rent', 0, 'm'], ['power', 0, 'm'], ['food', 0, 'm'], ['cat', 0, 'm'],
    ['pkv', 0, 'm'], ['car', 0, 'm'], ['kfz', 0, 'y'], ['radio', 55.08, 'q']
  ];

  /* ---------------- Texte DE / TR ---------------- */
  const I18N = {
    de: {
      tutorial: 'Tutorial / Setup', tutorial_short: 'Setup', settings: 'Einstellungen',
      tab_home: 'Start', tab_budget: 'Budget', tab_pots: 'Töpfe', tab_freedom: 'Freiheit', tab_test: '10-Sek-Test',
      brand_sub: 'für Vanessa · {n}',
      greet_gm: 'Guten Morgen, {n} ✨', greet_hi: 'Hallo, {n} ✨', greet_ge: 'Schönen Abend, {n} ✨',
      hrs: 'Std.', hpw: 'Std./Woche', hpd: 'Std./Tag', month: 'Monat', per_month: 'pro Monat',
      wd1: 'Arbeitstag', wdN: 'Arbeitstage', years: 'Jahre', year1: 'Jahr', weeks: 'Wochen',
      tsd: 'Tsd. €', mio: 'Mio. €', yr_short: 'J.',
      hero_empty: 'Schön, dass du da bist. Lass uns in 2 Minuten alles einrichten.',
      start_setup: 'Einrichtung starten',
      hero_line: 'Eine Stunde deiner Arbeit ist {v} wert.',
      st_hour: 'echte Stunde (netto)', st_day: 'ein Arbeitstag', st_week: 'echte Arbeitszeit pro Woche',
      h_month: 'Dein Monat in Arbeitstagen', h_coach: 'Dein Coach', h_overview: 'Auf einen Blick',
      month_line: 'Von ca. <b>{total}</b> Arbeitstagen im Monat gehen <b>{days}</b> an deine Lebenshaltung. Alles danach gehört dir und deinen Träumen.',
      month_over: 'Deine Fixkosten (dein Anteil) brauchen gerade <b>{days}</b> – mehr als die ca. {total} Arbeitstage eines Monats. Schau gern in „Budget“, wo wir ansetzen können.',
      lg_fix: 'Lebenshaltung', pot_f: 'Zukunft & Freiheit', pot_v: 'Urlaubs-Fonds', pot_j: 'Wohlfühl-Budget',
      pot_desc_f: 'dein Weg zur Freiheit – Haus am Meer inklusive', pot_desc_v: 'damit kein Urlaub ins Dispo führt', pot_desc_j: 'ohne schlechtes Gewissen ausgeben',
      need_setup: 'Sobald dein Gehalt und deine Arbeitszeit eingetragen sind, siehst du hier alles in Arbeitstagen.',
      q_fixed: 'Fixkosten (dein Anteil)', q_free: 'Frei nach Fixkosten', q_future: 'Zukunft pro Monat', q_trip: 'Nächster Urlaub',
      q_trip_none: 'noch keiner geplant', in_days: 'in {d} Tagen', today: 'heute',
      backup_due: 'Zeit für ein kleines Backup – so bleiben deine Zahlen sicher, auch wenn das Handy mal streikt.',
      backup_now: 'Sichern',
      ai_hint: 'Optional: Du kannst in den Einstellungen einen KI-Coach verbinden.',
      ai_ph: 'Frag deinen Coach, z. B. „Wie schaffe ich zwei Urlaube im Jahr?“',
      ai_ask: 'Coach fragen', ai_wait: 'Dein Coach denkt nach …', ai_err: 'Das hat leider nicht geklappt: {e}',
      c_setup: 'Willkommen! Trag dein Nettogehalt und deine Arbeitszeit ein – dann zeige ich dir, was deine Zeit wirklich wert ist.',
      c_neg: 'Gerade decken Gehalt und Murats Beitrag die Fixkosten noch nicht ganz – es fehlen <b>{gap}</b>. Kein Drama: Der größte Posten ist <b>{item}</b> ({amt}). Dort lohnt sich der erste Blick.',
      c_life: 'Für deine Lebenshaltung arbeitest du <b>{days}</b> im Monat. Jeder Tag danach gehört deinen Träumen und deiner Zukunft.',
      c_trip_ok: 'Dein Urlaub <b>{name}</b> ist auf Kurs: {need} im Monat genügen. Er ist dir <b>{days}</b> wert – und die hast du dir verdient.',
      c_trip_gap: 'Für <b>{name}</b> bräuchtest du {need} im Monat, dein Urlaubs-Fonds hat {have}. ',
      c_fix_joy: 'Wenn du {gap} aus dem Wohlfühl-Budget in den Urlaubs-Fonds schiebst, klappt es ganz ohne Dispo.',
      c_fix_bonus: 'Dein Bonus-Anteil fürs Reisen ({b} pro Jahr) kann die Lücke schließen – dann bleibt das Konto im Plus.',
      c_fix_move: 'Verschiebst du die Reise um ca. <b>{w} Wochen</b>, bleibt dein Konto entspannt im Plus.',
      c_joy: 'Diesen Monat darfst du <b>{amt}</b> ganz ohne schlechtes Gewissen genießen – {h} deiner Arbeit, nur für dich.',
      c_free: 'Mit deinem Zukunfts-Topf erreichst du die Basis-Freiheit in etwa <b>{y}</b>. Tropfen für Tropfen wird ein See.',
      c_free_none: 'Sobald etwas in deinen Zukunfts-Topf fließt, rechne ich dir aus, wann du frei bist.',
      c_rate: 'Du legst <b>{p} %</b> deines freien Geldes für dein zukünftiges Ich zurück. Das ist richtig stark.',
      c_backup: 'Dein letztes Backup ist über einen Monat her. Ein Tipp in den Einstellungen genügt.',
      h_income: 'Einkommen & Haushalt', income_sub: 'Dein Nettogehalt ist die Basis für alle Berechnungen.',
      f_net: 'Nettogehalt (monatlich)', f_gross: 'Bruttogehalt (optional)', f_gross_hint: 'Nur zur Info – gerechnet wird mit netto.',
      f_partner: 'Murats Beitrag (monatlich)', f_partner_hint: 'Fester Beitrag zu euren gemeinsamen Ausgaben.',
      f_bonus_h: 'Unregelmäßige Extras (pro Jahr)', f_bonus_hint: 'Fließen direkt in deine 3 Töpfe – deine Stunde bleibt ehrlich gerechnet.',
      f_xmas: 'Weihnachtsgeld / Sonderzahlung', f_tax: 'Steuerrückerstattung',
      inc_house: 'Haushalt verfügbar', inc_hour: 'Echte Stunde', inc_day: 'Ein Arbeitstag', inc_bonus: 'Extras pro Jahr',
      h_fixed: 'Deine Fixkosten', fixed_sub: 'Nur das Wesentliche, das sicher jeden Monat (oder Jahr) kommt. Kleinkram lassen wir bewusst weg.',
      add_fixed: 'Fixkosten hinzufügen', new_fixed: 'Neue Fixkosten',
      fq_m: 'monatlich', fq_q: 'vierteljährlich', fq_y: 'jährlich',
      fx_rent: 'Miete / Wohnen', fx_power: 'Strom & Internet', fx_food: 'Lebensmittel & Haushalt', fx_cat: 'Katze',
      fx_pkv: 'PKV / Krankenversicherung', fx_car: 'Auto: Tanken & Wartung', fx_kfz: 'KFZ-Versicherung & Steuer', fx_radio: 'Rundfunkbeitrag',
      fx_meta: '<b>{m}</b> / Monat · {d} · {h}',
      fs_total: 'Fixkosten gesamt', fs_partner: 'abzgl. Murats Beitrag', fs_mine: 'Dein Anteil', fs_free: 'Danach frei',
      life_line: 'Für deine Lebenshaltung arbeitest du jeden Monat <b>{d}</b>.',
      h_pots: 'Deine 3 Töpfe', pots_sub: 'Nach den Fixkosten bleiben dir <b>{free}</b> im Monat. So verteilst du sie:',
      pots_none: 'Sobald nach den Fixkosten etwas übrig bleibt, verteilen wir es hier auf deine Töpfe.',
      bonus_split: 'Deine Extras ({b} pro Jahr) verteilen sich so: Zukunft {f} · Urlaub {v} · Wohlfühlen {j}.',
      h_trips: 'Urlaubsplaner', trips_sub: 'Trag deine Reise ein – ich rechne aus, was du monatlich zurücklegst, damit nichts ins Dispo rutscht.',
      add_trip: 'Urlaub hinzufügen', trip_default: 'Nächster Urlaub', trip_name: 'Wohin geht’s?',
      f_date: 'Reisedatum', f_flight: 'Flug', f_stay: 'Unterkunft', f_car: 'Mietwagen', f_other: 'Sonstiges', f_saved: 'Schon gespart',
      trip_total: 'Gesamt <b>{total}</b> = <b>{days}</b> deiner Arbeit.',
      trip_need: 'Noch {m} bis zur Reise: lege <b>{need}</b> pro Monat zur Seite ({d}).',
      trip_saved: 'Gespart: {s} von {t}', trip_past: 'Diese Reise liegt hinter dir – hoffentlich war sie wunderschön.',
      trip_nodate: 'Trag ein Datum ein, dann rechne ich die Monatsrate aus.',
      months_n: '{n} Monate', month_1: '1 Monat',
      ts_need: 'Benötigt für alle Reisen', ts_have: 'Dein Urlaubs-Fonds',
      ts_ok: 'Alles im grünen Bereich – deine Reisen sind finanziert.',
      ts_none: 'Noch keine Reise geplant. Wohin träumst du dich?',
      h_freedom: 'Die 300-Monate-Regel', freedom_sub: 'Ehrliche Mathematik statt Träume aus Zucker: So viel Kapital macht dich frei.',
      fr_basis: 'Basis-Freiheit', fr_comfort: 'Komfort-Freiheit',
      fr_basis_d: 'deine Fixkosten × 300', fr_comfort_d: 'Fixkosten + Urlaub + Wohlfühlen × 300',
      rule300: '300 Monatsausgaben = 25 Jahresausgaben – das entspricht der bekannten 4-%-Entnahmeregel.',
      fr_partner: 'Mit Murats Beitrag rechnen', fr_partner_s: 'Basis = nur dein Anteil an den Fixkosten.',
      h_growth: 'Dein Vermögen wächst', growth_sub: 'Monatlich <b>{m}</b> aus deinem Zukunfts-Topf (inkl. Extras) – real, also schon inflationsbereinigt.',
      growth_empty: 'Sobald etwas in deinen Zukunfts-Topf fließt oder du ein Startkapital einträgst, wächst hier dein See.',
      lg_bal: 'Vermögen', lg_paid: 'selbst eingezahlt', lg_goal: 'Ziele',
      h_miles: 'Meilensteine', m_1y: 'Nach 1 Jahr', m_5y: 'Nach 5 Jahren', m_basis: 'Basis-Freiheit in', m_comfort: 'Komfort-Freiheit in',
      m_never: 'mehr als 60 Jahre', m_now: 'Heute', p_of_basis: '{p} % der Basis-Freiheit',
      compound_line: 'Beim Erreichen der Basis-Freiheit stammen ca. <b>{p} %</b> deines Vermögens aus Rendite – Tropfen für Tropfen wird ein See.',
      h_params: 'Annahmen', f_start: 'Startkapital', f_rate: 'Reale Rendite (S&P 500, historisch)', rate_hint: 'Historisch ca. 7 % pro Jahr nach Inflation – keine Garantie.',
      f_tax_toggle: 'Abgeltungsteuer berücksichtigen', tax_hint: 'Vereinfachte Näherung: 26,375 % auf Gewinne über dem Sparerpauschbetrag.',
      f_allow: 'Sparerpauschbetrag', allow_hint: '1.000 € allein, 2.000 € bei gemeinsamer Veranlagung.',
      disclaimer: 'Vorsichtige Näherung: Gewinne werden jährlich versteuert (in Wirklichkeit erst beim Verkauf), Teilfreistellung bei Aktien-ETFs nicht berücksichtigt. Keine Anlageberatung.',
      h_test: '10 Sekunden vor dem Kauf', test_sub: 'Kein Verbot, nur Klarheit: Was kostet dich das in Lebenszeit?',
      f_item: 'Was möchtest du kaufen?', item_ph: 'z. B. Spinning-Bike', f_price: 'Preis', f_alt: 'Einstiegs-Alternative',
      test_empty: 'Gib einen Preis ein – ich übersetze ihn in deine Arbeitszeit.',
      test_big: '= <b>{d}</b>', test_hours: 'oder {h} deiner wertvollen Zeit',
      t_trip: 'Aus dem Urlaubs-Fonds bezahlt, würde sich <b>{name}</b> um ca. <b>{w} Wochen</b> verschieben.',
      t_trip_none: 'Aus dem Urlaubs-Fonds bezahlt, wären das ca. <b>{w} Wochen</b> Urlaubs-Sparen.',
      t_joy: 'Das sind <b>{p} %</b> deines monatlichen Wohlfühl-Budgets.',
      t_joy_m: 'Das entspricht ca. <b>{m} Monaten</b> deines Wohlfühl-Budgets.',
      t_fv: 'Im Zukunfts-Topf könnten daraus in 10 Jahren ca. <b>{fv}</b> werden.',
      t_alt: 'Teste zuerst die Einstiegs-Variante ({alt}): Du behältst <b>{s}</b> und <b>{d}</b>. Wenn du sie nach ein paar Wochen wirklich liebst, gönn dir das Upgrade – mit gutem Gefühl.',
      t_alt_bad: 'Die Alternative ist nicht günstiger – dann lohnt sich vielleicht direkt das Original.',
      t_kind: 'Egal wie du dich entscheidest: Es ist dein Geld und deine Zeit. Du hast die Kontrolle.',
      h_breathe: 'Kurz durchatmen', breathe_sub: '10 Sekunden nur für dich – danach entscheidest du ganz frei.',
      breathe_btn: '10 Sekunden starten', breathe_again: 'Nochmal',
      breathe_done: 'Und? Wenn du es dir immer noch wünschst – gönn es dir mit gutem Gefühl. Wenn nicht, bleiben {d} bei dir.',
      wz_step: 'Schritt {n} von 5', back: 'Zurück', next: 'Weiter', close: 'Schließen',
      wz1_t: 'Willkommen, Pookie!',
      dedication: 'Hallo Vanessa — mein <span class="nick">Pookie, Baby, Princess, Wifey, Cutie</span> ✨ Diese App wurde von Murat mit ganzem Herzen nur für dich gemacht – damit dein Kopf frei bleibt, du den wahren Wert deiner Zeit siehst und dir entspannt all deine Träume erfüllst.',
      sign: '— in Liebe, Murat',
      priv_t: '100 % Privat & Nur auf deinem Handy',
      priv_d: 'Deine Zahlen verlassen niemals dieses Gerät. Niemand sonst kann hineinschauen – das ist dein ganz persönlicher Safe Space.',
      lets_go: 'Los geht’s ✨',
      wz2_t: 'Deine wertvolle Zeit', wz2_l: 'Wie viel arbeitest du wirklich? Unterricht plus alles, was zu Hause passiert.',
      f_days: 'An welchen Tagen arbeitest du?', f_school: 'Pflichtstunden (Unterricht pro Woche)', f_prep: 'Vorbereitung & Korrektur Zuhause (pro Arbeitstag)',
      eq_sub: '≈ {d} Std. pro Arbeitstag · ≈ {m} Std. pro Monat',
      wz3_t: 'Dein Einkommen & Haushalt', wz3_l: 'Nur ein paar Zahlen – alles bleibt bei dir.',
      wz3_out: 'Deine echte Stunde: <b>{h}</b> · Ein Arbeitstag: <b>{d}</b>',
      wz4_t: 'Deine Fixkosten', wz4_l: 'Nur die echten Lebenshaltungskosten. Jährliche und vierteljährliche Beträge rechne ich automatisch auf den Monat um.',
      wz5_t: 'Deine Träume & 3-Töpfe-Plan', wz5_l: 'Dein nächster Urlaub und wie dein freies Geld arbeitet.',
      wz5_pots: 'Dein freies Geld ({free}) im 3-Töpfe-Plan:',
      open_dash: 'Mein Dashboard öffnen 🎨',
      s_lang: 'Sprache', s_work: 'Arbeitszeit', s_yearly: 'Schulferien herausrechnen', s_yearly_s: 'Jahresrechnung: Gehalt ÷ Arbeitswochen ohne Ferien.',
      s_holiday: 'Ferienwochen pro Jahr', s_holiday_h: 'Nur aktiv, wenn „Schulferien herausrechnen“ an ist.',
      s_sec: 'Sicherheit', pin_on: 'PIN-Sperre ist aktiv.', pin_off: 'Keine PIN-Sperre aktiv.',
      pin_set: 'PIN festlegen', pin_change: 'PIN ändern', pin_remove: 'PIN entfernen',
      pin_note: 'Die PIN schützt vor neugierigen Blicken. Sie ist keine Verschlüsselung.',
      pin_enter: 'PIN eingeben', pin_new: 'Neue PIN', pin_repeat: 'PIN wiederholen', pin_current: 'Aktuelle PIN',
      pin_wrong: 'Falsche PIN', pin_mismatch: 'Die PINs stimmen nicht überein', pin_saved: 'PIN gespeichert', pin_removed: 'PIN entfernt',
      pin_forgot: 'PIN vergessen?', pin_forgot_t: 'PIN vergessen?',
      pin_forgot_d: 'Da alles nur auf diesem Handy liegt, kann die PIN nicht zurückgesetzt werden. Du kannst alle Daten löschen und neu starten (oder danach ein Backup importieren).',
      locked_hi: 'Hallo {n}', cancel: 'Abbrechen',
      s_backup: 'Backup', exp: 'Backup exportieren (JSON)', imp: 'Backup importieren',
      s_remind: 'Monatliche Backup-Erinnerung', last_backup: 'Letztes Backup: {d}', never: 'noch nie',
      exp_ok: 'Backup erstellt', imp_ok: 'Backup importiert', imp_err: 'Diese Datei ist kein gültiges Zeitwert-Backup.',
      imp_t: 'Backup importieren?', imp_d: 'Deine aktuellen Daten werden durch das Backup ersetzt.',
      s_ai: 'KI-Coach (optional)', ai_prov: 'Anbieter', ai_none: 'Aus – 100 % offline', ai_key: 'API-Schlüssel', ai_model: 'Modell', ai_ep: 'Endpoint (OpenAI-kompatibel)',
      ai_ep_h: 'z. B. https://api.openai.com/v1 oder http://localhost:11434/v1 (Ollama)',
      ai_priv: 'Nur wenn du auf „Coach fragen“ tippst, werden deine zusammengefassten Zahlen (ohne Namen) an den gewählten Anbieter geschickt. Der Schlüssel bleibt nur auf diesem Handy.',
      ai_warn_t: 'Kurz zur Privatsphäre', ai_warn_d: 'Der eingebaute Coach arbeitet komplett offline. Mit einem KI-Anbieter verlassen deine zusammengefassten Zahlen das Handy – nur beim Fragen, ohne Namen. Möchtest du das aktivieren?',
      ai_warn_ok: 'Ja, verstanden',
      s_reset: 'Alle Daten löschen', reset_t: 'Wirklich alles löschen?', reset_d: 'Alle Zahlen auf diesem Handy werden gelöscht. Das kann nicht rückgängig gemacht werden.',
      reset_ok: 'Löschen', about: 'Mit ganz viel Liebe gemacht von Murat für Vanessa.',
      saved: 'Gespeichert', delete: 'Löschen'
    },
    tr: {
      tutorial: 'Rehber / Kurulum', tutorial_short: 'Kurulum', settings: 'Ayarlar',
      tab_home: 'Ana Sayfa', tab_budget: 'Bütçe', tab_pots: 'Kovalar', tab_freedom: 'Özgürlük', tab_test: '10 Sn Testi',
      brand_sub: 'Vanessa için · {n}',
      greet_gm: 'Günaydın, {n} ✨', greet_hi: 'Merhaba, {n} ✨', greet_ge: 'İyi akşamlar, {n} ✨',
      hrs: 'saat', hpw: 'saat/hafta', hpd: 'saat/gün', month: 'ay', per_month: 'aylık',
      wd1: 'iş günü', wdN: 'iş günü', years: 'yıl', year1: 'yıl', weeks: 'hafta',
      tsd: 'B €', mio: 'Mn €', yr_short: 'y',
      hero_empty: 'Burada olmana çok sevindim. 2 dakikada her şeyi birlikte kuralım.',
      start_setup: 'Kuruluma başla',
      hero_line: 'Bir saatlik emeğin {v} değerinde.',
      st_hour: 'gerçek saatlik (net)', st_day: 'bir iş günü', st_week: 'haftalık gerçek mesai',
      h_month: 'İş günleriyle ayın', h_coach: 'Koçun', h_overview: 'Bir bakışta',
      month_line: 'Ayda yaklaşık <b>{total}</b> iş gününün <b>{days}</b> kadarı yaşam masraflarına gidiyor. Sonrası tamamen senin ve hayallerinin.',
      month_over: 'Sabit giderlerin (senin payın) şu an <b>{days}</b> gerektiriyor – bir aydaki yaklaşık {total} iş gününden fazla. „Bütçe“ sekmesinde birlikte bakabiliriz.',
      lg_fix: 'Yaşam maliyeti', pot_f: 'Gelecek & Özgürlük', pot_v: 'Tatil Fonu', pot_j: 'Keyif Bütçesi',
      pot_desc_f: 'özgürlüğe giden yolun – deniz kenarındaki ev dahil', pot_desc_v: 'hiçbir tatil hesabı eksiye düşürmesin diye', pot_desc_j: 'suçluluk duymadan harca',
      need_setup: 'Maaşını ve çalışma saatini girdiğinde burada her şeyi iş günü olarak göreceksin.',
      q_fixed: 'Sabit giderler (payın)', q_free: 'Sabit giderlerden sonra', q_future: 'Aylık gelecek', q_trip: 'Sıradaki tatil',
      q_trip_none: 'henüz planlanmadı', in_days: '{d} gün sonra', today: 'bugün',
      backup_due: 'Küçük bir yedek alma zamanı – telefon sorun çıkarsa bile rakamların güvende kalsın.',
      backup_now: 'Yedekle',
      ai_hint: 'İsteğe bağlı: Ayarlardan bir yapay zekâ koçu bağlayabilirsin.',
      ai_ph: 'Koçuna sor, ör. „Yılda iki tatili nasıl yaparım?“',
      ai_ask: 'Koça sor', ai_wait: 'Koçun düşünüyor …', ai_err: 'Maalesef olmadı: {e}',
      c_setup: 'Hoş geldin! Net maaşını ve çalışma saatini gir – sana zamanının gerçek değerini göstereyim.',
      c_neg: 'Şu an maaşın ve Murat’ın katkısı sabit giderleri tam karşılamıyor – <b>{gap}</b> eksik. Dert etme: En büyük kalem <b>{item}</b> ({amt}). İlk bakılacak yer orası.',
      c_life: 'Yaşam masrafların için ayda <b>{days}</b> çalışıyorsun. Ondan sonraki her gün hayallerine ve geleceğine ait.',
      c_trip_ok: '<b>{name}</b> tatilin yolunda: ayda {need} yeterli. Sana <b>{days}</b> değerinde – ve bunu fazlasıyla hak ettin.',
      c_trip_gap: '<b>{name}</b> için ayda {need} gerekiyor, tatil fonunda {have} var. ',
      c_fix_joy: 'Keyif bütçesinden {gap} tatil fonuna kaydırırsan, hesap hiç eksiye düşmeden olur.',
      c_fix_bonus: 'Ekstralarının tatil payı (yılda {b}) bu farkı kapatabilir – hesap artıda kalır.',
      c_fix_move: 'Seyahati yaklaşık <b>{w} hafta</b> ertelersen hesabın rahatça artıda kalır.',
      c_joy: 'Bu ay <b>{amt}</b> tutarı hiç suçluluk duymadan keyfine harcayabilirsin – {h} emeğin, sadece senin için.',
      c_free: 'Gelecek kovanla temel özgürlüğe yaklaşık <b>{y}</b> içinde ulaşıyorsun. Damlaya damlaya göl olur.',
      c_free_none: 'Gelecek kovana bir şey aktığında ne zaman özgür olacağını hesaplayacağım.',
      c_rate: 'Serbest paranın <b>%{p}</b> kadarını gelecekteki kendin için ayırıyorsun. Bu gerçekten çok güçlü.',
      c_backup: 'Son yedeğin bir aydan eski. Ayarlarda tek dokunuş yeterli.',
      h_income: 'Gelir & Hane', income_sub: 'Tüm hesaplamaların temeli net maaşın.',
      f_net: 'Net maaş (aylık)', f_gross: 'Brüt maaş (isteğe bağlı)', f_gross_hint: 'Sadece bilgi amaçlı – hesap net üzerinden.',
      f_partner: 'Murat’ın katkısı (aylık)', f_partner_hint: 'Ortak giderlere sabit katkı.',
      f_bonus_h: 'Düzensiz ekstralar (yıllık)', f_bonus_hint: 'Doğrudan 3 kovana akar – saatlik kazancın dürüst kalır.',
      f_xmas: 'Weihnachtsgeld / ikramiye', f_tax: 'Vergi iadesi',
      inc_house: 'Hane bütçesi', inc_hour: 'Gerçek saatlik', inc_day: 'Bir iş günü', inc_bonus: 'Yıllık ekstralar',
      h_fixed: 'Sabit giderlerin', fixed_sub: 'Sadece her ay (ya da yıl) kesin gelen temel giderler. Küçük şeyleri bilerek dışarıda bırakıyoruz.',
      add_fixed: 'Sabit Gider Ekle', new_fixed: 'Yeni sabit gider',
      fq_m: 'aylık', fq_q: '3 aylık', fq_y: 'yıllık',
      fx_rent: 'Kira / Konut', fx_power: 'Elektrik & İnternet', fx_food: 'Market & Ev', fx_cat: 'Kedi',
      fx_pkv: 'PKV / Sağlık sigortası', fx_car: 'Araba: Yakıt & Bakım', fx_kfz: 'Araç sigortası & vergisi', fx_radio: 'Rundfunkbeitrag (yayın ücreti)',
      fx_meta: '<b>{m}</b> / ay · {d} · {h}',
      fs_total: 'Toplam sabit gider', fs_partner: 'eksi Murat’ın katkısı', fs_mine: 'Senin payın', fs_free: 'Sonrası serbest',
      life_line: 'Yaşam masrafların için her ay <b>{d}</b> çalışıyorsun.',
      h_pots: '3 kovan', pots_sub: 'Sabit giderlerden sonra ayda <b>{free}</b> kalıyor. Şöyle dağıtıyorsun:',
      pots_none: 'Sabit giderlerden sonra para kaldığında burada kovalarına dağıtacağız.',
      bonus_split: 'Ekstraların (yılda {b}) şöyle dağılıyor: Gelecek {f} · Tatil {v} · Keyif {j}.',
      h_trips: 'Tatil planlayıcı', trips_sub: 'Seyahatini gir – hesap eksiye düşmesin diye ayda ne ayırman gerektiğini hesaplayayım.',
      add_trip: 'Tatil ekle', trip_default: 'Sıradaki tatil', trip_name: 'Nereye gidiyoruz?',
      f_date: 'Seyahat tarihi', f_flight: 'Uçak', f_stay: 'Konaklama', f_car: 'Araç kiralama', f_other: 'Diğer', f_saved: 'Biriken',
      trip_total: 'Toplam <b>{total}</b> = emeğinin <b>{days}</b> kadarı.',
      trip_need: 'Seyahate {m} var: ayda <b>{need}</b> ayır ({d}).',
      trip_saved: 'Biriken: {s} / {t}', trip_past: 'Bu seyahat geride kaldı – umarım harika geçmiştir.',
      trip_nodate: 'Bir tarih gir, aylık tutarı hesaplayayım.',
      months_n: '{n} ay', month_1: '1 ay',
      ts_need: 'Tüm seyahatler için gereken', ts_have: 'Tatil fonun',
      ts_ok: 'Her şey yolunda – seyahatlerin finanse edilmiş.',
      ts_none: 'Henüz planlanmış bir seyahat yok. Nereyi hayal ediyorsun?',
      h_freedom: '300 Ay Kuralı', freedom_sub: 'Şekerden hayaller değil, dürüst matematik: Seni özgür kılacak sermaye.',
      fr_basis: 'Temel Özgürlük', fr_comfort: 'Konforlu Özgürlük',
      fr_basis_d: 'sabit giderlerin × 300', fr_comfort_d: 'sabit + tatil + keyif × 300',
      rule300: '300 aylık gider = 25 yıllık gider – bilinen %4 çekim kuralına denk gelir.',
      fr_partner: 'Murat’ın katkısını hesaba kat', fr_partner_s: 'Temel = sabit giderlerdeki sadece senin payın.',
      h_growth: 'Birikimin büyüyor', growth_sub: 'Gelecek kovandan aylık <b>{m}</b> (ekstralar dahil) – reel, yani enflasyondan arındırılmış.',
      growth_empty: 'Gelecek kovana para aktığında ya da başlangıç birikimi girdiğinde gölün burada büyüyecek.',
      lg_bal: 'Birikim', lg_paid: 'kendi yatırdığın', lg_goal: 'Hedefler',
      h_miles: 'Kilometre taşları', m_1y: '1 yıl sonra', m_5y: '5 yıl sonra', m_basis: 'Temel özgürlüğe', m_comfort: 'Konforlu özgürlüğe',
      m_never: '60 yıldan fazla', m_now: 'Bugün', p_of_basis: 'Temel özgürlüğün %{p} kadarı',
      compound_line: 'Temel özgürlüğe ulaştığında birikiminin yaklaşık <b>%{p}</b> kadarı getiriden gelecek – damlaya damlaya göl olur.',
      h_params: 'Varsayımlar', f_start: 'Başlangıç birikimi', f_rate: 'Reel getiri (S&P 500, tarihsel)', rate_hint: 'Tarihsel olarak enflasyon sonrası yılda ~%7 – garanti değil.',
      f_tax_toggle: 'Abgeltungsteuer’i hesaba kat', tax_hint: 'Basitleştirilmiş: Sparerpauschbetrag üzerindeki kazanca %26,375.',
      f_allow: 'Sparerpauschbetrag (vergi muafiyeti)', allow_hint: 'Tek başına 1.000 €, ortak beyanda 2.000 €.',
      disclaimer: 'Temkinli yaklaşım: Kazançlar her yıl vergilendirilir (gerçekte satışta), hisse ETF’lerindeki kısmi muafiyet hesaba katılmaz. Yatırım tavsiyesi değildir.',
      h_test: 'Almadan önce 10 saniye', test_sub: 'Yasak yok, sadece netlik: Bu sana kaç saatlik hayatına mal oluyor?',
      f_item: 'Ne almak istiyorsun?', item_ph: 'ör. Spinning bisikleti', f_price: 'Fiyat', f_alt: 'Giriş seviyesi alternatif',
      test_empty: 'Bir fiyat gir – çalışma zamanına çevireyim.',
      test_big: '= <b>{d}</b>', test_hours: 'ya da değerli zamanının {h} kadarı',
      t_trip: 'Tatil fonundan ödenirse <b>{name}</b> yaklaşık <b>{w} hafta</b> ertelenir.',
      t_trip_none: 'Tatil fonundan ödenirse yaklaşık <b>{w} haftalık</b> tatil birikimi eder.',
      t_joy: 'Bu, aylık keyif bütçenin <b>%{p}</b> kadarı.',
      t_joy_m: 'Bu, keyif bütçenin yaklaşık <b>{m} ayı</b> eder.',
      t_fv: 'Gelecek kovasında bu tutar 10 yılda yaklaşık <b>{fv}</b> olabilir.',
      t_alt: 'Önce giriş seviyesini dene ({alt}): Cebinde <b>{s}</b> ve <b>{d}</b> kalır. Birkaç hafta sonra gerçekten seversen, gönül rahatlığıyla bir üst modele geç.',
      t_alt_bad: 'Alternatif daha ucuz değil – o zaman belki doğrudan orijinali almak mantıklı.',
      t_kind: 'Ne karar verirsen ver: Senin paran, senin zamanın. Kontrol tamamen sende.',
      h_breathe: 'Bir nefes al', breathe_sub: 'Sadece senin için 10 saniye – sonra tamamen özgürce karar ver.',
      breathe_btn: '10 saniyeyi başlat', breathe_again: 'Tekrar',
      breathe_done: 'Ee? Hâlâ istiyorsan, gönül rahatlığıyla al. İstemiyorsan {d} sende kalır.',
      wz_step: 'Adım {n} / 5', back: 'Geri', next: 'İleri', close: 'Kapat',
      wz1_t: 'Hoş geldin, Pookie!',
      dedication: 'Merhaba Vanessa — benim <span class="nick">Pookie, Baby, Princess, Wifey, Cutie</span>’m ✨ Bu uygulamayı Murat tüm kalbiyle sadece senin için yaptı – kafan rahat olsun, zamanının gerçek değerini gör ve tüm hayallerini huzurla gerçekleştir diye.',
      sign: '— sevgiyle, Murat',
      priv_t: '%100 Gizli & Sadece Telefonunda',
      priv_d: 'Rakamların bu cihazdan asla çıkmaz. Başka kimse içine bakamaz – burası senin kişisel güvenli alanın.',
      lets_go: 'Hadi başlayalım ✨',
      wz2_t: 'Senin değerli zamanın', wz2_l: 'Gerçekte ne kadar çalışıyorsun? Ders saatlerin artı evde yaptığın her şey.',
      f_days: 'Hangi günler çalışıyorsun?', f_school: 'Zorunlu ders saati (haftalık)', f_prep: 'Evde hazırlık & değerlendirme (iş günü başına)',
      eq_sub: '≈ iş günü başına {d} saat · ≈ ayda {m} saat',
      wz3_t: 'Gelirin & hanen', wz3_l: 'Sadece birkaç rakam – hepsi sende kalır.',
      wz3_out: 'Gerçek saatlik kazancın: <b>{h}</b> · Bir iş günü: <b>{d}</b>',
      wz4_t: 'Sabit giderlerin', wz4_l: 'Sadece gerçek yaşam maliyetleri. Yıllık ve 3 aylık tutarları otomatik olarak aylığa çeviririm.',
      wz5_t: 'Hayallerin & 3 kova planı', wz5_l: 'Sıradaki tatilin ve serbest paranın nasıl çalıştığı.',
      wz5_pots: 'Serbest paran ({free}) 3 kova planında:',
      open_dash: 'Panelimi aç 🎨',
      s_lang: 'Dil', s_work: 'Çalışma süresi', s_yearly: 'Okul tatillerini hariç tut', s_yearly_s: 'Yıllık hesap: maaş ÷ tatil hariç çalışma haftaları.',
      s_holiday: 'Yıllık tatil haftası', s_holiday_h: 'Sadece „Okul tatillerini hariç tut“ açıkken geçerli.',
      s_sec: 'Güvenlik', pin_on: 'PIN kilidi aktif.', pin_off: 'PIN kilidi kapalı.',
      pin_set: 'PIN belirle', pin_change: 'PIN değiştir', pin_remove: 'PIN kaldır',
      pin_note: 'PIN meraklı bakışlara karşı korur. Şifreleme değildir.',
      pin_enter: 'PIN gir', pin_new: 'Yeni PIN', pin_repeat: 'PIN’i tekrarla', pin_current: 'Mevcut PIN',
      pin_wrong: 'Yanlış PIN', pin_mismatch: 'PIN’ler eşleşmiyor', pin_saved: 'PIN kaydedildi', pin_removed: 'PIN kaldırıldı',
      pin_forgot: 'PIN’i mi unuttun?', pin_forgot_t: 'PIN’i mi unuttun?',
      pin_forgot_d: 'Her şey sadece bu telefonda olduğu için PIN sıfırlanamaz. Tüm verileri silip yeniden başlayabilirsin (sonra bir yedeği içe aktarabilirsin).',
      locked_hi: 'Merhaba {n}', cancel: 'Vazgeç',
      s_backup: 'Yedek', exp: 'Yedeği dışa aktar (JSON)', imp: 'Yedeği içe aktar',
      s_remind: 'Aylık yedek hatırlatıcısı', last_backup: 'Son yedek: {d}', never: 'hiç',
      exp_ok: 'Yedek oluşturuldu', imp_ok: 'Yedek içe aktarıldı', imp_err: 'Bu dosya geçerli bir Zeitwert yedeği değil.',
      imp_t: 'Yedek içe aktarılsın mı?', imp_d: 'Mevcut verilerin yedektekilerle değiştirilecek.',
      s_ai: 'Yapay zekâ koçu (isteğe bağlı)', ai_prov: 'Sağlayıcı', ai_none: 'Kapalı – %100 çevrimdışı', ai_key: 'API anahtarı', ai_model: 'Model', ai_ep: 'Endpoint (OpenAI uyumlu)',
      ai_ep_h: 'ör. https://api.openai.com/v1 veya http://localhost:11434/v1 (Ollama)',
      ai_priv: 'Sadece „Koça sor“a dokunduğunda özet rakamların (isimsiz) seçtiğin sağlayıcıya gönderilir. Anahtar sadece bu telefonda kalır.',
      ai_warn_t: 'Gizlilik hakkında kısa bir not', ai_warn_d: 'Dahili koç tamamen çevrimdışı çalışır. Bir yapay zekâ sağlayıcısıyla özet rakamların telefondan çıkar – sadece soru sorduğunda ve isimsiz. Etkinleştirmek istiyor musun?',
      ai_warn_ok: 'Evet, anladım',
      s_reset: 'Tüm verileri sil', reset_t: 'Gerçekten her şey silinsin mi?', reset_d: 'Bu telefondaki tüm rakamlar silinecek. Geri alınamaz.',
      reset_ok: 'Sil', about: 'Murat’tan Vanessa’ya, bolca sevgiyle yapıldı.',
      saved: 'Kaydedildi', delete: 'Sil'
    }
  };
  const DAYS = { de: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], tr: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'] };

  /* ---------------- Zustand ---------------- */
  const uid = () => Math.random().toString(36).slice(2, 9);
  function defaults() {
    return {
      v: 1, lang: 'de', onboarded: false, createdAt: Date.now(),
      profile: { days: [1, 2, 3, 4, 5], school: 22, prep: 3.5, net: 0, gross: 0, partner: 500, xmas: 0, taxBack: 0, yearly: false, holidayWeeks: 12 },
      fixed: PRESETS.map(([key, amount, freq]) => ({ id: uid(), key, name: '', amount, freq })),
      buckets: { f: 55, v: 30, j: 15 },
      trips: [],
      freedom: { start: 0, rate: 7, tax: true, allowance: 1000, withPartner: true },
      test: { name: '', price: 500, alt: 150 },
      settings: { pinHash: '', backupReminder: true, lastBackup: 0, ai: { provider: 'none', key: '', model: '', endpoint: '' } }
    };
  }
  function merge(def, src) {
    if (Array.isArray(def)) return Array.isArray(src) ? src : def;
    if (def && typeof def === 'object') {
      const o = { ...def };
      if (src && typeof src === 'object' && !Array.isArray(src)) for (const k in src) o[k] = k in def ? merge(def[k], src[k]) : src[k];
      return o;
    }
    return (src === undefined || src === null) ? def : src;
  }
  let S;
  try { S = merge(defaults(), JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { S = defaults(); }
  let saveTimer;
  function save(now) {
    clearTimeout(saveTimer);
    const w = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* Speicher voll */ } };
    if (now) w(); else saveTimer = setTimeout(w, 250);
  }

  /* ---------------- Helfer ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nf2 = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
  const nf0 = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const nf1 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
  const E = v => nf2.format(Math.round((+v || 0) * 100) / 100);
  const E0 = v => nf0.format(Math.round(+v || 0));
  const N1 = v => nf1.format(Math.round((+v || 0) * 10) / 10);
  const N0 = v => Math.round(+v || 0).toLocaleString('de-DE');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function t(k, vars) {
    let s = (I18N[S.lang] && I18N[S.lang][k]) ?? I18N.de[k] ?? k;
    if (vars) for (const v in vars) s = s.split('{' + v + '}').join(vars[v]);
    return s;
  }
  function parseNum(s) {
    if (typeof s === 'number') return s;
    s = String(s || '').replace(/[€\s%]/g, '');
    if (!s) return 0;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    const n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }
  const inVal = v => (v === 0 || v === '' || v == null) ? '' : String(v).replace('.', ',');
  const dayTxt = d => `${N1(d)} ${Math.abs(d - 1) < 0.05 ? t('wd1') : t('wdN')}`;
  const hTxt = h => `${N1(h)} ${t('hrs')}`;
  const yrsTxt = y => y == null ? t('m_never') : `${y < 10 ? N1(y) : N0(y)} ${Math.abs(y - 1) < 0.05 ? t('year1') : t('years')}`;
  const monthsTxt = m => m <= 1 ? t('month_1') : t('months_n', { n: N0(m) });
  const compact = v => v >= 1e6 ? `${N1(v / 1e6)} ${t('mio')}` : v >= 1e3 ? `${N0(v / 1e3)} ${t('tsd')}` : E0(v);
  let nick = NICKS[Math.floor(Math.random() * NICKS.length)];
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getRef(path) {
    const parts = path.split('.');
    let o = S;
    for (let i = 0; i < parts.length - 1; i++) {
      o = Array.isArray(o) ? o.find(x => x.id === parts[i]) : o[parts[i]];
      if (o == null) return null;
    }
    return [o, parts[parts.length - 1]];
  }
  const getPath = p => { const r = getRef(p); return r ? r[0][r[1]] : undefined; };
  const fxName = it => it.name || (it.key ? t('fx_' + it.key) : t('new_fixed'));

  /* ---------------- Berechnung ---------------- */
  function tripCalc(tr, dv) {
    const total = (+tr.flight || 0) + (+tr.stay || 0) + (+tr.car || 0) + (+tr.other || 0);
    const remaining = Math.max(0, total - (+tr.saved || 0));
    let daysLeft = null, months = null, need = 0, past = false;
    if (tr.date) {
      const d = new Date(tr.date + 'T12:00:00');
      const now = new Date(); now.setHours(12, 0, 0, 0);
      daysLeft = Math.round((d - now) / 864e5);
      past = daysLeft < 0;
      months = Math.max(1, Math.floor(daysLeft / 30.44));
      need = past ? 0 : remaining / months;
    }
    return { total, remaining, daysLeft, months, need, past, days: dv > 0 ? total / dv : 0 };
  }
  function simulate(monthly, start, rate, tax, allowance, years) {
    const rm = Math.pow(1 + rate / 100, 1 / 12) - 1;
    let bal = start, paid = start, yg = 0;
    const pts = [{ y: 0, bal, paid }];
    for (let m = 1; m <= years * 12; m++) {
      const g = bal * rm; yg += g; bal += g + monthly; paid += monthly;
      if (m % 12 === 0) {
        if (tax && yg > 0) bal -= Math.max(0, yg - allowance) * TAX;
        yg = 0;
        pts.push({ y: m / 12, bal, paid });
      }
    }
    return pts;
  }
  function hitYear(pts, target) {
    if (target <= 0) return 0;
    if (pts[0].bal >= target) return 0;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].bal >= target) {
        const a = pts[i - 1], b = pts[i];
        return a.y + (target - a.bal) / (b.bal - a.bal);
      }
    }
    return null;
  }

  function calc() {
    const p = S.profile, b = S.buckets, fr = S.freedom;
    const nd = (p.days || []).length;
    const weekly = (+p.school || 0) + nd * (+p.prep || 0);
    const wpm = p.yearly ? Math.max(1, 52 - (+p.holidayWeeks || 0)) / 12 : 4.33;
    const monthHours = weekly * wpm;
    const net = +p.net || 0;
    const hourly = monthHours > 0 ? net / monthHours : 0;
    const dayHours = nd ? weekly / nd : 0;
    const dv = hourly * dayHours;
    const wdMonth = nd * wpm;
    const fixedTotal = S.fixed.reduce((s, it) => s + (+it.amount || 0) * (FREQ[it.freq] || 1), 0);
    const partner = +p.partner || 0;
    const herFixed = Math.max(0, fixedTotal - partner);
    const leftover = net + partner - fixedTotal;
    const free = Math.max(0, leftover);
    const pf = free * b.f / 100, pv = free * b.v / 100, pj = free * b.j / 100;
    const bonusYear = (+p.xmas || 0) + (+p.taxBack || 0);
    const days = a => dv > 0 ? a / dv : 0;
    const hours = a => hourly > 0 ? a / hourly : 0;
    const trips = S.trips.map(tr => ({ tr, c: tripCalc(tr, dv) }));
    const upcoming = trips.filter(x => x.tr.date && !x.c.past && x.c.total > 0).sort((a, b2) => a.c.daysLeft - b2.c.daysLeft);
    const tripNeed = upcoming.reduce((s, x) => s + x.c.need, 0);
    const nextTrip = upcoming[0] || null;
    // Freiheit
    const base = fr.withPartner ? herFixed : fixedTotal;
    const basis = base * 300;
    const comfort = (base + pv + pj) * 300;
    const invest = pf + bonusYear * b.f / 100 / 12;
    const start = +fr.start || 0;
    const sim = simulate(invest, start, +fr.rate || 0, !!fr.tax, +fr.allowance || 0, 60);
    const yBasis = hitYear(sim, basis), yComfort = hitYear(sim, comfort);
    return {
      nd, weekly, wpm, monthHours, net, hourly, dayHours, dv, wdMonth, fixedTotal, partner, herFixed, leftover, free,
      pf, pv, pj, bonusYear, days, hours, trips, upcoming, tripNeed, nextTrip, base, basis, comfort, invest, start, sim, yBasis, yComfort
    };
  }
  let D = calc();

  /* ---------------- Coach (regelbasiert, offline) ---------------- */
  function tripAdvice(D) {
    const nt = D.nextTrip;
    if (!nt) return null;
    const name = esc(nt.tr.name || t('trip_default'));
    const gap = D.tripNeed - D.pv;
    if (gap <= 0.5) return { e: '✈️', cls: 'good', text: t('c_trip_ok', { name, need: E(D.tripNeed), days: dayTxt(D.days(nt.c.total)) }) };
    let fix;
    const bonusV = D.bonusYear * S.buckets.v / 100;
    if (D.pj >= gap) fix = t('c_fix_joy', { gap: E(gap) });
    else if (bonusV / 12 >= gap) fix = t('c_fix_bonus', { b: E(bonusV) });
    else if (D.pv > 0) {
      const monthsNeeded = nt.c.remaining / D.pv;
      const w = Math.max(1, Math.ceil((monthsNeeded - nt.c.months) * 4.33));
      fix = t('c_fix_move', { w: N0(w) });
    } else fix = t('c_fix_joy', { gap: E(gap) });
    return { e: '🧭', cls: 'warn', text: t('c_trip_gap', { name, need: E(D.tripNeed), have: E(D.pv) }) + fix };
  }
  function coachTips() {
    const tips = [];
    if (D.net <= 0 || D.weekly <= 0) return [{ e: '🌷', text: t('c_setup') }];
    if (D.leftover < 0) {
      const big = S.fixed.slice().sort((a, b) => (+b.amount || 0) * FREQ[b.freq] - (+a.amount || 0) * FREQ[a.freq])[0];
      tips.push({ e: '🫶', cls: 'warn', text: t('c_neg', { gap: E(-D.leftover), item: esc(big ? fxName(big) : '—'), amt: big ? E(big.amount * FREQ[big.freq]) : '' }) });
    }
    const ta = tripAdvice(D);
    if (ta && ta.cls === 'warn') tips.push(ta);
    tips.push({ e: '🌷', text: t('c_life', { days: dayTxt(D.days(D.herFixed)) }) });
    if (ta && ta.cls === 'good') tips.push(ta);
    if (D.invest > 0 && D.yBasis != null) tips.push({ e: '🌊', cls: 'good', text: t('c_free', { y: yrsTxt(D.yBasis) }) });
    else tips.push({ e: '🌊', text: t('c_free_none') });
    if (D.pj > 0) tips.push({ e: '💗', text: t('c_joy', { amt: E(D.pj), h: hTxt(D.hours(D.pj)) }) });
    if (S.buckets.f >= 50 && D.free > 0) tips.push({ e: '🌱', cls: 'good', text: t('c_rate', { p: S.buckets.f }) });
    if (backupDue()) tips.push({ e: '🗂️', text: t('c_backup') });
    return tips;
  }
  const tipsHTML = tips => `<div class="tips">${tips.map(x => `<div class="tip ${x.cls || ''}"><span class="e">${x.e}</span><div>${x.text}</div></div>`).join('')}</div>`;
  function backupDue() {
    if (!S.settings.backupReminder || !S.onboarded) return false;
    const last = S.settings.lastBackup || S.createdAt;
    return Date.now() - last > 30 * 864e5;
  }

  /* ---------------- Grafik-Bausteine (reines SVG) ---------------- */
  let gid = 0;
  function rasterHTML(segs, anim, capacity = 0, max = 66) {
    const total = segs.reduce((s, x) => s + Math.max(0, x.d), 0);
    const n = Math.max(Math.ceil(total - 1e-6), Math.ceil(capacity - 1e-6));
    const shown = Math.min(n, max);
    let out = '';
    for (let i = 0; i < shown; i++) {
      const parts = []; let acc = 0;
      for (const sg of segs) {
        const a = acc, b = acc + Math.max(0, sg.d); acc = b;
        const lo = Math.max(a, i), hi = Math.min(b, i + 1);
        if (hi - lo > 0.001) parts.push([((lo - i) * 100).toFixed(1), ((hi - i) * 100).toFixed(1), sg.c]);
      }
      let bg = '';
      if (parts.length === 1 && parts[0][0] <= 0.1 && parts[0][1] >= 99.9) bg = parts[0][2];
      else if (parts.length) {
        const stops = parts.map(([f, to, c]) => `${c} ${f}% ${to}%`);
        const last = parts[parts.length - 1][1];
        if (last < 99.9) stops.push(`#EADBC8 ${last}% 100%`);
        bg = `linear-gradient(90deg, ${stops.join(', ')})`;
      }
      out += `<span class="sq" style="--i:${i};${bg ? `background:${bg}` : ''}"></span>`;
    }
    if (n > max) out += `<span class="more">+${n - max}</span>`;
    return `<div class="raster ${anim ? 'anim' : ''}" role="img" aria-label="${esc(dayTxt(total))}">${out}</div>`;
  }
  function donutHTML(parts, center, sub, anim) {
    const r = 60, c = 2 * Math.PI * r; let start = 0;
    const segs = parts.map(p => {
      const len = c * p.pct / 100;
      const l = Math.max(0, len - (len > 6 ? 3 : 0));
      const s = `<circle class="seg-c" cx="80" cy="80" r="${r}" stroke="${p.color}" stroke-dasharray="${l.toFixed(2)} ${(c - l).toFixed(2)}" stroke-dashoffset="${(-start).toFixed(2)}" style="--c:${c.toFixed(2)}"/>`;
      start += len; return s;
    }).join('');
    return `<svg class="donut ${anim ? 'anim' : ''}" viewBox="0 0 160 160" role="img">
      <circle cx="80" cy="80" r="${r}" fill="none" stroke="#F3EADF" stroke-width="20"/>${segs}
      <text x="80" y="80" text-anchor="middle" font-size="19" font-weight="700">${center}</text>
      <text x="80" y="99" text-anchor="middle" font-size="11" style="fill:#8E7F78">${sub}</text></svg>`;
  }
  const barHTML = (pct, anim, cls = '') => `<div class="bar ${cls} ${anim ? 'anim' : ''}"><i style="--w:${clamp(pct, 0, 100).toFixed(1)}%"></i></div>`;
  function chartHTML(anim) {
    const yb = D.yBasis, yc = D.yComfort;
    let years = yc != null ? Math.ceil(yc) + 2 : (yb != null ? Math.ceil(yb) + 5 : 30);
    years = clamp(years, 10, 45);
    const pts = D.sim.slice(0, years + 1);
    const maxBal = Math.max(...pts.map(p => p.bal), 1);
    const goals = [[D.basis, t('fr_basis'), '#D38F9B', yb], [D.comfort, t('fr_comfort'), '#5C4F4A', yc]].filter(g => g[0] > 0 && g[0] <= maxBal * 1.25);
    const maxY = Math.max(maxBal, ...goals.map(g => g[0])) * 1.08;
    const W = 340, H = 210, pl = 46, pr = 10, pt = 14, pb = 24;
    const X = y => pl + (y / years) * (W - pl - pr);
    const Y = v => pt + (1 - v / maxY) * (H - pt - pb);
    const line = key => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.y).toFixed(1)} ${Y(p[key]).toFixed(1)}`).join(' ');
    const area = key => `${line(key)} L${X(years).toFixed(1)} ${Y(0).toFixed(1)} L${X(0).toFixed(1)} ${Y(0).toFixed(1)}Z`;
    const id = 'g' + (++gid);
    let grid = '';
    [0, 1 / 3, 2 / 3, 1].forEach(f => {
      const v = (maxY / 1.08) * f, y = Y(v);
      grid += `<line x1="${pl}" x2="${W - pr}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#EADBC8" stroke-width="${f ? .7 : 1.2}"/>
        <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end">${compact(v)}</text>`;
    });
    const step = years <= 12 ? 2 : years <= 25 ? 5 : 10;
    for (let y = 0; y <= years; y += step) grid += `<text x="${X(y).toFixed(1)}" y="${H - 6}" text-anchor="middle">${y} ${t('yr_short')}</text>`;
    let goalsSvg = '';
    goals.forEach(([v, label, col, hy]) => {
      const y = Y(v).toFixed(1);
      goalsSvg += `<line class="goal" x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="${col}"/>
        <text x="${pl + 4}" y="${(y - 4)}" text-anchor="start" style="fill:${col};font-weight:700">${esc(label)}</text>`;
      if (hy != null && hy <= years) goalsSvg += `<circle class="mark" cx="${X(hy).toFixed(1)}" cy="${y}" r="5" fill="#fff" stroke="${col}" stroke-width="2.5"/>`;
    });
    const reveal = anim
      ? `<rect x="0" y="0" width="0" height="${H}"><animate data-reveal attributeName="width" from="0" to="${W}" dur="1.6s" begin="indefinite" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".2 .8 .2 1"/></rect>`
      : `<rect x="0" y="0" width="${W}" height="${H}"/>`;
    return `<svg class="chart ${anim ? 'anim' : ''}" viewBox="0 0 ${W} ${H}" role="img">
      <defs>
        <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8B4BC" stop-opacity=".75"/><stop offset="1" stop-color="#F4D9DF" stop-opacity=".25"/></linearGradient>
        <clipPath id="${id}c">${reveal}</clipPath>
      </defs>
      ${grid}
      <g clip-path="url(#${id}c)">
        <path d="${area('bal')}" fill="url(#${id}a)"/>
        <path d="${area('paid')}" fill="#EADBC8" opacity=".75"/>
      </g>
      <path class="line" pathLength="1" d="${line('bal')}"/>
      ${goalsSvg}
    </svg>
    <div class="legend"><span><i style="background:#E8B4BC"></i>${t('lg_bal')}</span><span><i style="background:#EADBC8"></i>${t('lg_paid')}</span><span><i style="background:#fff;border:2px dashed #D38F9B"></i>${t('lg_goal')}</span></div>`;
  }

  /* ---------------- Formular-Bausteine ---------------- */
  const fEuro = (path, label, hint = '', ph = '0') => `<div class="field"><label>${label}</label>
    <div class="euro"><input class="inp" inputmode="decimal" autocomplete="off" data-path="${path}" data-type="num" value="${esc(inVal(getPath(path)))}" placeholder="${ph}"></div>
    ${hint ? `<div class="hint">${hint}</div>` : ''}</div>`;
  const fUnit = (path, label, unit, hint = '') => `<div class="field"><label>${label}</label>
    <div class="unit"><input class="inp" inputmode="decimal" autocomplete="off" data-path="${path}" data-type="num" value="${esc(inVal(getPath(path)))}" placeholder="0"><em>${unit}</em></div>
    ${hint ? `<div class="hint">${hint}</div>` : ''}</div>`;
  const fToggle = (path, label, small = '') => `<label class="toggle"><span>${label}${small ? `<small>${small}</small>` : ''}</span>
    <span class="switch"><input type="checkbox" data-path="${path}" data-type="bool" ${getPath(path) ? 'checked' : ''}><i></i></span></label>`;
  const daysHTML = () => `<div class="days">${DAYS[S.lang].map((d, i) => `<button type="button" class="day ${S.profile.days.includes(i + 1) ? 'on' : ''}" data-act="day" data-d="${i + 1}" aria-pressed="${S.profile.days.includes(i + 1)}">${d}</button>`).join('')}</div>`;
  const workHTML = () => `${`<div class="field"><label>${t('f_days')}</label>${daysHTML()}</div>`}
    ${fUnit('profile.school', t('f_school'), t('hpw'))}
    ${fUnit('profile.prep', t('f_prep'), t('hpd'))}
    <div data-out="eq"></div>`;
  const fixedItemHTML = it => `<div class="item" data-id="${it.id}">
      <input class="inp" data-path="fixed.${it.id}.name" data-type="text" value="${esc(fxName(it))}" aria-label="Name">
      <button type="button" class="x-btn" data-act="delFixed" data-id="${it.id}" aria-label="${t('delete')}">×</button>
      <div class="line2">
        <div class="euro"><input class="inp" inputmode="decimal" autocomplete="off" data-path="fixed.${it.id}.amount" data-type="num" value="${esc(inVal(it.amount))}" placeholder="0"></div>
        <select class="inp" data-path="fixed.${it.id}.freq" data-type="text">${['m', 'q', 'y'].map(f => `<option value="${f}" ${it.freq === f ? 'selected' : ''}>${t('fq_' + f)}</option>`).join('')}</select>
      </div>
      <div class="meta" data-out="fxmeta:${it.id}"></div>
    </div>`;
  const fixedEditorHTML = () => `<div class="list" id="fixedList">${S.fixed.map(fixedItemHTML).join('')}</div>
    <button type="button" class="btn ghost full" data-act="addFixed">+ ${t('add_fixed')}</button>`;
  const tripHTML = tr => `<div class="trip" data-id="${tr.id}">
      <div class="trip-head">
        <input class="inp" data-path="trips.${tr.id}.name" data-type="text" value="${esc(tr.name)}" placeholder="${esc(t('trip_name'))}">
        <button type="button" class="x-btn" data-act="delTrip" data-id="${tr.id}" aria-label="${t('delete')}">×</button>
      </div>
      <div class="grid2">
        <div class="field"><label>${t('f_date')}</label><input class="inp" type="date" data-path="trips.${tr.id}.date" data-type="text" value="${esc(tr.date)}"></div>
        ${fEuro(`trips.${tr.id}.flight`, t('f_flight'))}
        ${fEuro(`trips.${tr.id}.stay`, t('f_stay'))}
        ${fEuro(`trips.${tr.id}.car`, t('f_car'))}
        ${fEuro(`trips.${tr.id}.other`, t('f_other'))}
        ${fEuro(`trips.${tr.id}.saved`, t('f_saved'))}
      </div>
      <div data-out="trip:${tr.id}"></div>
    </div>`;
  function newTrip() {
    const d = new Date(); d.setMonth(d.getMonth() + 4);
    const tr = { id: uid(), name: '', date: d.toISOString().slice(0, 10), flight: 0, stay: 0, car: 0, other: 0, saved: 0 };
    S.trips.push(tr); return tr;
  }
  const potRowHTML = k => `<div class="pot-row">
      <div class="row"><span><i style="display:inline-block;width:10px;height:10px;border-radius:4px;background:${COL[k]};margin-right:6px"></i><b>${t('pot_' + k)}</b></span><span class="pct" data-out="pct:${k}"></span></div>
      <input type="range" min="0" max="100" step="1" value="${S.buckets[k]}" data-bucket="${k}" style="--p:${S.buckets[k]}%;--c:${COL[k] === '#E9C9A0' ? '#D9A973' : COL[k]}" aria-label="${esc(t('pot_' + k))}">
      <div class="pot-amt" data-out="potamt:${k}"></div>
    </div>`;

  /* ---------------- Ausgaben (live aktualisiert) ---------------- */
  const OUT = {
    hero() {
      if (D.net <= 0) return `<h1>${t('hero_empty')}</h1><button type="button" class="btn" data-act="wizard">${t('start_setup')}</button>`;
      return `<h1>${t('hero_line', { v: `<span class="num">${E(D.hourly)}</span>` })}</h1>
        <div class="stats">
          <div class="stat"><b>${E(D.hourly)}</b><span>${t('st_hour')}</span></div>
          <div class="stat"><b>${E0(D.dv)}</b><span>${t('st_day')}</span></div>
          <div class="stat"><b>${N1(D.weekly)} ${t('hrs')}</b><span>${t('st_week')}</span></div>
        </div>`;
    },
    backup() {
      return backupDue() ? `<div class="banner"><span>${t('backup_due')}</span><button type="button" class="btn small" data-act="export">${t('backup_now')}</button></div>` : '';
    },
    month(_, anim) {
      if (D.dv <= 0) return `<p class="muted">${t('need_setup')}</p>`;
      const fd = D.days(D.herFixed);
      const txt = fd > D.wdMonth + 0.05 ? t('month_over', { days: dayTxt(fd), total: N1(D.wdMonth) }) : t('month_line', { days: dayTxt(fd), total: N1(D.wdMonth) });
      return `<p class="muted" style="font-size:14.5px">${txt}</p>
        ${rasterHTML([{ d: fd, c: COL.fix }, { d: D.days(D.pf), c: COL.f }, { d: D.days(D.pv), c: COL.v }, { d: D.days(D.pj), c: COL.j }], anim, D.wdMonth)}
        <div class="legend"><span><i style="background:${COL.fix}"></i>${t('lg_fix')}</span><span><i style="background:${COL.f}"></i>${t('pot_f')}</span><span><i style="background:${COL.v}"></i>${t('pot_v')}</span><span><i style="background:${COL.j}"></i>${t('pot_j')}</span></div>`;
    },
    coach() { return tipsHTML(coachTips().slice(0, 4)); },
    quick() {
      const nt = D.nextTrip;
      const tripV = nt ? esc(nt.tr.name || t('trip_default')) : t('q_trip_none');
      const tripD = nt ? (nt.c.daysLeft === 0 ? t('today') : t('in_days', { d: N0(nt.c.daysLeft) })) : '';
      return `<div class="kpis">
        <div class="kpi"><div class="l">${t('q_fixed')}</div><div class="v">${E0(D.herFixed)}</div><div class="d">${dayTxt(D.days(D.herFixed))}</div></div>
        <div class="kpi"><div class="l">${t('q_free')}</div><div class="v ${D.leftover < 0 ? 'neg' : ''}">${E0(D.leftover)}</div><div class="d">${dayTxt(D.days(D.free))}</div></div>
        <div class="kpi"><div class="l">${t('q_future')}</div><div class="v">${E0(D.invest)}</div><div class="d">${hTxt(D.hours(D.invest))}</div></div>
        <div class="kpi"><div class="l">${t('q_trip')}</div><div class="v" style="font-size:16px">${tripV}</div><div class="d">${tripD}</div></div>
      </div>`;
    },
    eq() {
      const p = S.profile;
      return `<div class="equation">${N1(p.school)} + (${D.nd} × ${N1(p.prep)}) = <b>${N1(D.weekly)}</b> ${t('hpw')}
        <div class="small" style="margin-top:4px">${t('eq_sub', { d: N1(D.dayHours), m: N1(D.monthHours) })}</div></div>`;
    },
    income() {
      return `<div class="kpis mt">
        <div class="kpi"><div class="l">${t('inc_house')}</div><div class="v">${E0(D.net + D.partner)}</div></div>
        <div class="kpi"><div class="l">${t('inc_hour')}</div><div class="v">${E(D.hourly)}</div></div>
        <div class="kpi"><div class="l">${t('inc_day')}</div><div class="v">${E(D.dv)}</div></div>
        <div class="kpi"><div class="l">${t('inc_bonus')}</div><div class="v">${E0(D.bonusYear)}</div></div>
      </div>`;
    },
    wz3() { return `<div class="equation" style="font-size:15px">${t('wz3_out', { h: E(D.hourly), d: E(D.dv) })}</div>`; },
    fxmeta(id) {
      const it = S.fixed.find(x => x.id === id); if (!it) return '';
      const m = (+it.amount || 0) * (FREQ[it.freq] || 1);
      return t('fx_meta', { m: E(m), d: dayTxt(D.days(m)), h: hTxt(D.hours(m)) });
    },
    fixedsum(_, anim) {
      const fd = D.days(D.herFixed);
      return `<div class="kpis mt">
          <div class="kpi"><div class="l">${t('fs_total')}</div><div class="v">${E(D.fixedTotal)}</div></div>
          <div class="kpi"><div class="l">${t('fs_partner')}</div><div class="v">− ${E(Math.min(D.partner, D.fixedTotal))}</div></div>
          <div class="kpi"><div class="l">${t('fs_mine')}</div><div class="v">${E(D.herFixed)}</div></div>
          <div class="kpi"><div class="l">${t('fs_free')}</div><div class="v ${D.leftover < 0 ? 'neg' : ''}">${E(D.leftover)}</div></div>
        </div>
        ${D.dv > 0 ? `<p class="big-line">${t('life_line', { d: dayTxt(fd) })}</p>${rasterHTML([{ d: fd, c: COL.fix }], anim)}` : ''}`;
    },
    potsSub() { return D.free > 0 ? t('pots_sub', { free: E(D.free) }) : t('pots_none'); },
    donut(_, anim) {
      return donutHTML(['f', 'v', 'j'].map(k => ({ pct: S.buckets[k], color: COL[k] })), E0(D.free), t('per_month'), anim);
    },
    pct(k) { return `${S.buckets[k]} %`; },
    potamt(k) {
      const a = { f: D.pf, v: D.pv, j: D.pj }[k];
      return `${E(a)} / ${t('month')} · ${dayTxt(D.days(a))}<br>${t('pot_desc_' + k)}`;
    },
    bonusSplit() {
      if (D.bonusYear <= 0) return '';
      const b = S.buckets;
      return `<p class="small mt">${t('bonus_split', { b: E0(D.bonusYear), f: E0(D.bonusYear * b.f / 100), v: E0(D.bonusYear * b.v / 100), j: E0(D.bonusYear * b.j / 100) })}</p>`;
    },
    trip(id, anim) {
      const x = D.trips.find(z => z.tr.id === id); if (!x) return '';
      const c = x.c;
      if (c.total <= 0) return '';
      let h = `<p class="big-line" style="font-size:16px">${t('trip_total', { total: E(c.total), days: D.dv > 0 ? dayTxt(c.days) : '—' })}</p>`;
      if (c.past) return h + `<p class="muted">${t('trip_past')}</p>`;
      if (!x.tr.date) h += `<p class="muted">${t('trip_nodate')}</p>`;
      else h += `<div class="fact">${t('trip_need', { m: monthsTxt(c.months), need: E(c.need), d: dayTxt(D.days(c.need)) })}</div>`;
      h += `<div class="prog"><div class="row"><span>${t('trip_saved', { s: E0(x.tr.saved || 0), t: E0(c.total) })}</span><b>${N0((+x.tr.saved || 0) / c.total * 100)} %</b></div>${barHTML((+x.tr.saved || 0) / c.total * 100, anim)}</div>`;
      if (D.dv > 0) h += rasterHTML([{ d: c.days, c: COL.v }], anim);
      return h;
    },
    tripsum(_, anim) {
      if (!D.upcoming.length) return `<p class="muted">${t('ts_none')}</p>`;
      const ta = tripAdvice(D);
      const pct = D.tripNeed > 0 ? D.pv / D.tripNeed * 100 : 100;
      return `<div class="prog"><div class="row"><span>${t('ts_have')}: <b>${E0(D.pv)}</b></span><span>${t('ts_need')}: <b>${E0(D.tripNeed)}</b></span></div>${barHTML(pct, anim)}</div>
        ${ta ? tipsHTML([ta]) : ''}`;
    },
    goals() {
      return `<div class="kpis">
          <div class="kpi wide"><div class="l">${t('fr_basis')} · ${t('fr_basis_d')}</div><div class="v">${E0(D.basis)}</div><div class="d">${E(D.base)} × 300</div></div>
          <div class="kpi wide"><div class="l">${t('fr_comfort')} · ${t('fr_comfort_d')}</div><div class="v">${E0(D.comfort)}</div><div class="d">(${E(D.base)} + ${E(D.pv)} + ${E(D.pj)}) × 300</div></div>
        </div><p class="small mt">${t('rule300')}</p>`;
    },
    growthSub() { return t('growth_sub', { m: E(D.invest) }); },
    chart(_, anim) {
      if (D.invest <= 0 && D.start <= 0) return `<p class="muted">${t('growth_empty')}</p>`;
      return chartHTML(anim);
    },
    miles(_, anim) {
      const p1 = D.sim[1], p5 = D.sim[5];
      const pb = v => D.basis > 0 ? v / D.basis * 100 : 0;
      let compound = '';
      if (D.yBasis != null && D.yBasis > 0) {
        const i = Math.min(D.sim.length - 1, Math.ceil(D.yBasis));
        const pt = D.sim[i];
        if (pt.bal > 0) compound = `<p class="small mt">${t('compound_line', { p: N0((pt.bal - pt.paid) / pt.bal * 100) })}</p>`;
      }
      return `<div class="kpis">
          <div class="kpi"><div class="l">${t('m_1y')}</div><div class="v">${E0(p1.bal)}</div></div>
          <div class="kpi"><div class="l">${t('m_5y')}</div><div class="v">${E0(p5.bal)}</div></div>
          <div class="kpi"><div class="l">${t('m_basis')}</div><div class="v" style="font-size:18px">${yrsTxt(D.yBasis)}</div></div>
          <div class="kpi"><div class="l">${t('m_comfort')}</div><div class="v" style="font-size:18px">${yrsTxt(D.yComfort)}</div></div>
        </div>
        ${[[t('m_now'), D.start], [t('m_1y'), p1.bal], [t('m_5y'), p5.bal]].map(([l, v], i) => `<div class="prog"><div class="row"><span>${l}</span><b>${t('p_of_basis', { p: N1(pb(v)) })}</b></div>${barHTML(pb(v), anim, i === 0 ? 'sand' : '')}</div>`).join('')}
        ${compound}`;
    },
    rate() { return `${N1(S.freedom.rate)} %`; },
    test(_, anim) {
      const tt = S.test, price = +tt.price || 0, alt = +tt.alt || 0;
      if (price <= 0 || D.dv <= 0) return `<p class="muted">${D.dv <= 0 ? t('need_setup') : t('test_empty')}</p>`;
      const d = D.days(price);
      const facts = [];
      if (D.pv > 0) {
        const w = price / D.pv * 4.33;
        facts.push(D.nextTrip ? t('t_trip', { name: esc(D.nextTrip.tr.name || t('trip_default')), w: N1(w) }) : t('t_trip_none', { w: N1(w) }));
      }
      if (D.pj > 0) {
        const p = price / D.pj * 100;
        facts.push(p <= 100 ? t('t_joy', { p: N0(p) }) : t('t_joy_m', { m: N1(price / D.pj) }));
      }
      const fv = price * Math.pow(1 + (+S.freedom.rate || 0) / 100, 10);
      facts.push(t('t_fv', { fv: E0(fv) }));
      let altBox = '';
      if (alt > 0) {
        altBox = alt < price
          ? `<div class="alt-box">${t('t_alt', { alt: E(alt), s: E(price - alt), d: dayTxt(D.days(price - alt)) })}
             ${rasterHTML([{ d: D.days(alt), c: COL.j }, { d: D.days(price - alt), c: '#B9CDB5' }], anim)}</div>`
          : `<div class="alt-box">${t('t_alt_bad')}</div>`;
      }
      return `<div class="test-big">${t('test_big', { d: dayTxt(d) })}</div>
        <div class="muted">${t('test_hours', { h: hTxt(D.hours(price)) })}</div>
        ${rasterHTML([{ d, c: COL.v }], anim)}
        <div class="facts">${facts.map(f => `<div class="fact">${f}</div>`).join('')}</div>
        ${altBox}
        <p class="small mt">${t('t_kind')}</p>`;
    },
    wz5(_, anim) {
      const tr = S.trips[0];
      let h = '';
      if (tr) h += OUT.trip(tr.id, anim);
      h += `<p class="lbl mt2">${t('wz5_pots', { free: E(D.free) })}</p>
        <div class="pots"><div>${donutHTML(['f', 'v', 'j'].map(k => ({ pct: S.buckets[k], color: COL[k] })), E0(D.free), t('per_month'), anim)}</div>
        <div>${['f', 'v', 'j'].map(k => `<div class="pot-row"><div class="row"><span><b>${t('pot_' + k)}</b></span><span class="pct">${S.buckets[k]} %</span></div><div class="pot-amt">${E({ f: D.pf, v: D.pv, j: D.pj }[k])} / ${t('month')} · ${dayTxt(D.days({ f: D.pf, v: D.pv, j: D.pj }[k]))}</div></div>`).join('')}</div></div>`;
      return h;
    },
    lastBackup() {
      const l = S.settings.lastBackup;
      return t('last_backup', { d: l ? new Date(l).toLocaleDateString(S.lang === 'tr' ? 'tr-TR' : 'de-DE') : t('never') });
    },
    pinState() { return S.settings.pinHash ? t('pin_on') : t('pin_off'); }
  };

  function refresh(anim = false, root = document) {
    D = calc();
    $$('[data-out]', root).forEach(el => {
      const [n, arg] = el.dataset.out.split(':');
      if (OUT[n]) el.innerHTML = OUT[n](arg, anim);
    });
    if (anim) requestAnimationFrame(() => $$('animate[data-reveal]', root).forEach(a => { try { a.beginElement(); } catch (e) { } }));
  }
  let refreshTimer;
  const refreshSoon = () => { clearTimeout(refreshTimer); refreshTimer = setTimeout(() => refresh(false), 140); };

  /* ---------------- Ansichten ---------------- */
  function greet() {
    const h = new Date().getHours();
    return t(h < 11 ? 'greet_gm' : h < 18 ? 'greet_hi' : 'greet_ge', { n: nick });
  }
  const VIEWS = {
    home: () => `
      <section class="card hero tape" data-card="hero"><p class="hello">${greet()}</p><div data-out="hero"></div></section>
      <div data-out="backup"></div>
      <section class="card" data-card="month" data-tint="sand"><h2>${t('h_month')}</h2><div data-out="month"></div></section>
      <section class="card" data-card="coach" data-tint="left"><h2>${t('h_coach')}</h2><div data-out="coach"></div>${aiBoxHTML()}</section>
      <section class="card" data-card="quick" data-tint="taupe"><h2>${t('h_overview')}</h2><div data-out="quick"></div></section>`,
    budget: () => `
      <section class="card" data-card="income" data-cat>
        <h2>${t('h_income')}</h2><p class="sub">${t('income_sub')}</p>
        ${fEuro('profile.net', t('f_net'))}
        ${fEuro('profile.gross', t('f_gross'), t('f_gross_hint'))}
        ${fEuro('profile.partner', t('f_partner'), t('f_partner_hint'))}
        <div class="lbl mt">${t('f_bonus_h')}</div><p class="small" style="margin:2px 0 10px">${t('f_bonus_hint')}</p>
        <div class="grid2">${fEuro('profile.xmas', t('f_xmas'))}${fEuro('profile.taxBack', t('f_tax'))}</div>
        <div data-out="income"></div>
      </section>
      <section class="card" data-card="fixed" data-cat data-tint="sand">
        <h2>${t('h_fixed')}</h2><p class="sub">${t('fixed_sub')}</p>
        ${fixedEditorHTML()}
        <div data-out="fixedsum"></div>
      </section>`,
    pots: () => `
      <section class="card" data-card="pots" data-cat>
        <h2>${t('h_pots')}</h2><p class="sub" data-out="potsSub"></p>
        <div class="pots"><div data-out="donut"></div><div>${['f', 'v', 'j'].map(potRowHTML).join('')}</div></div>
        <div data-out="bonusSplit"></div>
      </section>
      <section class="card" data-card="trips" data-cat data-tint="left">
        <h2>${t('h_trips')}</h2><p class="sub">${t('trips_sub')}</p>
        <div data-out="tripsum"></div>
        <div class="mt">${S.trips.map(tripHTML).join('')}</div>
        <button type="button" class="btn ghost full mt" data-act="addTrip">+ ${t('add_trip')}</button>
      </section>`,
    freedom: () => `
      <section class="card" data-card="goals" data-tint="sand">
        <h2>${t('h_freedom')}</h2><p class="sub">${t('freedom_sub')}</p>
        <div data-out="goals"></div>
        ${fToggle('freedom.withPartner', t('fr_partner'), t('fr_partner_s'))}
      </section>
      <section class="card" data-card="chart"><h2>${t('h_growth')}</h2><p class="sub" data-out="growthSub"></p><div data-out="chart"></div></section>
      <section class="card" data-card="miles" data-tint="left"><h2>${t('h_miles')}</h2><div data-out="miles"></div></section>
      <section class="card" data-card="params" data-cat data-tint="taupe">
        <h2>${t('h_params')}</h2>
        ${fEuro('freedom.start', t('f_start'))}
        <div class="field"><div class="row between"><label class="lbl">${t('f_rate')}</label><b data-out="rate"></b></div>
          <input type="range" min="2" max="10" step="0.5" value="${S.freedom.rate}" data-path="freedom.rate" data-type="num" style="--p:${(S.freedom.rate - 2) / 8 * 100}%">
          <div class="hint">${t('rate_hint')}</div></div>
        ${fToggle('freedom.tax', t('f_tax_toggle'), t('tax_hint'))}
        ${fEuro('freedom.allowance', t('f_allow'), t('allow_hint'))}
        <p class="small">${t('disclaimer')}</p>
      </section>`,
    test: () => `
      <section class="card" data-card="test" data-cat>
        <h2>${t('h_test')}</h2><p class="sub">${t('test_sub')}</p>
        <div class="field"><label>${t('f_item')}</label><input class="inp" data-path="test.name" data-type="text" value="${esc(S.test.name)}" placeholder="${esc(t('item_ph'))}"></div>
        <div class="grid2">${fEuro('test.price', t('f_price'))}${fEuro('test.alt', t('f_alt'))}</div>
      </section>
      <section class="card" data-card="testres" data-tint="sand"><div data-out="test"></div></section>
      <section class="card" data-card="breathe" data-tint="left">
        <h2>${t('h_breathe')}</h2><p class="sub">${t('breathe_sub')}</p>
        <div id="timerBox" class="timer-wrap"><button type="button" class="btn" data-act="breathe">${t('breathe_btn')}</button></div>
      </section>`
  };
  function aiBoxHTML() {
    const ai = S.settings.ai;
    if (ai.provider === 'none' || (ai.provider === 'anthropic' && !ai.key)) return `<p class="small mt">${t('ai_hint')}</p>`;
    return `<div class="mt"><textarea class="inp" id="aiQ" rows="2" placeholder="${esc(t('ai_ph'))}"></textarea>
      <button type="button" class="btn small mt" data-act="askAI">${t('ai_ask')}</button><div id="aiA"></div></div>`;
  }

  let tab = 'home';
  function renderView(anim = true) {
    const v = $('#view');
    v.innerHTML = VIEWS[tab]();
    v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter');
    $$('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    refresh(anim, v);
  }
  function go(next) {
    if (next === tab) return;
    dolphin();
    tab = next;
    $$('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    setTimeout(() => { renderView(true); window.scrollTo({ top: 0 }); }, reduced() ? 0 : 380);
  }
  function applyI18n() {
    document.documentElement.lang = S.lang;
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $('#btnLang').textContent = S.lang.toUpperCase();
    $('#btnSettings').setAttribute('aria-label', t('settings'));
    $('#btnTutorial').setAttribute('aria-label', t('tutorial'));
    $('#brandSub').textContent = t('brand_sub', { n: nick });
  }
  function setLang(l) {
    S.lang = l; save(true); applyI18n();
    if (!$('#app').hidden) renderView(false);
    if (!$('#wizard').hidden) renderWizard(false);
    if (!$('#settings').hidden) renderSettings();
  }

  /* ---------------- Animationen: Delfin & Katze ---------------- */
  let dolTimer;
  function dolphin() {
    if (reduced()) return;
    const el = $('#dolphin');
    el.classList.remove('play'); void el.offsetWidth; el.classList.add('play');
    clearTimeout(dolTimer); dolTimer = setTimeout(() => el.classList.remove('play'), 1450);
  }
  const CAT_SVG = `<svg viewBox="0 0 80 70" aria-hidden="true">
    <path class="tail" d="M14 66 C3 58 3 44 13 39" stroke="#E8964F" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="40" cy="76" rx="28" ry="15" fill="#F0A35E"/>
    <path d="M17 34 L19 11 L34 25 Z" fill="#F0A35E"/><path d="M63 34 L61 11 L46 25 Z" fill="#F0A35E"/>
    <path d="M21 29 L22 17 L30 25 Z" fill="#F6C6C9"/><path d="M59 29 L58 17 L50 25 Z" fill="#F6C6C9"/>
    <ellipse cx="40" cy="43" rx="25" ry="21" fill="#F0A35E"/>
    <path d="M34 25 l1 6 M40 23 v7 M46 25 l-1 6" stroke="#D9823F" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M27 42 q4 -4.5 8 0 M45 42 q4 -4.5 8 0" stroke="#5C4F4A" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <ellipse cx="26" cy="50" rx="4" ry="2.5" fill="#F6B3B9" opacity=".85"/><ellipse cx="54" cy="50" rx="4" ry="2.5" fill="#F6B3B9" opacity=".85"/>
    <path d="M38 47 h4 l-2 2.4 z" fill="#D9788A"/>
    <path d="M40 49.5 q-2 3 -5 1.5 M40 49.5 q2 3 5 1.5" stroke="#5C4F4A" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M17 46 l-9 -2 M17 50 l-9 1 M63 46 l9 -2 M63 50 l9 1" stroke="#C9A38A" stroke-width="1.1" stroke-linecap="round"/>
    <g class="paw"><ellipse cx="68" cy="60" rx="8" ry="9" fill="#F0A35E" stroke="#E08A45" stroke-width="1"/><path d="M64.5 54 v3 M68 53 v3 M71.5 54 v3" stroke="#D9823F" stroke-width="1.4" stroke-linecap="round"/></g>
    <path class="heart" d="M40 8 c-3 -5 -10 -2 -8 3 c1 3 8 7 8 7 c0 0 7 -4 8 -7 c2 -5 -5 -8 -8 -3z" fill="#E8798A"/>
  </svg>`;
  let lastCat = 0;
  function cat(card, force) {
    if (!card || reduced()) return;
    const now = Date.now();
    if (!force && now - lastCat < 3500) return;
    lastCat = now;
    card.querySelectorAll(':scope > .cat').forEach(c => c.remove());
    const c = document.createElement('div');
    c.className = 'cat'; c.innerHTML = CAT_SVG;
    card.appendChild(c);
    setTimeout(() => c.remove(), 2500);
  }
  let toastT;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------------- Wizard ---------------- */
  let wz = 1;
  const WZ = {
    1: () => `
      <section class="card tape" data-card="wz">
        <div class="row between"><span class="wz-step">${t('wz_step', { n: 1 })}</span>
          <div class="seg">${['de', 'tr'].map(l => `<button type="button" class="${S.lang === l ? 'on' : ''}" data-act="lang" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></div>
        <h1 class="wz-title">${t('wz1_t')}</h1>
        <p class="dedication">${t('dedication')}</p>
        <p class="sign">${t('sign')} 💗</p>
      </section>
      <section class="card" data-tint="sand">
        <div class="privacy"><span class="lock-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D38F9B" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4" fill="#D38F9B"/></svg></span>
          <div><b>${t('priv_t')}</b>${t('priv_d')}</div></div>
      </section>`,
    2: () => `<section class="card" data-card="wz" data-cat><span class="wz-step">${t('wz_step', { n: 2 })}</span>
        <h1 class="wz-title">${t('wz2_t')}</h1><p class="wz-lead">${t('wz2_l')}</p><div class="mt">${workHTML()}</div></section>`,
    3: () => `<section class="card" data-card="wz" data-cat><span class="wz-step">${t('wz_step', { n: 3 })}</span>
        <h1 class="wz-title">${t('wz3_t')}</h1><p class="wz-lead">${t('wz3_l')}</p>
        <div class="mt">${fEuro('profile.net', t('f_net'))}${fEuro('profile.gross', t('f_gross'), t('f_gross_hint'))}${fEuro('profile.partner', t('f_partner'), t('f_partner_hint'))}</div>
        <div class="lbl mt">${t('f_bonus_h')}</div><p class="small" style="margin:2px 0 10px">${t('f_bonus_hint')}</p>
        <div class="grid2">${fEuro('profile.xmas', t('f_xmas'))}${fEuro('profile.taxBack', t('f_tax'))}</div>
        <div data-out="wz3"></div></section>`,
    4: () => `<section class="card" data-card="wz" data-cat data-tint="sand"><span class="wz-step">${t('wz_step', { n: 4 })}</span>
        <h1 class="wz-title">${t('wz4_t')}</h1><p class="wz-lead">${t('wz4_l')}</p>
        <div class="mt">${fixedEditorHTML()}</div><div data-out="fixedsum"></div></section>`,
    5: () => {
      if (!S.trips.length) newTrip();
      const tr = S.trips[0];
      return `<section class="card" data-card="wz" data-cat><span class="wz-step">${t('wz_step', { n: 5 })}</span>
        <h1 class="wz-title">${t('wz5_t')}</h1><p class="wz-lead">${t('wz5_l')}</p>
        <div class="trip mt"><div class="field"><label>${t('trip_name')}</label><input class="inp" data-path="trips.${tr.id}.name" data-type="text" value="${esc(tr.name)}" placeholder="${esc(t('trip_default'))}"></div>
          <div class="grid2">
            <div class="field"><label>${t('f_date')}</label><input class="inp" type="date" data-path="trips.${tr.id}.date" data-type="text" value="${esc(tr.date)}"></div>
            ${fEuro(`trips.${tr.id}.flight`, t('f_flight'))}${fEuro(`trips.${tr.id}.stay`, t('f_stay'))}${fEuro(`trips.${tr.id}.car`, t('f_car'))}
          </div></div>
        <div data-out="wz5"></div></section>`;
    }
  };
  function renderWizard(anim = true) {
    const w = $('#wizard');
    const last = wz === 5;
    w.innerHTML = `<div class="sheet">
      <div class="wz-top"><div class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i === wz ? 'on' : i < wz ? 'done' : ''}"></i>`).join('')}</div>
        ${S.onboarded ? `<button type="button" class="x-btn" data-act="closeWizard" aria-label="${t('close')}">×</button>` : ''}</div>
      <div class="wz-body view enter" style="padding:0;gap:16px">${WZ[wz]()}</div>
      <div class="wz-nav">
        ${wz > 1 ? `<button type="button" class="btn soft" data-act="wzBack">${t('back')}</button>` : '<span></span>'}
        <button type="button" class="btn full" data-act="${last ? 'wzDone' : 'wzNext'}">${wz === 1 ? t('lets_go') : last ? t('open_dash') : t('next')}</button>
      </div></div>`;
    refresh(anim, w);
    w.scrollTop = 0;
  }
  function openWizard(step = 1) {
    wz = step; $('#wizard').hidden = false; document.body.style.overflow = 'hidden';
    renderWizard(true); dolphin();
  }
  function closeWizard() { $('#wizard').hidden = true; document.body.style.overflow = ''; }
  function wzMove(dir) {
    dolphin();
    setTimeout(() => { wz = clamp(wz + dir, 1, 5); renderWizard(true); }, reduced() ? 0 : 320);
  }

  /* ---------------- Einstellungen ---------------- */
  function renderSettings() {
    const ai = S.settings.ai;
    $('#settings').innerHTML = `<div class="sheet">
      <div class="sheet-head"><h1>${t('settings')}</h1><button type="button" class="x-btn" data-act="closeSettings" aria-label="${t('close')}">×</button></div>
      <section class="card"><h2>${t('s_lang')}</h2><div class="mt"><div class="seg">${['de', 'tr'].map(l => `<button type="button" class="${S.lang === l ? 'on' : ''}" data-act="lang" data-lang="${l}">${l === 'de' ? 'Deutsch' : 'Türkçe'}</button>`).join('')}</div></div></section>
      <section class="card" data-card="work" data-cat data-tint="sand"><h2>${t('s_work')}</h2><div class="mt">${workHTML()}</div>
        ${fToggle('profile.yearly', t('s_yearly'), t('s_yearly_s'))}
        ${fUnit('profile.holidayWeeks', t('s_holiday'), t('weeks'), t('s_holiday_h'))}
        <div data-out="wz3"></div></section>
      <section class="card" data-tint="left"><h2>${t('s_sec')}</h2><p class="sub" data-out="pinState"></p>
        <div class="row" style="flex-wrap:wrap">${S.settings.pinHash
          ? `<button type="button" class="btn small soft" data-act="pinSet">${t('pin_change')}</button><button type="button" class="btn small danger" data-act="pinRemove">${t('pin_remove')}</button>`
          : `<button type="button" class="btn small" data-act="pinSet">${t('pin_set')}</button>`}</div>
        <p class="small mt">${t('pin_note')}</p></section>
      <section class="card" data-tint="taupe"><h2>${t('s_backup')}</h2><p class="sub" data-out="lastBackup"></p>
        <div style="display:flex;flex-direction:column;gap:10px">
          <button type="button" class="btn full" data-act="export">${t('exp')}</button>
          <button type="button" class="btn soft full" data-act="import">${t('imp')}</button>
          <input type="file" id="importFile" accept="application/json,.json" hidden>
        </div>
        ${fToggle('settings.backupReminder', t('s_remind'))}</section>
      <section class="card"><h2>${t('s_ai')}</h2><p class="small" style="margin:6px 0 12px">${t('ai_priv')}</p>
        <div class="field"><label>${t('ai_prov')}</label><select class="inp" data-path="settings.ai.provider" data-type="text">
          <option value="none" ${ai.provider === 'none' ? 'selected' : ''}>${t('ai_none')}</option>
          <option value="anthropic" ${ai.provider === 'anthropic' ? 'selected' : ''}>Anthropic (Claude)</option>
          <option value="openai" ${ai.provider === 'openai' ? 'selected' : ''}>OpenAI-kompatibel (OpenAI, Ollama …)</option></select></div>
        <div ${ai.provider === 'none' ? 'hidden' : ''}>
          <div class="field"><label>${t('ai_key')}</label><input class="inp" type="password" autocomplete="off" data-path="settings.ai.key" data-type="text" value="${esc(ai.key)}"></div>
          <div class="field"><label>${t('ai_model')}</label><input class="inp" data-path="settings.ai.model" data-type="text" value="${esc(ai.model)}" placeholder="${ai.provider === 'anthropic' ? 'claude-haiku-5-5' : 'gpt-4o-mini'}"></div>
          ${ai.provider === 'openai' ? `<div class="field"><label>${t('ai_ep')}</label><input class="inp" data-path="settings.ai.endpoint" data-type="text" value="${esc(ai.endpoint)}" placeholder="https://api.openai.com/v1"><div class="hint">${t('ai_ep_h')}</div></div>` : ''}
        </div></section>
      <section class="card" data-tint="left"><button type="button" class="btn danger full" data-act="reset">${t('s_reset')}</button>
        <p class="small center mt">${t('about')} 💗<br>Zeitwert v1.0</p></section>
    </div>`;
    refresh(false, $('#settings'));
  }
  function openSettings() { $('#settings').hidden = false; document.body.style.overflow = 'hidden'; renderSettings(); dolphin(); }
  function closeSettings() { $('#settings').hidden = true; document.body.style.overflow = ''; renderView(false); }

  /* ---------------- Modal ---------------- */
  function confirmModal({ title, text, ok, danger }) {
    return new Promise(res => {
      const m = $('#modal');
      m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true"><h3>${title}</h3><p>${text}</p>
        <div class="modal-actions"><button type="button" class="btn soft small" data-m="0">${t('cancel')}</button>
        <button type="button" class="btn small ${danger ? 'danger' : ''}" data-m="1">${ok}</button></div></div>`;
      m.hidden = false;
      m.onclick = e => {
        const b = e.target.closest('[data-m]');
        if (!b && e.target !== m) return;
        m.hidden = true; m.onclick = null; res(!!b && b.dataset.m === '1');
      };
    });
  }

  /* ---------------- PIN ---------------- */
  async function hashPin(pin) {
    const s = 'zeitwert:' + pin;
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) | 0;
    return 'd' + (h >>> 0).toString(16);
  }
  function pinPad(host, title, sub, onPin, extra = '') {
    let pin = '';
    host.innerHTML = `<div class="lock-inner">
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#F4D9DF"/><circle cx="32" cy="27" r="11" fill="#FFFCF8" stroke="#5C4F4A" stroke-width="2.5"/><path d="M32 21v6l4 3" stroke="#D38F9B" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M14 40c6-5 11-5 17 0s11 5 17 0" stroke="#E8B4BC" stroke-width="5" fill="none" stroke-linecap="round"/></svg>
      <h2>${title}</h2><p class="muted">${sub || '&nbsp;'}</p>
      <div class="pin-dots">${'<i></i>'.repeat(4)}</div>
      <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-k="${n}">${n}</button>`).join('')}
        <button type="button" class="ghost-k" data-k="x">${extra ? '' : ''}</button><button type="button" data-k="0">0</button><button type="button" class="ghost-k" data-k="del" aria-label="⌫">⌫</button></div>
      ${extra}</div>`;
    const dots = $$('.pin-dots i', host), dotsWrap = $('.pin-dots', host);
    const paint = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
    host.onclick = async e => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      const k = b.dataset.k;
      if (k === 'del') pin = pin.slice(0, -1);
      else if (k !== 'x' && pin.length < 4) pin += k;
      paint();
      if (pin.length === 4) {
        const ok = await onPin(pin);
        if (ok === false) { dotsWrap.classList.add('shake'); setTimeout(() => { dotsWrap.classList.remove('shake'); pin = ''; paint(); }, 420); }
      }
    };
  }
  function showLock(then) {
    const l = $('#lock'); l.hidden = false;
    pinPad(l, t('locked_hi', { n: esc(nick) }), t('pin_enter'), async pin => {
      if (await hashPin(pin) !== S.settings.pinHash) { toast(t('pin_wrong')); return false; }
      l.hidden = true; l.innerHTML = ''; if (then) then(); return true;
    }, `<button type="button" class="btn soft small mt2" data-act="pinForgot">${t('pin_forgot')}</button>`);
  }
  function pinFlow(mode) {
    const l = $('#lock'); l.hidden = false;
    const cancel = `<button type="button" class="btn soft small mt2" data-act="pinCancel">${t('cancel')}</button>`;
    const done = msg => { l.hidden = true; l.innerHTML = ''; save(true); renderSettings(); toast(msg); };
    const askNew = () => pinPad(l, t('pin_new'), '', async p1 => {
      pinPad(l, t('pin_repeat'), '', async p2 => {
        if (p1 !== p2) { toast(t('pin_mismatch')); setTimeout(askNew, 450); return false; }
        S.settings.pinHash = await hashPin(p1); done(t('pin_saved')); return true;
      }, cancel);
      return true;
    }, cancel);
    if (S.settings.pinHash) {
      pinPad(l, t('pin_current'), '', async p => {
        if (await hashPin(p) !== S.settings.pinHash) { toast(t('pin_wrong')); return false; }
        if (mode === 'remove') { S.settings.pinHash = ''; done(t('pin_removed')); } else askNew();
        return true;
      }, cancel);
    } else askNew();
  }

  /* ---------------- Backup ---------------- */
  async function exportBackup() {
    const data = JSON.parse(JSON.stringify(S));
    data.settings.ai.key = '';
    const json = JSON.stringify(data, null, 2);
    const name = `zeitwert-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const finish = () => { S.settings.lastBackup = Date.now(); save(true); toast(t('exp_ok')); refresh(false); };
    try {
      const file = new File([json], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Zeitwert Backup' });
        return finish();
      }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1500);
    finish();
  }
  async function importBackup(file) {
    try {
      const data = JSON.parse(await file.text());
      if (!data || typeof data !== 'object' || !data.profile || !Array.isArray(data.fixed)) throw new Error('invalid');
      if (!(await confirmModal({ title: t('imp_t'), text: t('imp_d'), ok: t('imp') }))) return;
      const key = S.settings.ai.key;
      S = merge(defaults(), data);
      if (!S.settings.ai.key) S.settings.ai.key = key;
      S.onboarded = true;
      save(true); applyI18n(); renderSettings(); toast(t('imp_ok'));
    } catch (e) { toast(t('imp_err')); }
  }

  /* ---------------- KI-Coach (optional) ---------------- */
  async function askAI() {
    const q = ($('#aiQ') || {}).value || '';
    const out = $('#aiA'); if (!out) return;
    out.innerHTML = `<div class="ai-answer">${t('ai_wait')}</div>`;
    const ai = S.settings.ai;
    const lang = S.lang === 'tr' ? 'Türkisch' : 'Deutsch';
    const sys = `Du bist ein warmherziger, niemals wertender Finanz-Coach für eine Lehrerin in Deutschland. Antworte auf ${lang}, in der Du-Form, kurz (max. 120 Wörter), konkret mit ihren Zahlen und in Arbeitstagen gedacht. Keine Schuldgefühle, höchstens ein Emoji, keine Empfehlung einzelner Wertpapiere.`;
    const ctx = [
      `Nettogehalt: ${E(D.net)}/Monat; Partner-Beitrag: ${E(D.partner)}/Monat`,
      `Echte Arbeitszeit: ${N1(D.weekly)} Std./Woche; Stundenwert: ${E(D.hourly)}; Arbeitstag: ${E(D.dv)}`,
      `Fixkosten gesamt: ${E(D.fixedTotal)}/Monat (eigener Anteil ${E(D.herFixed)} = ${N1(D.days(D.herFixed))} Arbeitstage)`,
      `Frei nach Fixkosten: ${E(D.leftover)}; Töpfe: Zukunft ${S.buckets.f}% (${E(D.pf)}), Urlaub ${S.buckets.v}% (${E(D.pv)}), Wohlfühlen ${S.buckets.j}% (${E(D.pj)})`,
      `Extras pro Jahr: ${E(D.bonusYear)}`,
      `Geplante Reisen: ${D.upcoming.map(x => `${E(x.c.total)} in ${x.c.daysLeft} Tagen (Rate ${E(x.c.need)}/Monat)`).join('; ') || 'keine'}`,
      `Basis-Freiheit: ${E0(D.basis)} (in ${D.yBasis == null ? '>60' : N1(D.yBasis)} Jahren), Komfort: ${E0(D.comfort)} (in ${D.yComfort == null ? '>60' : N1(D.yComfort)} Jahren), Rendite real ${S.freedom.rate}%`
    ].join('\n');
    const user = `Meine Zahlen:\n${ctx}\n\nFrage: ${q || 'Was ist gerade mein wichtigster nächster Schritt?'}`;
    try {
      let text;
      if (ai.provider === 'anthropic') {
        const r = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-api-key': ai.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
          body: JSON.stringify({ model: ai.model || 'claude-haiku-5-5', max_tokens: 600, system: sys, messages: [{ role: 'user', content: user }] })
        });
        const j = await r.json();
        if (!r.ok) throw new Error((j.error && j.error.message) || r.status);
        text = (j.content || []).map(c => c.text || '').join('');
      } else {
        const ep = (ai.endpoint || 'https://api.openai.com/v1').replace(/\/+$/, '');
        const headers = { 'content-type': 'application/json' };
        if (ai.key) headers.authorization = 'Bearer ' + ai.key;
        const r = await fetch(ep + '/chat/completions', {
          method: 'POST', headers,
          body: JSON.stringify({ model: ai.model || 'gpt-4o-mini', messages: [{ role: 'system', content: sys }, { role: 'user', content: user }] })
        });
        const j = await r.json();
        if (!r.ok) throw new Error((j.error && (j.error.message || j.error)) || r.status);
        text = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      }
      out.innerHTML = `<div class="ai-answer">${esc(text || '—')}</div>`;
    } catch (e) {
      out.innerHTML = `<div class="ai-answer">${esc(t('ai_err', { e: e.message || e }))}</div>`;
    }
  }

  /* ---------------- 10-Sekunden-Timer ---------------- */
  let breathTimer;
  function breathe() {
    const box = $('#timerBox'); if (!box) return;
    clearInterval(breathTimer);
    const C = 2 * Math.PI * 50; let n = 10;
    box.innerHTML = `<svg class="timer" viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="50"/><circle class="tf" cx="60" cy="60" r="50" stroke-dasharray="${C}" stroke-dashoffset="0"/><text x="60" y="72" text-anchor="middle">10</text></svg>`;
    const ring = $('.tf', box), txt = $('text', box);
    breathTimer = setInterval(() => {
      n--;
      if (!document.body.contains(ring)) return clearInterval(breathTimer);
      ring.style.strokeDashoffset = String(C * (1 - n / 10));
      txt.textContent = String(n);
      if (n <= 0) {
        clearInterval(breathTimer);
        setTimeout(() => {
          const d = D.dv > 0 ? dayTxt(D.days(+S.test.price || 0)) : '—';
          box.innerHTML = `<p class="center" style="margin:0 0 12px">${t('breathe_done', { d: `<b>${d}</b>` })}</p><button type="button" class="btn soft" data-act="breathe">${t('breathe_again')}</button>`;
          cat(box.closest('.card'), true);
        }, 700);
      }
    }, 1000);
  }

  /* ---------------- Ereignisse ---------------- */
  function setFromInput(el) {
    const ref = getRef(el.dataset.path); if (!ref) return;
    const type = el.dataset.type;
    let v = type === 'bool' ? el.checked : type === 'num' ? parseNum(el.value) : el.value;
    if (type === 'num') {
      v = Math.max(0, v);
      if (el.dataset.path === 'profile.holidayWeeks') v = clamp(v, 0, 20);
      if (el.dataset.path === 'profile.school' || el.dataset.path === 'profile.prep') v = clamp(v, 0, 80);
    }
    ref[0][ref[1]] = v;
    if (el.type === 'range') el.style.setProperty('--p', ((v - el.min) / (el.max - el.min) * 100) + '%');
  }
  function setBucket(k, val) {
    const B = S.buckets; val = clamp(Math.round(val), 0, 100);
    const o = ['f', 'v', 'j'].filter(x => x !== k);
    const rest = 100 - val, sumO = B[o[0]] + B[o[1]];
    if (sumO <= 0) { B[o[0]] = Math.round(rest / 2); B[o[1]] = rest - B[o[0]]; }
    else { B[o[0]] = Math.round(rest * B[o[0]] / sumO); B[o[1]] = rest - B[o[0]]; }
    B[k] = val;
    $$('[data-bucket]').forEach(s => { const x = s.dataset.bucket; if (s.dataset.bucket !== k) s.value = B[x]; s.style.setProperty('--p', B[x] + '%'); });
  }

  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.bucket) { setBucket(el.dataset.bucket, +el.value); save(); refreshSoon(); return; }
    if (!el.dataset.path || el.type === 'checkbox' || el.tagName === 'SELECT') return;
    setFromInput(el); save(); refreshSoon();
  });
  document.addEventListener('change', async e => {
    const el = e.target;
    if (el.id === 'importFile') { if (el.files[0]) importBackup(el.files[0]); el.value = ''; return; }
    if (el.dataset.bucket) { save(true); refresh(false); cat(el.closest('[data-cat]')); return; }
    if (!el.dataset.path) return;
    if (el.dataset.path === 'settings.ai.provider') {
      const prev = S.settings.ai.provider;
      if (prev === 'none' && el.value !== 'none') {
        const ok = await confirmModal({ title: t('ai_warn_t'), text: t('ai_warn_d'), ok: t('ai_warn_ok') });
        if (!ok) { el.value = 'none'; return; }
      }
      S.settings.ai.provider = el.value; save(true); renderSettings(); return;
    }
    setFromInput(el); save(true); refresh(false);
    if (el.type === 'number' || el.dataset.type === 'num' || el.type === 'checkbox' || el.type === 'date' || el.tagName === 'SELECT') cat(el.closest('[data-cat]'));
  });

  const ACT = {
    wizard: () => openWizard(1),
    closeWizard: () => { closeWizard(); renderView(false); },
    wzNext: () => wzMove(1),
    wzBack: () => wzMove(-1),
    wzDone: () => {
      S.onboarded = true; save(true); closeWizard(); dolphin();
      tab = 'home'; renderView(true);
      setTimeout(() => cat($('[data-card="hero"]'), true), 700);
    },
    lang: b => setLang(b.dataset.lang),
    day: b => {
      const d = +b.dataset.d, arr = S.profile.days;
      const i = arr.indexOf(d);
      if (i >= 0) { if (arr.length > 1) arr.splice(i, 1); } else { arr.push(d); arr.sort(); }
      b.classList.toggle('on', arr.includes(d)); b.setAttribute('aria-pressed', arr.includes(d));
      save(true); refresh(false);
    },
    addFixed: () => {
      const it = { id: uid(), key: '', name: '', amount: 0, freq: 'm' };
      S.fixed.push(it); save(true);
      const ctx = !$('#wizard').hidden ? $('#wizard') : $('#view');
      const list = $('#fixedList', ctx);
      if (list) {
        list.insertAdjacentHTML('beforeend', fixedItemHTML(it));
        refresh(false);
        const inp = $(`[data-path="fixed.${it.id}.name"]`, list);
        if (inp) { inp.value = ''; inp.placeholder = t('new_fixed'); inp.focus(); }
        cat(list.closest('[data-card]'), true);
      }
    },
    delFixed: b => {
      S.fixed = S.fixed.filter(x => x.id !== b.dataset.id); save(true);
      const row = b.closest('.item'); if (row) row.remove();
      refresh(false);
    },
    addTrip: () => { newTrip(); save(true); renderView(false); cat($('[data-card="trips"]'), true); },
    delTrip: b => { S.trips = S.trips.filter(x => x.id !== b.dataset.id); save(true); renderView(false); },
    export: () => exportBackup(),
    import: () => { const f = $('#importFile'); if (f) f.click(); },
    askAI: () => askAI(),
    breathe: () => breathe(),
    pinSet: () => pinFlow('set'),
    pinRemove: () => pinFlow('remove'),
    pinCancel: () => { const l = $('#lock'); l.hidden = true; l.innerHTML = ''; },
    pinForgot: async () => {
      if (await confirmModal({ title: t('pin_forgot_t'), text: t('pin_forgot_d'), ok: t('reset_ok'), danger: true })) resetAll();
    },
    closeSettings: () => closeSettings(),
    reset: async () => {
      if (await confirmModal({ title: t('reset_t'), text: t('reset_d'), ok: t('reset_ok'), danger: true })) resetAll();
    }
  };
  function resetAll() {
    const lang = S.lang;
    try { localStorage.removeItem(KEY); } catch (e) { }
    S = defaults(); S.lang = lang; save(true);
    $('#lock').hidden = true; $('#settings').hidden = true; document.body.style.overflow = '';
    applyI18n(); tab = 'home'; $('#app').hidden = false; renderView(false); openWizard(1);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b && ACT[b.dataset.act]) { e.preventDefault(); ACT[b.dataset.act](b); return; }
    const tb = e.target.closest('#tabbar [data-tab]');
    if (tb) go(tb.dataset.tab);
  });
  $('#btnTutorial').addEventListener('click', () => openWizard(1));
  $('#btnSettings').addEventListener('click', openSettings);
  $('#btnLang').addEventListener('click', () => setLang(S.lang === 'de' ? 'tr' : 'de'));

  // Automatische Sperre nach 2 Minuten im Hintergrund
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); save(true); }
    else if (S.settings.pinHash && hiddenAt && Date.now() - hiddenAt > 120000 && $('#lock').hidden) showLock();
  });

  /* ---------------- Start ---------------- */
  function start() {
    $('#app').hidden = false;
    renderView(true);
    if (!S.onboarded) openWizard(1);
  }
  applyI18n();
  if (S.settings.pinHash) showLock(start); else start();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }
})();
