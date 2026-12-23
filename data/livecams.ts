// スキー場のライブカメラ。各スキー場の公式サイト（または公式の案内する配信ページ）で確かめたものだけ入れる。
// - 情報サイト・まとめサイトが独自に置いているカメラは入れない
// - 公式ページ1つに複数のカメラが並んでいるときは、そのページを1件として入れる（note にカメラの場所を書く）

/**
 * ページの中で再生できる YouTube のライブ配信。
 * 公式ページに埋め込まれている（または公式ページから案内されている）配信だけ入れる。
 * 配信を立て直すと動画IDが変わるので、確認した日（LiveCam.checkedAt）に配信中だったものを入れる
 */
export type LiveStream = {
  /** カメラの場所（例：「ゴンドラ山頂駅前」） */
  label: string;
  /** 動画ID（watch?v= の後ろの11文字） */
  videoId?: string;
  /** 公式ページが再生リストで埋め込んでいるときの再生リストID */
  playlistId?: string;
  /** 公式ページが「チャンネルの配信中のライブ」で埋め込んでいるときのチャンネルID（UC から始まる） */
  channelId?: string;
};

export type LiveCam = {
  resortId: string;
  url: string;
  /** リンクの見出し（例：「ゲレンデ内5か所のライブカメラ」） */
  label: string;
  note?: string;
  /** ページの中で再生できる YouTube のライブ配信 */
  streams?: LiveStream[];
  /** 公式サイトで確かめた日（YYYY-MM-DD） */
  checkedAt: string;
};

const CHECKED = "2026-12-15";
/** YouTube の配信を確かめた日 */
const STREAMS_CHECKED = "2026-12-23";

