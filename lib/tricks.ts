/** スノーボードの技の種類（一覧ページ /tricks 用） */

export type TrickLevel = "初級" | "中級" | "上級";

export type Trick = {
  name: string;
  /** 英語の表記（呼び名の元になったもの） */
  en: string;
  level: TrickLevel;
  /** どんな技か（1〜2文） */
  desc: string;
};

export type TrickCategory = {
  id: string;
  name: string;
  /** どこでやる技か */
  where: string;
  tricks: Trick[];
};

/** 一覧ページ（/tricks）で、その技のカードに付けるid（トップの帯からこの位置へ飛ぶ） */
export function trickAnchor(categoryId: string, index: number): string {
  return `${categoryId}-${index + 1}`;
}

/** 最後に内容を見直した日 */
export const TRICKS_CHECKED_AT = "2026-12-25";

/** 技の名前によく出てくる言葉 */
export const TRICK_TERMS: { term: string; desc: string }[] = [
  {
    term: "レギュラー / グーフィー",
    desc: "左足が前なのがレギュラー、右足が前なのがグーフィー。",
  },
  {
    term: "スイッチ（フェイキー）",
    desc: "いつもと逆の足を前にして滑ること。技の前に付くと「逆向きでやる」という意味。",
  },
  {
    term: "フロントサイド / バックサイド",
    desc: "回転の向き。回り始めに、お腹が進む方向を向くのがフロントサイド、背中が進む方向を向くのがバックサイド。",
  },
  {
    term: "180・360・540…",
    desc: "回転の角度。180は半回転、360は1回転、540は1回転半。",
  },
  {
    term: "ノーズ / テール",
    desc: "板の前側の先端がノーズ、後ろ側の先端がテール。",
  },
];

