"""DAW紹介カード画像(images/daw_*_card.png)を作り直すためのスクリプト。

本文(courses/daw_software.js)の事実を直したときに、画像側の文言もそろえるために使う。
元の画像と同じ見た目(1600x900・ヒラギノ角ゴシック・左端に青緑の帯)で描く。

使い方: python3 scripts/make_daw_card.py   (app/ フォルダで実行)
"""
from PIL import Image, ImageDraw, ImageFont

BG = (252, 252, 251)
ACCENT = (14, 116, 144)
INK = (11, 11, 11)
MUTED = (137, 135, 130)
LINE = (225, 224, 219)


def font(weight, size):
    return ImageFont.truetype(f"/System/Library/Fonts/ヒラギノ角ゴシック W{weight}.ttc", size)


def draw_card(path, title, sub, lead, points):
    im = Image.new("RGB", (1600, 900), BG)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 14, 900], fill=ACCENT)
    d.rounded_rectangle([100, 65, 363, 117], radius=26, fill=ACCENT)
    d.text((231.5, 91), "DAWソフトウェア", font=font(6, 24), fill=(255, 255, 255), anchor="mm")
    d.text((100, 188), title, font=font(8, 72), fill=INK, anchor="lm")
    d.text((100, 288), sub, font=font(3, 26), fill=MUTED, anchor="lm")
    d.line([(100, 330), (1500, 330)], fill=LINE, width=2)
    d.text((100, 392), lead, font=font(7, 34), fill=INK, anchor="lm")
    d.text((100, 465), "代表製品 / 発明", font=font(3, 22), fill=MUTED, anchor="lm")
    for i, p in enumerate(points):
        y = 508 + i * 48
        d.ellipse([100, y - 3, 112, y + 9], fill=ACCENT)
        d.text((130, y), p, font=font(3, 26), fill=INK, anchor="lm")
    for text, f in [(title, font(8, 72)), (lead, font(7, 34)), (sub, font(3, 26))]:
        assert 100 + d.textlength(text, font=f) <= 1500, f"はみ出し: {text}"
    im.quantize(64).save(path, optimize=True)


# daw_software.js の本文に合わせた内容(2026-12-21 見直し)
CARDS = {
    "images/daw_presonus_card.png": (
        "PreSonus / Studio One", "1995年設立、2021年からFender傘下　アメリカ",
        "ハードウェア専業から自社DAWに進出した後発組。",
        ["ドラッグ&ドロップ中心の操作画面", "2009年にStudio Oneを発売", "2026年1月にFender Studio Proへ改名"]),
    "images/daw_motu_card.png": (
        "MOTU / Digital Performer", "1980年設立　アメリカ",
        "初代Macintosh時代から続くMIDIソフトの老舗。",
        ["Performer(1985年)が源流", "MIDI Time Piece(同期ハード)", "映像音楽・劇伴分野に強い"]),
    "images/daw_cakewalk_card.png": (
        "Cakewalk / Sonar", "1987年設立、2018年BandLab傘下　アメリカ→シンガポール",
        "開発終了から復活し、無料でも使えるDAWに。",
        ["Cakewalk by BandLabは2025年にサポート終了", "後継はCakewalk Sonar(Windows専用)", "無料でも使える(全機能は有料会員向け)"]),
    "images/daw_reason_card.png": (
        "Reason Studios", "1994年設立(旧Propellerhead)、2026年LANDRが買収発表　スウェーデン",
        "仮想ラックにケーブルを繋いで音を作る独自の世界観。",
        ["仮想ラックの画面", "2019年に他社DAW用プラグイン化", "Rack Extension(独自拡張規格)"]),
    # 以下は2026-12-22 見直し
    "images/daw_tracktion_card.png": (
        "Tracktion / Waveform", "2002年発売、2013年に開発者が権利を買い戻し　イギリス生まれ",
        "大手の手に渡った末、開発者本人が買い戻し復活。",
        ["旧名Tracktion→2017年Waveformに改名", "Windows/macOS/Linux対応", "開発フレームワークJUCEの生みの親"]),
    "images/daw_magix_card.png": (
        "Samplitude", "1992年発売(Amiga)、2025年にMAGIXからBoris FXへ　ドイツ",
        "Amiga用サンプルエディタから始まったドイツ育ちのDAW。",
        ["上位版Sequoia(放送・マスタリング向け)", "2025年8月にBoris FXが買収", "オーディオ編集の緻密さに定評"]),
    "images/daw_harrison_card.png": (
        "Harrison / Mixbus", "1975年創業(コンソール)、2009年にMixbus発売　アメリカ",
        "老舗コンソールメーカーがArdour土台に自社の音を移植。",
        ["本業は大型ミキシングコンソール", "オープンソースArdourがベース", "2023年にSSLが買収(Audiotonixグループ)"]),
    # 以下は2026-12-30 見直し
    "images/daw_apple_logic_card.png": (
        "Apple / Logic Pro", "Emagic創業1992年 / Apple買収2002年　ドイツ→アメリカ",
        "買収した独ソフトを飲み込み、Mac専用に育てた統合戦略。",
        ["Mac版は買い切りとサブスクから選べる", "iPad版はサブスクのみ", "GarageBandが無料入門版"]),
    # 以下は2027-01-01 見直し
    "images/daw_cockos_card.png": (
        "Cockos / Reaper", "2004年設立　アメリカ",
        "Winampの生みの親が作った激安高機能DAW。",
        ["割引ライセンス$60/商用$225", "60日評価版(性善説運用)", "独立系、大企業買収なし"]),
    "images/daw_ua_card.png": (
        "Universal Audio / LUNA", "1958年創業、1999年再興、LUNA登場2020年　アメリカ",
        "アナログ名機の質感をDAWに組み込んだ後発ソフト。",
        ["API/Studer/Ampexの質感を再現", "無料版は機材なしでも使える(Mac/Windows)", "ハード+DSP+DAWの三位一体戦略"]),
}

if __name__ == "__main__":
    for path, args in CARDS.items():
        draw_card(path, *args)
        print("wrote", path)
