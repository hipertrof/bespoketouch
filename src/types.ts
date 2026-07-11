/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type BodyZoneId =
  | "head_front"
  | "neck_back"
  | "shoulders_front"
  | "shoulders_back"
  | "upper_back"
  | "lower_back"
  | "chest"
  | "abdomen"
  | "arms_front"
  | "arms_back"
  | "hands"
  | "glutes"
  | "thighs_front"
  | "thighs_back"
  | "calves"
  | "feet";

export type ZoneState = "standard" | "priority" | "avoid";

export interface ZoneConfig {
  id: BodyZoneId;
  label: string;
  side: "front" | "back" | "both";
}

export interface MassageStyle {
  id: string;
  name: string;
  duration: string;
  description: string;
  benefits: string[];
}

export interface AromatherapyOil {
  id: string;
  name: string;
  tagline: string;
  description: string;
  ingredients: string;
  benefits: string[];
}

export interface GuestState {
  name: string;
  selectedMassageId: string;
  zoneStates: Record<BodyZoneId, ZoneState>;
  pressure: "lekki" | "sredni" | "mocny" | "gleboki";
  oilId: string;
  heating: boolean;
  pillow: "standard" | "ultra_soft";
  music: "nature" | "ambient" | "silence";
  communication: "silence" | "guided";
  wellnessGoals: string[];
  gender: "man" | "woman";
}

export const MASSAGE_STYLES: MassageStyle[] = [
  {
    id: "balijski",
    name: "Masaż Balijski",
    duration: "60 / 90 min",
    description: "Głęboko relaksujący rytuał łączący akupresurę, refleksoterapię i aromaterapię, przywracający harmonię ciała i umysłu.",
    benefits: ["Głębokie odprężenie", "Redukcja napięcia mięśniowego", "Poprawa krążenia"]
  },
  {
    id: "gleboki",
    name: "Masaż Głęboki",
    duration: "60 / 90 min",
    description: "Intensywna terapia uwalniająca chroniczne napięcia w głębokich warstwach mięśni i tkance łącznej.",
    benefits: ["Rozluźnienie powięzi", "Zwiększenie zakresu ruchu", "Uśmierzenie bólu"]
  },
  {
    id: "szwedzki",
    name: "Masaż Szwedzki",
    duration: "60 min",
    description: "Klasyczna technika terapeutyczna wykorzystująca płynne ruchy głaskania i ugniatania w celu pobudzenia krążenia.",
    benefits: ["Regeneracja mięśni", "Dotlenienie tkanek", "Usuwanie toksyn"]
  },
  {
    id: "kamienie",
    name: "Masaż Gorącymi Kamieniami",
    duration: "75 / 90 min",
    description: "Ciepło bazaltowych kamieni wulkanicznych wnika głęboko do mięśni, przynosząc wyjątkowy spokój i relaks.",
    benefits: ["Rozgrzanie organizmu", "Łagodzenie stresu", "Regulacja układu nerwowego"]
  },
  {
    id: "prenatalny",
    name: "Masaż Prenatalny",
    duration: "60 min",
    description: "Bezpieczny, niezwykle delikatny masaż dostosowany do potrzeb przyszłych mam, przynoszący ulgę zmęczonym plecom.",
    benefits: ["Zmniejszenie obrzęków", "Odciążenie kręgosłupa", "Poczucie głębokiego zaopiekowania"]
  }
];

export const AROMATHERAPY_OILS: AromatherapyOil[] = [
  {
    id: "lawenda",
    name: "Lawenda i Rumianek",
    tagline: "Głęboki Relaks",
    description: "Kojąca kompozycja olejków eterycznych stworzona, by wyciszyć zmysły, ułatwić zasypianie i zredukować stres.",
    ingredients: "Olej migdałowy, olejek lawendowy, ekstrakt z rumianku rzymskiego, witamina E",
    benefits: ["Wyciszenie", "Lepszy sen", "Łagodzenie stanów lękowych"]
  },
  {
    id: "eukaliptus",
    name: "Eukaliptus i Mięta Pieprzowa",
    tagline: "Regeneracja i Ulga",
    description: "Orzeźwiająca fuzja, która ułatwia oddychanie, pobudza krążenie i przynosi natychmiastową ulgę zmęczonym mięśniom.",
    ingredients: "Olej jojoba, olejek eukaliptusowy, olejek z mięty pieprzowej, ekstrakt z rozmarynu",
    benefits: ["Udrożnienie dróg oddechowych", "Zmniejszenie bolesności mięśni", "Zastrzyk energii"]
  },
  {
    id: "sandalowiec",
    name: "Sandałowiec i Cedr",
    tagline: "Uziemienie i Równowaga",
    description: "Ciepłe, leśne nuty drzewne wprowadzające w stan głębokiej medytacji, stabilności emocjonalnej i spokoju wewnętrznego.",
    ingredients: "Olej arganowy, olejek z drzewa sandałowego, olejek cedrowy, ekstrakt z paczuli",
    benefits: ["Uziemienie", "Zwiększenie koncentracji", "Głębokie odżywienie skóry"]
  },
  {
    id: "bezzapachowy",
    name: "Bezzapachowy / Hipoalergiczny",
    tagline: "Czysta Pielęgnacja",
    description: "Ultra-delikatna baza ze szlachetnych olejów roślinnych. Idealna dla skóry wrażliwej, skłonnej do alergii oraz kobiet w ciąży.",
    ingredients: "Olej ze słodkich migdałów, olej jojoba, olej z pestek winogron, witamina E",
    benefits: ["Zero podrażnień", "Wysokie nawilżenie", "Ochrona bariery naskórka"]
  }
];

export const BODY_ZONES: ZoneConfig[] = [
  { id: "head_front", label: "Głowa / Twarz", side: "front" },
  { id: "neck_back", label: "Kark / Szyja", side: "back" },
  { id: "shoulders_front", label: "Barki (przód)", side: "front" },
  { id: "shoulders_back", label: "Barki (tył)", side: "back" },
  { id: "upper_back", label: "Górny grzbiet", side: "back" },
  { id: "lower_back", label: "Dolny grzbiet", side: "back" },
  { id: "chest", label: "Klatka piersiowa", side: "front" },
  { id: "abdomen", label: "Brzuch", side: "front" },
  { id: "arms_front", label: "Ramiona (przód)", side: "front" },
  { id: "arms_back", label: "Ramiona (tył)", side: "back" },
  { id: "hands", label: "Dłonie", side: "both" },
  { id: "glutes", label: "Pośladki", side: "back" },
  { id: "thighs_front", label: "Uda (przód)", side: "front" },
  { id: "thighs_back", label: "Uda (tył)", side: "back" },
  { id: "calves", label: "Łydki", side: "back" },
  { id: "feet", label: "Stopy", side: "both" }
];

export const WELLNESS_GOALS = [
  { id: "stress", label: "Redukcja stresu i wyciszenie", desc: "Złagodzenie napięć emocjonalnych i głęboki relaks psychiczny." },
  { id: "pain", label: "Ulga w bólu i napięciach", desc: "Skupienie na uciążliwych punktach spustowych i spiętych mięśniach." },
  { id: "sleep", label: "Poprawa jakości snu", desc: "Przywrócenie naturalnego dobowego rytmu organizmu." },
  { id: "detox", label: "Oczyszczenie i drenaż limfatyczny", desc: "Wsparcie usuwania toksyn i stymulacja układu odpornościowego." },
  { id: "energy", label: "Zastrzyk energii i witalności", desc: "Pobudzenie krążenia i usunięcie chronicznego zmęczenia." }
];
