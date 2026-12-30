import type { DataSeason } from "./season";
// ナイター営業の情報（2026-11-24 に確認）。
// 出典はすべて各スキー場の公式サイト。今季の発表が見つからなかったものは、公式に残っている昨季の情報を載せ、season で区別する。

export type NightInfo = {
  id: string;
  /** 営業する日（例：「金・土・休前日」） */
  days: string;
  /** 営業期間（例：「12/18〜3/27」） */
  period: string;
  /**
   * 今季のナイターの初日・最終日（YYYY-MM-DD）。「営業中」「これから」の分け方に使う。
   * 日程を公式で確かめていないものは start を入れない
   */
  start?: string;
  end?: string;
  /**
   * スキー場は営業中でも、ナイターが始まったと公式で確かめられないとき（使うゲレンデが開いていないなど）の説明。
   * 始まったと確かめたら消す
   */
  hold?: {
    text: string;
    source: { label: string; url: string };
    checkedAt: string;
  };
  /** 営業時間（例：「18:00〜翌2:00」） */
  hours: string;
  /** 閉まる時刻（並べ替え用、24時を超える場合は 26 のように書く） */
  closesAt: number;
  /** ナイター券（大人・こども） */
  price?: { adult: string; child?: string };
  /** ナイターで滑れるコース・ゲレンデ */
  area?: string;
  note?: string;
  /** current: 今季の情報を確認 / previous: 昨季の情報 / unverified: 今季分か未確認 */
  season: DataSeason;
  source: { label: string; url: string };
};