export const TRICK_CATEGORIES: TrickCategory[] = [
  {
    id: "ground",
    name: "グラトリ",
    where: "平らなゲレンデ（グラウンドトリック）",
    tricks: [
      {
        name: "オーリー",
        en: "Ollie",
        level: "初級",
        desc: "テール側に体重をかけて板をしならせ、その反発で跳ぶ。ほとんどの技の土台になる。",
      },
      {
        name: "ノーリー",
        en: "Nollie",
        level: "初級",
        desc: "オーリーの逆で、ノーズ側をしならせて跳ぶ。",
      },
      {
        name: "ノーズプレス / テールプレス",
        en: "Nose press / Tail press",
        level: "初級",
        desc: "前足か後ろ足に体重を乗せ、板の片側を浮かせたまま滑る。",
      },
      {
        name: "180（ワンエイティ）",
        en: "180",
        level: "初級",
        desc: "跳んで半回転し、逆向き（スイッチ）で着地する。フロントサイドとバックサイドがある。",
      },
      {
        name: "ノーズスピン / テールスピン",
        en: "Nose spin / Tail spin",
        level: "中級",
        desc: "プレスした状態のまま、板の片側を軸にして回る。",
      },
      {
        name: "バター",
        en: "Butter",
        level: "中級",
        desc: "プレスで板をしならせながら、雪の上で板を回す技の総称。",
      },
      {
        name: "ショービット",
        en: "Shove-it",
        level: "中級",
        desc: "上体は前に残し、腰から下をひねって板を180度回して着地する。",
      },
      {
        name: "360（スリーシックスティ）",
        en: "360",
        level: "中級",
        desc: "跳んで1回転し、元の向きで着地する。",
      },
      {
        name: "ノーズロール / テールロール",
        en: "Nose roll / Tail roll",
        level: "中級",
        desc: "プレスで板の片側を雪につけたまま、もう片側を振り回して180度向きを変える。",
      },
      {
        name: "540・720",
        en: "540 / 720",
        level: "上級",
        desc: "平地で1回転半・2回転する。高いオーリーと速い回転が必要。",
      },
    ],
  },
  {
    id: "grab",
    name: "グラブ",
    where: "ジャンプ中（板をつかむ技）",
    tricks: [
      {
        name: "ミュート",
        en: "Mute",
        level: "初級",
        desc: "前の手で、両足の間のつま先側のエッジをつかむ。",
      },
      {
        name: "インディ",
        en: "Indy",
        level: "初級",
        desc: "後ろの手で、両足の間のつま先側のエッジをつかむ。最もよく見るグラブの一つ。",
      },
      {
        name: "メランコリー（メラン）",
        en: "Melancholy",
        level: "初級",
        desc: "前の手で、両足の間のかかと側のエッジをつかむ。",
      },
      {
        name: "ステールフィッシュ",
        en: "Stalefish",
        level: "中級",
        desc: "後ろの手を足の後ろから回し、両足の間のかかと側のエッジをつかむ。",
      },
      {
        name: "ノーズグラブ / テールグラブ",
        en: "Nose grab / Tail grab",
        level: "中級",
        desc: "前の手でノーズを、または後ろの手でテールをつかむ。",
      },
      {
        name: "メソッド",
        en: "Method",
        level: "中級",
        desc: "前の手でかかと側をつかみ、膝を曲げて板を背中側へ引き上げる。",
      },
      {
        name: "ジャパン",
        en: "Japan",
        level: "上級",
        desc: "前の手でつま先側をつかみ、前膝を曲げてノーズを背中側へ引き込む。",
      },
    ],
  },
  {
    id: "jump",
    name: "ジャンプ（キッカー）",
    where: "パークのキッカー（ジャンプ台）",
    tricks: [
      {
        name: "ストレートジャンプ",
        en: "Straight air",
        level: "初級",
        desc: "回らずにまっすぐ跳んで着地する。キッカーの最初の一歩。",
      },
      {
        name: "フロントサイド / バックサイド 180",
        en: "Frontside / Backside 180",
        level: "中級",
        desc: "空中で半回転し、スイッチで着地する。",
      },
      {
        name: "フロントサイド / バックサイド 360",
        en: "Frontside / Backside 360",
        level: "中級",
        desc: "空中で1回転する。グラブを入れると見栄えが上がる。",
      },
      {
        name: "540・720・900…",
        en: "540 / 720 / 900",
        level: "上級",
        desc: "空中で1回転半、2回転、2回転半と回転数を増やしていく。",
      },
      {
        name: "ロデオ",
        en: "Rodeo",
        level: "上級",
        desc: "背中側へ倒れ込むように、縦と横の回転を合わせて回る。",
      },
      {
        name: "コーク（コークスクリュー）",
        en: "Cork",
        level: "上級",
        desc: "回転の軸を斜めに倒して回る。ダブルコークは軸を倒した回転を2回入れる。",
      },
      {
        name: "バックフリップ / フロントフリップ",
        en: "Backflip / Frontflip",
        level: "上級",
        desc: "空中で後ろ向き、または前向きに宙返りする。",
      },
    ],
  },
  {
    id: "jib",
    name: "ジブ",
    where: "パークのボックス・レール",
    tricks: [
      {
        name: "50-50（フィフティフィフティ）",
        en: "50-50",
        level: "初級",
        desc: "板を進行方向へまっすぐ向けたまま、ボックスやレールの上を滑る。",
      },
      {
        name: "ボードスライド",
        en: "Boardslide",
        level: "中級",
        desc: "板をボックスやレールに対して横向きにして滑る。",
      },
      {
        name: "ノーズプレス / テールプレス",
        en: "Nose press / Tail press",
        level: "中級",
        desc: "ボックスやレールの上で板の片側に体重を乗せ、もう片側を浮かせて滑る。",
      },
      {
        name: "リップスライド",
        en: "Lipslide",
        level: "中級",
        desc: "テールをレールの向こう側へ回してから乗る、横向きのスライド。",
      },
      {
        name: "ノーズスライド / テールスライド",
        en: "Noseslide / Tailslide",
        level: "上級",
        desc: "板のノーズだけ、またはテールだけをレールに乗せて横向きに滑る。",
      },
      {
        name: "270イン / 270アウト",
        en: "270 in / 270 out",
        level: "上級",
        desc: "3/4回転してレールに乗る、またはレールから3/4回転して降りる。",
      },
    ],
  },
];