export const LIVE_CAMS: LiveCam[] = [
  {
    resortId: "oze-iwakura",
    url: "https://www.oze-iwakura.co.jp/ski/slopeguide/live/",
    label: "ゲレンデ内5か所のライブカメラ",
    note: "雪の様子や混雑をリアルタイムで見られます",
    streams: [
      { label: "ゴンドラ山麓駅前", videoId: "bB5w9bVNA9s" },
      { label: "ゴンドラ山頂駅前", videoId: "TDTe8m3Z1MY" },
      {
        label: "国体女子沢・リーゼン・エキスパートコース",
        videoId: "Isvsz0lBjrk",
      },
      { label: "西山ゲレンデ レストランホルン前", videoId: "yLmHCuy4Wlg" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "norn",
    url: "https://norn.co.jp/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "parada",
    url: "https://saku-parada.jp/ski/livecam/",
    label: "ライブカメラ（北パラダゲレンデ・駐車場など）",
    streams: [
      { label: "北パラダゲレンデ", videoId: "U4lgc436cWY" },
      { label: "南パラダからの景色", videoId: "Q18wNlSzxL8" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "sunmeadows",
    url: "https://www.sunmeadows.co.jp/livecamera/",
    label: "ゲレンデのライブカメラ",
    note: "12/15時点で公式に「メンテナンス中」と出ています",
    checkedAt: CHECKED,
  },
  {
    resortId: "edelweiss",
    url: "https://edelsnow.com/live_camera.php",
    label: "ゲレンデのライブカメラ（3分ごとに更新）",
    checkedAt: CHECKED,
  },
  {
    resortId: "fujimi-panorama",
    url: "https://www.fujimipanorama.com/snow/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "minakami-kogen",
    url: "https://www.minakami-ski.jp/information/",
    label: "ライブカメラ・天気・リフト・道路状況",
    checkedAt: CHECKED,
  },
  {
    resortId: "gala",
    url: "https://gala.co.jp/livecam/",
    label: "ライブカメラ（中央エリア2か所・北エリア）",
    checkedAt: CHECKED,
  },
  {
    resortId: "naeba",
    url: "https://www.princehotels.co.jp/ski/naeba/livecamera/",
    label: "ライブカメラ（ホテル前・大斜面・筍平など）",
    checkedAt: CHECKED,
  },
  {
    resortId: "kagura",
    url: "https://www.princehotels.co.jp/ski/naeba/livecamera/",
    label: "ライブカメラ（苗場・かぐらのページ）",
    checkedAt: CHECKED,
  },
  {
    resortId: "kusatsu",
    url: "https://www.932-onsen.com/common/live/",
    label: "ゲレンデのライブカメラ",
    streams: [
      { label: "天狗山ゲレンデ 山麓", videoId: "eX7vAL4Jtfk" },
      { label: "天狗山ゲレンデ 山頂", videoId: "hN8mxz3-1pg" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "shiga-okushiga",
    url: "https://shigakogen-ski.or.jp/livecam/okushiga.html",
    label: "積雪状況ライブカメラ（志賀高原索道協会）",
    checkedAt: CHECKED,
  },
  {
    resortId: "kandatsu",
    url: "https://www.kandatsu.com/live-skislope/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "ishiuchi",
    url: "https://ishiuchi.or.jp/winter/livecamera/",
    label: "ゲレンデ内6か所のライブカメラ",
    note: "山頂・北丸山・ハツカ石・銀座ゲレンデなど",
    checkedAt: CHECKED,
  },
  {
    resortId: "yuzawa-kogen",
    url: "https://www.yuzawakogen.com/live_camera/",
    label: "ライブカメラ（レストラン前・ロープウェイ山頂）",
    checkedAt: CHECKED,
  },
  {
    resortId: "karuizawa-prince",
    url: "https://www.princehotels.co.jp/ski/karuizawa/winter/",
    label: "スキーセンター前のライブカメラ",
    note: "トップページの中ほどにあります",
    streams: [{ label: "スキーセンター前", videoId: "fqgXBt2ZzpE" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "nozawa",
    url: "https://nozawaski.com/winter/course/livecam_map/",
    label: "ライブカメラ設置場所マップ",
    note: "毛無山山頂から長坂ゲレンデ・駐車場まで",
    checkedAt: CHECKED,
  },
  {
    resortId: "hunter",
    url: "https://www.hunter.co.jp/winter/livecamera/",
    label: "ライブカメラ（山頂・山麓・キッズパーク）",
    checkedAt: CHECKED,
  },
  {
    resortId: "tambara",
    url: "https://www.tambara.co.jp/winter/livecamera/",
    label: "ゲレンデのライブカメラ",
    streams: [{ label: "センターコース", videoId: "uZrwoAn86aA" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "kawaba",
    url: "https://www.kawaba.co.jp/live-camera/",
    label: "ライブカメラ（ゲレンデ・パーク・道路状況）",
    streams: [
      {
        label: "ベース（標高1,320m）",
        playlistId: "PLvoaxlOSLoLj--i2KBZC6O3GZGWCRS9a3",
      },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "marunuma",
    url: "https://www.marunuma.jp/winter/live/",
    label: "ライブ映像（ゲレンデ・ロープウェイ山頂・国道120号）",
    streams: [
      { label: "バイオレットコース（標高1,500m）", videoId: "ssElC7fQZYI" },
      { label: "イエローB・Cコース（標高1,400m）", videoId: "3hgMep15-6M" },
      {
        label: "ロープウェイ山頂駅・日光白根山（標高2,000m）",
        videoId: "NBf5LeevhYQ",
      },
      {
        label: "ロープウェイ山頂駅・天空テラス（標高2,000m）",
        videoId: "9jCIRhmuvJc",
      },
      {
        label: "丸沼高原入口・国道120号線（標高1,400m）",
        videoId: "frotEQ3I470",
      },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "happo",
    url: "https://www.happo-one.jp/gelande/livecamera/",
    label: "ゲレンデのライブカメラ",
    streams: [
      { label: "アルペンクワッド", videoId: "21HCv58C99o" },
      { label: "うさぎ平ゲレンデ", videoId: "9ej1bDX8Kd8" },
      { label: "パノラマゲレンデ", videoId: "8xqRaPJX_N4" },
      { label: "ゴンドラ乗り場", videoId: "hMY3VnL4Pyk" },
      { label: "第3駐車場", videoId: "BHo4tHKIDow" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "goryu",
    url: "https://www.hakubagoryu.jp/live-camera/",
    label: "ゲレンデのライブカメラ",
    streams: [
      { label: "ゴンドラとおみ駅", videoId: "Bvd_ywu_GXo" },
      { label: "エスカルプラザ玄関", videoId: "A9Ppm0hZ9js" },
      { label: "第2駐車場", videoId: "SOUN3HgDiSU" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "tsugaike",
    url: "https://www.tsugaike.gr.jp/livecamera",
    label: "白馬栂池ライブカメラ一覧",
    streams: [{ label: "中央駐車場", videoId: "2yuXHxRIBBY" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "manza",
    url: "https://www.princehotels.co.jp/ski/manza/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "muikamachi-hakkaisan",
    url: "https://www.princehotels.co.jp/ski/hakkaisan/winter/access/live_camera/",
    label: "YouTubeライブカメラ（山頂・山麓）",
    streams: [
      { label: "山頂駅舎", videoId: "WMU0BXqXjuE" },
      { label: "ベースキャンプ", videoId: "UdkD_x8X33o" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "suginohara",
    url: "https://www.princehotels.co.jp/ski/myoko/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: CHECKED,
  },
  {
    resortId: "sugadaira",
    url: "https://www.youtube.com/watch?v=Pb4ITxXazSU",
    label: "ライブカメラ（YouTube）",
    note: "公式サイトのトップから案内されている配信",
    streams: [{ label: "裏太郎ファミリーゲレンデ", videoId: "Pb4ITxXazSU" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "iwatake",
    url: "https://iwatake.panomax.com/",
    label: "360°ライブカメラ（Panomax）",
    note: "公式サイトのトップから案内されている配信",
    checkedAt: CHECKED,
  },
  {
    resortId: "shiga-kumanoyu",
    url: "https://www.kumanoyu.co.jp/lift/",
    label: "ゲレンデのライブカメラ",
    streams: [{ label: "ゲレンデ", videoId: "n4G4iQTme1g" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "ryuo",
    url: "https://ryuoo.com/",
    label: "山頂ソラテラスのライブカメラ",
    note: "公式サイトのトップにあります",
    streams: [{ label: "山頂ソラテラス", videoId: "htnJ1BxeD0k" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "houdaigi",
    url: "https://hodaigi.jp/live-camera/",
    label: "ゲレンデのライブカメラ",
    streams: [{ label: "ゲレンデ", videoId: "FNrVE0yzEpA" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "mt-t",
    url: "https://tanigawadake-joch.com/mt-t/conditions/",
    label: "ライブカメラ（コンディションのページ）",
    // 公式ページが「チャンネルの配信中のライブ」で埋め込んでいる（配信を立て直しても追従する）
    streams: [{ label: "ゲレンデ", channelId: "UCGohMl8EseTMaNo37hAssLA" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "charmant-hiuchi",
    url: "https://charmant-hiuchi.jp/",
    label: "センターハウス前のライブカメラ",
    note: "公式サイトのトップにあります",
    streams: [{ label: "センターハウス前", videoId: "DqfAm-bWy7g" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "arai",
    url: "https://www.lottehotel.com/arai-resort/ja/snow/slopes-guide?focus=livecam",
    label: "ゲレンデ内4か所のライブカメラ",
    streams: [
      { label: "大毛無山山頂", videoId: "ZVyRpGjjjqc" },
      { label: "ビーフリー＆アンコール上部", videoId: "6ivJGHPaIm4" },
      { label: "膳棚ステーション周辺", videoId: "MmdN7hRxa08" },
      { label: "六本木ステーション周辺", videoId: "kQskivhwAwE" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "kashimayari",
    url: "https://www.kashimayari.net/snow/fields/",
    label: "ゲレンデのライブカメラ",
    streams: [{ label: "中央ゲレンデ", videoId: "4F0Y_9SO3-0" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "jigatake",
    url: "https://jiigatake.com/gelande/",
    label: "ゲレンデのライブカメラ（ゲレンデ情報のページ）",
    streams: [{ label: "ゲレンデ", channelId: "UCku4SwzWL8LLDFm4f8twlsQ" }],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "yunomaru",
    url: "https://yunomaru.co.jp/live-camera/",
    label: "ライブカメラ（第2ゲレンデなど）",
    streams: [
      { label: "第2ゲレンデ", videoId: "hCL4Q7c5cK4" },
      { label: "湯の丸高原（上田ケーブルビジョン）", videoId: "xmDBEMbt-jg" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "takamine",
    url: "https://asama2000.com/",
    label: "ライブカメラ（ダイビングコース・高峰高原）",
    note: "公式サイトのトップから案内されている配信",
    streams: [
      { label: "ダイビングコース", videoId: "7HQgSsTnkOE" },
      { label: "高峰高原（小諸市）", videoId: "XUoHFbS0-qc" },
    ],
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "shirakaba-kokusai",
    url: "https://whitebirch.co.jp/winter-season/live-camera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: STREAMS_CHECKED,
  },
  {
    resortId: "inawashiro",
    url: "https://www.inawashiro-ski.com/livecamera/",
    label: "ゲレンデのライブカメラ",
    checkedAt: STREAMS_CHECKED,
  },
  // ここから下は 2026-12-21 に公式サイトで確かめて追加した分
  {
    resortId: "shiga-yokoteyama",
    url: "https://yokoteyama2307.com/live_camera/",
    label: "横手山山頂エリアのライブカメラ",
    // 2026-12-23：公式ページの埋め込み（rFGTX7GovC0）が公式ページ上でも再生できない（YouTube のエラー150）ため、
    // ページ内の再生は外してリンクだけにしている。公式の埋め込みが直ったら streams を戻す
    checkedAt: "2026-12-23",
  },
  {
    resortId: "shiga-yakebitaiyama",
    url: "https://www.princehotels.co.jp/ski/shiga/livecamera/",
    label: "ゲレンデのライブカメラ（サウスコース）",
    checkedAt: "2026-12-21",
  },
  {
    resortId: "shiga-takamagahara",
    url: "https://shigakogen.co.jp/livecam/",
    label: "志賀高原 中央エリアのライブカメラ",
    note: "高天ヶ原マンモススキー場のカメラ（東館山山頂から）があります",
    checkedAt: "2026-12-21",
  },
  {
    resortId: "shiga-ichinose-family",
    url: "https://shigakogen.co.jp/livecam/",
    label: "志賀高原 中央エリアのライブカメラ",
    note: "一の瀬ファミリースキー場のカメラ（山の駅から西館山・東館山方面）があります",
    checkedAt: "2026-12-21",
  },
  {
    resortId: "naspa",
    url: "https://www.naspa.co.jp/ski/",
    label: "公式ライブカメラ（YouTube）",
    // 公式ページの「LIVE CAM」から案内されている配信
    streams: [{ label: "NASPAスキーガーデン", videoId: "GTyeQlFvWME" }],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "sanosaka",
    url: "https://sanosaka.jp/",
    label: "白馬さのさかのライブカメラ",
    // 公式トップに埋め込まれている配信（白馬村ライブチャンネル）
    streams: [{ label: "白馬さのさか", videoId: "XuxdWTzEn8s" }],
    checkedAt: "2026-12-21",
  },
  {
    resortId: "listel",
    url: "https://www.listel-inawashiro.jp/stay/camera.php",
    label: "ゲレンデ正面・猪苗代湖のライブカメラ",
    checkedAt: "2026-12-21",
  },
];