export const NIGHT: NightInfo[] = [
  {
    id: "kandatsu",
    days: "金・土・休前日（12/29〜1/2は5夜連続）",
    period: "12/18〜3/27",
    start: "2026-12-18",
    end: "2027-03-27",
    hours: "18:00〜翌2:00",
    closesAt: 26,
    price: { adult: "4,900円", child: "3,500円" },
    area: "5コース",
    note: "ナイター4時間券（大人3,900円）あり。週末は大浴場・仮眠施設も深夜まで",
    season: "current",
    source: { label: "公式サイト", url: "https://www.kandatsu.com/price/" },
  },
  {
    id: "okutone",
    days: "日曜以外（祝日の扱いは公式で確認を）",
    period: "12/26〜3/13",
    start: "2026-12-26",
    end: "2027-03-13",
    hours: "16:00〜21:00（金・土・祝前日は〜23:00）",
    closesAt: 23,
    price: { adult: "3,500円" },
    note: "小学6年生以下はリフト無料開放（ナイターも対象かは公式に記載なし）",
    // 2026-27シーズンの情報（公式 okutone.jp。2026-12-10 確認）
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://okutone.jp/gelande/",
    },
  },
  {
    id: "norn",
    days: "金・土・日",
    period: "1/8〜3/21",
    start: "2027-01-08",
    end: "2027-03-21",
    hours: "〜22:00",
    closesAt: 22,
    price: { adult: "3,000円", child: "2,200円" },
    note: "ナイター券は16:30から。土日は朝7時から営業。祝日は16:30まで",
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://norn.co.jp/winter/lift/",
    },
  },
  {
    id: "yeti",
    days: "ほぼ毎日（ナイターのない日は公式の営業カレンダーで）",
    period: "シーズン中",
    start: "2026-10-23",
    end: "2027-03-28",
    hours: "17:00〜22:00",
    closesAt: 22,
    price: { adult: "3,200円", child: "2,700円" },
    note: "料金は金・土・日・祝のもの。月〜木は大人2,900円・こども2,400円。ナイター営業日は1日券も22時まで使える",
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://www.yeti-resort.com/service/",
    },
  },
  {
    id: "fujiten",
    days: "土・日・祝と年末年始（12/31・1/1を除く）",
    period: "12/26〜3/7",
    // 12/26・27のナイターは中止（公式 12/24のお知らせ）なので、12/28からにする
    start: "2026-12-28",
    end: "2027-03-07",
    hours: "16:00〜21:00",
    closesAt: 21,
    price: { adult: "3,000円", child: "3,000円" },
    note: "12/26・27のナイターは中止。ナイター営業日は1日券にプラス1,000円でナイターも滑れる",
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://www.fujiten.net/charges/",
    },
  },
  {
    id: "joetsu-kokusai",
    days: "毎日",
    period: "12/19〜3/22",
    start: "2026-12-19",
    end: "2027-03-22",
    hours: "17:00〜21:00",
    closesAt: 21,
    area: "長峰ゲレンデ・ホテル前ゲレンデ",
    note: "JR上越国際スキー場前駅の目の前。ナイター後も東京行きの最終新幹線に間に合う",
    // 期間・時間は2026-27の予定（公式。2026-12-10 確認）。ナイター券の料金表は年度の記載がないため載せていない
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://jkokusai.co.jp/ski/gelande_course/nighter/",
    },
  },
  {
    id: "sugadaira",
    days: "主に金・土と年末年始・連休（昨季）",
    period: "12/27〜3/21（昨季）",
    hours: "18:00〜21:00",
    closesAt: 21,
    price: { adult: "2,000円", child: "1,500円（小学生以下）" },
    area: "日の出ゲレンデ",
    note: "昨季の営業日・料金です。今季の日程は公式サイトで確認を",
    season: "previous",
    source: {
      label: "公式サイト（2025-26シーズンのナイター案内）",
      url: "https://sugadaira-snowresort.com/1109/",
    },
  },
  {
    id: "goryu",
    days: "毎日",
    period: "12/19〜3月下旬",
    start: "2026-12-19",
    end: "2027-03-31",
    hours: "18:00〜21:30",
    closesAt: 21.5,
    price: { adult: "6,500円", child: "3,000円（6〜12歳）" },
    area: "とおみゲレンデ・いいもりゲレンデ（約1,000m）",
    note: "12/19の開始時は、とおみ第1ペアリフトだけの営業でコースの幅が狭い（公式 12/18のお知らせ）。ナイター前に毎日圧雪。13〜22歳はユース4,000円。3/3は貸切で利用不可",
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://www.hakubagoryu.jp/ski/gelande/night-skiing/",
    },
  },
  {
    id: "naeba",
    days: "毎日",
    period: "12/18〜3/21",
    start: "2026-12-18",
    end: "2027-03-21",
    hours: "17:00〜20:30",
    closesAt: 20.5,
    area: "第4・第5ゲレンデ（苗場プリンスホテル前）",
    note: "小学生以下はリフト無料。ナイター券の今季料金は未発表",
    season: "current",
    hold: {
      text: "いま滑れるのは筍平ゲレンデだけで、ナイターで使う第4・第5ゲレンデは開いていない",
      source: {
        label: "苗場スキー場 公式サイト",
        url: "https://www.princehotels.co.jp/ski/naeba/winter/",
      },
      checkedAt: "2026-12-25",
    },
    source: {
      label: "公式サイト",
      url: "https://www.princehotels.co.jp/ski/naeba/",
    },
  },
  {
    id: "ishiuchi",
    days: "12/26〜2/27は毎日、3月は金・土・祝前日の予定",
    period: "12/26〜3月",
    start: "2026-12-26",
    end: "2027-03-31",
    hours: "16:00〜20:00",
    closesAt: 20,
    price: { adult: "3,800円", child: "2,000円" },
    area: "リフト・ゴンドラ3基",
    note: "国内でもトップクラスの広さのナイター",
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://ishiuchi.or.jp/winter/ski/night-ski/",
    },
  },
  {
    id: "maiko",
    days: "12/29〜1/1と、1/2〜3/13の土・日",
    period: "12/29〜3/13",
    start: "2026-12-29",
    end: "2027-03-13",
    hours: "15:30〜20:00（日曜と12/29〜1/1は〜19:00）",
    closesAt: 20,
    price: { adult: "2,300円", child: "1,200円（小学生）" },
    area: "舞子エリア",
    note: "中高生は1,800円",
    // 2026-27シーズンの情報（公式。2026-12-10 確認）
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://www.maiko-resort.com/winter/lift.html",
    },
  },
  {
    id: "oze-iwakura",
    days: "全11日間（12/31、1/2〜2/27の土曜、1/10）",
    period: "12/31〜2/27",
    start: "2026-12-31",
    end: "2027-02-27",
    hours: "16:30〜20:00",
    closesAt: 20,
    price: { adult: "2,500円", child: "1,600円" },
    area: "ロマンス・エキスパート下部・ファミリー",
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://www.oze-iwakura.co.jp/ski/price/hours/",
    },
  },
  {
    id: "nozawa",
    days: "12/26〜1/2と、1/9〜3/20の毎週土曜、1/10・3/21",
    period: "12/26〜3/21",
    start: "2026-12-26",
    end: "2027-03-21",
    hours: "16:30〜20:00",
    closesAt: 20,
    price: { adult: "2,850円", child: "1,700円" },
    area: "長坂ゲレンデ（長坂フォーリフト）",
    // 2026-27シーズンの情報（公式の営業時間ページ・リフト料金ページ。2026-12-10 確認）
    season: "current",
    hold: {
      text: "いま滑れるのは山頂側のやまびこDコースだけで、ナイターで使う長坂ゲレンデは開いていない",
      source: {
        label: "野沢温泉スキー場 公式サイト（営業再開のお知らせ）",
        url: "https://nozawaski.com/report/41877/",
      },
      checkedAt: "2026-12-26",
    },
    source: {
      label: "公式サイト",
      url: "https://nozawaski.com/winter/lift_price/lift_time/",
    },
  },
  {
    id: "ryuo",
    days: "火〜土（日・月・連休最終日は休み。12/22〜1/3は毎日）",
    period: "12/22〜3/21",
    start: "2026-12-22",
    end: "2027-03-21",
    hours: "17:00〜20:00",
    closesAt: 20,
    price: { adult: "2,600円", child: "1,600円" },
    area: "Baseゲレンデ（土曜はMidゲレンデも）",
    season: "current",
    hold: {
      text: "ナイターで使うBASEゲレンデは12/27（日）オープン予定",
      source: {
        label: "竜王スキーパーク 公式サイト（12/24のお知らせ）",
        url: "https://ryuoo.com/post-12109/",
      },
      checkedAt: "2026-12-25",
    },
    source: {
      label: "公式サイト",
      url: "https://ryuoo.com/winter/price_w/",
    },
  },
  {
    id: "shiga-yakebitaiyama",
    days: "12/26〜3/20の毎週土曜と、12/30〜1/1・1/10・3/21",
    period: "12/26〜3/21",
    start: "2026-12-26",
    end: "2027-03-21",
    hours: "18:00〜20:00",
    closesAt: 20,
    price: { adult: "3,000円", child: "無料（小学生以下）" },
    area: "E1サウスコース（E第4ロマンスリフト。雪不足のためコースを変更）",
    note: "中高生・シニアも3,000円（事前Web購入は2,800円）。小学生以下は焼額山エリアの無料シーズン券が必要",
    // 2026-27シーズンの情報（公式 2026-12-24 のお知らせ。2026-12-25 確認）
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://www.princehotels.co.jp/ski/shiga/informations/night1/",
    },
  },
  {
    id: "chateraise-nobeyama",
    days: "1/2〜3/6の土曜と12/29・12/30・1/10",
    period: "12/29〜3/6",
    start: "2026-12-29",
    end: "2027-03-06",
    hours: "15:00〜18:30",
    closesAt: 18.5,
    price: { adult: "2,500円", child: "1,500円" },
    area: "バレー1コース",
    note: "ナイター営業日は1日券も18:30まで使える",
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://nobeyama.chateraiseski.jp/fee/lift/",
    },
  },
  // ---- 福島 ----
  {
    id: "inawashiro",
    days: "土曜と指定日（12/30・31、1/1・10）。計17回",
    period: "12/19〜3/13",
    start: "2026-12-19",
    end: "2027-03-13",
    hours: "16:00〜22:00",
    closesAt: 22,
    price: { adult: "7,200円", child: "3,600円" },
    area: "ベースエリア 第1クワッド",
    note: "毎回ゲレンデ花火「雪花火」を打ち上げ。いなスキ！クラブ会員は半額。13:45〜19:00の雪花火ナイター券（大人3,600円）もあり",
    hold: {
      text: "いま動いているのはベース第2クワッドだけで、ナイターで使う第1クワッドは動いていない。12/30〜1/2の雪花火は中止",
      source: {
        label: "絶景・猪苗代スキー場 公式サイト（営業開始のお知らせ・12/29）",
        url: "https://www.inawashiro-ski.com/information/120/",
      },
      checkedAt: "2026-12-30",
    },
    // 2026-27シーズンの情報（公式 inawashiro-ski.com/lift/。2026-12-13 確認）
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://www.inawashiro-ski.com/lift/",
    },
  },
  {
    id: "nekoma",
    days: "指定日（1/9・10・16・23・30、2/6・13・20・27、3/6）",
    period: "1/9〜3/6",
    start: "2027-01-09",
    end: "2027-03-06",
    hours: "16:30〜20:00",
    closesAt: 20,
    price: { adult: "2,500円" },
    area: "南エリア アルツエクスプレス",
    note: "当日の1日券・午後券があれば＋1,000円でナイターも滑れる",
    // 2026-27シーズンの情報（公式 nekoma.co.jp/price/。2026-12-13 確認）
    season: "current",
    source: { label: "公式サイト", url: "https://www.nekoma.co.jp/price/" },
  },
  {
    id: "sannokura",
    days: "ナイター営業日（日程は公式パンフレット）",
    period: "公式パンフレットを確認",
    hours: "〜21:00",
    closesAt: 21,
    note: "1/15から毎週金曜（6回）は照明のない林間コースをヘッドライトで滑るツアーあり（要予約）",
    // 喜多方市・公式ホームページ（2026-12-13 確認）
    season: "current",
    source: {
      label: "公式サイト",
      url: "https://sites.google.com/view/sannokura-area/",
    },
  },
];

export function nightOf(id: string) {
  return NIGHT.find((n) => n.id === id);
}

/** 閉まるのが遅い順 */
export function nightsByClosing() {
  return [...NIGHT].sort((a, b) => b.closesAt - a.closesAt);
}
