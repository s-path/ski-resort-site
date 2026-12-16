import type { Resort } from "./resorts";

// 楽天トラベルの「エリアの宿一覧」へのアフィリエイトリンク（A8.net の楽天プログラム経由）。
// A8.net の「楽天任意ページリンク生成」で作ったリンクと同じ形を組み立てる。
// 値はリンクに含まれて公開されるもので、秘密の情報ではない。
// ※楽天の注意：リンク先URLには「?」以降のパラメータを付けない

const A8MAT = "2BH2X6+53Z1SI+2HOM+BW8O1";
const RAKUTEN_HGC =
  "http://hb.afl.rakuten.co.jp/hgc/0ea62065.34400275.0ea62066.204f04c0/a14020579447_2BH2X6_53Z1SI_2HOM_BW8O1";

/** A8.net が表示回数を数えるための 1px 画像 */
export const STAY_IMPRESSION_PIXEL = `https://www14.a8.net/0.gif?a8mat=${A8MAT}`;

export type StayArea = {
  /** 楽天トラベルのエリアページ（https://travel.rakuten.co.jp/yado/<県>/<エリア>.html） */
  url: string;
  /** 楽天トラベルでのエリア名 */
  label: string;
};

const A = (pref: string, area: string, label: string): StayArea => ({
  url: `https://travel.rakuten.co.jp/yado/${pref}/${area}.html`,
  label,
});

/** スキー場 → 楽天トラベルのエリア。地域（areaKey）で決め、地名で細かく分ける */
export function stayAreaFor(r: Resort): StayArea | undefined {
  const at = `${r.areaLabel} ${r.name}`;
  switch (r.areaKey) {
    case "minakami":
      // 「水上・尾瀬」は地域の名前なので、尾瀬側かどうかはスキー場の地名で見る
      return r.areaLabel === "尾瀬" || /片品|丸沼|岩鞍|戸倉|ほたか/.test(r.name)
        ? A("gunma", "oze", "尾瀬・丸沼")
        : A("gunma", "numata", "水上・猿ヶ京・沼田");
    case "kusatsu":
      return /草津|白根/.test(at)
        ? A("gunma", "kusatsu", "草津温泉・白根")
        : A("gunma", "manza", "万座・嬬恋・北軽井沢");
    case "nasu":
      if (/塩原/.test(at))
        return A("tochigi", "shiobara", "塩原・矢板・大田原");
      if (/日光|鬼怒川|川治|湯西川/.test(at))
        return A("tochigi", "nikko", "日光・中禅寺湖・奥日光");
      return A("tochigi", "nasu", "那須・板室・黒磯");
    case "yuzawa":
      return /六日町|魚沼|十日町|津南|八海山|奥只見/.test(at)
        ? A("niigata", "minami", "魚沼・十日町・六日町")
        : A("niigata", "yuzawa", "越後湯沢・苗場");
    case "myoko":
      return A("niigata", "joetsu", "上越・糸魚川・妙高");
    case "karuizawa":
    case "saku":
      return A("nagano", "karui", "軽井沢・佐久・小諸");
    case "sugadaira":
      return /湯の丸/.test(at)
        ? A("nagano", "ueda", "上田・別所・鹿教湯")
        : A("nagano", "sugadaira", "菅平・峰の原");
    case "yatsu":
      return /八ヶ岳|野辺山|富士見|原村|小海/.test(at)
        ? A("nagano", "yatsu", "八ヶ岳・野辺山・富士見")
        : A("nagano", "kirigamine", "蓼科・白樺湖・車山");
    case "hakuba":
      return /大町/.test(at)
        ? A("nagano", "hotaka", "安曇野・穂高・大町")
        : A("nagano", "hakuba", "白馬・八方尾根・栂池高原");
    case "shiga":
      return /野沢|木島平/.test(at)
        ? A("nagano", "nozawa", "野沢温泉・木島平")
        : A("nagano", "shiga", "志賀高原・湯田中");
    case "madarao":
      return /木島平/.test(at)
        ? A("nagano", "nozawa", "野沢温泉・木島平")
        : A("nagano", "madara", "斑尾・飯山・黒姫");
    case "togakushi":
      return /黒姫/.test(at)
        ? A("nagano", "madara", "斑尾・飯山・黒姫")
        : A("nagano", "nagano", "長野・戸隠・飯綱");
    case "kiyosato":
      return A("yamanashi", "kiyosato", "八ヶ岳・清里・小淵沢");
    case "fuji":
      return r.prefecture === "静岡"
        ? A("shizuoka", "numazu", "御殿場・沼津・三島")
        : A("yamanashi", "kawaguchiko", "河口湖・富士吉田");
    case "bandai":
      return /裏磐梯|グランデコ/.test(at)
        ? A("fukushima", "urabandai", "裏磐梯・磐梯高原")
        : A("fukushima", "bandai", "猪苗代・表磐梯");
    case "nakadori":
      return A("fukushima", "fukushima", "福島・二本松");
    case "minamiaizu":
      return A("fukushima", "minami", "南会津・只見・檜枝岐");
    case "okuaizu":
      return /喜多方/.test(at)
        ? A("fukushima", "aizu", "会津若松・喜多方")
        : A("fukushima", "minami", "南会津・只見・檜枝岐");
    default:
      return undefined;
  }
}

/** 楽天トラベルのページへのアフィリエイトリンク */
export function stayLink(area: StayArea): string {
  const u = encodeURIComponent(area.url);
  const inner = `${RAKUTEN_HGC}?pc=${u}&m=${u}`;
  return `https://rpx.a8.net/svt/ejp?a8mat=${A8MAT}&rakuten=y&a8ejpredirect=${encodeURIComponent(inner)}`;
}
