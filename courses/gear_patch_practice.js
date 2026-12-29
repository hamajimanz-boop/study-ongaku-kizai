/* 実践問題編: デスク配線パズル(kind:"patch") — 全30単元
   「機材が欲しくなって調べる瞬間」を疑似体験する編。すべて実在の機材モデル名で構成し、
   様々な宅録〜プロスタジオのシナリオに対して、正しいケーブルを選び、機材の端子同士を
   ドラッグ&ドロップでつないで配線を完成させる。間違って挿したケーブルはクリックで
   剪定(削除)して組み直せる。
   通常コースと違い sections/quiz ではなく patch:{...} を持つ(app.js の renderPatch が描画)。 */
window.COURSES = window.COURSES || {};
window.COURSES["gear_patch_practice"] = {
  id: "gear_patch_practice",
  title: "デスク配線 実践編(配線パズル)",
  description:
    "「この機材が欲しい」と思って調べているときが、いちばん知識が身につく瞬間。実在の機材モデル名で組んだ様々な宅録〜プロスタジオのデスクを、必要なケーブルを選んでドラッグでつないでみよう。間違えたケーブルはクリックで剪定(削除)して、正しい配線に組み直せる。",
  color: "#c2410c",
  order: 10,
  active: true,
  kind: "patch",
  units: [
    {
      id: "solo_home_desk",
      order: 1,
      title: "宅録弾き語りデスクを配線する(Rode NT1 + Scarlett 2i2)",
      category: "配線問題",
      hook: "定番の組み合わせ、Rode NT1とFocusrite Scarlett 2i2。XLR・TRS・USB、正しい場所に正しいケーブルを挿せるか?",
      patch: {
        scenario:
          "あなたはコンデンサーマイク「Rode NT1」を1本買って、弾き語りの宅録を始めることにした。手元には「Rode NT1」「Focusrite Scarlett 2i2(オーディオインターフェース)」「MacBook Air」「Sony MDR-CD900ST(モニターヘッドホン)」の4つの機材がある。マイクの音をMacBook Airに録音しつつ、自分の声をヘッドホンでモニターできるように配線しよう。",
        equipment: [
          { id: "mic", label: "Rode NT1(コンデンサーマイク)", icon: "NT1", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "interface",
            label: "Focusrite Scarlett 2i2",
            icon: "2i2",
            ports: [
              { id: "in1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "hpout", label: "PHONES OUT", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "headphones", label: "Sony MDR-CD900ST", icon: "900ST", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "ts", "rca"],
        correctConnections: [
          { from: "mic.out", to: "interface.in1", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
          { from: "interface.hpout", to: "headphones.in", cable: "trs" },
        ],
        explain:
          "Rode NT1のようなコンデンサーマイクはファンタム電源(48V)を送る必要があり、ノイズにも強いXLR(バランス接続)で送るのが基本。Scarlett 2i2とMacBook Airの間は音声・設定をやり取りするのでUSB-C。Sony MDR-CD900STはプロも使う定番モニターヘッドホンで、6.3mm標準フォーン(TRS)接続。TS(アンバランス楽器ケーブル)やRCA(民生用ピンケーブル)はこの構成には登場しない — 見た目が似ていても用途が違うケーブルを見分けられるかがポイント。",
      },
    },
    {
      id: "monitor_speaker_desk",
      order: 2,
      title: "Yamaha HS5モニタースピーカーを追加配線する",
      category: "配線問題",
      hook: "「HS5を買ったのにスピーカーケーブルで繋いだら音が出ない」——実際によくある落とし穴を先に体験しておこう。",
      patch: {
        scenario:
          "先ほどのScarlett 2i2デスクに、左右1台ずつのYamaha HS5(パワード=アンプ内蔵のモニタースピーカー)を追加した。インターフェースにはモニター出力(L/R)が2系統ある。左右のHS5それぞれに、正しい種類のケーブルで接続しよう。",
        equipment: [
          {
            id: "interface",
            label: "Focusrite Scarlett 2i2",
            icon: "2i2",
            ports: [
              { id: "monL", label: "MONITOR OUT L", type: "trs", dir: "out" },
              { id: "monR", label: "MONITOR OUT R", type: "trs", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha HS5(L)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Yamaha HS5(R)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["trs", "speaker", "rca", "xlr"],
        correctConnections: [
          { from: "interface.monL", to: "spkL.in", cable: "trs" },
          { from: "interface.monR", to: "spkR.in", cable: "trs" },
        ],
        explain:
          "Yamaha HS5はパワードモニターでアンプを内蔵しているので、受け取るのは「ライン信号(小さい電圧の音声信号)」で、背面のTRS/XLR入力へ6.3mm TRSバランス接続で送るのが基本。よくある誤りは「スピーカーケーブル」を使ってしまうこと——あれは裸線やスピコン端子でパッシブスピーカー+外部アンプの大きな電力を送るためのケーブルで、HS5のようなパワードモニターのライン入力には使わない(そもそも端子形状が合わない)。買い物のときに『パワード(アクティブ)』と『パッシブ+外部アンプ』の違いを調べておくと、この間違いを防げる。",
      },
    },
    {
      id: "band_multitrack_desk",
      order: 3,
      title: "バンド一発録りデスクを配線する(SM58 / SM57 / P-Bass / Radial J48)",
      category: "配線問題",
      hook: "ボーカル(SM58)・ベース(Fender P-Bass)・ギターアンプ(SM57)を同時録音。Radial J48は何のために挟むのか、実際に配線しながら体感する。",
      patch: {
        scenario:
          "宅録スタジオで、ボーカル・ベース・ギターアンプの3パートを同時録音する。ボーカルは「Shure SM58」で直接、ギターアンプは「Shure SM57」を立てて録る。ベースは「Fender Precision Bass」のライン出力(TS)しかないので、「Radial J48」(アクティブDIボックス)を経由してインターフェースに送る必要がある。インターフェースは「Focusrite Scarlett 18i20」でXLR入力が3つ以上あり、MacBook AirにはUSBで接続する。",
        equipment: [
          { id: "vocalMic", label: "Shure SM58(ボーカル用)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "bass", label: "Fender Precision Bass", icon: "P-Bass", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "di",
            label: "Radial J48(アクティブDI)",
            icon: "J48",
            ports: [
              { id: "in", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "out", label: "XLR OUT (balanced)", type: "xlr", dir: "out" },
            ],
          },
          { id: "ampMic", label: "Shure SM57(アンプ用)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "interface",
            label: "Focusrite Scarlett 18i20",
            icon: "18i20",
            ports: [
              { id: "in1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
              { id: "in3", label: "MIC IN 3 (XLR)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "usb", "trs", "midi"],
        correctConnections: [
          { from: "vocalMic.out", to: "interface.in1", cable: "xlr" },
          { from: "bass.out", to: "di.in", cable: "ts" },
          { from: "di.out", to: "interface.in2", cable: "xlr" },
          { from: "ampMic.out", to: "interface.in3", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "Fender Precision Bassの出力は不平衡(アンバランス)のTS楽器ケーブルで、そのままインターフェースの遠い入力まで引くとノイズが乗りやすい。Radial J48のようなDIボックス(ダイレクトボックス)を挟むことで、信号をXLRのバランス接続に変換しつつ、インピーダンス(電気的な抵抗の性質)もマイク/ライン入力に合わせて調整できる。SM58(ボーカル向け)とSM57(楽器・アンプ向け)は指向特性やレンジ設計が違う兄弟モデルで、用途に応じて使い分けるのが定番。MIDIケーブルは今回のシナリオでは使わない(MIDIキーボードなどを接続する場合に登場する)。",
      },
    },
    {
      id: "hdx_hdio_basic",
      order: 4,
      title: "Pro Tools HDXシステムの基本配線(HD I/O + Neve 1073 + NS-10M)",
      category: "配線問題(プロ環境)",
      hook: "HDXカードとHD I/Oは、USBではなくDigiLinkという専用デジタルケーブルでつながる。プロの入り口となる基本配線を体験しよう。",
      patch: {
        scenario:
          "プロのレコーディングスタジオで、Pro Tools HDXシステムを組む。Mac Pro内蔵のHDX PCIeカードと、8ch入出力を持つ「Avid HD I/O 8x8x8」を、専用のDigiLinkケーブルで接続する。さらにHD I/Oのアナログ入力に「Neve 1073」マイクプリアンプからのライン出力を、モニター出力(L/R)に「Yamaha NS-10M」スタジオモニター2台を接続しよう。",
        equipment: [
          { id: "mac", label: "Mac Pro(HDXカード内蔵)", icon: "MacPro", ports: [{ id: "digilink", label: "DigiLink OUT", type: "digilink", dir: "out" }] },
          {
            id: "hdio",
            label: "Avid HD I/O 8x8x8",
            icon: "HD I/O",
            ports: [
              { id: "digilinkIn", label: "DigiLink IN", type: "digilink", dir: "in" },
              { id: "ain1", label: "ANALOG IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "monL", label: "MONITOR OUT L", type: "xlr", dir: "out" },
              { id: "monR", label: "MONITOR OUT R", type: "xlr", dir: "out" },
            ],
          },
          { id: "preamp", label: "Neve 1073(マイクプリアンプ)", icon: "1073", ports: [{ id: "out", label: "LINE OUT (XLR)", type: "xlr", dir: "out" }] },
          { id: "monSpkL", label: "Yamaha NS-10M(L)", icon: "NS10M", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "monSpkR", label: "Yamaha NS-10M(R)", icon: "NS10M", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["digilink", "xlr", "usb", "trs"],
        correctConnections: [
          { from: "mac.digilink", to: "hdio.digilinkIn", cable: "digilink" },
          { from: "preamp.out", to: "hdio.ain1", cable: "xlr" },
          { from: "hdio.monL", to: "monSpkL.in", cable: "xlr" },
          { from: "hdio.monR", to: "monSpkR.in", cable: "xlr" },
        ],
        explain:
          "HDXシステムでは、Mac側のHDXカードとインターフェース(HD I/O・HD OMNI・HD MADI等)の間は、USBオーディオインターフェースのようなUSBケーブルではなく「DigiLink」という専用の高速デジタルケーブルでつながる。これは民生用のインターフェースとプロ機材の大きな違いの1つ。Neve 1073はトランス回路による音の色付けで有名な定番マイクプリで、そこからHD I/Oへはライン信号をXLRバランスで送る。Yamaha NS-10Mは「スタジオの基準」として世界中で使われ続けてきたラフモニターの代名詞的存在。",
      },
    },
    {
      id: "hd_omni_cue_aux",
      order: 5,
      title: "HD OMNIのAUX OUT(キューミックス)を配線する",
      category: "配線問題(プロ環境)",
      hook: "メインのモニターとは別に、ボーカリストにだけ違うバランスのヘッドホンミックスを送りたい——そんな時に使うのがAUX(キュー)出力。",
      patch: {
        scenario:
          "ボーカル録音セッション。エンジニアは「Avid HD OMNI」のMAIN OUTでコントロールルームの「Genelec 8040」モニタースピーカーを鳴らしつつ、ボーカルブースの「Behringer HA400」ヘッドホンアンプには、AUX OUT(キュー出力。メインとは別の独立したバランスを送れる補助出力)を使って伴奏多めの別バランスのミックスを送りたい。HA400の出力を「Sony MDR-CD900ST」につなぐところまで配線しよう。",
        equipment: [
          {
            id: "omni",
            label: "Avid HD OMNI",
            icon: "OMNI",
            ports: [
              { id: "mainL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "auxL", label: "AUX OUT L (TRS)", type: "trs", dir: "out" },
              { id: "auxR", label: "AUX OUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "monL", label: "Genelec 8040(L)", icon: "8040", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "monR", label: "Genelec 8040(R)", icon: "8040", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          {
            id: "hpAmp",
            label: "Behringer HA400(ヘッドホンアンプ)",
            icon: "HA400",
            ports: [
              { id: "inL", label: "IN L (TRS)", type: "trs", dir: "in" },
              { id: "inR", label: "IN R (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "PHONES OUT", type: "trs", dir: "out" },
            ],
          },
          { id: "vocalHp", label: "Sony MDR-CD900ST(ボーカリスト用)", icon: "900ST", ports: [{ id: "in", label: "IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "rca"],
        correctConnections: [
          { from: "omni.mainL", to: "monL.in", cable: "xlr" },
          { from: "omni.mainR", to: "monR.in", cable: "xlr" },
          { from: "omni.auxL", to: "hpAmp.inL", cable: "trs" },
          { from: "omni.auxR", to: "hpAmp.inR", cable: "trs" },
          { from: "hpAmp.out", to: "vocalHp.in", cable: "trs" },
        ],
        explain:
          "HD OMNIのようなプロのインターフェースには「メインの出力(モニター)」と「キュー/AUXの出力(演奏者向けのヘッドホンミックス)」が独立して用意されていることが多い。この2系統を分けられることで、エンジニアがGenelec 8040で聴いているバランスと、演奏者が聴きたいバランス(自分の声を大きめ、クリックを大きめ等)を別々に作れる。Behringer HA400は複数のヘッドホンへ別々の音量で配れる定番の廉価ヘッドホンアンプ。買い物のときに『メインアウトだけの機種か、キュー/AUX出力を独立して持つ機種か』を確認しておくと、録音の現場で困らずに済む。",
      },
    },
    {
      id: "patchbay_outboard_insert",
      order: 6,
      title: "パッチベイでUrei 1176LNをインサートする",
      category: "配線問題(プロ環境)",
      hook: "『チャンネルのインサートポイントに伝説のコンプ、1176を挿す』——実機のパッチベイでは、センドとリターン、2本のケーブルで配線する。",
      patch: {
        scenario:
          "コンソール(またはチャンネルストリップ)のチャンネル1に、外部のハードウェアコンプレッサー「Urei 1176LN」をインサートしたい。パッチベイのCH1 INSERT SEND(このチャンネルの信号がパッチベイに出てくる場所)から、1176LNのINPUTへケーブルを送り、1176LNのOUTPUTから、パッチベイのCH1 INSERT RETURN(コンプ処理後の信号をチャンネルに戻す場所)へケーブルを戻そう。",
        equipment: [
          {
            id: "patchbay",
            label: "Neutrik NPPA(TT/バンタムパッチベイ)",
            icon: "PB",
            ports: [
              { id: "send1", label: "CH1 INSERT SEND", type: "trs", dir: "out" },
              { id: "return1", label: "CH1 INSERT RETURN", type: "trs", dir: "in" },
            ],
          },
          {
            id: "comp",
            label: "Urei 1176LN(FETコンプレッサー)",
            icon: "1176",
            ports: [
              { id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "OUTPUT (TRS)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["trs", "xlr", "ts"],
        correctConnections: [
          { from: "patchbay.send1", to: "comp.in", cable: "trs" },
          { from: "comp.out", to: "patchbay.return1", cable: "trs" },
        ],
        explain:
          "インサートポイントとは「あるチャンネルの信号を一度外に取り出し(SEND)、外部機器で処理してから、また同じチャンネルに戻す(RETURN)」ための出入り口。パッチベイ上ではこの2つが別々の端子として並んでいるため、SEND→機材のIN、機材のOUT→RETURN、と2本のケーブルで結ぶ。実機の1176LNはモデル・年代によりXLR I/Oのものもあり、その場合はTRS-XLR変換ケーブルが必要になる——『自分の機材同士の端子が合うか』を事前に調べる習慣が、現場での配線ミスを防ぐ。",
      },
    },
    {
      id: "madi_wordclock_sync",
      order: 7,
      title: "MADI伝送とワードクロック同期(Midas DL32 + Antelope Big Ben)",
      category: "配線問題(プロ環境)",
      hook: "32ch超のライブ収録を1本のケーブルで送るMADI。ただしデジタル機材を複数つなぐ時は「基準となる時計」も必要になる。",
      patch: {
        scenario:
          "ライブハウスでの多ch収録。ステージ上のマイクを集約する「Midas DL32」(デジタルステージボックス)から、MADI(同軸)ケーブル1本で「Avid HD MADI」インターフェースまで音声をまとめて伝送する。さらに、マスタークロックジェネレーター「Antelope Audio Big Ben」からHD MADIへワードクロックを送り、全体の基準クロックを合わせよう(ステージボックス側はMADI信号にクロック情報が含まれているため、別途ワードクロックケーブルは不要)。",
        equipment: [
          { id: "stagebox", label: "Midas DL32(デジタルステージボックス)", icon: "DL32", ports: [{ id: "madiOut", label: "MADI OUT (同軸)", type: "madi", dir: "out" }] },
          {
            id: "hdmadi",
            label: "Avid HD MADI",
            icon: "HDMADI",
            ports: [
              { id: "madiIn", label: "MADI IN (同軸)", type: "madi", dir: "in" },
              { id: "wcIn", label: "WORD CLOCK IN (BNC)", type: "wordclock", dir: "in" },
            ],
          },
          { id: "clockGen", label: "Antelope Audio Big Ben(マスタークロック)", icon: "BigBen", ports: [{ id: "wcOut", label: "WORD CLOCK OUT (BNC)", type: "wordclock", dir: "out" }] },
        ],
        cablePalette: ["madi", "wordclock", "aes", "ethernet", "xlr"],
        correctConnections: [
          { from: "stagebox.madiOut", to: "hdmadi.madiIn", cable: "madi" },
          { from: "clockGen.wcOut", to: "hdmadi.wcIn", cable: "wordclock" },
        ],
        explain:
          "MADIは1本の同軸(または光)ケーブルで64ch分の音声をまとめて伝送できる規格で、アナログマルチケーブルの代わりにライブ収録や大規模スタジオで使われる。Midas DL32はライブ音響の現場で広く使われるデジタルステージボックスの代表格。デジタル機材同士は、サンプル単位でタイミングを揃える『ワードクロック』を必ずどれか1台を基準(マスター)にして共有する必要があり、Antelope Audio Big Benはその代表的なマスタークロックジェネレーター。これを忘れると『時々プチっとノイズが入る』典型的な不具合の原因になる。今回はMADI自体にクロック情報が乗っているため、ステージボックス側への個別のワードクロック配線は不要という点も実務上のポイント。",
      },
    },
    {
      id: "monitor_controller_multi",
      order: 8,
      title: "Crane Song Avocet IIで複数スピーカーを切り替える",
      category: "配線問題(プロ環境)",
      hook: "『ラージ/ニアフィールド/サブウーファー』を切り替えながら作業する——プロのコントロールルームの標準装備を配線する。",
      patch: {
        scenario:
          "ミックスルームに、「ATC SCM100ASL Pro」(ラージモニター)1組・「Yamaha NS-10M」(ニアフィールド)1組・「Genelec 7060B」(サブウーファー)1台がある。「RME Fireface UFX+」から出た1系統の出力を「Crane Song Avocet II」(モニターコントローラー)で受け、そこから3つの出力先(ラージ/ニアフィールド/サブウーファー)へ振り分けられるように配線しよう。",
        equipment: [
          {
            id: "interface",
            label: "RME Fireface UFX+",
            icon: "UFX+",
            ports: [
              { id: "outL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "monctrl",
            label: "Crane Song Avocet II",
            icon: "Avocet",
            ports: [
              { id: "inL", label: "IN L (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "IN R (XLR)", type: "xlr", dir: "in" },
              { id: "largeL", label: "SPEAKER A OUT L", type: "xlr", dir: "out" },
              { id: "largeR", label: "SPEAKER A OUT R", type: "xlr", dir: "out" },
              { id: "nearL", label: "SPEAKER B OUT L", type: "xlr", dir: "out" },
              { id: "nearR", label: "SPEAKER B OUT R", type: "xlr", dir: "out" },
              { id: "subOut", label: "SUB OUT", type: "xlr", dir: "out" },
            ],
          },
          { id: "largeSpkL", label: "ATC SCM100ASL Pro(L)", icon: "SCM100", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "largeSpkR", label: "ATC SCM100ASL Pro(R)", icon: "SCM100", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "nearSpkL", label: "Yamaha NS-10M(L)", icon: "NS10M", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "nearSpkR", label: "Yamaha NS-10M(R)", icon: "NS10M", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "sub", label: "Genelec 7060B(サブウーファー)", icon: "7060B", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "speaker", "rca"],
        correctConnections: [
          { from: "interface.outL", to: "monctrl.inL", cable: "xlr" },
          { from: "interface.outR", to: "monctrl.inR", cable: "xlr" },
          { from: "monctrl.largeL", to: "largeSpkL.in", cable: "xlr" },
          { from: "monctrl.largeR", to: "largeSpkR.in", cable: "xlr" },
          { from: "monctrl.nearL", to: "nearSpkL.in", cable: "xlr" },
          { from: "monctrl.nearR", to: "nearSpkR.in", cable: "xlr" },
          { from: "monctrl.subOut", to: "sub.in", cable: "xlr" },
        ],
        explain:
          "Crane Song Avocet IIのようなモニターコントローラーは、1系統の音声を受けて、複数組のスピーカーへのルーティングとボリュームを一元管理するための機材。『ATC SCM100ASL Proで低音の量感を確認 → Yamaha NS-10Mで一般的なリスニング環境に近い聴こえ方を確認 → Genelec 7060Bで超低域を確認』という切り替えは、プロのミックス作業では日常的に行われる。買う前に『何組のスピーカーを切り替えられるか』『サブウーファー出力(ベースマネジメント)があるか』を調べておくと、後から機材が足りなくなる事態を防げる。",
      },
    },
    {
      id: "console_direct_outs",
      order: 9,
      title: "SSL 4000 G+のダイレクトアウトから個別録音する(Neumann U 87 Ai)",
      category: "配線問題(プロ環境)",
      hook: "コンソールのフェーダーを動かしても録音レベルは変わらない——ダイレクトアウトという『そのチャンネル単体だけを取り出す出口』を配線する。",
      patch: {
        scenario:
          "「SSL 4000 G+」コンソールでのレコーディングセッション。「Neumann U 87 Ai」をチャンネル1のマイク入力に立て、そのチャンネルのDIRECT OUT(フェーダーやバスの影響を受けず、そのチャンネル単体の信号だけを取り出せる出力)から、Pro Tools側の「Avid HD I/O」のアナログ入力へ送り、個別トラックとして録音できるようにしよう。",
        equipment: [
          { id: "mic", label: "Neumann U 87 Ai", icon: "U87", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "console",
            label: "SSL 4000 G+ コンソール",
            icon: "SSL4K",
            ports: [
              { id: "micIn1", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "dout1", label: "CH1 DIRECT OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "hdio", label: "Avid HD I/O", icon: "HD I/O", ports: [{ id: "ain1", label: "ANALOG IN 1 (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "digilink"],
        correctConnections: [
          { from: "mic.out", to: "console.micIn1", cable: "xlr" },
          { from: "console.dout1", to: "hdio.ain1", cable: "xlr" },
        ],
        explain:
          "コンソールの『メインバスOUT』は複数チャンネルをミックスした後の音が出るため、個別トラックとして録音するには向かない。ダイレクトアウトは、フェーダーより手前(またはフェーダー通過後・機種によって設計が違う)でそのチャンネルの信号だけを単独で取り出せる出口で、マルチトラックレコーディングでは各チャンネルのダイレクトアウトをそれぞれ別のインターフェース入力へ送るのが基本形になる。Neumann U 87 Aiは今なお現役の定番大型ダイアフラム・コンデンサーマイクで、SSL 4000 G+は数多くの名盤をミックスしてきた伝説的コンソール。",
      },
    },
    {
      id: "midi_keyboard_module",
      order: 10,
      title: "MIDIキーボードと外部音源モジュールを配線する(Roland A-88MKII + INTEGRA-7)",
      category: "配線問題",
      hook: "MIDIケーブルには音は流れない——鍵盤の演奏データと、実際の音を運ぶオーディオケーブル、2種類の配線をきちんと使い分けよう。",
      patch: {
        scenario:
          "あなたは音源を内蔵しない「Roland A-88MKII」(MIDIマスターキーボード)を弾いて、ラック型の音源モジュール「Roland INTEGRA-7」を鳴らしたい。A-88MKIIのMIDI OUTから、INTEGRA-7のMIDI INへ演奏データを送り、INTEGRA-7が実際に生成した音(ステレオL/R出力)を、オーディオインターフェース「Steinberg UR44」のライン入力へ送って、MacBook Airに録音できるように配線しよう。",
        equipment: [
          { id: "keyboard", label: "Roland A-88MKII(MIDIマスターキーボード)", icon: "A-88", ports: [{ id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" }] },
          {
            id: "module",
            label: "Roland INTEGRA-7(音源モジュール)",
            icon: "INTGR7",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Steinberg UR44",
            icon: "UR44",
            ports: [
              { id: "lineInL", label: "LINE IN 3 L (TRS)", type: "trs", dir: "in" },
              { id: "lineInR", label: "LINE IN 4 R (TRS)", type: "trs", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["midi", "trs", "usb", "xlr", "ts"],
        correctConnections: [
          { from: "keyboard.midiOut", to: "module.midiIn", cable: "midi" },
          { from: "module.outL", to: "interface.lineInL", cable: "trs" },
          { from: "module.outR", to: "interface.lineInR", cable: "trs" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "MIDIケーブルが運ぶのは『どの鍵盤を、どのくらいの強さで、いつ弾いたか』という演奏データ(MIDIメッセージ)であり、音そのものではない。A-88MKIIのように音源を持たない(内蔵音色がない)マスターキーボードは、MIDI OUTから音源モジュールやソフトシンセにMIDI信号を送って初めて音が鳴る仕組み。INTEGRA-7が実際に生成した音(オーディオ信号)は、MIDIケーブルとはまったく別に、通常のオーディオケーブル(ここではTRSのライン出力)でインターフェースへ送る必要がある。『MIDIケーブルを繋いだのに音が出ない』という宅録初心者によくある勘違いは、この『データ』と『音』の違いを混同していることが多い。",
      },
    },
    {
      id: "live_pa_basic",
      order: 11,
      title: "ライブPAの基本配線(ミキサー→パワーアンプ→パッシブスピーカー)",
      category: "配線問題",
      hook: "パワードスピーカーなら1本で済むところを、ライブハウスの標準構成では『ミキサー→パワーアンプ→スピーカー』と2段階に分けて送る。その理由を配線しながら理解しよう。",
      patch: {
        scenario:
          "小さなライブハウスのPAシステムを配線する。アナログミキサー「Yamaha MG12XU」のMAIN OUT(L/R)から、パワーアンプ「Crown XLS 2502」の入力へ送り、アンプで増幅した信号を、アンプ内蔵ではないパッシブスピーカー「JBL JRX225」(左右2台)へ送ろう。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "mainL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "amp",
            label: "Crown XLS 2502(パワーアンプ)",
            icon: "XLS2502",
            ports: [
              { id: "inL", label: "INPUT L (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "INPUT R (XLR)", type: "xlr", dir: "in" },
              { id: "outL", label: "OUTPUT L (Speakon)", type: "speaker", dir: "out" },
              { id: "outR", label: "OUTPUT R (Speakon)", type: "speaker", dir: "out" },
            ],
          },
          { id: "spkL", label: "JBL JRX225(パッシブ, L)", icon: "JRX225", ports: [{ id: "in", label: "IN (Speakon)", type: "speaker", dir: "in" }] },
          { id: "spkR", label: "JBL JRX225(パッシブ, R)", icon: "JRX225", ports: [{ id: "in", label: "IN (Speakon)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["xlr", "speaker", "trs", "ts"],
        correctConnections: [
          { from: "mixer.mainL", to: "amp.inL", cable: "xlr" },
          { from: "mixer.mainR", to: "amp.inR", cable: "xlr" },
          { from: "amp.outL", to: "spkL.in", cable: "speaker" },
          { from: "amp.outR", to: "spkR.in", cable: "speaker" },
        ],
        explain:
          "JBL JRX225のようなパッシブスピーカーはアンプを内蔵していないため、単体では鳴らない。ミキサーのMAIN OUTから出るのは『ライン信号』という小さな電力の音声信号で、そのままではスピーカーを駆動できず、必ずパワーアンプで大きな電力に増幅する必要がある。ミキサー→アンプの区間はXLRのライン信号、アンプ→スピーカーの区間はSpeakon等のスピーカーケーブルで大きな電力を送る、という2種類のケーブルの役割の違いがポイント。Yamaha HS5のようなパワードモニター(アンプ内蔵)は、このアンプの役割をスピーカー自身が内蔵しているため配線がシンプルになる、という対比で覚えておくと理解しやすい。",
      },
    },
    {
      id: "podcast_multi_speaker",
      order: 12,
      title: "2人収録のポッドキャスト配線(RODECaster Pro II + Shure SM7B)",
      category: "配線問題",
      hook: "話者が増えるほど、マイクだけでなくヘッドホンの本数も増える——複数人収録の基本形を配線しよう。",
      patch: {
        scenario:
          "2人の話者でポッドキャストを収録する。オールインワンの音声ミキサー「RODECaster Pro II」に、話者それぞれのダイナミックマイク「Shure SM7B」を接続し、それぞれが自分の声をモニターできるようヘッドホンも1つずつ接続する。RODECaster Pro IIからはUSBでノートPCに繋ぎ、録画・配信ソフトへ音声を送ろう。",
        equipment: [
          { id: "mic1", label: "Shure SM7B(話者A)", icon: "SM7B", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic2", label: "Shure SM7B(話者B)", icon: "SM7B", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "caster",
            label: "RODECaster Pro II",
            icon: "RCP2",
            ports: [
              { id: "in1", label: "COMBO INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "COMBO INPUT 2 (XLR)", type: "xlr", dir: "in" },
              { id: "hp1", label: "HEADPHONE OUT 1 (TRS)", type: "trs", dir: "out" },
              { id: "hp2", label: "HEADPHONE OUT 2 (TRS)", type: "trs", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "hp1", label: "モニターヘッドホン(話者A)", icon: "HP", ports: [{ id: "in", label: "IN (TRS)", type: "trs", dir: "in" }] },
          { id: "hp2", label: "モニターヘッドホン(話者B)", icon: "HP", ports: [{ id: "in", label: "IN (TRS)", type: "trs", dir: "in" }] },
          { id: "pc", label: "ノートPC", icon: "PC", ports: [{ id: "usbin", label: "USB", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "ts", "rca"],
        correctConnections: [
          { from: "mic1.out", to: "caster.in1", cable: "xlr" },
          { from: "mic2.out", to: "caster.in2", cable: "xlr" },
          { from: "caster.hp1", to: "hp1.in", cable: "trs" },
          { from: "caster.hp2", to: "hp2.in", cable: "trs" },
          { from: "caster.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "Shure SM7Bはダイナミックマイクの中でも出力レベルが低く、大きめのゲインを持つマイクプリと相性が良いため、RODECaster Pro IIのような配信用ミキサーによく組み合わされる。複数の話者が同時に収録する場合、それぞれに独立したマイク入力とヘッドホン出力を用意するのが基本形で、これにより各話者は自分のタイミングや声量に合わせて自分専用のモニターバランスを聴きながら話せる。全員分の音はRODECaster Pro IIの内部で1つのステレオ(または複数トラック)にまとめられ、USB1本でPCの配信・録画ソフトへ送られる。",
      },
    },
    {
      id: "reverb_aux_send_return",
      order: 13,
      title: "外部リバーブユニットをAUX SEND/RETURNで配線する(TC Electronic M300)",
      category: "配線問題(プロ環境)",
      hook: "以前の単元で扱った『インサート』と同じくコンプを外部に挟む配線だったが、今度は『センド/リターン』——ドライ音を残したまま、エフェクト音だけを混ぜる配線を体験しよう。",
      patch: {
        scenario:
          "ミキサー「Yamaha MG12XU」に外部のリバーブユニット「TC Electronic M300」を追加する。MG12XUのAUX SEND 1(各chから任意の量だけ分けてもらえる、モノラル1系統の送り出しバス)から、M300のIN 1へ送り、M300が生成したステレオのリバーブ音を、MG12XUのSTEREO IN(L/R、リターン用の入力)へ戻そう。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "auxSend", label: "AUX SEND 1 (TS, モノ)", type: "ts", dir: "out" },
              { id: "retL", label: "STEREO IN 3/4 L (TRS)", type: "trs", dir: "in" },
              { id: "retR", label: "STEREO IN 3/4 R (TRS)", type: "trs", dir: "in" },
            ],
          },
          {
            id: "reverb",
            label: "TC Electronic M300(リバーブユニット)",
            icon: "M300",
            ports: [
              { id: "inL", label: "IN 1 (TRS, モノで受ける)", type: "ts", dir: "in" },
              { id: "outL", label: "OUT 1 L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUT 2 R (TRS)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker"],
        correctConnections: [
          { from: "mixer.auxSend", to: "reverb.inL", cable: "ts" },
          { from: "reverb.outL", to: "mixer.retL", cable: "trs" },
          { from: "reverb.outR", to: "mixer.retR", cable: "trs" },
        ],
        explain:
          "AUX SENDバスは通常モノラル1系統(各チャンネルからのセンド量を1つに集約したバス)なので、M300のようにステレオ入力を持つ機種でも、実務上はIN 1(L)だけにモノラルで送るのが一般的——M300はそのモノラル入力から左右に広がるステレオのリバーブ音を作り出す。戻りはOUT 1/OUT 2からのステレオ信号を、ミキサーのSTEREO IN(リターン)のL/R両方へ接続する。以前の単元で扱ったインサート(1chの信号を直列に外部機器へ通す配線)との違いは、こちらは『元のドライな音はそのまま残しつつ、センドで分けた分だけをエフェクト処理して並列(パラレル)に足す』という使い方である点。ボーカルやスネアなど、複数のチャンネルから同じリバーブへセンドを送って、1台のユニットを全体で共有できるのもAUX SEND/RETURN方式の利点。",
      },
    },
    {
      id: "drum_multimic_adat",
      order: 14,
      title: "ドラム収録の複数マイキングとADAT拡張配線",
      category: "配線問題(プロ環境)",
      hook: "マイク4本なのに、インターフェースのマイク入力が足りない——そんな時は外部マイクプリを『ADAT』1本でまとめて増設する。",
      patch: {
        scenario:
          "ドラムを4本のマイクで収録する。キック(バスドラム)に「Shure Beta 52A」、スネアに「Shure SM57」、オーバーヘッド左右に「AKG C414」を2本立てる。オーディオインターフェース「Focusrite Scarlett 18i20」の内蔵マイク入力だけでは他の楽器の分の余裕がなくなるため、外部マイクプリ「Behringer ADA8200」の4つのXLR入力に全マイクを立て、ADA8200のADAT OUT(光デジタル、8ch分をまとめて伝送できる)から、18i20背面のADAT INへ送って4ch分を一気に受け取ろう。",
        equipment: [
          { id: "kickMic", label: "Shure Beta 52A(キック用)", icon: "Beta52A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "snareMic", label: "Shure SM57(スネア用)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ohL", label: "AKG C414(オーバーヘッドL)", icon: "C414", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ohR", label: "AKG C414(オーバーヘッドR)", icon: "C414", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "preamp8200",
            label: "Behringer ADA8200(外部マイクプリ)",
            icon: "ADA8200",
            ports: [
              { id: "in1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
              { id: "in3", label: "MIC IN 3 (XLR)", type: "xlr", dir: "in" },
              { id: "in4", label: "MIC IN 4 (XLR)", type: "xlr", dir: "in" },
              { id: "adatOut", label: "ADAT OUT(光)", type: "optical", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 18i20",
            icon: "18i20",
            ports: [
              { id: "adatIn", label: "OPTICAL IN(ADAT)", type: "optical", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "optical", "usb", "trs", "midi"],
        correctConnections: [
          { from: "kickMic.out", to: "preamp8200.in1", cable: "xlr" },
          { from: "snareMic.out", to: "preamp8200.in2", cable: "xlr" },
          { from: "ohL.out", to: "preamp8200.in3", cable: "xlr" },
          { from: "ohR.out", to: "preamp8200.in4", cable: "xlr" },
          { from: "preamp8200.adatOut", to: "interface.adatIn", cable: "optical" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "キック・スネアには近接効果に強く音圧にも耐えるダイナミックマイク(Beta 52A、SM57)、オーバーヘッドには周波数レンジが広く繊細な音を拾えるコンデンサーマイク(C414)を使うのがドラム収録の定番の組み合わせ。ADA8200のような外部マイクプリは、マイク入力が足りないインターフェースの『増設用マイクプリ』として使え、集めた複数chの音を『ADAT(ライトパイプ)』という光デジタル伝送規格1本にまとめて送れる——ADATは見た目もコネクタも家庭用のS/PDIF光(TOSLINK)ケーブルと同じだが、最大8ch分をまとめて送れる点が異なる。Scarlett 18i20のように背面にADAT INを備えたインターフェースなら、この1本のケーブルで一気にチャンネル数を拡張できる。",
      },
    },
    {
      id: "aes_spdif_digital_transfer",
      order: 15,
      title: "マスタリングルームのAES/EBUとS/PDIFを配線する(Prism Sound ADA-8XR)",
      category: "配線問題(プロ環境)",
      hook: "同じ『デジタル伝送』でも、プロ機材同士のAES/EBUと、コンシューマー機器のS/PDIF(同軸)ではコネクタも扱いも違う。マスタリングルームで両方を配線してみよう。",
      patch: {
        scenario:
          "マスタリングルームで、高精度なAD/DAコンバーター「Prism Sound ADA-8XR」を中心に配線する。ADA-8XRのAES/EBU OUTから、Pro Tools HDXシステムの「Avid HD I/O」のAES/EBU INへ、プロ機材同士の標準的なデジタル伝送を行う。さらに、リファレンス用のCDプレーヤー「TASCAM CD-200BT」のS/PDIF OUT(同軸)を、ADA-8XRのS/PDIF INへ繋いで、比較用の音源として読み込めるようにしよう。",
        equipment: [
          {
            id: "converter",
            label: "Prism Sound ADA-8XR(AD/DAコンバーター)",
            icon: "ADA8XR",
            ports: [
              { id: "aesOut", label: "AES/EBU OUT (XLR)", type: "aes", dir: "out" },
              { id: "spdifIn", label: "S/PDIF IN (同軸/RCA)", type: "rca", dir: "in" },
            ],
          },
          { id: "hdio", label: "Avid HD I/O", icon: "HD I/O", ports: [{ id: "aesIn", label: "AES/EBU IN (XLR)", type: "aes", dir: "in" }] },
          { id: "cdPlayer", label: "TASCAM CD-200BT(リファレンスCDプレーヤー)", icon: "CD200BT", ports: [{ id: "spdifOut", label: "S/PDIF OUT (同軸/RCA)", type: "rca", dir: "out" }] },
        ],
        cablePalette: ["aes", "rca", "optical", "xlr", "digilink"],
        correctConnections: [
          { from: "converter.aesOut", to: "hdio.aesIn", cable: "aes" },
          { from: "cdPlayer.spdifOut", to: "converter.spdifIn", cable: "rca" },
        ],
        explain:
          "AES/EBU(AES3とも呼ばれる)は主にプロ機材同士で使われるデジタル伝送規格で、見た目はマイク用のXLRケーブルと同じ3ピンXLRコネクタを使い、1本でステレオ2ch分のデジタル音声を送れる(ただし本来はマイクケーブルと特性インピーダンスが異なる専用ケーブルを使うのが望ましいとされる)。一方S/PDIFはコンシューマー機器で広く普及したデジタル伝送規格で、同軸(見た目はRCAピンケーブルと同じ)または光(TOSLINK)のいずれかで2ch分を伝送する。今回のように、業務用のAES/EBUで基幹の伝送を組みつつ、S/PDIFで手軽にリファレンス音源を読み込む、という組み合わせはマスタリングルームでよくある構成。同じ『デジタル』でもコネクタと電気的な規格が違うため、変換が必要になる場面があることを覚えておこう。",
      },
    },
    {
      id: "guitar_hiz_input",
      order: 16,
      title: "エレキギターを正しい入力(Hi-Z)へ配線する(Fender Stratocaster + Apollo x6)",
      category: "配線問題",
      hook: "ギターとシンセ、どちらもTS/TRSケーブルで挿せてしまうから厄介——でも挿すべき入力は別。インピーダンスの違いを配線で体感しよう。",
      patch: {
        scenario:
          "宅録で「Fender Stratocaster(エレキギター)」と「Roland Gaia 2(シンセサイザー)」を同時に録音したい。オーディオインターフェース「Universal Audio Apollo x6」には、フロントパネルの「Hi-Z(インストゥルメント)入力」と、リアパネルの通常の「ライン入力」がある。ギターはHi-Z入力へ、シンセのステレオ出力(L/R)はライン入力へ、それぞれ正しい場所に配線しよう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "synth",
            label: "Roland Gaia 2(シンセサイザー)",
            icon: "Gaia2",
            ports: [
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Universal Audio Apollo x6",
            icon: "ApolloX6",
            ports: [
              { id: "hiZ1", label: "フロント Hi-Z INPUT 1 (TS)", type: "ts", dir: "in" },
              { id: "lineIn3", label: "リア LINE IN 3 (TRS)", type: "trs", dir: "in" },
              { id: "lineIn4", label: "リア LINE IN 4 (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb"],
        correctConnections: [
          { from: "guitar.out", to: "interface.hiZ1", cable: "ts" },
          { from: "synth.outL", to: "interface.lineIn3", cable: "trs" },
          { from: "synth.outR", to: "interface.lineIn4", cable: "trs" },
        ],
        explain:
          "エレキギターのようなパッシブピックアップの楽器は『ハイインピーダンス(高い電気抵抗の性質)・アンバランス』な信号を出しており、通常のライン入力(ライン機器を前提にした低インピーダンス設計)にそのまま挿すと、インピーダンスの不一致で音がこもったり、レベルが不足したりしやすい。そこで多くのインターフェースはフロントパネルに『Hi-Z(インストゥルメント)』対応の入力を備えており、ギター・ベースはそちらへ挿すのが基本。一方、Roland Gaia 2のようなシンセサイザーはライン出力用に設計された機材なので、通常のライン入力(多くはリアパネルのTRS)へ挿すのが正解。以前の単元で扱ったRadial J48のようなDIボックスは『マイク入力を使ってバランス化・長距離伝送する』ための解決策で、対して今回のHi-Z入力は『インターフェースに1本挿すだけで済ませる』ための、宅録で最も手軽な解決策——同じインピーダンスの問題に対する2つの違うアプローチとして覚えておくとよい。",
      },
    },
    {
      id: "dj_booth_link_master",
      order: 17,
      title: "DJブースを配線する(CDJ-3000 ×2 + DJM-A9 + PAスピーカー)",
      category: "配線問題",
      hook: "『音を運ぶ配線』と『情報を運ぶ配線』が別々に存在する、モダンなDJブースの裏側を配線しよう。",
      patch: {
        scenario:
          "クラブのDJブースを配線する。2台の「Pioneer DJ CDJ-3000」から、DJミキサー「Pioneer DJ DJM-A9」のCH1・CH2ライン入力へ、それぞれ音声(オーディオ)を送る。さらに2台のCDJを「PRO DJ LINK」というLAN(Ethernet)接続でDJM-A9とつなぎ、USBメモリ内の曲データや波形、BPM同期などの情報を共有できるようにする。最後にDJM-A9のMASTER OUT(L/R)から、パワードスピーカー「QSC K12.2」2台へマスター音声を送ろう。",
        equipment: [
          {
            id: "cdj1",
            label: "Pioneer DJ CDJ-3000(#1)",
            icon: "CDJ3000",
            ports: [
              { id: "audioOut", label: "AUDIO OUT (RCA)", type: "rca", dir: "out" },
              { id: "link", label: "LINK (Ethernet)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "cdj2",
            label: "Pioneer DJ CDJ-3000(#2)",
            icon: "CDJ3000",
            ports: [
              { id: "audioOut", label: "AUDIO OUT (RCA)", type: "rca", dir: "out" },
              { id: "link", label: "LINK (Ethernet)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Pioneer DJ DJM-A9",
            icon: "DJM-A9",
            ports: [
              { id: "ch1In", label: "CH1 LINE IN (RCA)", type: "rca", dir: "in" },
              { id: "ch2In", label: "CH2 LINE IN (RCA)", type: "rca", dir: "in" },
              { id: "link1", label: "LINK 1 (Ethernet)", type: "ethernet", dir: "in" },
              { id: "link2", label: "LINK 2 (Ethernet)", type: "ethernet", dir: "in" },
              { id: "masterOutL", label: "MASTER 1 OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "masterOutR", label: "MASTER 1 OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spkL", label: "QSC K12.2(L)", icon: "K12.2", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "QSC K12.2(R)", icon: "K12.2", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["rca", "xlr", "ethernet", "trs", "speaker"],
        correctConnections: [
          { from: "cdj1.audioOut", to: "mixer.ch1In", cable: "rca" },
          { from: "cdj2.audioOut", to: "mixer.ch2In", cable: "rca" },
          { from: "cdj1.link", to: "mixer.link1", cable: "ethernet" },
          { from: "cdj2.link", to: "mixer.link2", cable: "ethernet" },
          { from: "mixer.masterOutL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.masterOutR", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "CDJ-3000の音そのもの(オーディオ信号)は、いまも変わらずアナログのRCA(ピン)ケーブルでミキサーのライン入力へ送るのが基本。一方、CDJとミキサーを『PRO DJ LINK』と呼ばれるLANケーブル(Ethernetケーブル)で接続すると、音声そのものではなく、USBメモリ内の曲データや波形表示、BPM同期などの情報をやり取りできるようになる——つまり『音を運ぶ配線』と『情報を運ぶ配線』の2系統を、あえて別のケーブルで持っているのがモダンなDJブースの特徴。マスター出力はミキサーからバランス伝送のXLRで、パワードスピーカー(アンプ内蔵)へ直接送る。RCAは民生機器の接続でもおなじみの規格だが、DJ機材ではプロ機材とコンシューマー機材の橋渡し的な立ち位置として今も現役で使われている。",
      },
    },
    {
      id: "wireless_mic_receiver",
      order: 18,
      title: "ワイヤレスマイクシステムを配線する(Shure ULXD4D)",
      category: "配線問題",
      hook: "配線パズルなのに、ケーブルを挿さない区間がある——ワイヤレスマイクの『どこまでが有線で、どこからが無線か』を体験しよう。",
      patch: {
        scenario:
          "屋外イベントで、2人のボーカリストがそれぞれ「Shure ULXD2/SM58」ワイヤレスハンドヘルドマイクを使う。2ch分のデジタルワイヤレス受信機「Shure ULXD4D」のCH1 OUT・CH2 OUTから、ミキサー「Yamaha MG12XU」のCH1・CH2 XLR INへそれぞれ接続し、ミキサーのMAIN OUT(XLR)をパワードスピーカー「Yamaha DZR12」に送ろう。なお、マイク本体(送信機)から受信機までの区間は電波で届くため、この配線問題には登場しない。",
        equipment: [
          {
            id: "receiver",
            label: "Shure ULXD4D(2chワイヤレス受信機)",
            icon: "ULXD4D",
            ports: [
              { id: "out1", label: "CH1 OUT (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "CH2 OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "ch1In", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch2In", label: "CH2 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "mainOut", label: "MAIN OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "speaker", label: "Yamaha DZR12(パワードスピーカー)", icon: "DZR12", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "rca", "speaker"],
        correctConnections: [
          { from: "receiver.out1", to: "mixer.ch1In", cable: "xlr" },
          { from: "receiver.out2", to: "mixer.ch2In", cable: "xlr" },
          { from: "mixer.mainOut", to: "speaker.in", cable: "xlr" },
        ],
        explain:
          "Shure ULXD4Dのような受信機のOUTは、ふつうのマイクと同じくXLRでミキサーの入力へ接続する。受信機の出力レベルは『MIC/LINE』を切り替えられる機種が多く、どちらの入力(マイクin/ラインin)に挿すかに合わせて設定を揃える必要がある。送信機(ハンドヘルドマイク)から受信機までの区間は電波(無線)で伝送されており、物理的なケーブルは存在しない——今回の配線パズルで唯一『ケーブルを挿さない区間がある』という点が学びのポイント。ワイヤレスシステムを選ぶ際は、使用できる周波数帯域やチャンネル数、受信機アンテナの設置方法(見通しの確保など)も合わせて確認しておくと、本番での混信・受信トラブルを防ぎやすい。",
      },
    },
    {
      id: "guitar_loadbox_lineout",
      order: 19,
      title: "ギターアンプをロードボックスでライン録りする(Universal Audio OX)",
      category: "配線問題",
      hook: "爆音を出さずにチューブアンプの音を録りたい——スピーカー用のケーブルとライン用のケーブル、挿し間違えるとアンプを壊しかねない配線を丁寧に体験しよう。",
      patch: {
        scenario:
          "自宅で、真空管ギターアンプヘッド「Marshall JCM800」の音をライン録音したい。JCM800のスピーカー出力を、ロードボックス(キャビネットシミュレーター)「Universal Audio OX Amp Top Box」の「FROM AMPLIFIER」端子へスピーカーケーブルで接続する(OXがアンプの負荷を肩代わりする)。OXの「TO SPEAKER」端子から、実機のギターキャビネット「Marshall 1960A」へもスピーカーケーブルで接続し、音量を絞りつつ実機キャビも鳴らせるようにする。最後に、OXの「LINE OUT」から、オーディオインターフェース「Universal Audio Apollo x6」のライン入力へ接続し、キャビシミュレートされたライン信号を録音しよう。",
        equipment: [
          { id: "ampHead", label: "Marshall JCM800(ギターアンプヘッド)", icon: "JCM800", ports: [{ id: "speakerOut", label: "SPEAKER OUT", type: "speaker", dir: "out" }] },
          {
            id: "ox",
            label: "Universal Audio OX Amp Top Box(ロードボックス)",
            icon: "OX",
            ports: [
              { id: "fromAmp", label: "FROM AMPLIFIER", type: "speaker", dir: "in" },
              { id: "toSpeaker", label: "TO SPEAKER", type: "speaker", dir: "out" },
              { id: "lineOut", label: "LINE OUT (TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "cabinet", label: "Marshall 1960A(ギターキャビネット)", icon: "1960A", ports: [{ id: "in", label: "IN", type: "speaker", dir: "in" }] },
          { id: "interface", label: "Universal Audio Apollo x6", icon: "ApolloX6", ports: [{ id: "lineIn", label: "LINE IN 3 (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["speaker", "trs", "xlr", "ts"],
        correctConnections: [
          { from: "ampHead.speakerOut", to: "ox.fromAmp", cable: "speaker" },
          { from: "ox.toSpeaker", to: "cabinet.in", cable: "speaker" },
          { from: "ox.lineOut", to: "interface.lineIn", cable: "trs" },
        ],
        explain:
          "真空管アンプのヘッドは常にスピーカー(またはそれ相当の負荷)につながっていないと、内部の出力トランスを傷める危険があるため、OXのようなロードボックスはまず『FROM AMPLIFIER』でアンプの負荷を肩代わりする。OXはそのスピーカーレベルの信号をデジタルで解析し、内蔵のキャビネット/マイクのシミュレーションを通したライン信号を『LINE OUT』から出力できる——実際にマイクを立てずに、マイキングした音に近い音をライン録りできるのがロードボックスの利点。『TO SPEAKER』から実機のキャビネットにも音を送れるため、音量を絞りながら生のキャビも同時に鳴らす、という使い方もできる。『FROM AMPLIFIER』『TO SPEAKER』の区間は、ギターアンプの高出力に耐えるスピーカーケーブルを使う必要があり、間違えてTRSのライン用ケーブルなどを挿すと機材を破損するおそれがある点に注意。",
      },
    },
    {
      id: "iem_wireless_monitor",
      order: 20,
      title: "ライブのイヤモニ(IEM)配線を組む(Shure PSM300)",
      category: "配線問題",
      hook: "以前の単元で扱ったAUX SENDが、今度はワイヤレスイヤモニの送信機へつながる——演奏者ごとに違う『パーソナルミックス』を作る配線を体験しよう。",
      patch: {
        scenario:
          "ライブハウスで、ボーカルとギタリストにそれぞれ違うバランスのイヤモニ(インイヤーモニター)を渡したい。ミキサー「Yamaha MG12XU」のAUX SEND 2(ボーカル用ミックス)から、ワイヤレスイヤモニシステム「Shure PSM300」の送信機「P3T」(ボーカル用)のINPUTへ接続する。同様に、AUX SEND 3(ギタリスト用ミックス)から、もう1台のP3T(ギタリスト用)のINPUTへ接続しよう。送信機からボディパック受信機「P3R」・イヤホンまでの区間は電波で届くため、この配線問題には登場しない。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "auxSend2", label: "AUX SEND 2 (TS, ボーカル用)", type: "ts", dir: "out" },
              { id: "auxSend3", label: "AUX SEND 3 (TS, ギタリスト用)", type: "ts", dir: "out" },
            ],
          },
          { id: "tx1", label: "Shure PSM300 送信機 P3T(ボーカル用)", icon: "P3T", ports: [{ id: "input", label: "INPUT (TS/TRS)", type: "ts", dir: "in" }] },
          { id: "tx2", label: "Shure PSM300 送信機 P3T(ギタリスト用)", icon: "P3T", ports: [{ id: "input", label: "INPUT (TS/TRS)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker"],
        correctConnections: [
          { from: "mixer.auxSend2", to: "tx1.input", cable: "ts" },
          { from: "mixer.auxSend3", to: "tx2.input", cable: "ts" },
        ],
        explain:
          "AUX SENDは各チャンネルから独立して送り出せるモノラルの送り出しバスで、演奏者ごとに欲しいバランス(ボーカルは自分の声を大きめ、ギタリストはクリックとガイドを大きめ、など)を個別に作れる『パーソナルモニターミックス』に使われる——これはリバーブの単元で扱ったAUX SEND/RETURNと同じ仕組みを、外部エフェクターではなく人間向けのミックスに応用したもの。Shure PSM300のようなワイヤレスイヤモニシステムでは、ミキサーのAUX SENDから送信機P3TのINPUTまでは通常のケーブル配線だが、そこから先(P3T→受信機P3R→イヤホン)は電波で伝送されるため、物理的なケーブルは存在しない。複数の送信機を同時に使う場合は、それぞれ別の周波数(チャンネル)に設定しないと混信するため、本番前のセッティングが重要になる。",
      },
    },
    {
      id: "eurorack_cv_gate",
      order: 21,
      title: "Eurorackモジュラーシンセをパッチする(Doepfer A-155 + A-110 + A-138)",
      category: "配線問題",
      hook: "XLR、TRS、MIDI……信号の種類ごとにコネクタが変わるのがふつうの機材の世界。でもモジュラーシンセは、音程もオン/オフも音そのものも、全部同じ1本のケーブルで送ってしまう。",
      patch: {
        scenario:
          "Eurorackのモジュラーシンセを組む。ステップシーケンサー「Doepfer A-155」のCV OUT(音の高さを電圧で送る出力)を、VCOモジュール「Doepfer A-110」のCV INへ、GATE OUT(音の長さ・オン/オフを送る出力)を、A-110のGATE INへ、それぞれ3.5mmのモジュラーパッチケーブルで接続する。A-110が生成した音声(AUDIO OUT)は、パッシブミキサーモジュール「Doepfer A-138」のIN 1へ、こちらも同じ3.5mmパッチケーブルで接続しよう。",
        equipment: [
          {
            id: "seq",
            label: "Doepfer A-155(ステップシーケンサー)",
            icon: "A-155",
            ports: [
              { id: "cvOut", label: "CV OUT", type: "cv", dir: "out" },
              { id: "gateOut", label: "GATE OUT", type: "cv", dir: "out" },
            ],
          },
          {
            id: "vco",
            label: "Doepfer A-110(VCO)",
            icon: "A-110",
            ports: [
              { id: "cvIn", label: "CV IN", type: "cv", dir: "in" },
              { id: "gateIn", label: "GATE IN", type: "cv", dir: "in" },
              { id: "audioOut", label: "AUDIO OUT", type: "cv", dir: "out" },
            ],
          },
          { id: "mixerMod", label: "Doepfer A-138(パッシブミキサーモジュール)", icon: "A-138", ports: [{ id: "in1", label: "IN 1", type: "cv", dir: "in" }] },
        ],
        cablePalette: ["cv", "trs", "ts", "midi"],
        correctConnections: [
          { from: "seq.cvOut", to: "vco.cvIn", cable: "cv" },
          { from: "seq.gateOut", to: "vco.gateIn", cable: "cv" },
          { from: "vco.audioOut", to: "mixerMod.in1", cable: "cv" },
        ],
        explain:
          "Eurorackのモジュラーシンセでは、音の高さを電圧で表す『CV(Control Voltage)』、音のオン/オフのタイミングを表す『Gate』、そして実際の音声(オーディオ)まで、信号の種類が違っても物理的にはすべて同じ3.5mmモノラルのパッチケーブルでやり取りする——これは、信号の種類ごとにコネクタ形状が変わる(XLR、TRS、MIDIなど)これまでの単元の機材とはまったく違う発想で、モジュラーシンセ特有の『何にでも同じケーブルを挿せてしまう自由さ』の背景になっている。ただし物理的に同じケーブルでも、繋ぐ先のジャックが『CV/Gate入力』を想定しているか『オーディオ入力』を想定しているかで電圧のレンジや扱いが異なるため、どのモジュールのどの端子が何を意味するかを理解していないと、正しく音を作れない。MIDIケーブルは今回のシステムには登場しないが、MIDI-CV変換モジュールを使えば、以前の単元で扱ったMIDIキーボードの演奏データをCV/Gateに変換して、モジュラーシンセを鍵盤で演奏することもできる。",
      },
    },
    {
      id: "field_recorder_live_backup",
      order: 22,
      title: "フィールドレコーダーでライブ本番のバックアップ収録をする(Zoom H8)",
      category: "配線問題",
      hook: "メインの録音システムが本番中に落ちたら?——デジタル卓とは完全に独立した経路で音を残しておく『保険』の配線を体験しよう。",
      patch: {
        scenario:
          "ライブの本番音声を、メインのデジタル卓とは完全に独立した経路でも録音しておきたい。デジタルミキサー「Yamaha CL5」のMAIN OUT(L/R, XLR)を、マルチトラックレコーダー「Zoom H8」のCH1・CH2のXLR入力へ接続し、本体のSDカードへステレオミックスを独立収録する。さらに客席にコンデンサーマイク「Neumann KM 184」を1本立て、その出力をH8のCH3へ接続して、会場の空気感(拍手・歓声・生の反響)も別チャンネルで記録しよう。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha CL5(デジタルミキサー)",
            icon: "CL5",
            ports: [
              { id: "mainOutL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainOutR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "ambMic", label: "Neumann KM 184(客席アンビエンスマイク)", icon: "KM184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "recorder",
            label: "Zoom H8(マルチトラックレコーダー)",
            icon: "H8",
            ports: [
              { id: "inL", label: "CH1 IN (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "CH2 IN (XLR)", type: "xlr", dir: "in" },
              { id: "inAmb", label: "CH3 IN (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "usb", "rca"],
        correctConnections: [
          { from: "mixer.mainOutL", to: "recorder.inL", cable: "xlr" },
          { from: "mixer.mainOutR", to: "recorder.inR", cable: "xlr" },
          { from: "ambMic.out", to: "recorder.inAmb", cable: "xlr" },
        ],
        explain:
          "メインのデジタル卓(CL5)からPro Toolsなどの本線に送っている経路とは完全に独立した経路で、Zoom H8のSDカードにも同時に音を残しておくことで、本線側のPCやオーディオI/Fにトラブルが起きても録音データが手元に残る『保険』になる。Zoom H8はXLRのマイク入力を複数備え、乾電池でも動作できる機種が多く、電源トラブルにも強いため、ライブの現場ではこうした独立バックアップ収録の定番として使われる。客席にコンデンサーマイク(KM 184)を1本立ててH8の別チャンネルに録っておくと、あとで会場の空気感をミックスにブレンドできる——本線のミックスとは別に、会場の反響や拍手だけを狙って録る『アンビエンスマイク』の典型的な使い方。",
      },
    },
    {
      id: "streaming_switcher_audio",
      order: 23,
      title: "配信スイッチャーとオーディオミキサーを連携させる(ATEM Mini Extreme ISO)",
      category: "配線問題",
      hook: "映像機材はXLRを持たないことが多い——6.3mmのTRSと3.5mmのミニジャック、コネクタのサイズ違いをどう乗り越えるかを配線しよう。",
      patch: {
        scenario:
          "複数カメラでのライブ配信本番。司会者の音声はアナログミキサー「Yamaha MG12XU」でまとめ、MAIN OUT(TRS)を、ビデオスイッチャー「Blackmagic ATEM Mini Extreme ISO」のMIC/LINE 1(3.5mmステレオ入力)へ、TRS-3.5mm変換ケーブルで接続する。さらにゲスト用のコンパクトなワイヤレスラベリアマイクシステム「Sennheiser XSW-D Lavalier Set」の受信機の出力を、ATEMのMIC/LINE 2へ直接接続しよう。",
        equipment: [
          { id: "mixer", label: "Yamaha MG12XU", icon: "MG12XU", ports: [{ id: "mainOut", label: "MAIN OUT (TRS)", type: "trs", dir: "out" }] },
          { id: "xswReceiver", label: "Sennheiser XSW-D 受信機(ゲスト用)", icon: "XSW-D", ports: [{ id: "out", label: "OUTPUT (3.5mm TRS)", type: "trs", dir: "out" }] },
          {
            id: "switcher",
            label: "Blackmagic ATEM Mini Extreme ISO",
            icon: "ATEM",
            ports: [
              { id: "audioIn1", label: "MIC/LINE 1 (3.5mm)", type: "trs", dir: "in" },
              { id: "audioIn2", label: "MIC/LINE 2 (3.5mm)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["trs", "xlr", "usb", "rca"],
        correctConnections: [
          { from: "mixer.mainOut", to: "switcher.audioIn1", cable: "trs" },
          { from: "xswReceiver.out", to: "switcher.audioIn2", cable: "trs" },
        ],
        explain:
          "ATEM Mini Extreme ISOのようなコンパクトなライブ配信スイッチャーは、映像だけでなく音声も内蔵のFairlightミキサーで扱えるが、入力は3.5mmのステレオミニジャックが基本で、業務用のXLR入力を持たない機種が多い。そのため、アナログミキサーのような6.3mmのTRS出力を持つ機材をつなぐ場合は、TRS-3.5mm変換ケーブルが必要になる。Sennheiser XSW-D Lavalier Setのような近年のコンパクトなワイヤレスシステムは、受信機自体が3.5mmのTRS出力を備え、カメラや配信機材へ直接挿せるよう設計されており、大掛かりな受信機とXLRケーブルを揃えなくても手軽に導入できるのが特徴。複数の音声ソースをまとめる際は、あらかじめミキサー側で音量バランスを整えてからスイッチャーへ送り、スイッチャー側での音声調整は最終的な微調整にとどめるのが実務的。",
      },
    },
    {
      id: "talkback_console_booth",
      order: 24,
      title: "トークバック配線を組む(SSL SiXでブースに指示を送る)",
      category: "配線問題(プロ環境)",
      hook: "『せーの、もう1テイクいきましょう』——演奏中のブースに、音楽そのものとは別の『指示の声』だけを割り込ませる配線を体験しよう。",
      patch: {
        scenario:
          "コントロールルームからボーカルブースへ指示を送りたい。小型アナログミキサー「SSL SiX」の背面にあるTALKBACK MICへ「Audio-Technica AT8531(グースネック型トークバックマイク)」を接続する。SSL SiXのCUE OUT(L/R)からは、ブース内のヘッドホンアンプ「Behringer HA400」へ接続し、演奏者用のヘッドホン「Sony MDR-CD900ST」までつなげよう。TALKトークバックボタンを押している間だけ、エンジニアの声がCUE OUTのミックスに割り込んで演奏者に届く。",
        equipment: [
          { id: "tbMic", label: "Audio-Technica AT8531(トークバックマイク)", icon: "AT8531", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "console",
            label: "SSL SiX",
            icon: "SiX",
            ports: [
              { id: "tbIn", label: "TALKBACK MIC (XLR)", type: "xlr", dir: "in" },
              { id: "cueOutL", label: "CUE OUT L (TRS)", type: "trs", dir: "out" },
              { id: "cueOutR", label: "CUE OUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "hpAmp",
            label: "Behringer HA400(ヘッドホンアンプ)",
            icon: "HA400",
            ports: [
              { id: "inL", label: "IN L (TRS)", type: "trs", dir: "in" },
              { id: "inR", label: "IN R (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "PHONES OUT", type: "trs", dir: "out" },
            ],
          },
          { id: "hp", label: "Sony MDR-CD900ST(演奏者用)", icon: "900ST", ports: [{ id: "in", label: "IN (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "midi"],
        correctConnections: [
          { from: "tbMic.out", to: "console.tbIn", cable: "xlr" },
          { from: "console.cueOutL", to: "hpAmp.inL", cable: "trs" },
          { from: "console.cueOutR", to: "hpAmp.inR", cable: "trs" },
          { from: "hpAmp.out", to: "hp.in", cable: "trs" },
        ],
        explain:
          "トークバックとは、コントロールルームからブースの演奏者へ『指示の声』だけを届けるための専用の配信経路。SSL SiXのようにTALKBACK MIC専用のXLR入力(ファンタム電源対応)を持つ機種では、そこに挿したマイクの音は通常のチャンネルとは別扱いになり、TALKボタンを押している間だけCUE OUT(ブースへ送るヘッドホンミックス)に重ねて送られる——ボタンを離せば通常の演奏ミックスに戻る。以前の単元で扱ったAUX/CUE配線が『演奏者に聴かせたい音楽のバランス』を作る配線だったのに対し、トークバックは『エンジニアの声を一時的に割り込ませる』ための別回路である点が違い。ライブ収録や多人数セッションでは、トークバックがないと、指示を出すたびにヘッドホンを外してもらう必要が生じ、テイクとテイクの間のテンポが大きく落ちてしまう。",
      },
    },
    {
      id: "sidechain_ducking_kick_bass",
      order: 25,
      title: "サイドチェイン配線でダッキング効果を作る(dbx 160A)",
      category: "配線問題(プロ環境)",
      hook: "以前の単元で扱ったインサート配線と似ているけれど、今回はもう1本『トリガー用』のケーブルが増える——キックが鳴った瞬間だけベースを引っ込める、EDM定番の配線を体験しよう。",
      patch: {
        scenario:
          "ダンストラックのミックスで、キックが鳴るたびにベースの音量を一瞬引っ込める『サイドチェイン・ダッキング』をハードウェアで作る。パッチベイのCH KICK INSERT SEND(キックchの信号)を、コンプレッサー「dbx 160A」のDETECTOR IN(外部キー入力。コンプが圧縮するかどうかの判断材料にする信号の入り口)へ送る。さらにCH BASS INSERT SENDから、160AのINPUT(実際に圧縮される音声そのものの入り口)へベースの信号を送り、160AのOUTPUTから、CH BASS INSERT RETURNへ処理後の信号を戻そう。",
        equipment: [
          {
            id: "patchbay",
            label: "Neutrik NPPA(TT/バンタムパッチベイ)",
            icon: "PB",
            ports: [
              { id: "kickSend", label: "CH KICK INSERT SEND", type: "trs", dir: "out" },
              { id: "bassSend", label: "CH BASS INSERT SEND", type: "trs", dir: "out" },
              { id: "bassReturn", label: "CH BASS INSERT RETURN", type: "trs", dir: "in" },
            ],
          },
          {
            id: "comp",
            label: "dbx 160A(コンプレッサー)",
            icon: "160A",
            ports: [
              { id: "keyIn", label: "DETECTOR IN(外部キー入力)", type: "trs", dir: "in" },
              { id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "OUTPUT (TRS)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["trs", "xlr", "ts", "speaker"],
        correctConnections: [
          { from: "patchbay.kickSend", to: "comp.keyIn", cable: "trs" },
          { from: "patchbay.bassSend", to: "comp.in", cable: "trs" },
          { from: "comp.out", to: "patchbay.bassReturn", cable: "trs" },
        ],
        explain:
          "dbx 160AのDETECTOR INにケーブルを挿すと、コンプレッサーは『いつ・どれだけ圧縮するか』の判断材料を、本来のINPUT信号ではなく、DETECTOR INに挿した外部信号(ここではキック)に切り替える——ただし実際に圧縮されて音が変化するのは、あくまでINPUT→OUTPUTを通る信号(ここではベース)。つまりキックが鳴った瞬間だけベースの音量がグッと下がり、キックが鳴りやんだ瞬間にまた元の音量に戻る『ダッキング』が生まれる。これがEDMやハウスでよく聴く『ポンピング』したベースの正体。以前のインサート配線(SEND→機材IN、機材OUT→RETURN)を思い出すと理解しやすく、あれに『別チャンネルからのトリガー用ケーブル(DETECTOR IN)』を1本追加した形と考えるとよい。ソフトウェアのDAWでは同じ効果をサイドチェイン・コンプというプラグイン機能で作るのが一般的だが、原理は今回のハードウェア配線と同じ。",
      },
    },
    {
      id: "mic_splitter_foh_monitor",
      order: 26,
      title: "マイクスプリッターでFOHとモニターに音を分岐する(Radial JS3)",
      category: "配線問題(プロ環境)",
      hook: "1本のマイクの音を、グラウンド(接地)が別々の3つの卓に安全に分けて送るには?——『分岐』の裏にある地味だが重要な配線を体験しよう。",
      patch: {
        scenario:
          "大きめのライブ会場で、ボーカルマイク「Shure SM58」の音を、FOH卓・モニター卓・中継録音システムの3系統に同時に送りたい。マイクをパッシブスプリッター「Radial JS3」のMIC INへ挿し、そこから3方向に分岐する。DIRECT OUT(トランスを通らない直結スルー)はFOH卓「Midas M32」へ、ISO OUT 1(トランスで電気的に絶縁された出力)はモニター卓「Behringer X32」へ、ISO OUT 2(同じくトランス絶縁された出力)は中継録音システム「Sound Devices 970」へ、それぞれ接続しよう。",
        equipment: [
          { id: "mic", label: "Shure SM58(ボーカル用)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "splitter",
            label: "Radial JS3(パッシブマイクスプリッター)",
            icon: "JS3",
            ports: [
              { id: "in", label: "MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "directOut", label: "DIRECT OUT (XLR, 直結スルー)", type: "xlr", dir: "out" },
              { id: "isoOut1", label: "ISO OUT 1 (XLR, トランス絶縁)", type: "xlr", dir: "out" },
              { id: "isoOut2", label: "ISO OUT 2 (XLR, トランス絶縁)", type: "xlr", dir: "out" },
            ],
          },
          { id: "foh", label: "Midas M32(FOH卓)", icon: "M32", ports: [{ id: "in1", label: "CH1 IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "mon", label: "Behringer X32(モニター卓)", icon: "X32", ports: [{ id: "in1", label: "CH1 IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "broadcast", label: "Sound Devices 970(中継録音システム)", icon: "SD970", ports: [{ id: "in1", label: "CH1 IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "speaker", "rca"],
        correctConnections: [
          { from: "mic.out", to: "splitter.in", cable: "xlr" },
          { from: "splitter.directOut", to: "foh.in1", cable: "xlr" },
          { from: "splitter.isoOut1", to: "mon.in1", cable: "xlr" },
          { from: "splitter.isoOut2", to: "broadcast.in1", cable: "xlr" },
        ],
        explain:
          "大規模なライブでは、FOH卓・モニター卓・中継録音システムがそれぞれ別の電源・別の場所に置かれ、微妙に基準となる接地(グラウンド)がずれていることが多い。1本のマイクの信号を電気的にそのまま複数の機材へ分配すると、このグラウンドのずれが原因で『ハムノイズ』が乗るグラウンドループが発生しやすい。Radial JS3のようなスプリッターは、DIRECT OUT(トランスを通らない直結の出力。ファンタム電源をそのまま素通しできるためマイクに一番近いFOH卓へ使うのが基本)と、ISO OUT(トランスによって電気的に絶縁された出力。絶縁されているためグラウンドループが起きにくい)を使い分けることで、複数の卓に安全に同じ音を届けられる。以前の単元で扱ったMADIのようなデジタル多ch伝送とは違い、スプリッターはアナログのまま『同じ信号をそっくりそのまま複製して配る』ための機材という点が特徴。",
      },
    },
    {
      id: "acoustic_piezo_preamp_pa",
      order: 27,
      title: "アコースティックギターのピエゾピックアップをプリアンプ経由でPAに送る(Fishman)",
      category: "配線問題",
      hook: "エレキギターのHi-Z入力とは違うアプローチ——アコースティック専用のプリアンプ1台で、ステージ用アンプとPA用のXLR、2つの出口に音を分ける配線を体験しよう。",
      patch: {
        scenario:
          "弾き語りライブで、サドル下にピエゾピックアップを内蔵したエレアコ「Taylor 214ce」を使う。ギターの出力を、アコースティック専用プリアンプ「Fishman Platinum Pro EQ/DI」のINPUTへ接続する。プリアンプの1/4″ OUTPUTからは、演奏者が自分の音を聴くためのステージ用アンプ「Fishman Loudbox Performer」へ、そしてプリアンプのXLR DI OUTからは、FOHのミキサー「Yamaha MG12XU」のマイク入力へ、それぞれ接続しよう。",
        equipment: [
          { id: "guitar", label: "Taylor 214ce(ピエゾピックアップ内蔵エレアコ)", icon: "214ce", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "preamp",
            label: "Fishman Platinum Pro EQ/DI",
            icon: "PlatinumPro",
            ports: [
              { id: "input", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "ampOut", label: "1/4″ OUTPUT (TS)", type: "ts", dir: "out" },
              { id: "xlrOut", label: "XLR DI OUT", type: "xlr", dir: "out" },
            ],
          },
          { id: "stageAmp", label: "Fishman Loudbox Performer(アコースティックアンプ)", icon: "Loudbox", ports: [{ id: "in", label: "IN (TS)", type: "ts", dir: "in" }] },
          { id: "mixer", label: "Yamaha MG12XU", icon: "MG12XU", ports: [{ id: "ch1In", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["ts", "xlr", "trs", "speaker"],
        correctConnections: [
          { from: "guitar.out", to: "preamp.input", cable: "ts" },
          { from: "preamp.ampOut", to: "stageAmp.in", cable: "ts" },
          { from: "preamp.xlrOut", to: "mixer.ch1In", cable: "xlr" },
        ],
        explain:
          "ピエゾピックアップの信号は、エレキギターと同じくハイインピーダンスだが、ピエゾ特有の硬質な音色やハウリング(フィードバック)対策のノッチフィルターなど、アコースティックギター専用のケア(トーンの補正)が必要になる場面が多い。Fishman Platinum Pro EQ/DIのようなアコースティック専用プリアンプは、EQでその音色を整えたうえで、1/4″の非バランス出力(近くのアンプ用、短距離向き)と、トランス絶縁されたバランスのXLR DI出力(長距離をノイズなく引ける、FOH卓向き)の両方を同時に出せる。以前の単元(Hi-Z入力)では『インターフェースのHi-Z入力に直接挿す』手軽な方法を扱ったが、今回のようにライブでステージ用アンプとFOHへ同時に音を送りたい場合は、DIを内蔵した専用プリアンプを使う方が実務的。XLR DI OUTにはたいてい『GROUND LIFT』スイッチが付いており、グラウンドループでハムが出た場合はここで接地を切り離して対処できる。",
      },
    },
    {
      id: "ground_loop_hum_eliminator",
      order: 28,
      title: "ハムノイズを断つ配線(Ebtech Hum Eliminator)",
      category: "配線問題",
      hook: "以前の単元で『GROUND LIFT』というスイッチが出てきたが、今回はスイッチではなく専用の機材そのものを配線に挟んで『ブーン』というノイズを断ち切ろう。",
      patch: {
        scenario:
          "宅録スタジオで、シンセサイザー「Roland Gaia 2」のステレオ出力を、離れた場所に置いたミキサー「Yamaha MG12XU」のSTEREO INへケーブルで送ったところ、電源タップが別系統なせいで『ブーン』というハムノイズ(グラウンドループによる低周波ノイズ)が乗ってしまった。Gaia 2とMG12XUの間に、アイソレーショントランスを内蔵した「Ebtech Hum Eliminator HE-2」を挟んで、ハムノイズを断ち切ろう。",
        equipment: [
          {
            id: "synth",
            label: "Roland Gaia 2(シンセサイザー)",
            icon: "Gaia2",
            ports: [
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "humEliminator",
            label: "Ebtech Hum Eliminator HE-2",
            icon: "HE-2",
            ports: [
              { id: "inL", label: "IN L (TRS)", type: "trs", dir: "in" },
              { id: "inR", label: "IN R (TRS)", type: "trs", dir: "in" },
              { id: "outL", label: "OUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "stereoInL", label: "STEREO IN L (TRS)", type: "trs", dir: "in" },
              { id: "stereoInR", label: "STEREO IN R (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["trs", "xlr", "ts", "rca"],
        correctConnections: [
          { from: "synth.outL", to: "humEliminator.inL", cable: "trs" },
          { from: "synth.outR", to: "humEliminator.inR", cable: "trs" },
          { from: "humEliminator.outL", to: "mixer.stereoInL", cable: "trs" },
          { from: "humEliminator.outR", to: "mixer.stereoInR", cable: "trs" },
        ],
        explain:
          "グラウンドループは、2つの機材がそれぞれ別のコンセント(別の電源系統)につながっていて、両者の接地(グラウンド)の電位にわずかな差があるときに、ケーブルのシールド線を伝って微弱な電流がループ状に流れてしまうことで起きる。これが50Hz/60Hzの『ブーン』というハムノイズの主な原因の1つ。Ebtech Hum Eliminatorのような機材は、内部のアイソレーショントランスによって、信号(音声)は電磁誘導で伝えつつ、2つの機材の電気的な接続(直流的なつながり)そのものは切り離す、という仕組みでこのループを断ち切る。よくある誤った対処法に『電源プラグの3番目のアース端子を抜いてしまう』というものがあるが、これは感電などの安全上のリスクを生むため絶対に避けるべきで、Hum Eliminatorのような信号側で絶縁する機材を使うのが正しい対処法。以前の単元で出てきたDIボックスのGROUND LIFTスイッチは1系統・モノラル向けの簡易な対策だったのに対し、今回のような専用機材はステレオのライン信号をまとめて絶縁できる点が違い。",
      },
    },
    {
      id: "patchbay_normalled_multitrack",
      order: 29,
      title: "パッチベイのノーマライズ運用でマルチトラックレコーダーを接続する",
      category: "配線問題(プロ環境)",
      hook: "以前の単元のパッチベイは『何も挿さなければ何も鳴らない』が基本だった。でも実は、ケーブルを挿さなくても自動的につながっている状態も作れる——その自動接続を『上書き』する配線を体験しよう。",
      patch: {
        scenario:
          "アナログマルチトラックレコーダー「Studer A827」のCH3 OUTPUTは、パッチベイの背面で、コンソール「SSL 4000 G+」のCH3 LINE INへあらかじめ配線され、『ノーマライズ』(前面に何もケーブルを挿していない限り、背面同士が自動的につながっている状態)されている。今日はCH3の音だけコンプレッサー「dbx 160A」を通してからコンソールに送りたいので、パッチベイの前面ジャックを使ってこのノーマライズ接続を上書きしよう。パッチベイ前面のTAPE CH3 OUTから160AのINPUTへ、160AのOUTPUTから、パッチベイ前面のCONSOLE CH3 INへ、それぞれケーブルで接続する。",
        equipment: [
          {
            id: "patchbay",
            label: "Neutrik NPPA(TT/バンタムパッチベイ、CH3背面はノーマライズ済み)",
            icon: "PB",
            ports: [
              { id: "tapeCh3Front", label: "前面: TAPE CH3 OUT", type: "trs", dir: "out" },
              { id: "consoleCh3Front", label: "前面: CONSOLE CH3 IN", type: "trs", dir: "in" },
            ],
          },
          {
            id: "comp",
            label: "dbx 160A(コンプレッサー)",
            icon: "160A",
            ports: [
              { id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "OUTPUT (TRS)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["trs", "xlr", "ts", "digilink"],
        correctConnections: [
          { from: "patchbay.tapeCh3Front", to: "comp.in", cable: "trs" },
          { from: "comp.out", to: "patchbay.consoleCh3Front", cable: "trs" },
        ],
        explain:
          "パッチベイの『ノーマライズ』とは、前面(パッチする側)に何もケーブルを挿していないとき、背面同士があらかじめ内部配線で自動的につながっている状態のこと。テープマシンとコンソールのように『ほとんどの場合いつも同じ組み合わせでつなぐ』機材同士は、あらかじめノーマライズしておくことで、毎日いちいちケーブルを挿さなくても録音・再生ができる。今回のように『今日だけCH3にコンプを挟みたい』という例外的な処理をしたいときだけ、前面ジャックにケーブルを挿す——挿した瞬間、そのチャンネルの自動接続(ノーマライズ)は一時的に無効になり、挿したケーブルの経路が優先される。これは以前の単元で扱った『インサート(SEND/RETURN)』と似た結果を生むが、ノーマライズは『何もしなければ自動でつながっている』こと自体が固有の機能である点が違う。半分だけ自動接続を残す『ハーフノーマライズ』(片方の前面にだけケーブルを挿しても、もう片方は自動接続を保つ設定)を使えるパッチベイもあり、信号を分岐しつつモニターしたい場合などに便利。",
      },
    },
    {
      id: "smartphone_wired_mixer",
      order: 30,
      title: "スマートフォンの音楽を有線でミキサーに接続する(Bluetoothとの使い分け)",
      category: "配線問題",
      hook: "『ワイヤレスの方が楽そう』と思いがちだけど、本番で音が途切れたら大事故——あえて有線を選ぶ理由を配線しながら考えよう。",
      patch: {
        scenario:
          "小さなライブハウスで、開演前のBGMと本番中のSE(効果音)をiPhoneから流したい。Bluetoothスピーカーやレシーバーを使う案も検討したが、無線伝送には数十〜数百ミリ秒の遅延(レイテンシー)や、会場内の他のワイヤレス機材との電波混雑による音切れのリスクがあるため、今回は有線で接続することにした。iPhoneのヘッドホン出力(Lightning→3.5mmステレオミニ変換アダプタ使用)から、ステレオミニ⇄TRS変換ケーブルで、ミキサー「Yamaha MG12XU」のSTEREO IN(L/R)へ接続しよう。",
        equipment: [
          {
            id: "phone",
            label: "iPhone(3.5mmミニ変換アダプタ使用)",
            icon: "iPhone",
            ports: [
              { id: "outL", label: "ヘッドホン出力 L", type: "trs", dir: "out" },
              { id: "outR", label: "ヘッドホン出力 R", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "stereoInL", label: "STEREO IN L (TRS)", type: "trs", dir: "in" },
              { id: "stereoInR", label: "STEREO IN R (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["trs", "xlr", "ts", "usb"],
        correctConnections: [
          { from: "phone.outL", to: "mixer.stereoInL", cable: "trs" },
          { from: "phone.outR", to: "mixer.stereoInR", cable: "trs" },
        ],
        explain:
          "Bluetoothのようなワイヤレス伝送は、音声をいったん圧縮して電波に乗せ、受信側で復号するという処理を挟むため、有線接続に比べてどうしても数十〜数百ミリ秒の遅延(レイテンシー)が生じる。BGMを流すだけなら気にならないことも多いが、映像や進行のキューに合わせてSEを正確なタイミングで鳴らしたいライブ本番では、この遅延や、まれに起きる音切れが致命的なミスにつながりかねない。また、ライブ会場にはワイヤレスマイクやイヤモニなど他の無線機材が多数飛び交っており、電波の混雑によって接続が不安定になるリスクも増える。そのため現場のオペレーションでは、多少ケーブルで縛られても、有線のアナログ接続(または対応していればUSBオーディオでのデジタル接続)を選ぶのが定石。Yamaha MG12XUのUSB端子はパソコンとの録音・再生用として設計されており、スマートフォンから直接音楽を流す用途には使えないため、今回のようにステレオミニ⇄TRSケーブルでSTEREO INへ接続するのが現実的な有線ルートになる。",
      },
    },
    {
      id: "usb_midi_daw_direct",
      order: 31,
      title: "USB-MIDIキーボードをDAWに直結する(Akai MPK Mini mk3)",
      category: "配線問題",
      hook: "以前の単元で扱った5ピンMIDIケーブルとは違い、USB-MIDIキーボードはケーブル1本でPCに挿すだけ——『MIDIのUSB』と『オーディオのUSB』が別物である点も体験しよう。",
      patch: {
        scenario:
          "あなたはUSB-MIDIキーボード「Akai Professional MPK Mini mk3」を使って、DAW上のソフトシンセを弾きたい。以前の単元で使った「Roland A-88MKII」のような5ピンMIDI OUTを持つキーボードとは違い、MPK Miniは背面にMIDI DIN端子を持たず、USBケーブル1本でパソコンと直接つながる『USB-MIDIクラスコンプライアント』機器。演奏音を耳で確認するため、オーディオインターフェース「Steinberg UR22C」のUSBもMacBook Airに接続し、UR22CのPHONES OUTにヘッドホンをつなごう。",
        equipment: [
          { id: "keyboard", label: "Akai Professional MPK Mini mk3(USB-MIDIキーボード)", icon: "MPKmini", ports: [{ id: "usbOut", label: "USB OUT", type: "usb", dir: "out" }] },
          {
            id: "interface",
            label: "Steinberg UR22C",
            icon: "UR22C",
            ports: [
              { id: "usbOut", label: "USB OUT", type: "usb", dir: "out" },
              { id: "hpOut", label: "PHONES OUT", type: "trs", dir: "out" },
            ],
          },
          {
            id: "pc",
            label: "MacBook Air",
            icon: "MacBk",
            ports: [
              { id: "usbIn1", label: "USB-C (キーボード用)", type: "usb", dir: "in" },
              { id: "usbIn2", label: "USB-C (インターフェース用)", type: "usb", dir: "in" },
            ],
          },
          { id: "headphones", label: "Sony MDR-CD900ST", icon: "900ST", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["usb", "midi", "trs", "xlr"],
        correctConnections: [
          { from: "keyboard.usbOut", to: "pc.usbIn1", cable: "usb" },
          { from: "interface.usbOut", to: "pc.usbIn2", cable: "usb" },
          { from: "interface.hpOut", to: "headphones.in", cable: "trs" },
        ],
        explain:
          "MPK Miniのような『USB-MIDIクラスコンプライアント』のキーボードは、USBケーブル1本をPCに挿すだけで演奏データ(MIDIメッセージ)を送れる。以前の単元で扱った5ピンのMIDIケーブルは、ハードウェア音源モジュールなどUSB端子を持たない、または昔ながらのDIN規格しか対応していない機材を鳴らす場合に使うもので、今回のようにDAW上のソフトシンセを弾くだけならMIDIケーブルは不要、USBだけで完結する。ここで注意したいのは『MIDIキーボードのUSB』と『オーディオインターフェースのUSB』はまったく別の役割を持つケーブルだという点——前者は演奏データだけを送り、実際に鳴る音(オーディオ信号)はUR22Cのようなインターフェースを経由して初めて耳に届く。1台のPCに複数のUSB機器を挿す場合、それぞれが何を運んでいるケーブルなのかを意識しておくと、トラブル時の切り分けがしやすくなる。",
      },
    },
    {
      id: "amp_fx_loop_insert",
      order: 32,
      title: "マルチエフェクターをギターアンプのFXループに挿す(Boss GT-1000 + Marshall JVM410H)",
      category: "配線問題",
      hook: "以前のミキサーのインサートと同じ発想が、ギターアンプ本体にもある——ディレイやリバーブを『歪みの後段』に挟む配線を体験しよう。",
      patch: {
        scenario:
          "真空管アンプ「Marshall JVM410H」の歪みは気に入っているが、ディレイやリバーブはマルチエフェクター「Boss GT-1000」でかけたい。歪みより前段(足元)にディレイ・リバーブを繋ぐと、音が濁って気持ち悪くなりやすいため、アンプ本体のFXループ(SEND/RETURN)を使う。ギターを「JVM410H」のINPUTへ、JVM410HのFX SENDから、GT-1000のINPUTへ、GT-1000のOUTPUTから、JVM410HのFX RETURNへ、それぞれ接続しよう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "amp",
            label: "Marshall JVM410H(ギターアンプヘッド)",
            icon: "JVM410H",
            ports: [
              { id: "guitarIn", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "fxSend", label: "FX SEND (TS)", type: "ts", dir: "out" },
              { id: "fxReturn", label: "FX RETURN (TS)", type: "ts", dir: "in" },
            ],
          },
          {
            id: "multiFx",
            label: "Boss GT-1000(マルチエフェクター)",
            icon: "GT-1000",
            ports: [
              { id: "input", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "output", label: "OUTPUT (TS)", type: "ts", dir: "out" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker"],
        correctConnections: [
          { from: "guitar.out", to: "amp.guitarIn", cable: "ts" },
          { from: "amp.fxSend", to: "multiFx.input", cable: "ts" },
          { from: "multiFx.output", to: "amp.fxReturn", cable: "ts" },
        ],
        explain:
          "ギターアンプの信号経路は『INPUT→プリアンプ(歪みを作る回路)→(FXループ)→パワーアンプ→スピーカー』という順番になっており、FXループのSENDはプリアンプの歪みを通過した後の信号を取り出せる出口、RETURNはそこへ戻す入口。ディレイ・リバーブ・コーラスのような『歪みの後にかけたい』空間系エフェクトは、ギター入力の手前(足元)に繋ぐと歪みで音が潰れて濁ってしまうため、FXループを使うのが定番。逆に歪み系・ワウのような『アンプの歪みと混ざり合ってほしい』エフェクトは、通常通りギターとアンプの間(INPUT手前)に繋ぐ。これは以前の単元で扱ったミキサーのインサート(SEND→機材IN、機材OUT→RETURN)とまったく同じ配線の考え方で、対象がミキサーのチャンネルからギターアンプのプリアンプ〜パワーアンプ間に変わっただけ、と捉えると理解しやすい。",
      },
    },
    {
      id: "turntable_phono_preamp",
      order: 33,
      title: "アナログターンテーブルをフォノプリアンプ経由でPC録音する(Technics SL-1200MK7)",
      category: "配線問題",
      hook: "ターンテーブルの出力をそのままライン入力に挿しても、音が小さくこもって聞こえる——『フォノイコライザー』という補正が必要な理由を配線しながら理解しよう。",
      patch: {
        scenario:
          "実家に眠っていたアナログレコードをデジタル化(録音)したい。ターンテーブル「Technics SL-1200MK7」のカートリッジが拾う信号(フォノレベル。レコード制作時の都合でRIAAカーブという特殊な周波数特性で記録されている)を、そのままオーディオインターフェースのライン入力に挿してしまうと、レベルが小さすぎるうえ低音と高音のバランスもおかしいまま録音されてしまう。SL-1200MK7のOUTPUTを、フォノプリアンプ(フォノイコライザー)「audio-technica AT-PEQ3」のPHONO INへ接続し、そこでRIAAカーブを補正してライン信号に変換したうえで、AT-PEQ3のLINE OUTから、USBオーディオインターフェース「Behringer UCA202」のライン入力へ接続、UCA202のUSB OUTからMacBook Airへ接続しよう。",
        equipment: [
          {
            id: "turntable",
            label: "Technics SL-1200MK7",
            icon: "SL1200",
            ports: [
              { id: "outL", label: "OUTPUT L (RCA)", type: "rca", dir: "out" },
              { id: "outR", label: "OUTPUT R (RCA)", type: "rca", dir: "out" },
            ],
          },
          {
            id: "phonoPre",
            label: "audio-technica AT-PEQ3(フォノプリアンプ)",
            icon: "PEQ3",
            ports: [
              { id: "inL", label: "PHONO IN L (RCA)", type: "rca", dir: "in" },
              { id: "inR", label: "PHONO IN R (RCA)", type: "rca", dir: "in" },
              { id: "outL", label: "LINE OUT L (RCA)", type: "rca", dir: "out" },
              { id: "outR", label: "LINE OUT R (RCA)", type: "rca", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Behringer UCA202",
            icon: "UCA202",
            ports: [
              { id: "inL", label: "LINE IN L (RCA)", type: "rca", dir: "in" },
              { id: "inR", label: "LINE IN R (RCA)", type: "rca", dir: "in" },
              { id: "usbOut", label: "USB OUT", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbIn", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["rca", "trs", "usb", "xlr"],
        correctConnections: [
          { from: "turntable.outL", to: "phonoPre.inL", cable: "rca" },
          { from: "turntable.outR", to: "phonoPre.inR", cable: "rca" },
          { from: "phonoPre.outL", to: "interface.inL", cable: "rca" },
          { from: "phonoPre.outR", to: "interface.inR", cable: "rca" },
          { from: "interface.usbOut", to: "pc.usbIn", cable: "usb" },
        ],
        explain:
          "レコードのカートリッジが拾う信号は非常に微弱なうえ、レコード制作時に録音・再生しやすいよう低音を減らし高音を強調して記録される『RIAAカーブ』という特殊な補正がかけられている。フォノプリアンプ(フォノイコライザー)は、この信号を十分な音量まで増幅しつつ、RIAAカーブを元の周波数バランスに逆補正して『ライン信号』に変換する専用機材。ターンテーブル本体にフォノイコライザーを内蔵し、PHONO/LINE切替スイッチを備える機種もあるが、内蔵していない、またはLINE出力に切り替えていない場合は、外付けのフォノプリアンプを必ず経由させる必要がある。もし補正なしにフォノレベルの信号を直接ライン入力に突っ込むと、音量が小さすぎるうえ低音がスカスカで高音がキンキンした、聴くに堪えない音になってしまう——『同じRCAケーブルでも、挿す場所を間違えると全く違う結果になる』典型例。",
      },
    },
    {
      id: "personal_monitor_p16",
      order: 34,
      title: "Behringer Powerplay P16でパーソナルモニターを組む(デジタルスネーク)",
      category: "配線問題(プロ環境)",
      hook: "以前のAUX SENDは『欲しいバランスを卓側で作って送る』方式だったが、P16は『材料を全員に配って、各奏者が自分でミックスする』方式——発想の違う配線を体験しよう。",
      patch: {
        scenario:
          "バンドのリハーサルスタジオに、パーソナルモニターシステム「Behringer Powerplay P16」を導入する。デジタルミキサー「Behringer X32」の各chの信号を、Ultranet(16ch分の音声をまとめて送れる、見た目はEthernetケーブルの専用伝送)でマスターユニット「P16-M」へ送る。P16-Mから、ドラマーの手元に置くパーソナルミキサー「P16-I」へ、同じくCat5eケーブルで接続する。最後に、P16-IからドラマーのヘッドホンへTRSケーブルで接続しよう。",
        equipment: [
          { id: "x32", label: "Behringer X32(デジタルミキサー)", icon: "X32", ports: [{ id: "ultranetOut", label: "ULTRANET OUT", type: "ethernet", dir: "out" }] },
          {
            id: "p16m",
            label: "Behringer Powerplay P16-M(マスターユニット)",
            icon: "P16-M",
            ports: [
              { id: "ultranetIn", label: "ULTRANET IN", type: "ethernet", dir: "in" },
              { id: "chainOut", label: "CAT5 OUT (次のP16-Iへ)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "p16i",
            label: "Behringer Powerplay P16-I(ドラマー用パーソナルミキサー)",
            icon: "P16-I",
            ports: [
              { id: "chainIn", label: "CAT5 IN", type: "ethernet", dir: "in" },
              { id: "hpOut", label: "PHONES OUT", type: "trs", dir: "out" },
            ],
          },
          { id: "headphones", label: "Sony MDR-CD900ST(ドラマー用)", icon: "900ST", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["ethernet", "xlr", "trs", "midi"],
        correctConnections: [
          { from: "x32.ultranetOut", to: "p16m.ultranetIn", cable: "ethernet" },
          { from: "p16m.chainOut", to: "p16i.chainIn", cable: "ethernet" },
          { from: "p16i.hpOut", to: "headphones.in", cable: "trs" },
        ],
        explain:
          "Behringer X32のようなデジタルミキサーは『Ultranet』という、見た目はEthernet(Cat5e)ケーブルと同じだが専用プロトコルで16ch分の音声をまとめて送れる出力を持つ。この1本のケーブルをP16-M(マスターユニット)に挿すと、16ch分の音声がすべてP16-Mまで届く。そこから先はCat5eケーブルでP16-I(演奏者ごとの手元パーソナルミキサー)を数珠つなぎ(デイジーチェーン)にでき、各演奏者は届いた16chの中から自分の好きな音量バランスを自分の手元のツマミで作れる——以前の単元で扱ったAUX SEND方式(卓側のエンジニアが各演奏者向けのバランスをあらかじめ作って送る)とは逆に、『材料(16ch全部)を配っておいて、後は各自でミックスしてもらう』という発想の違うシステム。配線するケーブルの本数自体はAUX方式より減らせるうえ、演奏中に本人がリハーサルしながら自分のバランスを調整できる利点があるが、各人が16chすべてを自由に触れてしまうため、勝手にメインボーカルの音量を下げてしまうといった事故を防ぐには、P16-M側で各ユニットの操作範囲を制限しておくことも実務上大切。",
      },
    },
    {
      id: "pedalboard_isolated_power",
      order: 35,
      title: "ペダルボードをアイソレート電源で配線する(Voodoo Lab Pedal Power 2 Plus)",
      category: "配線問題",
      hook: "これまでの単元はすべて『音の通り道』だったが、今回配線するのは音ではなく電気そのもの——デイジーチェーンで繋ぐとノイズが出る理由を体験しよう。",
      patch: {
        scenario:
          "ギターのペダルボードに、コンプレッサー「MXR Dyna Comp」、歪み「Ibanez Tube Screamer」、デジタルディレイ「Boss DD-8」の3台を並べる。3台とも9V駆動だが、アナログ回路のコンプ・歪みに対して、デジタル回路のDD-8は動作中にノイズを発生しやすく、同じ電源から数珠つなぎ(デイジーチェーン)で電気を分けると、そのノイズがアナログ側にも回り込むことがある。そこでアイソレートパワーサプライ「Voodoo Lab Pedal Power 2 Plus」を使い、各ペダルへ独立した(電気的に絶縁された)出力からそれぞれ電源ケーブルを配ろう。",
        equipment: [
          {
            id: "power",
            label: "Voodoo Lab Pedal Power 2 Plus(アイソレートパワーサプライ)",
            icon: "PP2+",
            ports: [
              { id: "out1", label: "ISOLATED OUT 1", type: "power", dir: "out" },
              { id: "out2", label: "ISOLATED OUT 2", type: "power", dir: "out" },
              { id: "out3", label: "ISOLATED OUT 3", type: "power", dir: "out" },
            ],
          },
          { id: "comp", label: "MXR Dyna Comp(コンプレッサー)", icon: "DynaComp", ports: [{ id: "dcIn", label: "DC 9V IN", type: "power", dir: "in" }] },
          { id: "drive", label: "Ibanez Tube Screamer(歪み)", icon: "TS9", ports: [{ id: "dcIn", label: "DC 9V IN", type: "power", dir: "in" }] },
          { id: "delay", label: "Boss DD-8(デジタルディレイ)", icon: "DD-8", ports: [{ id: "dcIn", label: "DC 9V IN", type: "power", dir: "in" }] },
        ],
        cablePalette: ["power", "trs", "ts", "usb"],
        correctConnections: [
          { from: "power.out1", to: "comp.dcIn", cable: "power" },
          { from: "power.out2", to: "drive.dcIn", cable: "power" },
          { from: "power.out3", to: "delay.dcIn", cable: "power" },
        ],
        explain:
          "1個の9Vアダプターから『デイジーチェーンケーブル』でタコ足のように複数のペダルへ電気を分ける配線方法は手軽だが、すべてのペダルが電気的に同じ1つのグラウンド(接地)を共有してしまう。Boss DD-8のようなデジタル回路のペダルは、内部のクロック(デジタル処理のタイミング信号)由来のノイズを電源ラインに乗せやすく、これが同じデイジーチェーンを共有するアナログペダルにまで回り込んで『ジー』というノイズの原因になることがある。Voodoo Lab Pedal Power 2 Plusのようなアイソレートパワーサプライは、内部に複数の独立したトランス(または絶縁されたDC-DCコンバーター)を持ち、出力ごとに電気的に分離された(アイソレートされた)電源を供給できるため、1台のノイズが他のペダルに回り込むのを防げる。以前の単元で扱ったEbtech Hum Eliminatorが『音声信号ラインのグラウンドループ』を断ち切る機材だったのに対し、今回のアイソレートパワーサプライは『電源ラインのグラウンドループ』を断ち切る機材、という対比で捉えると理解しやすい。",
      },
    },
    {
      id: "stage_piano_sustain_audio",
      order: 36,
      title: "ステージピアノのサスティンペダルとオーディオ出力を正しく配線する(Nord Stage 4)",
      category: "配線問題",
      hook: "どちらも同じ標準フォーンジャックの形をした端子なのに、片方はペダルのオン/オフを伝えるだけ、もう片方は音声そのもの——挿し間違えると音が出ない、あるいはペダルが効かない事故が起きる。",
      patch: {
        scenario:
          "ステージピアノ「Nord Stage 4」を使ってライブに出演する。サスティンペダル「Nord Triple Pedal」を、Nord Stage 4のSUSTAIN PEDAL端子へ接続し、演奏中に足元でペダルを踏めるようにする。さらに、Nord Stage 4のオーディオ出力(OUTPUT L/R)を、ミキサー「Yamaha MG12XU」のライン入力へ接続して、実際の音をPAに送ろう。",
        equipment: [
          { id: "pedal", label: "Nord Triple Pedal(サスティンペダル)", icon: "TriPed", ports: [{ id: "out", label: "PLUG (TRS)", type: "trs", dir: "out" }] },
          {
            id: "piano",
            label: "Nord Stage 4(ステージピアノ)",
            icon: "Stage4",
            ports: [
              { id: "pedalIn", label: "SUSTAIN PEDAL (TRS対応)", type: "trs", dir: "in" },
              { id: "outL", label: "OUTPUT L (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "lineInL", label: "STEREO IN L (TRS)", type: "trs", dir: "in" },
              { id: "lineInR", label: "STEREO IN R (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "xlr", "midi"],
        correctConnections: [
          { from: "pedal.out", to: "piano.pedalIn", cable: "trs" },
          { from: "piano.outL", to: "mixer.lineInL", cable: "ts" },
          { from: "piano.outR", to: "mixer.lineInR", cable: "ts" },
        ],
        explain:
          "Nord Stage 4のSUSTAIN PEDAL端子は、単純なオン/オフだけの安価なフットスイッチ(TSプラグ)も、half-pedal(踏み込み具合を連続値で伝える)に対応したNord Triple Pedalのような多機能ペダル(TRSプラグ)も受け付けるよう作られているとされる。Triple Pedalはサスティン・ソステヌート・ソフトという3つのペダルの状態を1本のケーブルでまとめて本体に伝える必要があり、そのためにTRSプラグの2系統の信号線を使っているとされる。一方、Nord Stage 4のオーディオ出力(OUTPUT L/R)は公式スペック上『アンバランス、1/4インチ標準フォーン』と案内されており、実はTRSではなくTSのジャック。つまりペダル側と出力側は同じ『標準フォーンジャックに見える』端子でも中身の信号がまったく別物で、物理的には挿さってしまうため『刺さった=正しい接続』とは限らない典型例になっている。ペダルのケーブルを誤ってOUTPUT側に挿してしまうと、当然ながら踏んでも音の伸びが変化せず『壊れた』と勘違いしてしまうトラブルが実際によくある。買う前に、ペダル端子とオーディオ端子が本体のどこにあるか、取扱説明書やパネル表記(SUSTAIN PEDAL / OUTPUT L, R等)を必ず確認する習慣をつけておこう。",
      },
    },
    {
      id: "guitar_synth_13pin",
      order: 37,
      title: "ギターシンセを13ピンケーブルで配線する(Roland GK-3 + GR-55)",
      category: "配線問題",
      hook: "普通のギターケーブルは6本の弦の音を1本にまとめて送るだけ。でも13ピンケーブルは、弦1本1本の音を別々のまま送ってしまう——その違いを配線で体験しよう。",
      patch: {
        scenario:
          "あなたの「Fender Stratocaster」のブリッジ側には、6本の弦の振動をそれぞれ別々に拾える分割ピックアップ「Roland GK-3」が後付けで装着されている。GK-3の「GK OUT(13ピン)」から、ギターシンセサイザー「Roland GR-55」の「GK IN(13ピン)」へ、専用の13ピンケーブルで接続しよう。さらに、ギター本来の通常ピックアップの音も一緒に鳴らしたいので、ギター本体の「GUITAR OUT(TS)」から、GR-55の「GUITAR IN(TS)」へも接続する。最後に、GR-55のステレオ出力(L/R)を、オーディオインターフェース「Universal Audio Apollo x6」のライン入力へ接続しよう。",
        equipment: [
          {
            id: "guitar",
            label: "Fender Stratocaster(GK-3装着)",
            icon: "Strat+GK3",
            ports: [
              { id: "gkOut", label: "GK OUT (13ピン)", type: "gk13pin", dir: "out" },
              { id: "guitarOut", label: "GUITAR OUT (TS, 通常ピックアップ)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "gr55",
            label: "Roland GR-55(ギターシンセサイザー)",
            icon: "GR-55",
            ports: [
              { id: "gkIn", label: "GK IN (13ピン)", type: "gk13pin", dir: "in" },
              { id: "guitarIn", label: "GUITAR IN (TS)", type: "ts", dir: "in" },
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Universal Audio Apollo x6",
            icon: "ApolloX6",
            ports: [
              { id: "lineIn3", label: "LINE IN 3 (TRS)", type: "trs", dir: "in" },
              { id: "lineIn4", label: "LINE IN 4 (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["gk13pin", "ts", "trs", "midi"],
        correctConnections: [
          { from: "guitar.gkOut", to: "gr55.gkIn", cable: "gk13pin" },
          { from: "guitar.guitarOut", to: "gr55.guitarIn", cable: "ts" },
          { from: "gr55.outL", to: "interface.lineIn3", cable: "trs" },
          { from: "gr55.outR", to: "interface.lineIn4", cable: "trs" },
        ],
        explain:
          "ふつうのギターケーブル(TS)は、6本の弦の振動を1つのピックアップでまとめて拾い、1本の音声信号として送る。一方、Roland GK-3のような『分割ピックアップ(ディバイデッド・ピックアップ)』は弦ごとに独立したセンサーを持ち、13ピンケーブル(GKケーブル)で弦1本1本の信号を別々のまま、さらにピックアップを駆動する電源も一緒に送る——これによってGR-55のようなギターシンセサイザーは、弦ごとに音程を検出して個別に音源を鳴らしたり、和音を保ったまま1音だけベンドしたりといった、通常のギターケーブルでは不可能な処理ができる。GK対応の機材の多くは、この13ピンとは別に通常のTS出力も備えており、シンセの音とギター本来のアンプ的な音を混ぜて使えるようになっている——以前の単元(MIDIキーボードと外部音源モジュール)で扱った『MIDIは演奏データ、オーディオケーブルは音そのもの』という区別と同様に、ここでも『弦ごとの生データを送る13ピン』と『音そのものを送るTS/TRS』という役割の異なるケーブルを正しく使い分ける必要がある。",
      },
    },
    {
      id: "ltc_timecode_sync",
      order: 38,
      title: "映像とオーディオをLTCタイムコードで同期する(映画音楽レコーディングセッション)",
      category: "配線問題(プロ環境)",
      hook: "以前の単元で扱ったワードクロックは『デジタル音声のサンプルを揃える時計』だった。今回のLTCタイムコードは、それとは別の『映像の何コマ目かを伝える時計』——似ているようで役割がまったく違う2種類の同期信号を配線しよう。",
      patch: {
        scenario:
          "映画のスコアリング(劇伴)レコーディングセッション。編集済みの映像を再生する「Blackmagic HyperDeck Studio 4K Pro」のLTC OUT(SMPTEタイムコードを音声のような信号として出力する端子)から、シンクロナイザー「Avid Sync HD」のLTC INへ接続する。Sync HDは受け取ったタイムコードをもとに内部で基準クロックを生成し、そのWORD CLOCK OUTから、Pro Tools HDXシステムのインターフェース「Avid HD I/O」のWORD CLOCK INへ接続して、映像のコマ位置とオーディオのサンプルタイミングの両方を1つの基準に揃えよう。",
        equipment: [
          { id: "videoDeck", label: "Blackmagic HyperDeck Studio 4K Pro(映像プレーヤー)", icon: "HyperDeck", ports: [{ id: "ltcOut", label: "LTC OUT (XLR)", type: "ltc", dir: "out" }] },
          {
            id: "syncHD",
            label: "Avid Sync HD(シンクロナイザー)",
            icon: "SyncHD",
            ports: [
              { id: "ltcIn", label: "LTC IN (XLR)", type: "ltc", dir: "in" },
              { id: "wcOut", label: "WORD CLOCK OUT (BNC)", type: "wordclock", dir: "out" },
            ],
          },
          { id: "hdio", label: "Avid HD I/O", icon: "HD I/O", ports: [{ id: "wcIn", label: "WORD CLOCK IN (BNC)", type: "wordclock", dir: "in" }] },
        ],
        cablePalette: ["ltc", "wordclock", "aes", "xlr", "digilink"],
        correctConnections: [
          { from: "videoDeck.ltcOut", to: "syncHD.ltcIn", cable: "ltc" },
          { from: "syncHD.wcOut", to: "hdio.wcIn", cable: "wordclock" },
        ],
        explain:
          "LTC(Longitudinal Time Code)は『何時間何分何秒何コマ目』というSMPTEタイムコードを、音声と同じような波形にエンコードして、通常のオーディオケーブル(ここではXLR)で送れるようにした信号。これをPro Tools側のシンクロナイザーが受け取ることで、DAWの再生位置を映像デッキの再生位置に『追従(チェイス)』させ、映像とオーディオがズレずに再生される。以前の単元(MADI伝送とワードクロック同期)で扱ったワードクロックは、デジタル機材同士がサンプル単位(1秒間に数万回)でタイミングを揃えるための基準信号で、LTCとはまったく別の目的の同期信号——LTCは『映像の何コマ目を再生しているか』というマクロな位置の同期、ワードクロックは『デジタル音声を1サンプルもズレなく記録・再生するため』のミクロな同期、という役割の違いを覚えておくとよい。Avid Sync HDのようなシンクロナイザーは、受け取ったLTCから内部で安定したワードクロックを生成し直してインターフェースへ供給する『両方の同期の橋渡し役』を担っている。この配線を怠ると、長尺の劇伴では時間の経過とともに映像と音楽が少しずつズレていく事故につながる。",
      },
    },
    {
      id: "active_crossover_biamp",
      order: 39,
      title: "アクティブクロスオーバーでバイアンプPAシステムを組む(dbx DriveRack PA2)",
      category: "配線問題(プロ環境)",
      hook: "1台のパワーアンプがフルレンジのスピーカーを丸ごと鳴らしていたこれまでの単元とは違い、ここでは高域と低域を電気的に分けて、別々のアンプ・別々のスピーカーで鳴らす『バイアンプ』を配線しよう。",
      patch: {
        scenario:
          "屋外フェスのステージPAで、ホーンスピーカーとサブウーファーを別々のパワーアンプで駆動する『バイアンプ』構成を組む。ミキサーのMAIN OUTから、スピーカーマネジメントプロセッサー「dbx DriveRack PA2」のINPUTへ接続する。DriveRack PA2はここで2-WAY(高域/低域)のアクティブクロスオーバーとして設定してあり、HIGH OUTから高域用パワーアンプ「QSC PLD4.3(#1)」のINへ、LOW OUTから低域用パワーアンプ「QSC PLD4.3(#2)」のINへ、それぞれ接続する。最後に、高域用アンプのOUTからパッシブスピーカー「JBL SRX815」へ、低域用アンプのOUTからパッシブサブウーファー「JBL SRX828S」へ、スピーカーケーブルで接続しよう。",
        equipment: [
          { id: "crossover", label: "dbx DriveRack PA2(スピーカーマネジメントプロセッサー)", icon: "DriveRackPA2", ports: [
            { id: "input", label: "INPUT (XLR)", type: "xlr", dir: "in" },
            { id: "highOut", label: "HIGH OUT (XLR)", type: "xlr", dir: "out" },
            { id: "lowOut", label: "LOW OUT (XLR)", type: "xlr", dir: "out" },
          ] },
          { id: "mixer", label: "Allen & Heath SQ-5(デジタルミキサー)", icon: "SQ-5", ports: [{ id: "mainOut", label: "MAIN OUT (XLR)", type: "xlr", dir: "out" }] },
          { id: "ampHigh", label: "QSC PLD4.3(パワーアンプ #1, 高域用)", icon: "PLD4.3", ports: [
            { id: "in", label: "CH1 IN (XLR)", type: "xlr", dir: "in" },
            { id: "out", label: "CH1 OUT (Speakon)", type: "speaker", dir: "out" },
          ] },
          { id: "ampLow", label: "QSC PLD4.3(パワーアンプ #2, 低域用)", icon: "PLD4.3", ports: [
            { id: "in", label: "CH1 IN (XLR)", type: "xlr", dir: "in" },
            { id: "out", label: "CH1 OUT (Speakon)", type: "speaker", dir: "out" },
          ] },
          { id: "horn", label: "JBL SRX815(パッシブ2-WAYスピーカー、ホーン担当)", icon: "SRX815", ports: [{ id: "in", label: "IN (Speakon)", type: "speaker", dir: "in" }] },
          { id: "sub", label: "JBL SRX828S(パッシブサブウーファー)", icon: "SRX828S", ports: [{ id: "in", label: "IN (Speakon)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["xlr", "speaker", "trs", "ts"],
        correctConnections: [
          { from: "mixer.mainOut", to: "crossover.input", cable: "xlr" },
          { from: "crossover.highOut", to: "ampHigh.in", cable: "xlr" },
          { from: "crossover.lowOut", to: "ampLow.in", cable: "xlr" },
          { from: "ampHigh.out", to: "horn.in", cable: "speaker" },
          { from: "ampLow.out", to: "sub.in", cable: "speaker" },
        ],
        explain:
          "以前の単元(ライブPAの基本配線)で組んだ構成は、1台のパワーアンプがフルレンジのパッシブスピーカーを丸ごと駆動し、スピーカー内部の『パッシブクロスオーバー』(アンプで増幅した後の大きな電力を、内部の部品で高域・低域に分けてツイーターとウーファーに振り分ける回路)が周波数を分けていた。今回のdbx DriveRack PA2のような『アクティブ(電子)クロスオーバー』は、逆にアンプで増幅する前のライン信号の段階で高域・低域を分割し、それぞれ専用のパワーアンプで別々に増幅してから、専用のスピーカー(ホーン用/サブウーファー用)へ送る——この方式を『バイアンプ(2-WAYの場合)』または『マルチアンプ』と呼ぶ。アクティブクロスオーバー方式の利点は、各アンプが受け持つ周波数帯域が狭くなることで、低域のエネルギーが誤ってホーンドライバーに流れ込んで破損させる事故を防ぎやすくなることや、帯域ごとに個別のリミッター・イコライジングでスピーカーを保護しながら音質を追い込めること。DriveRack PA2はこの他にフィードバック(ハウリング)抑制機能も備えており、ライブPA現場ではスピーカー保護とサウンドチューニングの中核を担う機材として使われている。",
      },
    },
    {
      id: "analog_snake_stagebox",
      order: 40,
      title: "アナログスネークでステージとFOHを配線する(Whirlwind M-24/4)",
      category: "配線問題(プロ環境)",
      hook: "以前の単元で扱ったMADIはデジタルで64ch分をまとめる方式だった。今回のアナログスネークは、各chの信号を最後までアナログのまま、1本の太いケーブルの中に何本も束ねて運ぶ——発想の違いを配線で体感しよう。",
      patch: {
        scenario:
          "小〜中規模のライブハウスで、ステージ上の「Shure SM58」(ボーカル)と「Shure SM57」(ギターアンプ)の音を、客席後方のFOHミキサー「Midas M32」まで届けたい。2本のマイクを、ステージ袖に置いたアナログスネークのステージボックス「Whirlwind M-24/4 ステージボックス」のXLR入力へそれぞれ挿し、ステージボックスからSNAKE OUT(内部に24ch分のマイクケーブルを束ねた、1本の太いスネークケーブルの出口)で、FOH側の「Whirlwind M-24/4 FOHボックス」のSNAKE INへ接続する。FOHボックスの個別のXLR出力から、Midas M32のマイク入力へ、それぞれ接続しよう。",
        equipment: [
          { id: "mic1", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic2", label: "Shure SM57(ギターアンプ)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "stagebox",
            label: "Whirlwind M-24/4 ステージボックス",
            icon: "M24Stage",
            ports: [
              { id: "in1", label: "CH1 IN (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "CH2 IN (XLR)", type: "xlr", dir: "in" },
              { id: "snakeOut", label: "SNAKE OUT(トランク)", type: "snake", dir: "out" },
            ],
          },
          {
            id: "fohbox",
            label: "Whirlwind M-24/4 FOHボックス",
            icon: "M24FOH",
            ports: [
              { id: "snakeIn", label: "SNAKE IN(トランク)", type: "snake", dir: "in" },
              { id: "out1", label: "CH1 OUT (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "CH2 OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "mixer", label: "Midas M32(FOH卓)", icon: "M32", ports: [
            { id: "in1", label: "CH1 IN (XLR)", type: "xlr", dir: "in" },
            { id: "in2", label: "CH2 IN (XLR)", type: "xlr", dir: "in" },
          ] },
        ],
        cablePalette: ["xlr", "snake", "madi", "ethernet"],
        correctConnections: [
          { from: "mic1.out", to: "stagebox.in1", cable: "xlr" },
          { from: "mic2.out", to: "stagebox.in2", cable: "xlr" },
          { from: "stagebox.snakeOut", to: "fohbox.snakeIn", cable: "snake" },
          { from: "fohbox.out1", to: "mixer.in1", cable: "xlr" },
          { from: "fohbox.out2", to: "mixer.in2", cable: "xlr" },
        ],
        explain:
          "アナログスネークは、ステージ上の各マイクの信号線を、変換や圧縮を一切せずアナログのまま、1本の太いトランクケーブルの中に何本も束ねて運ぶ仕組み。ステージボックス側の個別XLR入力とFOHボックス側の個別XLR出力は、内部で1本1本独立した銅線として最初から最後までつながっており、デジタル変換のための電源もクロックの同期も不要——電源を入れなくても機能する『受動的(パッシブ)』な機材である点が、以前の単元で扱ったMidas DL32のようなデジタルステージボックス(MADI)との大きな違い。ただしアナログスネークは信号の本数が増えるほどトランクケーブル自体が太く重くなり、伝送距離が延びるほどノイズや信号劣化の影響も受けやすくなる——これに対しMADIのようなデジタル伝送は、1本の細い同軸(または光)ケーブルで64ch分を劣化なく送れる代わりに、電源とデジタル機器同士のクロック同期が必要になる。小規模なライブハウスのch数であれば扱いやすく壊れにくいアナログスネークが今でも根強く使われており、大規模な現場ではデジタルスネークへの置き換えが進んでいる、という使い分けを覚えておくとよい。",
      },
    },
    {
      id: "midi_merge_box",
      order: 41,
      title: "MIDIマージボックスで2台のコントローラーを1台の音源にまとめる(MIDI Solutions MERGER)",
      category: "配線問題",
      hook: "MIDI OUTを2本、1つのMIDI INに直接挿すことはできない——2つの演奏データを1本のケーブルに『合流』させる専用機材を配線しよう。",
      patch: {
        scenario:
          "ウインドシンセサイザー「Roland Aerophone AE-30」でメロディを、MIDIマスターキーボード「Roland A-88MKII」でコードを、同時に演奏して1台の音源モジュール「Roland INTEGRA-7」を鳴らしたい。しかしINTEGRA-7のMIDI INは1つしかなく、2本のMIDIケーブルを同時に挿すことはできない。そこで「MIDI Solutions MERGER」(MIDIマージボックス)のIN Aに「Roland Aerophone AE-30」のMIDI OUTを、IN Bに「Roland A-88MKII」のMIDI OUTを接続し、MERGERのMIDI OUTから、INTEGRA-7のMIDI INへ、2つの演奏データを1本にまとめて送ろう。",
        equipment: [
          { id: "wind", label: "Roland Aerophone AE-30(ウインドシンセサイザー)", icon: "AE-30", ports: [{ id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" }] },
          { id: "keyboard", label: "Roland A-88MKII(MIDIマスターキーボード)", icon: "A-88", ports: [{ id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" }] },
          {
            id: "merger",
            label: "MIDI Solutions MERGER(MIDIマージボックス)",
            icon: "Merger",
            ports: [
              { id: "inA", label: "MIDI IN A", type: "midi", dir: "in" },
              { id: "inB", label: "MIDI IN B", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT(合流後)", type: "midi", dir: "out" },
            ],
          },
          { id: "module", label: "Roland INTEGRA-7(音源モジュール)", icon: "INTGR7", ports: [{ id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" }] },
        ],
        cablePalette: ["midi", "usb", "trs", "xlr"],
        correctConnections: [
          { from: "wind.midiOut", to: "merger.inA", cable: "midi" },
          { from: "keyboard.midiOut", to: "merger.inB", cable: "midi" },
          { from: "merger.midiOut", to: "module.midiIn", cable: "midi" },
        ],
        explain:
          "5ピンMIDIは基本的に『1つのOUTから1つのINへ』という一方向・一対一の通信を前提にした規格で、2本のMIDI OUTケーブルを無理やり1つのMIDI INに挿しても、電気的に信号がぶつかり合い正常に機能しない。以前の単元(MIDIキーボードと外部音源モジュール)で登場した『MIDI THRU』端子は、受け取った1つの演奏データをそのまま複製して別の機材にも送る(1つのソースを複数の音源に分配する)ための端子で、今回のように『複数のソースを1つの音源にまとめたい』場合には使えない。MIDI Solutions MERGERのようなマージボックスは、2系統(またはそれ以上)のMIDIメッセージを、ノートの取りこぼしや文字化けが起きないよう電子的に正しく調停(インターリーブ)しながら1本のMIDIストリームに合流させる専用機材。USB-MIDI接続(以前の単元で扱ったAkai MPK Mini mk3など)であれば、PC・DAW側のソフトウェアが複数のUSB-MIDIデバイスを自動的にマージしてくれることが多いが、今回のようにハードウェア音源モジュール自体にMIDI INが1つしかない場合は、このような物理的なマージボックスが必要になる。",
      },
    },
    {
      id: "ipad_mobile_rig",
      order: 42,
      title: "iPadでモバイル録音リグを組む(iRig Pro Duo I/O + USBハブ)",
      category: "配線問題",
      hook: "iPadの端子は1つしかないのに、オーディオインターフェースとMIDIキーボードを同時に使いたい——『給電付きハブ』を挟む理由を配線しながら理解しよう。",
      patch: {
        scenario:
          "外出先のカフェで、USB-C端子を1つだけ備えた「iPad Pro」を使ってモバイル録音をしたい。オーディオインターフェース「IK Multimedia iRig Pro Duo I/O」と、USB-MIDIキーボード「Akai Professional MPK Mini mk3」を同時に接続するため、給電機能付きのUSB-Cハブ「Anker PowerExpand USBハブ(バスパワード)」を使う。ハブのUPSTREAM OUT(iPad側への出力)を、iPad ProのUSB-C INへ接続する。ハブの空いている2つの入力ポートに、iRig Pro Duo I/OのUSB OUTと、MPK Mini mk3のUSB OUTを、それぞれ接続しよう。",
        equipment: [
          { id: "ipad", label: "iPad Pro(USB-C)", icon: "iPadPro", ports: [{ id: "usbIn", label: "USB-C IN", type: "usb", dir: "in" }] },
          {
            id: "hub",
            label: "Anker PowerExpand USBハブ(バスパワード)",
            icon: "USBHub",
            ports: [
              { id: "upstreamOut", label: "UPSTREAM OUT(iPad側)", type: "usb", dir: "out" },
              { id: "deviceIn1", label: "DEVICE IN 1", type: "usb", dir: "in" },
              { id: "deviceIn2", label: "DEVICE IN 2", type: "usb", dir: "in" },
            ],
          },
          { id: "interface", label: "IK Multimedia iRig Pro Duo I/O", icon: "iRigProDuo", ports: [{ id: "usbOut", label: "USB OUT", type: "usb", dir: "out" }] },
          { id: "keyboard", label: "Akai Professional MPK Mini mk3(USB-MIDIキーボード)", icon: "MPKmini", ports: [{ id: "usbOut", label: "USB OUT", type: "usb", dir: "out" }] },
        ],
        cablePalette: ["usb", "midi", "trs", "lightning"],
        correctConnections: [
          { from: "hub.upstreamOut", to: "ipad.usbIn", cable: "usb" },
          { from: "interface.usbOut", to: "hub.deviceIn1", cable: "usb" },
          { from: "keyboard.usbOut", to: "hub.deviceIn2", cable: "usb" },
        ],
        explain:
          "USB-C端子を備えたiPad Proは、Lightning仕様の旧型iPadで必要だった『Lightning - USB 3カメラアダプタ』なしに、USB-C機器を直接挿せる。ただし端子自体は1つしかないため、オーディオインターフェースとMIDIキーボードを同時に使いたい場合はUSBハブで分岐する必要がある——このとき注意したいのが『給電(セルフパワード/バスパワード対応)』の有無で、給電機能のない安価なハブでは複数のUSB機器を同時に動かすだけの電力が足りず、オーディオインターフェースの音切れやノイズ、機器の認識不良につながりやすい。以前の単元(USB-MIDIキーボードをDAWに直結する)で扱った『MIDIキーボードのUSBとオーディオインターフェースのUSBは別の役割』という原則はここでも変わらず、両方とも同じiPadの1つの端子に集約されるだけで、演奏データとオーディオ信号がそれぞれ独立してやり取りされている点は変わらない。IK Multimedia iRig Pro Duo I/Oのような『iOS対応』を掲げるオーディオインターフェースは、ドライバー不要でOS標準機能だけで認識されるクラスコンプライアント設計になっており、宅録用に買ったUSBオーディオインターフェースをそのままモバイル環境でも使い回せることが多いが、機種によっては消費電流の関係でiOSでの動作が保証されていない場合もあるため、購入前にメーカーのiOS対応表を確認しておくとよい。",
      },
    },
    {
      id: "dante_network_audio_stagebox",
      order: 43,
      title: "Danteネットワークオーディオでステージボックスと録音システムを配線する(Yamaha Rio3224-D2)",
      category: "配線問題(プロ環境)",
      hook: "MADIは専用の同軸ケーブル1本で音声を送ったが、Danteは『ふつうのLANケーブルとネットワークスイッチ』で音声を送る。IT機材みたいな配線を体験しよう。",
      patch: {
        scenario:
          "多目的ホールでのレコーディング。ステージ上の「Yamaha Rio3224-D2」(Dante対応I/Oラック)から、Dante(音声を伝送できるネットワーク規格)対応のネットワークスイッチ「Netgear GS110TP(Dante Certified/QoS対応スイッチ)」を経由して、録音用の「Mac Studio(Dante Virtual Soundcardをインストール済み)」まで音声を送りたい。Rio3224-D2のPRIMARY OUTからスイッチのPORT 1へ、スイッチのPORT 2からMac StudioのETHERNET INへ、それぞれLANケーブルで接続しよう。",
        equipment: [
          { id: "stagebox", label: "Yamaha Rio3224-D2(Dante I/Oラック)", icon: "Rio3224", ports: [{ id: "primaryOut", label: "PRIMARY OUT (Dante, RJ45)", type: "ethernet", dir: "out" }] },
          {
            id: "switch",
            label: "Netgear GS110TP(Dante Certifiedスイッチ)",
            icon: "Switch",
            ports: [
              { id: "port1", label: "PORT 1 (RJ45)", type: "ethernet", dir: "in" },
              { id: "port2", label: "PORT 2 (RJ45)", type: "ethernet", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac Studio(Dante Virtual Soundcard導入済み)", icon: "MacStudio", ports: [{ id: "ethIn", label: "ETHERNET IN (RJ45)", type: "ethernet", dir: "in" }] },
        ],
        cablePalette: ["ethernet", "madi", "wordclock", "usb", "xlr"],
        correctConnections: [
          { from: "stagebox.primaryOut", to: "switch.port1", cable: "ethernet" },
          { from: "switch.port2", to: "mac.ethIn", cable: "ethernet" },
        ],
        explain:
          "Dante(ダンテ)は、音声をIPネットワークのパケットに変換して伝送するデジタルオーディオ規格で、専用ケーブルではなく一般的なCAT5e/CAT6のLANケーブルと、ネットワークスイッチをそのまま流用できるのが最大の特徴。ただし『何でもいいから繋げばいい』わけではなく、音声が途切れないよう、QoS(通信の優先制御)に対応した『Dante Certified』スイッチを使うのが実務上の基本(一般的な安価なスイッチでも小規模なら動くことはあるが、チャンネル数が増えたり他の通信と混在すると音切れのリスクが上がる)。以前の単元で扱ったMADIが『1本のケーブルで機器同士を直結する専用の伝送路』だったのに対し、Danteは『既存のネットワークインフラの上に何百chもの音声を自由にルーティングできる』点が対照的。PC側は物理的な専用インターフェースカードがなくても、Dante Virtual Soundcardのようなソフトウェアがあれば標準のEthernetポートでDanteネットワークに参加できる。",
      },
    },
    {
      id: "vocoder_carrier_modulator",
      order: 44,
      title: "ボコーダーのキャリア/モジュレーター配線をする(Behringer VC340 + アナログシンセ)",
      category: "配線問題",
      hook: "ロボットボイスの正体は『2つの別々の入力』——音程を作る信号と、声の成分を作る信号を、それぞれ違う入力に挿さないと効果は生まれない。",
      patch: {
        scenario:
          "「Behringer VC340」ボコーダーを使って、ロボットのような声のエフェクトを作りたい。アナログシンセ「Roland SE-02」を、音程のもとになる音(キャリア)としてVC340のEXT SYNTH INへ接続する。あなたの声(モジュレーター、声の成分)は「Shure SM58」でVC340のMIC INへ接続する。VC340が作り出したステレオの出力を、ミキサー「Yamaha MG12XU」のCH1・CH2へ送ろう。",
        equipment: [
          { id: "synth", label: "Roland SE-02(アナログシンセ)", icon: "SE-02", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          { id: "mic", label: "Shure SM58", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "vocoder",
            label: "Behringer VC340(ボコーダー)",
            icon: "VC340",
            ports: [
              { id: "carrierIn", label: "EXT SYNTH IN (TS, キャリア入力)", type: "ts", dir: "in" },
              { id: "micIn", label: "MIC IN (XLR, モジュレーター入力)", type: "xlr", dir: "in" },
              { id: "outL", label: "OUTPUT L (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "ch1In", label: "CH1 LINE IN (TS)", type: "ts", dir: "in" },
              { id: "ch2In", label: "CH2 LINE IN (TS)", type: "ts", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "xlr", "trs", "midi"],
        correctConnections: [
          { from: "synth.out", to: "vocoder.carrierIn", cable: "ts" },
          { from: "mic.out", to: "vocoder.micIn", cable: "xlr" },
          { from: "vocoder.outL", to: "mixer.ch1In", cable: "ts" },
          { from: "vocoder.outR", to: "mixer.ch2In", cable: "ts" },
        ],
        explain:
          "ボコーダーは『キャリア(carrier、搬送波)』と『モジュレーター(modulator、変調波)』という性質の違う2つの入力を掛け合わせて音を作る。キャリアはRoland SE-02のような音程のはっきりした持続音(オルガンやシンセの和音がよく使われる)で、これが最終的な『音程・音高』を決める。モジュレーターはマイクに入った自分の声で、これが『あ・い・う』のような子音・母音の成分(フォルマント)を提供する。VC340の内部では声を複数の周波数帯に分析し、その帯域ごとの音量変化をキャリア信号に適用することでロボットボイスが生まれる——マイクをキャリア入力に、シンセをモジュレーター入力に挿し違えると、この効果はまったく発生しない典型的な初心者のミスなので、どちらの入力がどちらの役割かを覚えておくことが重要。",
      },
    },
    {
      id: "midi_clock_sync_sequencer_drum",
      order: 45,
      title: "MIDIクロックでシーケンサーとドラムマシンのテンポを同期する(Elektron Digitakt + Roland TR-8S)",
      category: "配線問題",
      hook: "以前の単元ではMIDIケーブルで『どの鍵盤を弾いたか』という演奏データを送ったが、今回送るのは『テンポの拍』だけ——ノート情報を送らないMIDI配線もある。",
      patch: {
        scenario:
          "「Elektron Digitakt」をマスター(基準となるテンポを発信する側)にして、「Roland TR-8S」をスレーブ(外部からのテンポに合わせる側、あらかじめ本体設定でMIDI Sync=Externalにしておく)にしたい。DigitaktのMIDI OUTから、TR-8SのMIDI INへ接続してテンポ情報(MIDIクロック)を送る。さらに、Digitakt・TR-8Sそれぞれのメイン出力を、ミキサー「Yamaha MG12XU」のCH1・CH2へ送って音を出せるようにしよう。",
        equipment: [
          {
            id: "digitakt",
            label: "Elektron Digitakt(マスターシーケンサー)",
            icon: "Digitakt",
            ports: [
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
              { id: "outL", label: "MAIN OUT L (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "MAIN OUT R (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "tr8s",
            label: "Roland TR-8S(リズムマシン)",
            icon: "TR-8S",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "outL", label: "MASTER OUT L (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "MASTER OUT R (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "ch1L", label: "CH1 L IN (TS)", type: "ts", dir: "in" },
              { id: "ch1R", label: "CH1 R IN (TS)", type: "ts", dir: "in" },
              { id: "ch2L", label: "CH2 L IN (TS)", type: "ts", dir: "in" },
              { id: "ch2R", label: "CH2 R IN (TS)", type: "ts", dir: "in" },
            ],
          },
        ],
        cablePalette: ["midi", "ts", "trs", "usb"],
        correctConnections: [
          { from: "digitakt.midiOut", to: "tr8s.midiIn", cable: "midi" },
          { from: "digitakt.outL", to: "mixer.ch1L", cable: "ts" },
          { from: "digitakt.outR", to: "mixer.ch1R", cable: "ts" },
          { from: "tr8s.outL", to: "mixer.ch2L", cable: "ts" },
          { from: "tr8s.outR", to: "mixer.ch2R", cable: "ts" },
        ],
        explain:
          "MIDIケーブルが運べるのは演奏データ(ノートオン/オフ)だけではない。MIDIクロックは『1拍を24分割したタイミングパルス』と『再生の開始・停止』の情報で、これを送ることで複数の機材のテンポをサンプル単位でぴったり揃えられる。ケーブルを挿すだけでなく、受け取る側(ここではTR-8S)の設定を『外部クロック待ち』に切り替えておかないと、機材同士がケーブルで繋がっていても同期しない点に注意——ケーブルは同期の必要条件であって、それだけでは十分条件にならない。以前の『MIDIキーボードと外部音源モジュールを配線する』単元で扱ったMIDIノート情報とは役割がまったく異なり、TR-8S自身が持つパターンはそのまま鳴りつつ、テンポだけがDigitakt側に追従する。なお、MIDIとよく似た5ピンDINコネクタを使う古い規格に『DIN Sync(Roland独自のテンポ同期方式)』があるが、電気的な信号形式がMIDIとは別物で互換性がないため、機材の対応規格を確認せずに繋いでも同期しない。",
      },
    },
    {
      id: "edrum_trigger_module",
      order: 46,
      title: "電子ドラムのトリガー配線とモジュール接続をする(Roland TD-27KV)",
      category: "配線問題",
      hook: "叩く場所の数だけケーブルが増える——電子ドラムは『パッドとモジュールを1対1でつなぐ』配線パズル。",
      patch: {
        scenario:
          "電子ドラムキット「Roland TD-27KV」をセットアップする。キックパッド「KD-200」、スネアパッド「PD-140DS」、タムパッド「PD-120」を、それぞれ専用のトリガーケーブル(TSフォーンケーブル)でドラム音源モジュール「TD-27」のTRIGGER INPUTへ接続する。最後に、TD-27のMASTER OUT(L/R)を、オーディオインターフェース「Focusrite Scarlett 2i2」のライン入力へ送って、PCに録音できるようにしよう。",
        equipment: [
          { id: "kick", label: "Roland KD-200(キックパッド)", icon: "KD-200", ports: [{ id: "out", label: "TRIGGER OUT (TS)", type: "ts", dir: "out" }] },
          { id: "snare", label: "Roland PD-140DS(スネアパッド)", icon: "PD-140DS", ports: [{ id: "out", label: "TRIGGER OUT (TS)", type: "ts", dir: "out" }] },
          { id: "tom", label: "Roland PD-120(タムパッド)", icon: "PD-120", ports: [{ id: "out", label: "TRIGGER OUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "module",
            label: "Roland TD-27(ドラム音源モジュール)",
            icon: "TD-27",
            ports: [
              { id: "kickIn", label: "TRIGGER IN: KICK (TS)", type: "ts", dir: "in" },
              { id: "snareIn", label: "TRIGGER IN: SNARE (TS)", type: "ts", dir: "in" },
              { id: "tomIn", label: "TRIGGER IN: TOM1 (TS)", type: "ts", dir: "in" },
              { id: "outL", label: "MASTER OUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "MASTER OUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 2i2",
            icon: "2i2",
            ports: [
              { id: "lineInL", label: "LINE IN 1 (TRS)", type: "trs", dir: "in" },
              { id: "lineInR", label: "LINE IN 2 (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "xlr", "midi"],
        correctConnections: [
          { from: "kick.out", to: "module.kickIn", cable: "ts" },
          { from: "snare.out", to: "module.snareIn", cable: "ts" },
          { from: "tom.out", to: "module.tomIn", cable: "ts" },
          { from: "module.outL", to: "interface.lineInL", cable: "trs" },
          { from: "module.outR", to: "interface.lineInR", cable: "trs" },
        ],
        explain:
          "電子ドラムのパッドは、叩いたときの振動をピエゾセンサーなどで電気信号に変換し、一般的なTSフォーン(アンバランス)のトリガーケーブルでモジュールへ送る。生ドラムのマイキング(以前の単元)と違い、パッドの数だけモジュール側にも個別のTRIGGER INPUTがあり、『どのパッドをどの入力に挿したか』をモジュール側の設定でも指定して初めて正しい音色が鳴る(例えばキックのケーブルをスネアの入力に挿すと、キックを踏んだのにスネアの音が鳴ってしまう)。モジュールが内部で生成した音は最終的に『ふつうのオーディオ信号』としてMASTER OUTから出力されるため、そこから先はアコースティック楽器を録音するときと同じように、オーディオケーブルでインターフェースへ送ればよい。",
      },
    },
    {
      id: "reamp_di_recording",
      order: 47,
      title: "リアンプ配線でドライ録音をもう一度アンプに送り直す(Radial ProRMP)",
      category: "配線問題(プロ環境)",
      hook: "録音した『味のない』ドライなギター音を、後からもう一度アンプに送り込んで録り直す——『リアンプ』という一見遠回りなテクニックを配線してみよう。",
      patch: {
        scenario:
          "ギター録音で、まずアンプを通さない『ドライ』な信号をDIボックス経由でそのままインターフェースに録音しておいた(この単元では録音済みとする)。後日、そのドライなトラックをオーディオインターフェース「Universal Audio Apollo x6」のライン出力から、リアンプボックス「Radial ProRMP」のINPUTへ送る。ProRMPは、ライン信号をギターアンプが求めるHi-Z(ハイインピーダンス)の楽器信号に変換してくれる。ProRMPのOUTPUTから、ギターアンプ「Marshall JCM800」のINPUTへ接続し、アンプで鳴らした音を改めてマイクで録り直せるようにしよう。",
        equipment: [
          { id: "interface", label: "Universal Audio Apollo x6", icon: "ApolloX6", ports: [{ id: "lineOut", label: "LINE OUT 1 (TRS, ドライトラック再生)", type: "trs", dir: "out" }] },
          {
            id: "reamp",
            label: "Radial ProRMP(パッシブ・リアンプボックス)",
            icon: "ProRMP",
            ports: [
              { id: "input", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "output", label: "OUTPUT (TS, Hi-Z)", type: "ts", dir: "out" },
            ],
          },
          { id: "amp", label: "Marshall JCM800(ギターアンプヘッド)", icon: "JCM800", ports: [{ id: "input", label: "INPUT (TS)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "xlr", "speaker"],
        correctConnections: [
          { from: "interface.lineOut", to: "reamp.input", cable: "trs" },
          { from: "reamp.output", to: "amp.input", cable: "ts" },
        ],
        explain:
          "リアンプ(Re-amping)とは、一度ドライ(アンプを通さない生の音)で録音しておいたギターやベースのトラックを、後からアンプに『再生』として送り込み、マイキングを変えたり別のアンプを試したりしながら好きなだけ録り直せるテクニック。インターフェースのライン出力は電圧が大きく、そのままギターアンプのインプットに挿すと信号が大きすぎたりインピーダンス(電気的な抵抗の性質)が合わず本来の音にならないため、Radial ProRMPのようなリアンプボックスでライン信号をギター本来のHi-Z信号相当に変換する。ProRMPは電源不要の『パッシブ』設計で、内部のトランスによってライン→Hi-Z変換とグラウンドループ(アース回路の電位差によるハムノイズ)の遮断を同時に行う。以前の単元で扱ったDI(楽器信号→ライン信号)とは逆方向の変換を行っている点も合わせて覚えておくとよい。",
      },
    },
    {
      id: "immersive_atmos_monitor_setup",
      order: 48,
      title: "イマーシブ(Dolby Atmos)モニタリングのスピーカー配置を配線する",
      category: "配線問題(プロ環境)",
      hook: "L/Rの2本だけでは終わらない——天井のスピーカーまで含めた立体的なモニター環境を、多ch出力インターフェースから配線しよう。",
      patch: {
        scenario:
          "Dolby Atmosでの立体音響(イマーシブオーディオ)ミックスに対応するため、7.1.4ch(床面7ch+LFE1ch+天井4ch)のモニター環境を組む。多ch出力に対応したオーディオインターフェース「Universal Audio Apollo x16」から、床面のフロントL/C/R、サラウンドLs/Rs、リアRls/Rrs、そしてサブウーファー(LFE)、天井に設置した4台のハイトスピーカー(Height L/R、Rear Height L/R)へ、それぞれ個別のライン出力で接続する。今回は代表として、フロントL/C/R、サブウーファー、天井のHeight L/Rの6系統を配線しよう。",
        equipment: [
          {
            id: "interface",
            label: "Universal Audio Apollo x16",
            icon: "ApolloX16",
            ports: [
              { id: "outL", label: "LINE OUT 1 (FRONT L, TRS)", type: "trs", dir: "out" },
              { id: "outC", label: "LINE OUT 2 (CENTER, TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "LINE OUT 3 (FRONT R, TRS)", type: "trs", dir: "out" },
              { id: "outSub", label: "LINE OUT 4 (LFE/SUB, TRS)", type: "trs", dir: "out" },
              { id: "outHL", label: "LINE OUT 5 (HEIGHT L, TRS)", type: "trs", dir: "out" },
              { id: "outHR", label: "LINE OUT 6 (HEIGHT R, TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "spkL", label: "Genelec 8341(フロントL)", icon: "8341", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkC", label: "Genelec 8341(センター)", icon: "8341", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Genelec 8341(フロントR)", icon: "8341", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "sub", label: "Genelec 7360(サブウーファー)", icon: "7360", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "heightL", label: "Genelec 8330(天井 Height L)", icon: "8330", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "heightR", label: "Genelec 8330(天井 Height R)", icon: "8330", ports: [{ id: "in", label: "IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["trs", "xlr", "speaker", "rca"],
        correctConnections: [
          { from: "interface.outL", to: "spkL.in", cable: "trs" },
          { from: "interface.outC", to: "spkC.in", cable: "trs" },
          { from: "interface.outR", to: "spkR.in", cable: "trs" },
          { from: "interface.outSub", to: "sub.in", cable: "trs" },
          { from: "interface.outHL", to: "heightL.in", cable: "trs" },
          { from: "interface.outHR", to: "heightR.in", cable: "trs" },
        ],
        explain:
          "Dolby Atmosのような立体音響(イマーシブオーディオ)のミックスは、これまでの単元で扱ってきたステレオ(L/R)やサラウンド5.1chと違い、天井方向のスピーカー(ハイトチャンネル)を含めた多数のスピーカーを同時にモニターする必要がある。そのぶん、モニターコントローラーやオーディオインターフェースには『チャンネル数の多い出力』が求められ、Apollo x16のような多ch出力対応の機種が使われることが多い。配線自体は1本1本『インターフェースの出力ch』と『対応する位置のスピーカーの入力』をTRSやXLRのライン接続でつなぐだけで、以前の単元(モニターコントローラーで複数スピーカーを切り替える)の考え方の延長線上にある——ただし本数が一気に増えるため、どの出力がどの位置のスピーカーに対応しているかをケーブルにラベルを付けて管理することが実務上重要になる。天井のスピーカーは、設置の都合上イネーブルドスピーカー(Dolby Atmos用に天井方向へ反射音を出す専用モデル)を使うケースもあるが、この単元では直接天井に設置するモデルとして配線した。",
      },
    },
    {
      id: "digital_mixer_usb_multitrack",
      order: 49,
      title: "デジタルミキサーのUSBマルチトラック録音とバーチャルサウンドチェックを配線する(Behringer X32)",
      category: "配線問題(プロ環境)",
      hook: "本番前に『昨日録音した音』を流しながらPA卓のリハーサルができる——USB1本で『全ch録音』と『全ch再生』を同時にこなす配線を体験しよう。",
      patch: {
        scenario:
          "ライブハウスでのPA作業。デジタルミキサー「Behringer X32」の全32chを、内蔵のUSB経由でノートPC(録音用DAWソフトを起動)へ丸ごと録音しつつ、後日そのマルチトラック音源をPCからX32のUSB入力へ送り返して、本番と同じフェーダー操作でリハーサル(バーチャルサウンドチェック)ができるようにしたい。X32のUSB(録音/再生兼用、双方向)から、ノートPCのUSBへ接続しよう。",
        equipment: [
          { id: "mixer", label: "Behringer X32(デジタルミキサー)", icon: "X32", ports: [{ id: "usb", label: "USB AUDIO(32IN/32OUT, 双方向)", type: "usb", dir: "out" }] },
          { id: "pc", label: "ノートPC(DAW起動済み)", icon: "PC", ports: [{ id: "usbIn", label: "USB", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["usb", "ethernet", "xlr", "trs"],
        correctConnections: [{ from: "mixer.usb", to: "pc.usbIn", cable: "usb" }],
        explain:
          "Behringer X32のようなデジタルミキサーは、内蔵のUSBオーディオインターフェース機能によって、32chすべてのマイク入力を個別にUSB1本でPCへ丸ごと録音できる(マルチトラックレコーディング)。さらに同じUSB経路は再生方向にも対応しており、録音した32chの音源をPC側からもう一度X32へ送り返せば、実際のバンドがいなくても『本番と同じチャンネル構成』でフェーダーバランスやエフェクトの作り込みをリハーサルできる——これを『バーチャルサウンドチェック』と呼ぶ。配線自体はUSBケーブル1本だけとシンプルだが、以前の単元で扱ったADAT(8ch単位)やDante(ネットワーク経由)と違い、X32のUSBは『そのミキサー専用の32ch入出力』という位置づけで、他の機種と混在させる規格ではない点に注意。本番当日は、この同じUSB接続を使って全chをバックアップ録音しておくことも一般的で、トラブル対応や後日のミックスにも活用できる。",
      },
    },
    {
      id: "radio_hybrid_mixminus",
      order: 50,
      title: "ラジオ電話出演のミックスマイナス配線を組む(JK Audio Broadcast Host)",
      category: "配線問題(プロ環境)",
      hook: "電話の相手に自分の声をそのまま返すと、コンマ数秒の遅れで自分の声が『こだま』のように聞こえてしまう——それを防ぐ『ミックスマイナス』という考え方を配線しながら理解しよう。",
      patch: {
        scenario:
          "小さなラジオ番組の収録。デジタルミキサー「Behringer XR18」で、パーソナリティ2人のマイクと電話出演者の声をまとめている。あらかじめXR18のAUX SEND 1には、電話出演者のチャンネルだけをミュートし、それ以外の全チャンネル(パーソナリティ2人の声)を送るよう設定済み(これを『N-1(マイナスワン)ミックス』と呼ぶ)。このAUX SEND 1を、電話ハイブリッド「JK Audio Broadcast Host」のSEND IN(電話回線へ送る音の入力)へ接続し、Broadcast HostのOUTPUT(電話回線から届いた、相手の声だけが出てくる出力)を、XR18の空いているチャンネル(CH8)のマイク/ライン入力へ接続して、番組全体の音にミックスしよう。",
        equipment: [
          {
            id: "mixer",
            label: "Behringer XR18(デジタルミキサー)",
            icon: "XR18",
            ports: [
              { id: "auxSend", label: "AUX SEND 1 (XLR)", type: "xlr", dir: "out" },
              { id: "ch8In", label: "CH8 MIC/LINE IN (XLR)", type: "xlr", dir: "in" },
            ],
          },
          {
            id: "hybrid",
            label: "JK Audio Broadcast Host(電話ハイブリッド)",
            icon: "BCHost",
            ports: [
              { id: "sendIn", label: "SEND IN (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "OUTPUT (XLR, 相手の声のみ)", type: "xlr", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "rca"],
        correctConnections: [
          { from: "mixer.auxSend", to: "hybrid.sendIn", cable: "xlr" },
          { from: "hybrid.out", to: "mixer.ch8In", cable: "xlr" },
        ],
        explain:
          "電話ハイブリッドは、1本の電話回線で『こちらの声を送る』『相手の声を受け取る』を同時にこなす機材。もしAUX SEND 1に電話出演者自身のチャンネルまで混ぜて送ってしまうと、相手は自分の声を(電話回線とスタジオ側の遅延を挟んで)少し遅れて聞くことになり、強いエコーやハウリングの原因になる。そこで、送り出すミックスからは電話出演者本人のチャンネルだけを抜いた『ミックスマイナス(N-1ミックス)』を作ってSEND INへ送るのが放送・配信の定石。Broadcast HostのOUTPUTから出てくるのは相手の声だけなので、これを空いているチャンネルに立てれば、パーソナリティ2人の声と電話出演者の声が1つのミックスとしてXR18でまとまり、そのままオンエアや配信に使える。この『自分自身の声だけを抜いて相手に返す』という考え方は、Zoomなどのオンライン会議で相手側にハウリングのある音を返さないための処理にも応用されている。",
      },
    },
    {
      id: "loop_switcher_pedalboard",
      order: 51,
      title: "ループスイッチャーで複数エフェクターを一括切替する(Boss ES-8)",
      category: "配線問題",
      hook: "エフェクター1個ずつを直列につなぐと、足元でバイパスを踏み間違えるだけで音が止まる——『ループスイッチャー』で複数のペダルをワンタッチで一括オン/オフする配線を体験しよう。",
      patch: {
        scenario:
          "ギタリストが、歪み系「Boss DS-1」・モジュレーション系「Boss CE-2W」・ディレイ「Boss DD-8」の3台のペダルを、ループスイッチャー「Boss ES-8」の個別ループに接続して、フットスイッチ1つで好きな組み合わせをオン/オフできるようにしたい。ギターをES-8のINPUTへ、LOOP 1 SEND/RETURNにDS-1、LOOP 2 SEND/RETURNにCE-2W、LOOP 3 SEND/RETURNにDD-8を接続し、最後にES-8のOUTPUTをギターアンプ「Fender '65 Twin Reverb」のINPUTへ送ろう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT", type: "ts", dir: "out" }] },
          {
            id: "switcher",
            label: "Boss ES-8(ループスイッチャー)",
            icon: "ES-8",
            ports: [
              { id: "input", label: "INPUT", type: "ts", dir: "in" },
              { id: "loop1Send", label: "LOOP 1 SEND", type: "ts", dir: "out" },
              { id: "loop1Return", label: "LOOP 1 RETURN", type: "ts", dir: "in" },
              { id: "loop2Send", label: "LOOP 2 SEND", type: "ts", dir: "out" },
              { id: "loop2Return", label: "LOOP 2 RETURN", type: "ts", dir: "in" },
              { id: "loop3Send", label: "LOOP 3 SEND", type: "ts", dir: "out" },
              { id: "loop3Return", label: "LOOP 3 RETURN", type: "ts", dir: "in" },
              { id: "output", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          { id: "drive", label: "Boss DS-1(ディストーション)", icon: "DS-1", ports: [{ id: "in", label: "IN", type: "ts", dir: "in" }, { id: "out", label: "OUT", type: "ts", dir: "out" }] },
          { id: "mod", label: "Boss CE-2W(コーラス)", icon: "CE-2W", ports: [{ id: "in", label: "IN", type: "ts", dir: "in" }, { id: "out", label: "OUT", type: "ts", dir: "out" }] },
          { id: "delay", label: "Boss DD-8(ディレイ)", icon: "DD-8", ports: [{ id: "in", label: "IN", type: "ts", dir: "in" }, { id: "out", label: "OUT", type: "ts", dir: "out" }] },
          { id: "amp", label: "Fender '65 Twin Reverb", icon: "TwinRvb", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "midi"],
        correctConnections: [
          { from: "guitar.out", to: "switcher.input", cable: "ts" },
          { from: "switcher.loop1Send", to: "drive.in", cable: "ts" },
          { from: "drive.out", to: "switcher.loop1Return", cable: "ts" },
          { from: "switcher.loop2Send", to: "mod.in", cable: "ts" },
          { from: "mod.out", to: "switcher.loop2Return", cable: "ts" },
          { from: "switcher.loop3Send", to: "delay.in", cable: "ts" },
          { from: "delay.out", to: "switcher.loop3Return", cable: "ts" },
          { from: "switcher.output", to: "amp.in", cable: "ts" },
        ],
        explain:
          "ループスイッチャーは、複数のエフェクターをそれぞれ独立した『ループ(SEND/RETURN)』に接続しておき、フットスイッチ1つでそのループを丸ごとオン/オフできる機材。ペダルを1台ずつ直列(シリアル)につなぐ従来のペダルボードだと、足元でバイパスを1つずつ踏み替える必要があり、踏み忘れや誤操作が起きやすいうえ、ケーブルの本数が増えるほど音質劣化(バッファーの重ね掛かりやノイズ)のリスクも上がる。Boss ES-8のようなループスイッチャーなら、あらかじめ『Aメロは歪みだけ』『サビは歪み+ディレイ』のようにパッチ(組み合わせ)を登録しておき、曲中でボタン1つで一括切替できる。ES-8自体はMIDIの送受信にも対応しており、MIDI対応のペダルであれば音色そのものの呼び出しまで同時に自動化できるが、今回のシンプルな構成ではMIDIケーブルは登場しない。",
      },
    },
    {
      id: "midi_thru_daisychain",
      order: 52,
      title: "MIDI THRUで音源モジュールをデイジーチェーン接続する(Roland INTEGRA-7 + JV-1080)",
      category: "配線問題",
      hook: "1本のMIDIケーブルからでも、THRU端子を数珠つなぎにすれば複数の音源を同時に鳴らせる——レイヤーサウンドの裏側にある配線を体験しよう。",
      patch: {
        scenario:
          "MIDIマスターキーボード「Roland A-88MKII」を弾いて、2台の音源モジュール「Roland INTEGRA-7」と「Roland JV-1080」を同時に鳴らし、2つの音色を重ねた『レイヤーサウンド』を作りたい。A-88MKIIのMIDI OUTから、まずINTEGRA-7のMIDI INへ演奏データを送る。INTEGRA-7のMIDI THRU(入ってきたデータをそのまま複製して転送する端子)から、JV-1080のMIDI INへケーブルをつなぎ、1本のキーボードから2台を同時に演奏できるようにしよう。さらに、INTEGRA-7とJV-1080それぞれの音声出力を、ミキサー「Yamaha MG12XU」の空いているチャンネルへ立てて音を混ぜよう。",
        equipment: [
          { id: "keyboard", label: "Roland A-88MKII(MIDIマスターキーボード)", icon: "A-88", ports: [{ id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" }] },
          {
            id: "module1",
            label: "Roland INTEGRA-7(音源モジュール)",
            icon: "INTGR7",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "midiThru", label: "MIDI THRU", type: "midi", dir: "out" },
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "module2",
            label: "Roland JV-1080(音源モジュール)",
            icon: "JV1080",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "ch1In", label: "CH1 LINE IN (TRS)", type: "trs", dir: "in" },
              { id: "ch2In", label: "CH2 LINE IN (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["midi", "trs", "usb", "xlr"],
        correctConnections: [
          { from: "keyboard.midiOut", to: "module1.midiIn", cable: "midi" },
          { from: "module1.midiThru", to: "module2.midiIn", cable: "midi" },
          { from: "module1.outL", to: "mixer.ch1In", cable: "trs" },
          { from: "module2.outL", to: "mixer.ch2In", cable: "trs" },
        ],
        explain:
          "MIDI THRUは『受け取った演奏データを、寸分違わずそのまま複製してもう1つ先に転送する』ための専用端子で、MIDI OUTのように『自分が生成したデータ』を送るわけではない点がポイント。この仕組みを使うと、A-88MKII → INTEGRA-7(MIDI IN)→(MIDI THRU)→ JV-1080(MIDI IN)というように、1本のキーボードの演奏データを複数の音源モジュールへ数珠つなぎ(デイジーチェーン)で分配でき、両方の音源を同時に鳴らして音を重ねる『レイヤーサウンド』が作れる。ただし、あまり多くの機材をTHRUで直列に連結すると、信号が伝わる過程でわずかなタイミングのズレ(ジッター)が蓄積することがあり、実務では以前の単元で登場したMIDI Solutions MERGERのようなマージボックスや、USB-MIDIインターフェースの複数ポート出力を使って、各機材へ直接データを配る設計にすることも多い。",
      },
    },
    {
      id: "guitar_wireless_system",
      order: 53,
      title: "ギター用ワイヤレスシステムを配線する(Shure GLXD16)",
      category: "配線問題",
      hook: "ボーカル用ワイヤレスと同じ『マイク』としてではなく、楽器の信号(Hi-Z)を無線で飛ばす——ギター専用のワイヤレスシステムを配線しよう。",
      patch: {
        scenario:
          "ライブでギタリストがケーブルを気にせずステージを動き回れるように、ワイヤレスシステム「Shure GLXD16」を導入する。ギター「Fender Stratocaster」の出力に、ボディに装着するトランスミッター「GLXD1」を接続し、ペダルボード上に置いたレシーバー「GLXD6」(チューナー機能内蔵、足元で踏んで操作するペダル型)で無線受信する。GLXD6の出力を、ギターアンプ「Marshall JVM410H」のINPUTへ接続しよう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT", type: "ts", dir: "out" }] },
          { id: "tx", label: "Shure GLXD1(ボディパック型トランスミッター)", icon: "GLXD1", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }] },
          { id: "rx", label: "Shure GLXD6(ペダル型レシーバー)", icon: "GLXD6", ports: [{ id: "out", label: "OUTPUT", type: "ts", dir: "out" }] },
          { id: "amp", label: "Marshall JVM410H", icon: "JVM410H", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb"],
        correctConnections: [
          { from: "guitar.out", to: "tx.in", cable: "ts" },
          { from: "rx.out", to: "amp.in", cable: "ts" },
        ],
        explain:
          "ボーカル用のワイヤレスシステム(以前の単元で扱ったShure ULXD4Dなど)はマイクからのマイクレベル信号をXLRで扱うのに対し、GLXD16のようなギター用ワイヤレスシステムは、エレキギターのような高インピーダンス(Hi-Z)の楽器信号をそのまま無線化する設計になっている。GLXD1トランスミッターはギターのアウトプットに直接プラグイン(挿し込む)するタイプで、電波を使ってペダルボード上のGLXD6レシーバーへ信号を飛ばす——この間はケーブルではなく無線区間なので、パッチケーブルは登場しない。GLXD6の出力はアンプのHi-Z入力にそのまま送れるよう、ギター本来のインピーダンスに近い特性で出力される点も、通常のDIボックス(インピーダンスをライン/マイクレベルに変換する機材)とは役割が異なる。GLXD6はチューナー機能も内蔵しており、ペダルを踏むとミュートしながらチューニングできるため、ステージ上でケーブルレスかつ音を出さずにチューニングを確認できる実用的なメリットもある。",
      },
    },
    {
      id: "midi_to_cv_gate",
      order: 54,
      title: "DAWのMIDIをCV/Gateに変換してヴィンテージシンセを鳴らす(Kenton Pro-2000 mkII + Roland SH-101)",
      category: "配線問題",
      hook: "MIDI端子を持たないヴィンテージシンセも、変換すればDAWの打ち込みで演奏できる——『MIDI-CVコンバーター』の配線を体験しよう。",
      patch: {
        scenario:
          "MIDI端子を持たない(1982年の発売当時、MIDI規格はまだ世に出ていなかった)ヴィンテージのアナログシンセ「Roland SH-101」を、DAWの打ち込みデータで演奏したい。PC(DAW起動済み)のUSBから、USB-MIDIインターフェース「Roland UM-ONE mk2」を経由してMIDI信号を5ピンDINに変換し、「Kenton Pro-2000 mkII」(MIDI-CV/Gateコンバーター)のMIDI INへ送る。Pro-2000 mkIIが生成したCV(音の高さを表す電圧)とGATE(音の長さ・オン/オフ)を、それぞれSH-101のCV INとGATE INへ接続しよう。",
        equipment: [
          { id: "pc", label: "PC(DAW起動済み)", icon: "PC", ports: [{ id: "usbOut", label: "USB", type: "usb", dir: "out" }] },
          {
            id: "umone",
            label: "Roland UM-ONE mk2(USB-MIDIインターフェース)",
            icon: "UM-ONE",
            ports: [
              { id: "usbIn", label: "USB", type: "usb", dir: "in" },
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
            ],
          },
          {
            id: "kenton",
            label: "Kenton Pro-2000 mkII(MIDI-CV/Gateコンバーター)",
            icon: "Pro2000",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "cvOut", label: "CV OUT", type: "cv", dir: "out" },
              { id: "gateOut", label: "GATE OUT", type: "cv", dir: "out" },
            ],
          },
          {
            id: "synth",
            label: "Roland SH-101(ヴィンテージアナログシンセ)",
            icon: "SH-101",
            ports: [
              { id: "cvIn", label: "CV IN", type: "cv", dir: "in" },
              { id: "gateIn", label: "GATE IN", type: "cv", dir: "in" },
            ],
          },
        ],
        cablePalette: ["cv", "midi", "usb", "trs"],
        correctConnections: [
          { from: "pc.usbOut", to: "umone.usbIn", cable: "usb" },
          { from: "umone.midiOut", to: "kenton.midiIn", cable: "midi" },
          { from: "kenton.cvOut", to: "synth.cvIn", cable: "cv" },
          { from: "kenton.gateOut", to: "synth.gateIn", cable: "cv" },
        ],
        explain:
          "Roland SH-101が発売された1982年の時点ではまだMIDI規格は世に出ておらず(MIDI 1.0の規格が公開されたのは1983年)、シンセ同士やシーケンサーとの同期にはCV(Control Voltage、音の高さを電圧で表す信号)とGATE(音のオン/オフを表す信号)が使われていた。現代のDAWはMIDIでしか演奏データを送れないため、Kenton Pro-2000 mkIIのような『MIDI-CV/Gateコンバーター』を挟み、MIDIのノート情報をCV(ピッチ電圧)とGATE(トリガー)に変換してSH-101へ送ることで、DAWの打ち込みでヴィンテージシンセを演奏できるようになる。PCとPro-2000 mkIIの間にUSB-MIDIインターフェース「UM-ONE mk2」を挟んでいるのは、PCのUSB-MIDIをKenton側の5ピンDIN MIDI INへ変換するため——以前の単元で扱ったEurorackモジュラーのCV/Gateとは別系統の機材同士でも、根っこにある電圧信号の考え方は同じであることがわかる。SH-101のCV/GateはV/oct(1オクターブ=1V)のスケールを採用しているため、Pro-2000 mkII側もV/octスケールに設定しておく必要がある——CV機器同士を組み合わせる際は、電圧のスケール(規格)が合っているかの確認が欠かせない。",
      },
    },
    {
      id: "streaming_game_mic_mixer",
      order: 55,
      title: "実況配信のゲーム音声とマイクをミックスする(TC Helicon GoXLR)",
      category: "配線問題",
      hook: "ゲーム機の音・PCの音・自分の声を、視聴者に聞かせたいバランスでミックスしつつ、自分の耳ではまた別のバランスで聞きたい——配信者向けミキサーならではの配線を体験しよう。",
      patch: {
        scenario:
          "ゲーム実況配信者が、コンデンサーマイク「Shure SM7B」の音声と、ゲーム機「PlayStation 5」の音声を、配信用オーディオインターフェース/ミキサー「TC Helicon GoXLR」でミックスしたい。SM7BをGoXLRのMIC INへ、PS5のヘッドホン出力をGoXLRのGAME INPUTへ接続し、GoXLRからUSBでPCへ送って配信ソフト(OBS等)に音を渡そう。",
        equipment: [
          { id: "mic", label: "Shure SM7B", icon: "SM7B", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ps5", label: "PlayStation 5", icon: "PS5", ports: [{ id: "audioOut", label: "AUDIO OUT (TRS)", type: "trs", dir: "out" }] },
          {
            id: "goxlr",
            label: "TC Helicon GoXLR",
            icon: "GoXLR",
            ports: [
              { id: "micIn", label: "MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "gameIn", label: "GAME INPUT (TRS)", type: "trs", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "配信用PC", icon: "PC", ports: [{ id: "usbIn", label: "USB", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "ts", "rca"],
        correctConnections: [
          { from: "mic.out", to: "goxlr.micIn", cable: "xlr" },
          { from: "ps5.audioOut", to: "goxlr.gameIn", cable: "trs" },
          { from: "goxlr.usb", to: "pc.usbIn", cable: "usb" },
        ],
        explain:
          "GoXLRのようなブロードキャスト特化型ミキサーは、マイク・ゲーム機・PCの音声(通知音やボイスチャットなど)をそれぞれ別々の入力chとして受け取り、『配信で視聴者に聞かせる音量バランス』と『自分がヘッドホンで聞くバランス(たとえばゲーム音は大きめ、自分の声は小さめ等)』を、電動フェーダーでそれぞれ独立に調整できるのが特徴。マイクはMIDASプリアンプを搭載したXLR入力で受け、コンデンサーマイクを選べば+48Vのファンタム電源も供給できる。ゲーム機やPCの音は、あらかじめ用途別にチャンネルが分かれているため、『実況の声は配信に乗せるが、特定の通知音だけは自分にしか聞こえないようにする』といった、配信者ならではの細かい音量コントロールが1台で完結する。GoXLRからPCへの経路はUSB1本にまとめられ、配信ソフト側では各チャンネルを個別のオーディオデバイスとして認識できるため、マイクの声だけを別トラックで録音しておく、といった使い方もできる。",
      },
    },
    {
      id: "stereo_pair_piano_recording",
      order: 56,
      title: "ステレオペア(ORTF方式)でピアノを録音する(Neumann KM 184 ×2)",
      category: "配線問題",
      hook: "1本のマイクでは奥行きや左右の広がりが録れない——同じモデルのマイクを2本、決まった角度と間隔で立てる『ステレオペア』の配線を体験しよう。",
      patch: {
        scenario:
          "グランドピアノをステレオで録音したい。同一モデルの小型コンデンサーマイク「Neumann KM 184」を2本用意し、カプセル同士の間隔を約17cm、開き角を約110度にした『ORTF方式』で立てる。左右それぞれのKM 184を、8chマイクプリアンプ内蔵インターフェース「Focusrite Scarlett 18i20」のMIC IN 1(L)とMIC IN 2(R)へXLRで接続し、MacBook Airへ録音しよう。",
        equipment: [
          { id: "micL", label: "Neumann KM 184(L)", icon: "KM184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "micR", label: "Neumann KM 184(R)", icon: "KM184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "interface",
            label: "Focusrite Scarlett 18i20",
            icon: "18i20",
            ports: [
              { id: "in1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "ts", "rca"],
        correctConnections: [
          { from: "micL.out", to: "interface.in1", cable: "xlr" },
          { from: "micR.out", to: "interface.in2", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "ORTF方式は、2本の単一指向性(カーディオイド)マイクのカプセル同士を約17cm離し、左右に約110度開いて立てるステレオマイキングの定番手法の1つで、フランスの放送局(ORTF)で開発された、人間の耳の間隔・角度に近い設計から、自然な奥行きと左右の広がりが録れるとされる。1本のマイクだけでは、楽器のどの位置の音を拾うかという『点』の情報しか録れないが、同一モデルの2本を正しい間隔・角度で立てることで、低音弦側と高音弦側の音の広がりや、ホールの響きの左右差までステレオ感として記録できる。左右のマイクは必ず同じモデル(今回はKM 184を2本)を使い、左右で特性が揃った状態にすることが重要——片方だけ違うモデルを使うと、左右の音色や感度に差が出て、ステレオイメージが崩れてしまう。XLRケーブルは録音の左右(L/R)を取り違えないよう、インターフェースの入力chとマイクの左右を対応させて挿すのがポイント。",
      },
    },
    {
      id: "analog_summing_mixer",
      order: 57,
      title: "アナログサミングミキサーでDAWのステムを外部ミックスする(Dangerous Music 2-BUS+)",
      category: "配線問題(プロ環境)",
      hook: "DAWの中で全トラックを混ぜる「ITB(イン・ザ・ボックス)ミックス」ではなく、あえて外に出してアナログ回路で混ぜる——ステムをサミングミキサーへ送り、また戻す配線を体験しよう。",
      patch: {
        scenario:
          "ミックスエンジニアが、DAWで作った「ドラム」「ベース/ギター」「ボーカル」の3つのステレオステム(グループにまとめた音)を、アナログのサミングミキサー「Dangerous Music 2-BUS+」で混ぜたい。オーディオインターフェース「Universal Audio Apollo x8」の背面にはDB25コネクタの追加ライン出力があり、DB25-XLRスネークケーブルで3ステレオペア(計6ch)を2-BUS+の入力へ送る。2-BUS+でまとめられたステレオのミックス出力を、Apollo x8のアナログ入力(RETURN)へ戻し、DAWで新しいトラックとして録音し直せるように配線しよう。",
        equipment: [
          {
            id: "interface",
            label: "Universal Audio Apollo x8",
            icon: "ApolloX8",
            ports: [
              { id: "stem1L", label: "STEM OUT 1 L (Drums)", type: "xlr", dir: "out" },
              { id: "stem1R", label: "STEM OUT 1 R (Drums)", type: "xlr", dir: "out" },
              { id: "stem2L", label: "STEM OUT 2 L (Bass/Gt)", type: "xlr", dir: "out" },
              { id: "stem2R", label: "STEM OUT 2 R (Bass/Gt)", type: "xlr", dir: "out" },
              { id: "stem3L", label: "STEM OUT 3 L (Vocals)", type: "xlr", dir: "out" },
              { id: "stem3R", label: "STEM OUT 3 R (Vocals)", type: "xlr", dir: "out" },
              { id: "returnL", label: "RETURN IN L (XLR)", type: "xlr", dir: "in" },
              { id: "returnR", label: "RETURN IN R (XLR)", type: "xlr", dir: "in" },
            ],
          },
          {
            id: "summing",
            label: "Dangerous Music 2-BUS+(アナログサミングミキサー)",
            icon: "2BUS+",
            ports: [
              { id: "in1L", label: "CH1/2 IN L (XLR)", type: "xlr", dir: "in" },
              { id: "in1R", label: "CH1/2 IN R (XLR)", type: "xlr", dir: "in" },
              { id: "in2L", label: "CH3/4 IN L (XLR)", type: "xlr", dir: "in" },
              { id: "in2R", label: "CH3/4 IN R (XLR)", type: "xlr", dir: "in" },
              { id: "in3L", label: "CH5/6 IN L (XLR)", type: "xlr", dir: "in" },
              { id: "in3R", label: "CH5/6 IN R (XLR)", type: "xlr", dir: "in" },
              { id: "mixOutL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mixOutR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "digilink"],
        correctConnections: [
          { from: "interface.stem1L", to: "summing.in1L", cable: "xlr" },
          { from: "interface.stem1R", to: "summing.in1R", cable: "xlr" },
          { from: "interface.stem2L", to: "summing.in2L", cable: "xlr" },
          { from: "interface.stem2R", to: "summing.in2R", cable: "xlr" },
          { from: "interface.stem3L", to: "summing.in3L", cable: "xlr" },
          { from: "interface.stem3R", to: "summing.in3R", cable: "xlr" },
          { from: "summing.mixOutL", to: "interface.returnL", cable: "xlr" },
          { from: "summing.mixOutR", to: "interface.returnR", cable: "xlr" },
        ],
        explain:
          "Dangerous Music 2-BUS+は最大16ch(8ステレオペア)をアナログ回路で混ぜられるサミングミキサーで、背面はDB25または XLRで入力を受けられる。多くのオーディオインターフェースは追加のライン出力をDB25コネクタでまとめて持っており、DB25-XLRスネークケーブルを使うことで、複数chをまとめて配線できる(1本ずつXLRを挿すより現実的)。DAWの内部(ITB=イン・ザ・ボックス)ですべてを混ぜるミックスと違い、外部のアナログ回路を通すことで、トランス回路や回路自体の非線形な歪みによる質感の変化(倍音の付加など)が加わるとされ、これを好むエンジニアが今でも一定数いる。2-BUS+から出てきたステレオのミックス信号は、そのままではDAWに戻らないため、インターフェースの余っているアナログ入力(RETURN)へ接続し、新しいオーディオトラックとして録音し直す必要がある——「外に出して、混ぜて、また録り直す」という往復の配線がアナログサミングの基本形。",
      },
    },
    {
      id: "monitor_calibration_glm",
      order: 58,
      title: "モニタースピーカー較正用の測定マイクを配線する(Genelec GLM)",
      category: "配線問題(プロ環境)",
      hook: "スピーカーの音そのものではなく「部屋の響き」を測るための配線——測定マイクとネットワークアダプターで、GLMの自動音場補正を組んでみよう。",
      patch: {
        scenario:
          "ミックスルームに「Genelec 8341A」(SAMモニター、L/R2台)を設置し、部屋の音響特性を測定して自動補正する「Genelec GLM」システムを組みたい。PCのUSBから「Genelec GLM Network Adapter」へ接続し、付属の「測定用リファレンスマイク」をアダプターのマイク入力へ挿す。アダプターからEthernetケーブルで8341A(L)へ、8341A(L)のTHRU(スルー)端子から8341A(R)へと、モニター同士をデイジーチェーン(数珠つなぎ)で接続しよう。",
        equipment: [
          { id: "pc", label: "PC(GLMソフトウェア)", icon: "PC", ports: [{ id: "usbOut", label: "USB", type: "usb", dir: "out" }] },
          {
            id: "adapter",
            label: "Genelec GLM Network Adapter",
            icon: "GLM",
            ports: [
              { id: "usbIn", label: "USB IN", type: "usb", dir: "in" },
              { id: "micIn", label: "MIC IN(測定マイク用)", type: "trs", dir: "in" },
              { id: "netOut", label: "NETWORK OUT", type: "ethernet", dir: "out" },
            ],
          },
          { id: "mic", label: "測定用リファレンスマイク(GLM付属)", icon: "RefMic", ports: [{ id: "out", label: "OUT(ミニジャック)", type: "trs", dir: "out" }] },
          {
            id: "monL",
            label: "Genelec 8341A(L, SAMモニター)",
            icon: "8341A",
            ports: [
              { id: "netIn", label: "NETWORK IN", type: "ethernet", dir: "in" },
              { id: "netThru", label: "NETWORK THRU", type: "ethernet", dir: "out" },
            ],
          },
          { id: "monR", label: "Genelec 8341A(R, SAMモニター)", icon: "8341A", ports: [{ id: "netIn", label: "NETWORK IN", type: "ethernet", dir: "in" }] },
        ],
        cablePalette: ["usb", "trs", "ethernet", "xlr", "optical"],
        correctConnections: [
          { from: "pc.usbOut", to: "adapter.usbIn", cable: "usb" },
          { from: "mic.out", to: "adapter.micIn", cable: "trs" },
          { from: "adapter.netOut", to: "monL.netIn", cable: "ethernet" },
          { from: "monL.netThru", to: "monR.netIn", cable: "ethernet" },
        ],
        explain:
          "Genelec GLM(Genelec Loudspeaker Manager)は、SAM(Smart Active Monitor)と呼ばれるDSP内蔵のGenelecモニターを、部屋の音響特性に合わせて自動補正するためのシステム。GLM Network AdapterはPCとUSBで繋がり、付属の測定用リファレンスマイクをミニジャックでアダプターに挿すことで、部屋で実際にテスト信号を鳴らして反射やクセを測定できる。モニター同士はEthernet(Cat5等の一般的なLANケーブル)でIN→THRUとデイジーチェーン接続することで、1本のケーブルを各モニターに個別に配線しなくても、アダプターから順番に数珠つなぎで全台へ制御信号と測定用の信号を送れる。このEthernet配線はあくまで測定・制御(音量やディレイ、周波数補正の調整)のためのネットワークであり、日常のミックス作業で聴く音楽そのものの信号は、別途インターフェースからのAES/EBUやアナログ入力でモニターへ送られる——「音を聴く経路」と「部屋を測って補正する経路」が別系統になっている点が、通常のスピーカー配線との大きな違い。",
      },
    },
    {
      id: "wireless_antenna_combiner",
      order: 59,
      title: "ワイヤレスマイクのアンテナ分配システムを組む(Shure UA844+)",
      category: "配線問題(プロ環境)",
      hook: "ワイヤレス受信機が増えるたびにアンテナも本数を増やしていたら、ステージ裏がアンテナだらけになる——複数の受信機で2本のアンテナを共有する配線を体験しよう。",
      patch: {
        scenario:
          "ライブハウスで、2式のワイヤレスマイク受信機(いずれもダイバーシティ方式でANT A・ANT Bの2系統アンテナ入力を持つ)を同時に使う。受信機ごとに専用アンテナを2本ずつ、計4本立てるのではなく、アクティブアンテナコンバイナー「Shure UA844+」を使って、指向性アンテナ2本(A系統・B系統)からの電波を、内部で増幅・分配して2式の受信機へ届けよう。",
        equipment: [
          { id: "antA", label: "UHFアンテナ A(指向性)", icon: "AntA", ports: [{ id: "out", label: "OUT(BNC)", type: "rf", dir: "out" }] },
          { id: "antB", label: "UHFアンテナ B(指向性)", icon: "AntB", ports: [{ id: "out", label: "OUT(BNC)", type: "rf", dir: "out" }] },
          {
            id: "combiner",
            label: "Shure UA844+(アクティブアンテナコンバイナー)",
            icon: "UA844+",
            ports: [
              { id: "inA", label: "ANT A IN(BNC)", type: "rf", dir: "in" },
              { id: "inB", label: "ANT B IN(BNC)", type: "rf", dir: "in" },
              { id: "outA1", label: "RF OUT 1 – ANT A", type: "rf", dir: "out" },
              { id: "outB1", label: "RF OUT 1 – ANT B", type: "rf", dir: "out" },
              { id: "outA2", label: "RF OUT 2 – ANT A", type: "rf", dir: "out" },
              { id: "outB2", label: "RF OUT 2 – ANT B", type: "rf", dir: "out" },
            ],
          },
          {
            id: "rx1",
            label: "ワイヤレス受信機1(ダイバーシティ)",
            icon: "RX1",
            ports: [
              { id: "antAIn", label: "ANT A IN", type: "rf", dir: "in" },
              { id: "antBIn", label: "ANT B IN", type: "rf", dir: "in" },
            ],
          },
          {
            id: "rx2",
            label: "ワイヤレス受信機2(ダイバーシティ)",
            icon: "RX2",
            ports: [
              { id: "antAIn", label: "ANT A IN", type: "rf", dir: "in" },
              { id: "antBIn", label: "ANT B IN", type: "rf", dir: "in" },
            ],
          },
        ],
        cablePalette: ["rf", "xlr", "trs", "ethernet"],
        correctConnections: [
          { from: "antA.out", to: "combiner.inA", cable: "rf" },
          { from: "antB.out", to: "combiner.inB", cable: "rf" },
          { from: "combiner.outA1", to: "rx1.antAIn", cable: "rf" },
          { from: "combiner.outB1", to: "rx1.antBIn", cable: "rf" },
          { from: "combiner.outA2", to: "rx2.antAIn", cable: "rf" },
          { from: "combiner.outB2", to: "rx2.antBIn", cable: "rf" },
        ],
        explain:
          "ワイヤレスマイクの受信機は、電波の受信を安定させる「ダイバーシティ方式」のため通常ANT A・ANT Bの2系統のアンテナ入力を持つ。受信機の台数が増えるたびにアンテナも2本ずつ増やしていくと、ステージ裏や卓周りがアンテナだらけになり、しかもアンテナ同士が近接して干渉やRF(電波)の飽和を招きやすい。Shure UA844+のようなアクティブアンテナコンバイナー(分配器)は、A系統・B系統それぞれ1本ずつのアンテナで受けた電波を、内部のRFアンプで増幅してから複数の受信機へ分配することで、必要なアンテナの本数を減らしつつ、電波強度も一定に保てる。「アクティブ」という名称の通り、内部に信号を増幅する回路を持つ点が、単に電波を分けるだけの「パッシブ」な分配器との違い——パッシブ型は分配するたびに電波が減衰するのに対し、アクティブ型は増幅で補うため、より多くの受信機に安定して電波を届けられる。UA844+にはさらに「カスケード」ポートがあり、複数台を数珠つなぎにすることで、4台を超える受信機にも対応を拡張できる。",
      },
    },
    {
      id: "ambisonics_vr_mic",
      order: 60,
      title: "360度収録用Ambisonicsマイクを配線する(Sennheiser AMBEO VR Mic)",
      category: "配線問題",
      hook: "1本のマイクなのに、出てくるケーブルは4本——VR動画向けの全方位音声を録るには、4つのカプセルを『順番通りに』つながなければならない。",
      patch: {
        scenario:
          "360度VR動画の撮影にあわせて、全方位の音を1点で収録できる「Sennheiser AMBEO VR Mic」(正四面体状に4つのカプセルを配置したAmbisonicsマイク)を使う。付属のブレイクアウトケーブルで、4つのカプセルそれぞれの出力(CAPSULE 1〜4、番号・色分け済み)が出てくるので、4ch同時録音できるフィールドレコーダー「Zoom F8n」のIN 1〜4へ、番号を対応させて接続しよう。",
        equipment: [
          {
            id: "mic",
            label: "Sennheiser AMBEO VR Mic(4カプセルAmbisonicsマイク)",
            icon: "AMBEO",
            ports: [
              { id: "cap1", label: "CAPSULE 1 OUT (XLR)", type: "xlr", dir: "out" },
              { id: "cap2", label: "CAPSULE 2 OUT (XLR)", type: "xlr", dir: "out" },
              { id: "cap3", label: "CAPSULE 3 OUT (XLR)", type: "xlr", dir: "out" },
              { id: "cap4", label: "CAPSULE 4 OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "recorder",
            label: "Zoom F8n(8chフィールドレコーダー)",
            icon: "F8n",
            ports: [
              { id: "in1", label: "IN 1 (XLR, +48V)", type: "xlr", dir: "in" },
              { id: "in2", label: "IN 2 (XLR, +48V)", type: "xlr", dir: "in" },
              { id: "in3", label: "IN 3 (XLR, +48V)", type: "xlr", dir: "in" },
              { id: "in4", label: "IN 4 (XLR, +48V)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "usb", "optical"],
        correctConnections: [
          { from: "mic.cap1", to: "recorder.in1", cable: "xlr" },
          { from: "mic.cap2", to: "recorder.in2", cable: "xlr" },
          { from: "mic.cap3", to: "recorder.in3", cable: "xlr" },
          { from: "mic.cap4", to: "recorder.in4", cable: "xlr" },
        ],
        explain:
          "AMBEO VR Micは正四面体の頂点に4つのカーディオイド(単一指向性)カプセルを配置し、それぞれが独立したコンデンサーカプセルとしてXLR出力を持つ(すべてコンデンサー型なので4ch分すべてに+48Vファンタム電源が必要)。この4chの生の状態を『A-format』と呼び、そのままでは全方位の音声として再生できない——後で専用のA-B変換プラグインを使い、上下・前後・左右の指向性成分に変換する『B-format』というAmbisonics規格の形式にエンコードして、はじめてVRプレイヤー等で360度の音として再生できるようになる。この変換処理は、4つのカプセルの位置関係(1〜4番がどの向きに配置されているか)を前提に計算されるため、録音時にケーブルの番号とレコーダーの入力chの番号を絶対にズラしてはいけない——1番と2番を挿し間違えるだけで、変換後の定位(音の方向)がすべて狂ってしまう。また4ch分の音量(ゲイン)は、変換の精度を保つためレコーダー側で『チャンネルリンク』機能を使い、4ch同時に同じ量だけ調整するのが基本。",
      },
    },
    {
      id: "hdmi_audio_deembed",
      order: 61,
      title: "HDMIから音声だけを抜き出して配信ミキサーに送る(Extron HAE 100 4K Plus)",
      category: "配線問題",
      hook: "最近のゲーム機やPCは、音声も映像もHDMI1本にまとめて出してくる——配信用ミキサーに音だけを渡すには、映像信号から音声を『抜き出す』機材が必要になる。",
      patch: {
        scenario:
          "配信用のPCは、ヘッドホン端子等の別出力を持たず、映像と音声をまとめてHDMI1本で出力する設定にしている。このHDMI出力を、HDMIオーディオデエンベデダー(HDMI信号から音声だけを分離して取り出す機材)「Extron HAE 100 4K Plus」のHDMI INへ入れ、映像はHDMI THRU(スルー)から配信用モニターへそのまま送りつつ、分離したアナログステレオ音声を、配信用ミキサー「Yamaha AG06MK2」のSTEREO IN(RCA、L/R)へ送って、マイクの声とミックスできるようにしよう。",
        equipment: [
          { id: "pc", label: "配信用PC(HDMI出力のみ)", icon: "PC", ports: [{ id: "hdmiOut", label: "HDMI OUT", type: "hdmi", dir: "out" }] },
          {
            id: "extron",
            label: "Extron HAE 100 4K Plus(HDMIオーディオデエンベデダー)",
            icon: "HAE100",
            ports: [
              { id: "hdmiIn", label: "HDMI IN", type: "hdmi", dir: "in" },
              { id: "hdmiThru", label: "HDMI THRU OUT", type: "hdmi", dir: "out" },
              { id: "analogOutL", label: "ANALOG AUDIO OUT L (RCA)", type: "rca", dir: "out" },
              { id: "analogOutR", label: "ANALOG AUDIO OUT R (RCA)", type: "rca", dir: "out" },
              { id: "spdifOut", label: "S/PDIF OUT(同軸/RCA)", type: "rca", dir: "out" },
            ],
          },
          { id: "display", label: "配信用モニター", icon: "Mon", ports: [{ id: "hdmiIn", label: "HDMI IN", type: "hdmi", dir: "in" }] },
          {
            id: "mixer",
            label: "Yamaha AG06MK2",
            icon: "AG06MK2",
            ports: [
              { id: "stereoInL", label: "STEREO IN L (RCA)", type: "rca", dir: "in" },
              { id: "stereoInR", label: "STEREO IN R (RCA)", type: "rca", dir: "in" },
            ],
          },
        ],
        cablePalette: ["hdmi", "rca", "trs", "xlr", "optical"],
        correctConnections: [
          { from: "pc.hdmiOut", to: "extron.hdmiIn", cable: "hdmi" },
          { from: "extron.hdmiThru", to: "display.hdmiIn", cable: "hdmi" },
          { from: "extron.analogOutL", to: "mixer.stereoInL", cable: "rca" },
          { from: "extron.analogOutR", to: "mixer.stereoInR", cable: "rca" },
        ],
        explain:
          "HDMIケーブルは映像と音声の両方をまとめて1本で伝送する規格で、最近のゲーム機・ノートPC・キャプチャー機器は、単体のヘッドホン出力やライン出力を持たず『音声も映像もHDMIから出す』設計になっていることが多い。ところが配信用ミキサーの多くはHDMI入力を持たず、XLRやTRS、RCAといった従来のオーディオ入力しか受け付けないため、そのままでは接続できない。Extron HAE 100 4K Plusのような『HDMIオーディオデエンベデダー(de-embedder=分離器)』は、HDMI信号を一度受け取り、映像はHDMI THRU出力からそのまま次の機器(配信用モニターやキャプチャーカード)へ送りつつ、埋め込まれていた音声だけを分離してアナログ(RCA/TRS)またはS/PDIF(デジタル同軸)として別の出力から取り出せる。今回はYamaha AG06MK2のSTEREO INがRCA仕様のため、アナログ出力を選んで接続するが、もし接続先がAES/EBUやS/PDIF入力を持つデジタルミキサーであれば、S/PDIF OUTを使う場面もある——『デエンベデダー(分離)』の反対にあたる『エンベデダー(音声を映像に埋め込む機材)』も別に存在する点もあわせて覚えておくと理解が深まる。",
      },
    },
    {
      id: "usb_condenser_mic_direct",
      order: 62,
      title: "USBコンデンサーマイクをPCに直結する(Audio-Technica AT2020USB+)",
      category: "配線問題",
      hook: "最初の単元で組んだ『マイク→インターフェース→PC』の3点構成が、実は1本のケーブルで済んでしまう機種もある——USBマイクならではのシンプルな配線を確認しよう。",
      patch: {
        scenario:
          "手軽に配信・宅録を始めたい人向けに、USB接続のコンデンサーマイク「Audio-Technica AT2020USB+」を使う。このマイクは内部にA/Dコンバーター(音をデジタル信号に変換する回路)とUSB電源受電の仕組みを内蔵しており、外部のオーディオインターフェースなしでMacBook AirのUSBポートへ直結できる。さらにマイク本体側面には、遅延のない『ゼロレイテンシーモニタリング』用のヘッドホン端子(3.5mm)があるので、そこにモニターヘッドホンを挿して自分の声を確認できるようにしよう。",
        equipment: [
          {
            id: "mic",
            label: "Audio-Technica AT2020USB+(USBコンデンサーマイク)",
            icon: "AT2020USB+",
            ports: [
              { id: "usbOut", label: "USB OUT", type: "usb", dir: "out" },
              { id: "hpOut", label: "HEADPHONE OUT (3.5mm TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbIn", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "headphones", label: "モニターヘッドホン", icon: "HP", ports: [{ id: "in", label: "IN (3.5mm TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["usb", "trs", "xlr", "ts"],
        correctConnections: [
          { from: "mic.usbOut", to: "pc.usbIn", cable: "usb" },
          { from: "mic.hpOut", to: "headphones.in", cable: "trs" },
        ],
        explain:
          "最初の単元で扱ったRode NT1のようなXLRコンデンサーマイクは、ファンタム電源(48V)を送りA/D変換も行ってくれる別体のオーディオインターフェースが必須だったが、AT2020USB+のようなUSBマイクは、そのインターフェースの役割(電源供給・プリアンプ・A/D変換)をマイク本体に内蔵しているため、USBケーブル1本でPCと直結できる。手軽さと引き換えに、複数本のマイクを同時に使う多チャンネル録音や、外部マイクプリで音の質感を変えるといった拡張性には乏しく、あくまで1人でのシンプルな宅録・配信向けの構成といえる。マイク本体のヘッドホン端子は、PCやDAWを経由せずマイクが直接拾った音をそのまま返しているため、DAWのバッファー処理による遅延(レイテンシー)を感じずに自分の声をモニターできる『ゼロレイテンシーモニタリング』という仕組みで、配信中の声の遅れによる違和感を防げる。",
      },
    },
    {
      id: "ribbon_mic_cloudlifter",
      order: 63,
      title: "リボンマイクをインラインプリアンプ経由で低ノイズ接続する(Royer R-121 + Cloudlifter CL-1)",
      category: "配線問題",
      hook: "出力が小さすぎて、プリアンプのゲインを目一杯上げてもまだノイズっぽい——リボンマイクにありがちな悩みを、マイクとプリの『間』に挟む機材で解決しよう。",
      patch: {
        scenario:
          "ギターアンプの収録に、出力レベルがとても低いパッシブ型のリボンマイク「Royer R-121」を使う。オーディオインターフェース「Focusrite Scarlett 18i20」のマイクプリアンプだけではゲインが足りずノイズが目立ってしまうため、その間に『インラインマイクプリアンプ(マイクとプリの間に挟んで信号を底上げする機材)』の「Cloudlifter CL-1」を挟んで接続しよう。",
        equipment: [
          { id: "mic", label: "Royer R-121(リボンマイク)", icon: "R-121", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "cloudlifter",
            label: "Cloudlifter CL-1(インラインマイクプリアンプ)",
            icon: "CL-1",
            ports: [
              { id: "in", label: "MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "MIC OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 18i20",
            icon: "18i20",
            ports: [
              { id: "in1", label: "MIC IN 1 (XLR, +48V)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "ts"],
        correctConnections: [
          { from: "mic.out", to: "cloudlifter.in", cable: "xlr" },
          { from: "cloudlifter.out", to: "interface.in1", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "Royer R-121のようなパッシブ型リボンマイクは、コンデンサーマイクよりずっと出力レベルが低いうえ、電源を必要としない代わりに信号を増幅する仕組みも内蔵していないため、インターフェース側のマイクプリアンプのゲインを目一杯上げてもまだ音が小さく、結果的にノイズだけが目立ってしまいがちになる。かといって、コンデンサーマイク用の+48Vファンタム電源をそのままリボン素子に流してしまうと、断線や損傷につながる危険がある(古いリボンマイクほどこのリスクが高い)。Cloudlifter CL-1のような『インラインマイクプリアンプ(マイクアクティベーター)』は、マイクとインターフェースの間に挟むことで、インターフェース側から送られてくる+48Vファンタム電源を受け取って内部の増幅回路の電源として使いながら、そのファンタム電源自体はマイク側には流さずブロックする——電源はもらうがマイクは守る、という仕組みで、約20〜25dBのクリーンなゲインを追加してからインターフェースへ送り出せる。結果としてインターフェース側のゲインつまみを上げすぎずに済み、ノイズの少ないリボンマイクの音を録れるようになる。",
      },
    },
    {
      id: "bass_di_amp_parallel",
      order: 64,
      title: "ベースをDI+アンプマイクでパラレル録音する(Ampeg SVT-7PRO)",
      category: "配線問題",
      hook: "ベースアンプの背面には、スピーカーを鳴らす出口とは別に『録音用の出口』がもう1つある——DIアウトとマイク、2つの音を同時に録っておく理由を配線しながら理解しよう。",
      patch: {
        scenario:
          "ベーシストが「Fender Jazz Bass」を、真空管プリアンプ搭載のベースアンプヘッド「Ampeg SVT-7PRO」に接続してレコーディングする。SVT-7PROのSPEAKER OUTからは「Ampeg SVT-810E」キャビネットを鳴らし、その正面に「Sennheiser MD 421」を立ててアンプの空気感ごと録る。同時に、SVT-7PRO背面のBALANCED DI OUT(プリアンプ部の信号を直接取り出せるXLR出力)から、キャビネットを通さないクリーンな音も別トラックとして録っておく。どちらも「Focusrite Scarlett 18i20」の別々のXLR入力へ送り、USBでMacBook Airに録音しよう。",
        equipment: [
          { id: "bass", label: "Fender Jazz Bass", icon: "JBass", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "bassAmp",
            label: "Ampeg SVT-7PRO(ベースアンプヘッド)",
            icon: "SVT7PRO",
            ports: [
              { id: "input", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "speakerOut", label: "SPEAKER OUT", type: "speaker", dir: "out" },
              { id: "diOut", label: "BALANCED DI OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "cabinet", label: "Ampeg SVT-810E(キャビネット)", icon: "SVT810E", ports: [{ id: "in", label: "IN (Speaker)", type: "speaker", dir: "in" }] },
          { id: "mic", label: "Sennheiser MD 421(キャビネット用マイク)", icon: "MD421", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "interface",
            label: "Focusrite Scarlett 18i20",
            icon: "18i20",
            ports: [
              { id: "in1", label: "MIC IN 1 (XLR, DI用)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC IN 2 (XLR, アンプマイク用)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["ts", "speaker", "xlr", "usb", "trs"],
        correctConnections: [
          { from: "bass.out", to: "bassAmp.input", cable: "ts" },
          { from: "bassAmp.speakerOut", to: "cabinet.in", cable: "speaker" },
          { from: "bassAmp.diOut", to: "interface.in1", cable: "xlr" },
          { from: "mic.out", to: "interface.in2", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "SVT-7PROのようなベースアンプヘッドは、ベースを鳴らすためのスピーカー出力(SPEAKER OUT、ここには専用のスピーカーケーブルを使う)とは別に、プリアンプ通過後の信号をXLRのライン信号として直接取り出せる『BALANCED DI OUT』を背面に備えていることが多い。DIアウトは(機種によってはEQを通す前/後を切り替えられ)キャビネットやマイキングの影響を受けない輪郭のはっきりした音が録れる一方、MD 421でキャビネットを実際にマイキングした音は、キャビネットとアンプ本体が持つ低域の鳴り・空気感まで含めて録れる。この2つを別トラックとして同時に(パラレルに)録っておけば、ミックスの段階で両者を混ぜる比率を後から自由に決められる——ライブでのDI音と、リハーサルスタジオでのアンプマイク録りの違いを知っておくと、機材を選ぶときの判断材料になる。",
      },
    },
    {
      id: "keyboard_rig_submixer",
      order: 65,
      title: "複数シンセをキーボードサブミキサーでまとめてFOHへ送る",
      category: "配線問題",
      hook: "ステージ上に鍵盤楽器が2台あっても、FOH(客席側の音響卓)へ送るのはステレオ1系統だけでいい——キーボーディスト自身が自分の音のバランスを作ってから送り出す配線を体験しよう。",
      patch: {
        scenario:
          "キーボーディストがステージに「Nord Stage 4」(ステージピアノ)と「Roland Jupiter-Xm」(シンセサイザー)の2台を並べている。それぞれのステレオ出力を、まず自分の足元に置いた小型ミキサー「Mackie ProFX10v3」に立ち上げて、2台の音量バランスを自分でコントロールできるようにする。ProFX10v3のMAIN OUT(ステレオ)から、FOHのデジタルミキサー「Yamaha CL5」へ、1系統のステレオ信号としてまとめて送ろう。",
        equipment: [
          {
            id: "nord",
            label: "Nord Stage 4",
            icon: "Nord4",
            ports: [
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "jupiter",
            label: "Roland Jupiter-Xm",
            icon: "JupXm",
            ports: [
              { id: "outL", label: "OUTPUT L/MONO (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "subMixer",
            label: "Mackie ProFX10v3(キーボードサブミキサー)",
            icon: "ProFX10",
            ports: [
              { id: "chAL", label: "STEREO CH A IN L (TRS)", type: "trs", dir: "in" },
              { id: "chAR", label: "STEREO CH A IN R (TRS)", type: "trs", dir: "in" },
              { id: "chBL", label: "STEREO CH B IN L (TRS)", type: "trs", dir: "in" },
              { id: "chBR", label: "STEREO CH B IN R (TRS)", type: "trs", dir: "in" },
              { id: "mainOutL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainOutR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "fohMixer",
            label: "Yamaha CL5(FOHデジタルミキサー)",
            icon: "CL5",
            ports: [
              { id: "inL", label: "CH IN L (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "CH IN R (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["trs", "xlr", "speaker", "usb"],
        correctConnections: [
          { from: "nord.outL", to: "subMixer.chAL", cable: "trs" },
          { from: "nord.outR", to: "subMixer.chAR", cable: "trs" },
          { from: "jupiter.outL", to: "subMixer.chBL", cable: "trs" },
          { from: "jupiter.outR", to: "subMixer.chBR", cable: "trs" },
          { from: "subMixer.mainOutL", to: "fohMixer.inL", cable: "xlr" },
          { from: "subMixer.mainOutR", to: "fohMixer.inR", cable: "xlr" },
        ],
        explain:
          "鍵盤楽器を複数台使うキーボーディストは、1台ずつをそれぞれFOHまでケーブルで引くと配線が増えるだけでなく、曲中に自分でシンセ間の音量バランスを変えたいときにFOHのエンジニアへ逐一頼む必要が出てくる。そこでProFX10v3のような『キーボードサブミキサー』を足元に置き、まず自分の管理下で複数台の音をまとめてから、FOHへはステレオ1系統だけを送り出すのがライブの定番構成——スネークケーブルやFOH側のチャンネル数を節約できるうえ、鍵盤の音色ごとの音量バランスを自分の感覚でリアルタイムに調整できる。以前の単元で扱った『マイクスプリッター』が1つの音を2ヶ所に分岐する(1対2)配線だったのに対し、こちらは複数の音を1つにまとめる(多対1)配線である点が対照的。",
      },
    },
    {
      id: "stage_wedge_monitor_aux",
      order: 66,
      title: "ステージ返しモニター(ウェッジ)をAUXセンドで配線する",
      category: "配線問題",
      hook: "客席に聴こえるバランスと、演奏者が聴きたいバランスは別物——FOHのMAIN OUTとは別の出口『AUXセンド』から、自分専用の返しスピーカーを鳴らす配線を体験しよう。",
      patch: {
        scenario:
          "ライブハウスのステージで、ボーカリストが自分の足元に置いた返しスピーカー(ウェッジ、床に置いて斜め上向きに音を飛ばすステージモニター)「Yamaha S115V」で、自分の声を中心にしたモニターミックスを聴きたい。ミキサー「Yamaha MG12XU」のAUX SEND 2(客席向けのMAIN OUTとは独立した、モニター用の送り出し口)から、モニター専用のパワーアンプ「QSC GX5」の入力へ送り、GX5で増幅した信号をS115Vへ送ろう。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "mainOutL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainOutR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "auxSend2", label: "AUX SEND 2 (TRS, モニター用)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "monAmp",
            label: "QSC GX5(モニター用パワーアンプ)",
            icon: "GX5",
            ports: [
              { id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "OUTPUT (Speakon)", type: "speaker", dir: "out" },
            ],
          },
          { id: "wedge", label: "Yamaha S115V(ステージ返しウェッジ, パッシブ)", icon: "S115V", ports: [{ id: "in", label: "IN (Speakon)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "speaker", "xlr"],
        correctConnections: [
          { from: "mixer.auxSend2", to: "monAmp.in", cable: "trs" },
          { from: "monAmp.out", to: "wedge.in", cable: "speaker" },
        ],
        explain:
          "MAIN OUTから作られるのは客席(FOH)向けの完成されたバランスで、そこには演奏者自身の声や楽器が聴きやすい音量で入っているとは限らない。AUX SENDは、各チャンネルから『どれだけの量をこの送り先に分けるか』を個別に設定できる、MAIN OUTとは完全に独立したもう1つのミックス系統で、ここにモニター用のパワーアンプとウェッジスピーカーをつなぐことで、演奏者は客席用とは別の、自分が聴きたい音量バランスを足元から得られる。ウェッジ自体はYamaha HS5のようなパワードモニターと違ってアンプを内蔵しないパッシブ型がほとんどのため、以前の単元で扱ったライブPAの本線と同じく、専用のパワーアンプ(ここではQSC GX5)で増幅してからスピーカーケーブルで送る必要がある。バンドメンバーが増えるほどAUX SENDの系統数も増やし、メンバーごとに違うモニターバランスを作るのがライブ現場の基本。",
      },
    },
    {
      id: "eurorack_audio_interface_io",
      order: 67,
      title: "Eurorackモジュラーとオーディオインターフェースでオーディオを往復させる(Expert Sleepers ES-9)",
      category: "配線問題",
      hook: "以前の単元ではCV/Gateだけをパッチしたが、今回はDAWの『オーディオそのもの』をモジュラーへ送り込み、加工した音をまた録音し直す——モジュラーをDAWの中の1つのエフェクターのように使う配線。",
      patch: {
        scenario:
          "Eurorackモジュラーシンセを、DAWのオーディオエフェクトのように使いたい。USBオーディオインターフェース「Expert Sleepers ES-9」(Eurorackモジュール型で、PCとはUSBで、モジュラー側とは3.5mmケーブルで信号をやり取りする)を使い、DAWで再生したドラムループの音を、ES-9のOUTPUT 1から、フィルターモジュール「Doepfer A-124(ヴィンテージフィルター)」のAUDIO INへ送る。A-124で加工された音は、ES-9のINPUT 1へ戻し、DAW側で新しいトラックとして録音しよう。ES-9自体は、Macとの音声のやり取りをUSBケーブルで行う。",
        equipment: [
          {
            id: "es9",
            label: "Expert Sleepers ES-9(Eurorack用USBオーディオI/F)",
            icon: "ES-9",
            ports: [
              { id: "usb", label: "USB", type: "usb", dir: "out" },
              { id: "out1", label: "OUTPUT 1 (3.5mm)", type: "cv", dir: "out" },
              { id: "in1", label: "INPUT 1 (3.5mm)", type: "cv", dir: "in" },
            ],
          },
          {
            id: "filter",
            label: "Doepfer A-124(Eurorackフィルターモジュール)",
            icon: "A-124",
            ports: [
              { id: "audioIn", label: "AUDIO IN (3.5mm)", type: "cv", dir: "in" },
              { id: "audioOut", label: "AUDIO OUT (3.5mm)", type: "cv", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["cv", "usb", "trs", "midi"],
        correctConnections: [
          { from: "es9.usb", to: "mac.usbin", cable: "usb" },
          { from: "es9.out1", to: "filter.audioIn", cable: "cv" },
          { from: "filter.audioOut", to: "es9.in1", cable: "cv" },
        ],
        explain:
          "以前の単元で扱ったEurorackのCV/Gateパッチは『演奏データを電圧に変換してモジュラーを鳴らす』使い方だったが、ES-9のような多チャンネルのオーディオインターフェースをモジュラーに組み込むと、DAWで再生した既存のオーディオ(ドラムループやボーカルなど)を丸ごとモジュラーへ送り込み、Eurorackならではのアナログフィルターや歪み、ディレイなどを通してから、また別トラックとして録音し直すという使い方ができる——モジュラーシンセを『巨大な1つのアウトボード・エフェクター』としてDAWに組み込むイメージ。ES-9の3.5mm端子は物理的にはCV/Gateと同じ規格の端子だが、ここではオーディオ信号(可聴周波数の音声)をやり取りしている点が、以前の単元のCV/Gate配線との違い。ES-9はADAT等のデジタル入出力を持たない機種のため、PCとの接続はUSBのみで行う。",
      },
    },
    {
      id: "vocal_harmonizer_voicelive",
      order: 68,
      title: "ボーカルハーモナイザーをライブのボーカルチェーンに挿す(TC-Helicon VoiceLive 3 Extreme)",
      category: "配線問題",
      hook: "ギターのコードを弾くだけで、ボーカルに自動でハモりが付く——その仕組みは『マイクの音』と『ギターの音』を同じ1台のユニットに両方入れることで成り立っている。",
      patch: {
        scenario:
          "弾き語りのライブで、ボーカルハーモナイザー「TC-Helicon VoiceLive 3 Extreme」を使って、歌に自動でハーモニーを付けたい。ボーカルマイク「Shure SM58」を、VoiceLive 3のMIC IN(XLR/TRSコンボ端子)へ接続する。ハーモニーのキーとコードを自動検出させるため、エレアコ「Taylor 214ce」の出力を、VoiceLive 3のGUITAR IN(TS)へも接続する。VoiceLive 3が生成した『地声+ハーモニー』のステレオMAIN OUT(XLR)を、ミキサー「Yamaha MG12XU」のチャンネル入力(L/R)へ送ろう。",
        equipment: [
          { id: "vocalMic", label: "Shure SM58", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "guitar", label: "Taylor 214ce(エレアコ)", icon: "T214ce", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "harmonizer",
            label: "TC-Helicon VoiceLive 3 Extreme",
            icon: "VL3X",
            ports: [
              { id: "micIn", label: "MIC IN (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "guitarIn", label: "GUITAR IN (TS)", type: "ts", dir: "in" },
              { id: "mainOutL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainOutR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "inL", label: "CH IN L (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "CH IN R (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "ts", "trs", "midi"],
        correctConnections: [
          { from: "vocalMic.out", to: "harmonizer.micIn", cable: "xlr" },
          { from: "guitar.out", to: "harmonizer.guitarIn", cable: "ts" },
          { from: "harmonizer.mainOutL", to: "mixer.inL", cable: "xlr" },
          { from: "harmonizer.mainOutR", to: "mixer.inR", cable: "xlr" },
        ],
        explain:
          "VoiceLive 3 Extremeのようなボーカルハーモナイザーは、マイクから入った『声』に対してハーモニーを生成するが、そのハーモニーが正しい音程(コード)になるためには『今どんなコードが鳴っているか』という情報が別途必要になる。そこでGUITAR INにエレアコの出力を接続しておくと、弾いているコードをリアルタイムに解析し、そのコードに沿った自然なハーモニーを声に足してくれる——マイクの音だけでは、ハーモナイザーは『今どのキー・コードで歌えばよいか』を知る手段がない。生成された地声+ハーモニーはステレオのMAIN OUTから出力され、通常のボーカルマイクと同じようにミキサーのチャンネルへXLRで立ち上げる。MIDI INも装備しており、外部のキーボードやMIDIギターからコード情報を送ってハーモニーを制御することもできるが、今回のシナリオでは使わない。",
      },
    },
    {
      id: "silent_disco_fm_transmitter",
      order: 69,
      title: "サイレントディスコ用のFMトランスミッターを配線する",
      category: "配線問題",
      hook: "スピーカーを使わないのに、確かに『鳴っている』——音を電波に乗せて飛ばし、参加者のワイヤレスヘッドホンだけに届けるイベント音響の配線を体験しよう。",
      patch: {
        scenario:
          "住宅街の公園で、深夜のスピーカー使用が制限される『サイレントディスコ』イベントを開く。参加者は音の出ないワイヤレスヘッドホンを着け、選んだチャンネルの電波を受信して音楽を聴く。DJミキサー「Pioneer DJM-A9」のMASTER OUT(XLR)を、チャンネル1用のFMトランスミッター「W Audio SDPROTX」のINPUTへ接続し、赤チャンネルとして電波で飛ばす。同時に、MCがしゃべる実況用のノートPC(3.5mmヘッドホン出力)を、チャンネル2用の2台目のSDPROTXのINPUTへ接続し、青チャンネルとして別電波で飛ばそう。ヘッドホン自体は電波を受信するだけなので、ケーブルでは繋がない。",
        equipment: [
          { id: "djMixer", label: "Pioneer DJM-A9(DJミキサー)", icon: "DJM-A9", ports: [{ id: "masterOut", label: "MASTER OUT (XLR)", type: "xlr", dir: "out" }] },
          { id: "laptop", label: "ノートPC(MC実況用)", icon: "PC", ports: [{ id: "hpOut", label: "ヘッドホン出力 (3.5mm)", type: "trs", dir: "out" }] },
          { id: "tx1", label: "W Audio SDPROTX(赤チャンネル用トランスミッター)", icon: "TX-R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "tx2", label: "W Audio SDPROTX(青チャンネル用トランスミッター)", icon: "TX-B", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "rf"],
        correctConnections: [
          { from: "djMixer.masterOut", to: "tx1.in", cable: "xlr" },
          { from: "laptop.hpOut", to: "tx2.in", cable: "trs" },
        ],
        explain:
          "サイレントディスコの仕組みはシンプルで、音源(DJミキサーやPCなど)をFMトランスミッターに有線でつなぎ、トランスミッターがその音声をチャンネルごとに割り当てた電波(UHF帯など)に乗せて送信、参加者のワイヤレスヘッドホンがその電波を直接受信して鳴らす、というもの。この配線問題で有線ケーブルが必要なのは『音源→トランスミッターの入力』までで、そこから先(トランスミッター→ヘッドホン)は電波を使った無線伝送のため、ケーブルは登場しない——これは以前の単元で扱ったワイヤレスマイクシステム(マイク→送信機は無線、受信機→ミキサーは有線)とちょうど逆向きの『有線区間と無線区間』の組み合わせになっている。トランスミッターを2台・2チャンネル用意しているのは、DJの音楽とMCの実況のように、参加者が『赤(音楽)』『青(実況やトークイベント)』を自分のヘッドホンで選んで聴き分けられるようにするため。",
      },
    },
    {
      id: "analog_tape_transfer_sync",
      order: 70,
      title: "アナログマルチトラックテープレコーダーの音源をDAWに取り込む(Tascam 388)",
      category: "配線問題",
      hook: "実家に眠っていた8trのオープンリールテープ。ボタンひとつで配信できる時代の前に録られたこの音を、今のDAWに取り込んで残すための配線を体験しよう。",
      patch: {
        scenario:
          "1980年代に録音された8トラックのオープンリールテープを、ミキサー一体型のアナログマルチトラックレコーダー「Tascam 388」で再生し、DAWにデジタル化(アーカイブ)して残したい。388本体のミックスバスから出る、ステレオでまとめられたバランスXLR出力を、オーディオインターフェース「RME Babyface Pro FS」のライン入力(L/R)へ接続し、USBでMacBook Proに取り込もう。",
        equipment: [
          {
            id: "tape388",
            label: "Tascam 388(アナログマルチトラックレコーダー)",
            icon: "T388",
            ports: [
              { id: "mixOutL", label: "STEREO BUSS OUT L (XLR, +4dBu)", type: "xlr", dir: "out" },
              { id: "mixOutR", label: "STEREO BUSS OUT R (XLR, +4dBu)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "RME Babyface Pro FS",
            icon: "BabyfacePro",
            ports: [
              { id: "lineInL", label: "LINE IN L (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "lineInR", label: "LINE IN R (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "rca"],
        correctConnections: [
          { from: "tape388.mixOutL", to: "interface.lineInL", cable: "xlr" },
          { from: "tape388.mixOutR", to: "interface.lineInR", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "Tascam 388は8トラックのテープレコーダーと8chミキサーが一体になったヴィンテージ機材で、各トラックを再生しながら内部のミキサーでバランスを取り、ステレオのミックスバスから+4dBu(プロ機材標準のライン信号レベル)のバランスXLR出力で音を送り出せる。この出力をオーディオインターフェースのライン入力にそのまま接続すれば、テープの音をアナログのライン信号としてPCに取り込み、DAW上でデジタルファイル化(アーカイブ)できる——テープが劣化する前に、あるいは再生できる個体が減っていく前に、こうした『テープ→ライン入力→DAW』というシンプルな配線でデジタル化しておくことは、古い音源を残す実務でよく行われる。今回はミックスバスから1本のステレオでまとめて取り込んだが、各トラックを個別にデジタル化したい場合は、388の各chのダイレクトアウトからマルチトラックで取り込む方法もある。",
      },
    },
    {
      id: "outboard_micpre_line_in",
      order: 71,
      title: "アウトボード・マイクプリをオーディオI/Fのライン入力につなぐ(Focusrite ISA One + Apollo Twin X)",
      category: "配線問題",
      hook: "I/Fに内蔵されたマイクプリより『音に色をつけたい』とき、外付けのマイクプリを1台はさむ。ただし、つなぐ先を間違えると音が二重に増幅されて歪んでしまう——マイクの信号を、どこで増幅するかを意識して配線しよう。",
      patch: {
        scenario:
          "ボーカル録りで、外付けのマイクプリアンプ「Focusrite ISA One」を使いたい。コンデンサーマイク「Neumann TLM 103」を、ISA OneのMIC INPUT(XLR)へ接続する。ISA Oneでマイクの微弱な信号をライン信号レベルまで増幅したあとは、リア側のMAIN OUTPUT(XLR)から、オーディオインターフェース「Universal Audio Apollo Twin X USB」のLINE入力(XLR/TRSコンボ端子のうちのXLR側)へ接続しよう。Apollo Twin XとMacBook Proは、USBケーブルで接続する。",
        equipment: [
          { id: "mic", label: "Neumann TLM 103", icon: "TLM103", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "micpre",
            label: "Focusrite ISA One(マイクプリアンプ)",
            icon: "ISA One",
            ports: [
              { id: "micIn", label: "MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "mainOut", label: "MAIN OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Universal Audio Apollo Twin X USB",
            icon: "ApolloTwinX",
            ports: [
              { id: "lineIn", label: "INPUT 1 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb"],
        correctConnections: [
          { from: "mic.out", to: "micpre.micIn", cable: "xlr" },
          { from: "micpre.mainOut", to: "interface.lineIn", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "マイクの出力はとても小さい信号(マイクレベル)なので、必ずマイクプリアンプで増幅して、ライン信号レベルまで持ち上げる必要がある。ISA OneのようなアウトボードのマイクプリをXLRのMIC INPUTから使う場合、増幅はISA One側で済んでいるため、その出力をオーディオインターフェースにつなぐときは『ライン入力』として受けるのが基本になる。ここで注意したいのは、I/F側の入力を『マイクレベルのままの入力』として使い、しかもゲインを大きく上げてしまうと、すでに増幅された信号をもう一度増幅することになり、歪みやクリップの原因になるということ。実際には、I/Fの入力ゲインを最小近くに絞り、ライン入力(または+48Vファンタム電源をオフにした状態のライン受け)として使う。なお、ISA Oneはマイク入力のほかに、ギターやベース向けのDI入力も装備しているが、今回のシナリオではマイクを使うので、MIC INPUTを使う。",
      },
    },
    {
      id: "kemper_stage_foh_monitor",
      order: 72,
      title: "Kemper Profiler StageをFOHとステージ足元のモニターに分けて出力する",
      category: "配線問題",
      hook: "会場のスピーカーに送る『客席向けの音』と、自分の足元で聴く『演奏者向けの音』は、同じ1台のアンプシミュレーターから、別々の出力端子で取り出せる。どの端子をどこへつなぐか、配線で確かめよう。",
      patch: {
        scenario:
          "ライブハウスで、ギター用のプロファイリングアンプ「Kemper Profiler Stage」(アンプの音をデジタルで再現する足元型の機材)を使う。エレキギター「Gibson Les Paul Standard」を、Kemper Profiler StageのINPUT(TS)へ接続する。客席向けの音は、MAIN OUTPUT(XLR)から、ライブハウスのPA卓「Allen & Heath SQ-5」のマイク入力(XLR)へ送る。演奏者自身が足元で聴くための音は、MONITOR OUTPUT(TS)から、パワードモニター「Yamaha DBR10」のLINE入力(TRSコンボ)へ、それぞれ別の系統で送ろう。",
        equipment: [
          { id: "guitar", label: "Gibson Les Paul Standard", icon: "LesPaul", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "kemper",
            label: "Kemper Profiler Stage",
            icon: "KemperStage",
            ports: [
              { id: "in", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "mainOut", label: "MAIN OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "monitorOut", label: "MONITOR OUTPUT (TS)", type: "ts", dir: "out" },
            ],
          },
          { id: "mixer", label: "Allen & Heath SQ-5(FOH卓)", icon: "SQ-5", ports: [{ id: "in1", label: "CH1 IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "wedge", label: "Yamaha DBR10(足元用パワードモニター)", icon: "DBR10", ports: [{ id: "in", label: "LINE IN (TRSコンボ)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker"],
        correctConnections: [
          { from: "guitar.out", to: "kemper.in", cable: "ts" },
          { from: "kemper.mainOut", to: "mixer.in1", cable: "xlr" },
          { from: "kemper.monitorOut", to: "wedge.in", cable: "ts" },
        ],
        explain:
          "Kemper Profiler Stageのようなアンプシミュレーターは、ギターアンプの『音を作る部分』と『それを空気に鳴らすスピーカー』を分けて考えられるのが特徴で、内部で作られた音を、用途の違う複数の端子から同時に取り出せる。MAIN OUTPUTは、PA卓へ送る客席向けの音で、ミキサーのマイク入力にバランスのXLRでつなぐのが基本。一方MONITOR OUTPUTは、自分の足元で聴くための独立した出力で、音量を客席側とは別に調整できるため、客席の音量を変えずに自分の返しの大きさだけを変えられる。この足元用の出力をパワードモニター(アンプ内蔵のスピーカー)につなげば、以前の単元で扱ったQSC GX5のような専用パワーアンプも不要。MONITOR OUTPUTはアンバランスのTS出力とされているため、つなぐケーブルの長さは短めにまとめておくとノイズを拾いにくい。",
      },
    },
    {
      id: "powered_speaker_daisychain",
      order: 73,
      title: "パワードスピーカー2台をMIX OUTで連結する(Yamaha DBR12 ×2)",
      category: "配線問題",
      hook: "ミキサーから左右のスピーカーへ、それぞれ別のケーブルを延々と引き回さなくても、1台目のスピーカーの『出力端子』から2台目へ音を渡せる。パワードスピーカーならではの、すっきりした配線を体験しよう。",
      patch: {
        scenario:
          "小さなライブ会場で、パワードスピーカー「Yamaha DBR12」を2台使い、ステレオではなく同じ音を両側から鳴らす(モノラル)構成にしたい。ミキサー「Yamaha MG12XU」のMAIN OUT(XLR)から、1台目のDBR12のCH1入力(XLR/TRSコンボ)へ接続する。1台目のDBR12の背面にあるMIX OUT(XLR)から、2台目のDBR12のCH1入力(XLR/TRSコンボ)へ接続しよう。DBR12はアンプを内蔵しているため、スピーカーケーブルは使わず、電源ケーブルは今回は配線対象に含めない。",
        equipment: [
          { id: "mixer", label: "Yamaha MG12XU", icon: "MG12XU", ports: [{ id: "mainOut", label: "MAIN OUT (XLR)", type: "xlr", dir: "out" }] },
          {
            id: "spk1",
            label: "Yamaha DBR12(1台目)",
            icon: "DBR12-1",
            ports: [
              { id: "in", label: "CH1 IN (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "mixOut", label: "MIX OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spk2", label: "Yamaha DBR12(2台目)", icon: "DBR12-2", ports: [{ id: "in", label: "CH1 IN (XLR/TRSコンボ)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "speaker", "ts"],
        correctConnections: [
          { from: "mixer.mainOut", to: "spk1.in", cable: "xlr" },
          { from: "spk1.mixOut", to: "spk2.in", cable: "xlr" },
        ],
        explain:
          "パワードスピーカーはアンプを内蔵しているので、以前の単元のパッシブスピーカーのようなパワーアンプとスピーカーケーブルは要らず、ミキサーからはXLRやTRSといった『ライン信号用のケーブル』で音を送るだけで鳴らせる。DBR12には、入力した音をそのまま(または2つの入力をミックスして)外へ出す『MIX OUT』端子があり、1台目に入れた音を2台目へ渡す『デイジーチェーン(数珠つなぎ)』ができる。これにより、ミキサーから会場の両端まで2本のケーブルを別々に引き回す必要がなく、ミキサー側の出力端子を1系統で済ませられる。ただし、この連結でつながった2台は基本的に同じ音を鳴らすため、左右で違う音を出すステレオ再生にはならない。左右を分けたいときは、ミキサーのMAIN OUT LとRから、それぞれのスピーカーへ別々のケーブルでつなぐ必要がある。",
      },
    },
    {
      id: "headphone_amp_ha8000_cue",
      order: 74,
      title: "ヘッドホンアンプで演奏者ごとに別のキューミックスを配る(Behringer HA8000)",
      category: "配線問題",
      hook: "ボーカルは自分の声を大きく、ドラマーはクリックを大きく——同じ録音現場でも、聴きたい音のバランスは人それぞれ。人数分の別ミックスを、1台のヘッドホンアンプで配る配線を体験しよう。",
      patch: {
        scenario:
          "バンドの一発録りで、ボーカリストとドラマーに別々のキューミックス(演奏者が聴くためのモニター用ミックス)を送りたい。オーディオインターフェース「MOTU 828es」のLINE OUT 3(TRS)を、ヘッドホンアンプ「Behringer POWERPLAY HA8000」のCH1の入力(TRS)へ、LINE OUT 4(TRS)を、CH2の入力(TRS)へそれぞれ接続する。ヘッドホンはHA8000の各チャンネルのヘッドホン出力(TRS)につなぐ。ボーカリストの「Beyerdynamic DT 770 Pro」を、CH1のヘッドホン出力へ、ドラマーの「Sony MDR-7506」を、CH2のヘッドホン出力へ接続しよう。",
        equipment: [
          {
            id: "interface",
            label: "MOTU 828es",
            icon: "828es",
            ports: [
              { id: "out3", label: "LINE OUT 3 (TRS)", type: "trs", dir: "out" },
              { id: "out4", label: "LINE OUT 4 (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "hpamp",
            label: "Behringer POWERPLAY HA8000",
            icon: "HA8000",
            ports: [
              { id: "in1", label: "CH1 MAIN IN (TRS)", type: "trs", dir: "in" },
              { id: "in2", label: "CH2 MAIN IN (TRS)", type: "trs", dir: "in" },
              { id: "out1", label: "CH1 PHONES (TRS)", type: "trs", dir: "out" },
              { id: "out2", label: "CH2 PHONES (TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "hpVocal", label: "Beyerdynamic DT 770 Pro(ボーカル用)", icon: "DT770", ports: [{ id: "in", label: "PHONES (TRS)", type: "trs", dir: "in" }] },
          { id: "hpDrum", label: "Sony MDR-7506(ドラム用)", icon: "MDR7506", ports: [{ id: "in", label: "PHONES (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "xlr", "speaker"],
        correctConnections: [
          { from: "interface.out3", to: "hpamp.in1", cable: "trs" },
          { from: "interface.out4", to: "hpamp.in2", cable: "trs" },
          { from: "hpamp.out1", to: "hpVocal.in", cable: "trs" },
          { from: "hpamp.out2", to: "hpDrum.in", cable: "trs" },
        ],
        explain:
          "以前の単元でも扱ったキューミックスは、DAWやミキサーで『演奏者が聴くための、客席や録音とは別のバランス』を作って送る仕組み。人数が増えるほど、ヘッドホンを1つずつ直接つなぐのではなく、HA8000のように複数のヘッドホン出力を持つ『ヘッドホンアンプ』を使い、1人ずつに別のミックスを割り当てる運用が現実的になる。HA8000は8つの独立したステレオのチャンネルを備え、各チャンネルがそれぞれ別の入力を受けられるため、オーディオインターフェースの出力を2系統に分ければ、ボーカルとドラムで別のバランスを送り分けられる。各チャンネルにはフロントとリアにヘッドホン出力があるので、同じミックスを複数の人で聴きたいときは、1つのチャンネルに2人分のヘッドホンをつなぐこともできる。ヘッドホンは本来アンプの出力で鳴らすものなので、オーディオインターフェースのLINE OUTを直接ヘッドホンにつなぐのではなく、必ずヘッドホンアンプを間にはさむ。",
      },
    },
    {
      id: "looper_rc505_mixer",
      order: 75,
      title: "ルーパーでボーカルを重ねてミキサーへ送る(Boss RC-505mkII)",
      category: "配線問題",
      hook: "その場で歌を録音して何重にも重ねていく『ループパフォーマンス』。マイクの音は一度ルーパーに入り、重ねた結果だけがミキサーへ出ていく——信号の流れる向きを配線で確かめよう。",
      patch: {
        scenario:
          "ストリートライブで、ルーパー「Boss RC-505mkII」を使い、その場で歌を重ねて演奏する。ボーカルマイク「Shure SM58」を、RC-505mkIIのMIC 1(XLR)へ接続する。ルーパーで加工された音は、MAIN OUT L(TS)とMAIN OUT R(TS)から、ミキサー「Yamaha MG12XU」のライン入力1のL側とR側(TS)へ、それぞれ接続しよう。マイクをミキサーへ直接つなぐ必要はない。",
        equipment: [
          { id: "mic", label: "Shure SM58", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "looper",
            label: "Boss RC-505mkII",
            icon: "RC-505",
            ports: [
              { id: "mic1", label: "MIC 1 (XLR)", type: "xlr", dir: "in" },
              { id: "outL", label: "MAIN OUT L/MONO (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "MAIN OUT R (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "lineL", label: "LINE IN 1 L (TS)", type: "ts", dir: "in" },
              { id: "lineR", label: "LINE IN 1 R (TS)", type: "ts", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "ts", "trs", "midi"],
        correctConnections: [
          { from: "mic.out", to: "looper.mic1", cable: "xlr" },
          { from: "looper.outL", to: "mixer.lineL", cable: "ts" },
          { from: "looper.outR", to: "mixer.lineR", cable: "ts" },
        ],
        explain:
          "RC-505mkIIのようなルーパーは、マイクの音を機械の中に録音し、その録音を繰り返し再生しながら、さらに新しい音を重ねていく。ボーカルの生の声も、ルーパーが再生している重ね録りの音も、すべて『ルーパーを通ったあとの音』としてMAIN OUTから出てくるため、マイクは直接ミキサーへつながず、必ずルーパーに入力して、ルーパーの出力だけをミキサーへ送る配線にする。マイクをミキサーにも直接つなぐと、ルーパーを経由しない声が二重にミックスされ、ルーパーの音量バランスやエフェクトのかかり方をコントロールしづらくなる。RC-505mkIIのMIC入力にはファンタム電源が用意されており、コンデンサーマイクも使えるが、今回のSM58のようなダイナミックマイクではファンタム電源は不要。MAIN OUTのほかにSUB OUTも備えており、たとえばトラックごとに別々のチャンネルへ送り分けたい場合は、そちらを使う。",
      },
    },
    {
      id: "subwoofer_hpf_post_tops",
      order: 76,
      title: "サブウーファーの出力(HPF POST)から左右のトップスピーカーへつなぐ(Yamaha DXS12mkII + DXR12mkII)",
      category: "配線問題",
      hook: "低音だけを専用のサブウーファーに任せると、トップスピーカーは中高音に集中できる。ただし、ミキサーの音を先にトップへ送るか、サブウーファーを経由させるかで、配線の意味が変わる。今回は『サブウーファーを先頭に置く』つなぎ方を体験しよう。",
      patch: {
        scenario:
          "ダンスイベントの会場で、低音を強化するために、サブウーファー「Yamaha DXS12mkII」を1台とトップスピーカー「Yamaha DXR12mkII」を左右に1台ずつ使う。ミキサー「Allen & Heath SQ-5」のMAIN OUT L・Rを、DXS12mkIIのINPUT L・R(XLR)へそれぞれ接続する。DXS12mkIIのOUTPUT L・R(XLR、THROUGH/HPF POSTスイッチをHPF POSTに設定済み)から、左右のDXR12mkIIのINPUT(XLR)へ、それぞれ接続しよう。3台ともアンプを内蔵したパワード型のため、スピーカーケーブルは使わない。",
        equipment: [
          {
            id: "mixer",
            label: "Allen & Heath SQ-5",
            icon: "SQ-5",
            ports: [
              { id: "mainL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "sub",
            label: "Yamaha DXS12mkII(サブウーファー)",
            icon: "DXS12mkII",
            ports: [
              { id: "inL", label: "INPUT L (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "INPUT R (XLR)", type: "xlr", dir: "in" },
              { id: "outL", label: "OUTPUT L (XLR, HPF POST)", type: "xlr", dir: "out" },
              { id: "outR", label: "OUTPUT R (XLR, HPF POST)", type: "xlr", dir: "out" },
            ],
          },
          { id: "topL", label: "Yamaha DXR12mkII(左)", icon: "DXR12-L", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "topR", label: "Yamaha DXR12mkII(右)", icon: "DXR12-R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "speaker", "ts"],
        correctConnections: [
          { from: "mixer.mainL", to: "sub.inL", cable: "xlr" },
          { from: "mixer.mainR", to: "sub.inR", cable: "xlr" },
          { from: "sub.outL", to: "topL.in", cable: "xlr" },
          { from: "sub.outR", to: "topR.in", cable: "xlr" },
        ],
        explain:
          "DXS12mkIIの背面には、入力用のXLR端子が2つと、出力用のXLR端子が2つある。出力用の端子は、THROUGH/HPF POSTというスイッチで切り替えられ、THROUGHでは入力された信号がそのまま出力され、HPF POSTでは、サブウーファー内蔵のハイパスフィルター(低音をカットするフィルター)を通した信号が出力される。HPF POSTに設定しておけば、サブウーファーが担当する低音は自分で鳴らし、トップスピーカーには低音をカットした中高音だけを送れるため、ミキサーから出ているすべての音をそのままトップへ送る場合と比べ、トップが低音でムダに負荷をかけられずに済む。この配線は、サブウーファーを経由させるため、ミキサーの出力をトップへ直接送るときとは違って、サブウーファーの電源が入っていないとトップにも音が届かない点に注意が必要になる。以前の単元で扱ったdbx DriveRack PA2のようなアクティブクロスオーバーを使う方法と比べると、機材が少なくて済むかわりに、分割の細かい調整はサブウーファー側の機能の範囲に限られる。",
      },
    },
    {
      id: "ms_stereo_recording",
      order: 77,
      title: "M/S方式でアコースティックギターをステレオ録音する(Neumann KM 184 + AKG C414 XLII)",
      category: "配線問題",
      hook: "マイク2本で左右を録るのではなく、『正面の音』と『横の広がり』を別々に録る——あとから広がりの量を自由に調整できる、M/S方式の配線を体験しよう。",
      patch: {
        scenario:
          "アコースティックギターの弾き語り作品で、あとからステレオの広がりを調整できるように、M/S方式(Mid/Side方式。正面を向けたマイクと、真横を向けた8の字型のマイクを組み合わせる録音方法)で録音したい。正面(Mid)用には単一指向性のコンデンサーマイク「Neumann KM 184」を、横(Side)用には指向性を切り替えられるコンデンサーマイク「AKG C414 XLII」を8の字(双指向性)に設定して使う。KM 184をオーディオインターフェース「RME Babyface Pro FS」のMIC 1(XLR)へ、C414 XLIIをMIC 2(XLR)へ接続し、Babyface Pro FSとMacBook ProはUSBケーブルで接続しよう。2本ともコンデンサーマイクなので、Babyface Pro FS側で両方の入力に+48Vファンタム電源を入れる。",
        equipment: [
          { id: "micMid", label: "Neumann KM 184(Mid:正面用)", icon: "KM184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "micSide", label: "AKG C414 XLII(Side:8の字に設定)", icon: "C414", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "interface",
            label: "RME Babyface Pro FS",
            icon: "Babyface",
            ports: [
              { id: "mic1", label: "MIC 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC 2 (XLR)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb"],
        correctConnections: [
          { from: "micMid.out", to: "interface.mic1", cable: "xlr" },
          { from: "micSide.out", to: "interface.mic2", cable: "xlr" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "配線そのものはマイク2本をXLRケーブルで別々の入力につなぐだけだが、M/S方式では『どちらのマイクがどちらの入力か』が後の作業に直結する。Mid(正面)のマイクは音源をまっすぐ狙い、Side(横)のマイクは8の字の指向性を左右に向けて、Midと同じ位置(カプセル同士をできるだけ近づけ、上下に重ねるのが一般的)に置く。録音した2つの信号は、そのままでは左右のステレオにならないため、DAWで『デコード(左右の音に変換する処理)』をする。手作業で行う場合は、Sideのトラックを複製して片方の極性(位相)を反転し、元のSideを左、反転したSideを右に振り切り、Midを中央に置く。こうすると、左=Mid+Side、右=Mid−Sideとなり、ステレオの音像ができる。Sideトラックの音量を上げれば広がりが増え、下げれば狭くなり、Sideを消せば完全なモノラルになるため、モノラル再生でも音が痩せにくいのがM/S方式の大きな利点。デコード用のプラグイン(M/Sデコーダー)を使えば、この処理を1つのプラグインで済ませることもできる。",
      },
    },
    {
      id: "talkbox_speaker_level",
      order: 78,
      title: "トークボックスをギターアンプとキャビネットの間に挟む(Dunlop HT1 Heil Talk Box)",
      category: "配線問題",
      hook: "ギターが『しゃべる』ように聞こえるトークボックス。実はエフェクターのように足元のケーブルの途中に挟むのではなく、アンプの『スピーカー出力』という大きな電力の流れに割り込ませる機材だ。",
      patch: {
        scenario:
          "ライブで、ギターの音を口の形で変化させるトークボックス「Dunlop HT1 Heil Talk Box」を使いたい。HT1は内部に小さなスピーカー(ドライバー)を持ち、そこから出た音をチューブで口元へ送る仕組みで、アンプのスピーカー出力で直接鳴らすタイプの機材。ギター「Fender Stratocaster」をアンプヘッド「Marshall DSL20HR」のINPUT(TS)へ接続する。DSL20HRのSPEAKER OUTPUTから、HT1のINPUT(アンプのスピーカー出力を受ける端子)へ、HT1のOUTPUTから8Ωのギター用スピーカーキャビネットのINPUTへ、それぞれスピーカーケーブルで接続する。口元で形を変えた音は、ボーカル用マイク「Shure SM58」で拾って、ミキサー「Yamaha MG12XU」のCH1 MIC INPUT(XLR)へ接続しよう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "amp",
            label: "Marshall DSL20HR(アンプヘッド)",
            icon: "DSL20HR",
            ports: [
              { id: "in", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "spkOut", label: "SPEAKER OUTPUT", type: "speaker", dir: "out" },
            ],
          },
          {
            id: "talkbox",
            label: "Dunlop HT1 Heil Talk Box",
            icon: "HT1",
            ports: [
              { id: "in", label: "INPUT(アンプのスピーカー出力から)", type: "speaker", dir: "in" },
              { id: "out", label: "OUTPUT(スピーカーへ)", type: "speaker", dir: "out" },
            ],
          },
          { id: "cab", label: "ギター用スピーカーキャビネット(8Ω)", icon: "CAB", ports: [{ id: "in", label: "INPUT", type: "speaker", dir: "in" }] },
          { id: "mic", label: "Shure SM58(トークボックスの音を拾う)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mixer", label: "Yamaha MG12XU", icon: "MG12XU", ports: [{ id: "mic1", label: "CH1 MIC INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["ts", "speaker", "xlr", "trs"],
        correctConnections: [
          { from: "guitar.out", to: "amp.in", cable: "ts" },
          { from: "amp.spkOut", to: "talkbox.in", cable: "speaker" },
          { from: "talkbox.out", to: "cab.in", cable: "speaker" },
          { from: "mic.out", to: "mixer.mic1", cable: "xlr" },
        ],
        explain:
          "HT1のような昔ながらのトークボックスは、自分では音を増幅する仕組み(アンプ)を持たず、ギターアンプが本来スピーカーを鳴らすために出している大きな電力で、内部のドライバーを鳴らしている。そのため、アンプのSPEAKER OUTPUTとHT1の間、HT1とキャビネットの間は、ギター用のシールドケーブル(TS)ではなく、太い導線のスピーカーケーブルでつなぐ必要がある。メーカーの説明書でも、ギター用ケーブルではなく頑丈なスピーカーケーブルを使うよう注意されている。HT1のフットスイッチをオフにすると、音はそのままキャビネットへ素通りし、オンにするとドライバー側へ切り替わって、チューブを通って口元に届く。口の形で音色を変えた結果はそのままでは客席に届かないため、ボーカルマイクで拾ってPAへ送るのが基本。また、HT1には扱える電力の上限(説明書では最大100W、連続50W RMS)があるため、大出力のアンプにつなぐとドライバーを壊すおそれがある。今回は20Wのアンプを選んでいるが、実際に使うときはアンプの出力と、キャビネットのインピーダンス(Ω)が合っているかを必ず確認しよう。なお、トークボックスには、HT1のようにアンプのスピーカー出力で鳴らすタイプのほかに、小さなアンプを内蔵していて、ギターから直接つなげるタイプも販売されている。",
      },
    },
    {
      id: "backing_track_click_split",
      order: 79,
      title: "同期演奏のオケとクリックを分けて出力する(Scarlett 4i4 + Radial ProD2 + Behringer P1)",
      category: "配線問題",
      hook: "パソコンから流すオケ(伴奏音源)はお客さんに聴かせたいが、テンポを刻むクリック音は絶対に客席へ漏らしたくない。同じパソコンから出る2種類の音を、出口から分けて配線しよう。",
      patch: {
        scenario:
          "バンドのライブで、ドラマーがクリック(テンポを示すメトロノーム音)を聴きながら、パソコンで再生するオケ(シンセやコーラスなどの伴奏音源)と合わせて演奏する『同期演奏』をする。MacBook Pro(Ableton Live起動済み)とオーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」をUSBケーブルで接続する。オケはLINE OUTPUT 1・2から出して、ステレオのパッシブDI「Radial ProD2」のCH1・CH2 INPUTへTSケーブルで接続し、ProD2のCH1・CH2 XLR OUTPUTを、FOH(客席側のミキサー)へ送るステージボックスのCH15・CH16(XLR)へ接続する。クリックはLINE OUTPUT 3だけに出すようにDAWで設定済み。LINE OUTPUT 3から、ドラマーの足元に置くイヤモニ用アンプ「Behringer POWERPLAY P1」のINPUT 1(XLR)へ、片側がTRS・片側がXLRのバランスケーブルで接続しよう。P1のPHONES出力にはドラマーのイヤホンが接続済みとする。",
        equipment: [
          { id: "pc", label: "MacBook Pro(Ableton Live)", icon: "MacBk", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          {
            id: "interface",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "usbin", label: "USB", type: "usb", dir: "in" },
              { id: "out1", label: "LINE OUTPUT 1 (TRS)", type: "trs", dir: "out" },
              { id: "out2", label: "LINE OUTPUT 2 (TRS)", type: "trs", dir: "out" },
              { id: "out3", label: "LINE OUTPUT 3 (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "di",
            label: "Radial ProD2(ステレオDI)",
            icon: "ProD2",
            ports: [
              { id: "in1", label: "CH1 INPUT (1/4\")", type: "ts", dir: "in" },
              { id: "in2", label: "CH2 INPUT (1/4\")", type: "ts", dir: "in" },
              { id: "xlr1", label: "CH1 OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "xlr2", label: "CH2 OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "stagebox",
            label: "ステージボックス(FOHへ)",
            icon: "BOX",
            ports: [
              { id: "ch15", label: "CH15 IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch16", label: "CH16 IN (XLR)", type: "xlr", dir: "in" },
            ],
          },
          { id: "iem", label: "Behringer POWERPLAY P1(ドラマー用)", icon: "P1", ports: [{ id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["usb", "ts", "trs", "xlr", "speaker"],
        correctConnections: [
          { from: "pc.usb", to: "interface.usbin", cable: "usb" },
          { from: "interface.out1", to: "di.in1", cable: "ts" },
          { from: "interface.out2", to: "di.in2", cable: "ts" },
          { from: "di.xlr1", to: "stagebox.ch15", cable: "xlr" },
          { from: "di.xlr2", to: "stagebox.ch16", cable: "xlr" },
          { from: "interface.out3", to: "iem.in1", cable: "trs" },
        ],
        explain:
          "同期演奏で一番大事なのは、クリックとオケを『別々の出力』から出すこと。オケとクリックを同じ出力に混ぜてしまうと、FOHのエンジニアがクリックだけを消すことができず、客席にメトロノーム音が漏れてしまう。そこでDAW側で、オケはLINE OUTPUT 1・2(ステレオ)、クリックはLINE OUTPUT 3、というように出口を分けておき、配線でも行き先を分ける。オケをステージボックスへ送るときにDIをはさむのは、パソコン周りの機材とPA側の機材の電源の違いから生じるハムノイズ(ブーンという低いノイズ)を、ProD2のグラウンドリフトスイッチなどで対策しやすくするためと、長いケーブルでも音が劣化しにくいXLRのバランス信号に変換するため。ProD2はトランスを使ったパッシブ型なので、電源やファンタム電源は必要ない。クリックはドラマーの耳にだけ届けばよいので、ステージボックスには送らず、足元のイヤモニ用アンプP1へ直接送る。P1は2つの入力を混ぜられるため、INPUT 2にモニター卓から送られるバンドの音を入れれば、クリックとバンドの音のバランスをドラマーが手元で調整できる。Scarlett 4i4(第4世代)のLINE OUTPUT 3・4は、本体の大きな音量ノブではなく専用ソフトのFocusrite Control 2側で音量を設定する仕様とされているため、本番前にクリックの音量を必ず確認しておこう。",
      },
    },
    {
      id: "mixer_to_camera_line",
      order: 80,
      title: "ミキサーの音をビデオカメラに直接録る(Yamaha MG12XU → Sony FX3のXLRハンドル)",
      category: "配線問題",
      hook: "ライブ動画の音がスカスカなのは、カメラ内蔵マイクで会場の反響ごと拾っているから。ミキサーで整えたラインの音をカメラに直接入れれば、映像と音が最初からぴったり合った素材になる。ただし、カメラ側の『入力の種類』の設定を間違えると、音が割れてしまう。",
      patch: {
        scenario:
          "カフェでの弾き語りライブを、シネマカメラ「Sony FX3」で撮影する。ボーカルマイク「Shure SM58」は、会場のミキサー「Yamaha MG12XU」のCH1 MIC INPUT(XLR)へ接続する。ミキサーで整えた音は、ST OUT L(XLR)からFX3に付属するXLRハンドルユニットのINPUT1(XLR/TRSコンボ)へ、ST OUT R(XLR)からINPUT2(XLR/TRSコンボ)へ、それぞれ接続しよう。ハンドルユニットのINPUT1・INPUT2の切り替えスイッチは、どちらも『LINE』に設定する。",
        equipment: [
          { id: "mic", label: "Shure SM58", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Yamaha MG12XU",
            icon: "MG12XU",
            ports: [
              { id: "mic1", label: "CH1 MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "stL", label: "ST OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "ST OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "camera",
            label: "Sony FX3(XLRハンドルユニット装着)",
            icon: "FX3",
            ports: [
              { id: "in1", label: "INPUT1 (XLR/TRSコンボ・LINE設定)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT2 (XLR/TRSコンボ・LINE設定)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "rca"],
        correctConnections: [
          { from: "mic.out", to: "mixer.mic1", cable: "xlr" },
          { from: "mixer.stL", to: "camera.in1", cable: "xlr" },
          { from: "mixer.stR", to: "camera.in2", cable: "xlr" },
        ],
        explain:
          "FX3のXLRハンドルユニットには、INPUT1・INPUT2それぞれに『LINE/MIC/MIC+48V』の切り替えスイッチがある。LINEはミキサーなどの外部機器向け、MICはダイナミックマイクや電池で動くマイク向け、MIC+48Vはファンタム電源が必要なコンデンサーマイク向けの設定。ミキサーのST OUTから出る音は、すでに十分な大きさまで増幅された『ライン信号』なので、カメラ側をMICにしたままだと、もう一度大きく増幅されて音が割れてしまう。必ずLINEに合わせよう。また、MIC+48Vの位置のままケーブルを抜き差しすると大きなノイズや故障の原因になるとメーカーも注意しているため、配線の前にスイッチを切り替えておくのが安全。ミキサーから直接音を取ると、会場の反響や客席のざわめきが少ないクリアな音になる一方、拍手や会場の空気感は入りにくい。実際の現場では、カメラ本体のマイクやもう1台の録音機で会場の雰囲気(アンビエンス)も別に録っておき、編集でミキサーの音と混ぜることも多い。",
      },
    },
    {
      id: "tracking_chain_1073_la2a",
      order: 81,
      title: "マイクプリ→コンプの「かけ録り」チェーンを組む(AMS Neve 1073N + Teletronix LA-2A)",
      category: "配線問題",
      hook: "コンプはミックスのときに挿すもの——とは限らない。録音の段階でアナログのコンプを通し、その音ごと録ってしまう『かけ録り』。機材を通る順番を間違えると、狙った音にならない。",
      patch: {
        scenario:
          "ボーカル録りで、マイクプリアンプ「AMS Neve 1073N」で増幅した声を、真空管のコンプレッサー「Universal Audio Teletronix LA-2A Classic Leveler」に通してから録音したい(かけ録り)。コンデンサーマイク「Neumann U 87 Ai」を、1073NのMIC/LINE INPUT(XLR/TRSコンボのXLR側)へ接続する。1073NのOUTPUT(XLR)から、LA-2AのINPUT(XLR)へ接続する。LA-2AのOUTPUT(XLR)から、オーディオインターフェース「MOTU 828es」のLINE IN 3(TRS)へ、片側がXLR・片側がTRSのバランスケーブルで接続する。828esとMacBook ProはUSBケーブルで接続しよう。",
        equipment: [
          { id: "mic", label: "Neumann U 87 Ai", icon: "U87Ai", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "pre",
            label: "AMS Neve 1073N(マイクプリ/EQ)",
            icon: "1073N",
            ports: [
              { id: "micIn", label: "MIC/LINE INPUT (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "out", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "comp",
            label: "UA Teletronix LA-2A Classic Leveler",
            icon: "LA-2A",
            ports: [
              { id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "MOTU 828es",
            icon: "828es",
            ports: [
              { id: "line3", label: "LINE IN 3 (TRS)", type: "trs", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb"],
        correctConnections: [
          { from: "mic.out", to: "pre.micIn", cable: "xlr" },
          { from: "pre.out", to: "comp.in", cable: "xlr" },
          { from: "comp.out", to: "interface.line3", cable: "trs" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "マイクの信号はとても小さいので、まずマイクプリ(1073N)でライン信号の大きさまで増幅してから、コンプ(LA-2A)へ送る。順番を逆にして、マイクを直接LA-2Aにつないでも、LA-2Aはライン信号を受ける前提の機材なので、ほとんど圧縮がかからないうえに音も小さすぎて使えない。1073Nを先に置くことで、EQで声の色づけをしたうえで、LA-2Aで音量のばらつきをなだらかに整えた音を録音できる。LA-2Aの出力もすでにライン信号なので、828es側はマイクプリを通らないLINE IN(TRS)で受けるのが正しい。ここでマイク入力につないでゲインを上げると、増幅が二重になり歪みやノイズの原因になる。かけ録りの最大の注意点は『録ったあとでコンプのかかり方を戻せない』こと。圧縮をかけすぎた音はミックスで元に戻せないため、録音時は控えめなかけ方にとどめ、足りない分はミックスで補うのが一般的な考え方とされる。",
      },
    },
    {
      id: "mono_synth_stereo_reverb_pedal",
      order: 82,
      title: "モノラルのシンセをステレオのリバーブペダルで広げて録る(Korg monologue + Strymon BigSky)",
      category: "配線問題",
      hook: "シンセ本体の出力は1本(モノラル)なのに、録音すると左右に広がる響きになる——その秘密は、1つの入力から2つの出力を作り出す『モノラル入力・ステレオ出力』のペダルにある。",
      patch: {
        scenario:
          "モノフォニック(同時に1音だけ鳴るタイプ)のアナログシンセ「Korg monologue」の音に、広がりのあるリバーブをかけて録音したい。monologueのOUTPUT(モノラル、TS)を、リバーブペダル「Strymon BigSky」のLEFT IN(TS)へ接続する。BigSkyはモノラル入力・ステレオ出力として使い、LEFT OUT(TS)をオーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」のLINE INPUT 3へ、RIGHT OUT(TS)をLINE INPUT 4へ、それぞれ接続しよう。Scarlett 4i4とMacBook ProはUSBケーブルで接続する。",
        equipment: [
          { id: "synth", label: "Korg monologue", icon: "monologue", ports: [{ id: "out", label: "OUTPUT (TS・モノラル)", type: "ts", dir: "out" }] },
          {
            id: "reverb",
            label: "Strymon BigSky(リバーブペダル)",
            icon: "BigSky",
            ports: [
              { id: "inL", label: "LEFT IN (TS)", type: "ts", dir: "in" },
              { id: "inR", label: "RIGHT IN (TS)", type: "ts", dir: "in" },
              { id: "outL", label: "LEFT OUT (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "RIGHT OUT (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "line3", label: "LINE INPUT 3", type: "trs", dir: "in" },
              { id: "line4", label: "LINE INPUT 4", type: "trs", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb", "midi"],
        correctConnections: [
          { from: "synth.out", to: "reverb.inL", cable: "ts" },
          { from: "reverb.outL", to: "interface.line3", cable: "ts" },
          { from: "reverb.outR", to: "interface.line4", cable: "ts" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "monologueの音声出力はモノラルの1系統だけなので、そのまま録れば左右どちらにも同じ音が出る『点』の音になる。BigSkyはステレオの入出力を持ち、モノラルで入力した場合はLEFT INだけを使う。リバーブの響きは内部で左右に違う成分として作られ、LEFT OUTとRIGHT OUTから別々に出てくるため、2本の出力をオーディオインターフェースの2つの入力にそれぞれつなぎ、DAWでLとRに振り分ければ、響きが左右に広がったステレオの音として録音できる。RIGHT INは、ステレオ出力のシンセやキーボードをつなぐときに使う端子なので、今回は空けておく。BigSkyのようなギター用ペダルは、本来ギターの小さな信号を受ける前提で作られているため、シンセのようなライン信号を入れると、音が大きすぎて歪むことがある。シンセ側の音量を控えめにして、ペダルの入力で音が割れていないか確認してから録音しよう。また、ステレオで録ったリバーブは、片方のチャンネルだけをミュートしてしまうと響きのバランスが崩れるので、2本のトラックはセットで扱うのが基本。",
      },
    },
    {
      id: "analog_mastering_chain_print",
      order: 83,
      title: "アナログのマスタリングチェーンで2ミックスを処理して録り直す(Manley Massive Passive + SSL Fusion)",
      category: "配線問題",
      hook: "DAWから出した2ミックス(左右2chにまとめた完成ミックス)を、アナログのEQとコンプに通して、もう一度DAWに録り直す。出口から入口へ戻る『一周』の配線を、左右の取り違えなく組めるか?",
      patch: {
        scenario:
          "マスタリング作業で、DAWの2ミックスをアナログ機材に通して音を仕上げ、その結果を録り直したい(プリント)。AD/DAコンバーター「RME ADI-2 Pro FS R」とMacBook ProはUSBケーブルで接続する。ADI-2 Pro FS RのLINE OUT L・R(XLR)から、ステレオのEQ「Manley Massive Passive」のCH1 INPUT(XLR)・CH2 INPUT(XLR)へ接続する(CH1を左、CH2を右として扱う)。Massive PassiveのCH1 OUTPUT・CH2 OUTPUT(XLR)から、ステレオのアナログプロセッサー「SSL Fusion」のINPUT L・R(XLR)へ接続する。FusionのOUTPUT L・R(XLR)から、ADI-2 Pro FS RのLINE IN 1・2(XLR/TRSコンボ)へ接続して、DAWで録音しよう。",
        equipment: [
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          {
            id: "conv",
            label: "RME ADI-2 Pro FS R(AD/DAコンバーター)",
            icon: "ADI-2 Pro",
            ports: [
              { id: "usbin", label: "USB", type: "usb", dir: "in" },
              { id: "outL", label: "LINE OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "LINE OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "in1", label: "LINE IN 1 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "LINE IN 2 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
            ],
          },
          {
            id: "eq",
            label: "Manley Massive Passive(ステレオEQ)",
            icon: "Massive",
            ports: [
              { id: "in1", label: "CH1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "CH2 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out1", label: "CH1 OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "CH2 OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "fusion",
            label: "SSL Fusion",
            icon: "Fusion",
            ports: [
              { id: "inL", label: "INPUT L (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "INPUT R (XLR)", type: "xlr", dir: "in" },
              { id: "outL", label: "OUTPUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "OUTPUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "aes"],
        correctConnections: [
          { from: "pc.usb", to: "conv.usbin", cable: "usb" },
          { from: "conv.outL", to: "eq.in1", cable: "xlr" },
          { from: "conv.outR", to: "eq.in2", cable: "xlr" },
          { from: "eq.out1", to: "fusion.inL", cable: "xlr" },
          { from: "eq.out2", to: "fusion.inR", cable: "xlr" },
          { from: "fusion.outL", to: "conv.in1", cable: "xlr" },
          { from: "fusion.outR", to: "conv.in2", cable: "xlr" },
        ],
        explain:
          "この配線は、DAWの音をDA(デジタル→アナログ)変換して外へ出し、アナログ機材で処理したあと、AD(アナログ→デジタル)変換してDAWへ戻す『一周』の流れになっている。アナログのマスタリング機材は、左右2chを同じ設定で処理することが前提なので、左はずっと左(CH1・L・IN 1)、右はずっと右(CH2・R・IN 2)という対応を、機材をまたいでも崩さないことが最も大事。途中で左右が入れ替わると、録り直した音の定位が逆になったり、左右で違うかかり方になったりする。Massive PassiveはXLR入出力がプロ用の+4dBuレベルで動作し、出力はトランスでバランスされているため、XLRケーブルでつなぐのが基本。SSL FusionもすべてXLRで入出力するため、XLRケーブルだけで一周を組める。また、DAWから出した音を外部機材に通して戻すと、変換処理と機材の通過で、わずかな時間の遅れ(レイテンシー)が生じる。録り直した音は元のデータより少し後ろにずれるので、曲の頭の位置を合わせ直すか、DAWの遅延補正機能で調整しておこう。",
      },
    },
    {
      id: "drum_machine_parallel_outs",
      order: 84,
      title: "ドラムマシンのパラアウト(個別出力)で楽器ごとに別トラックへ録る(Roland TR-8S + Focusrite Scarlett 18i20)",
      category: "配線問題",
      hook: "キックだけにコンプをかけたいのに、録音した音はドラム全部が1本のステレオに混ざっている——そうならないように、楽器ごとに出口を分ける『パラアウト』配線を組もう。",
      patch: {
        scenario:
          "リズムマシン「Roland TR-8S」で作ったビートを、あとからミックスで個別に音作りできるように録音したい。TR-8S本体の設定で、キックをASSIGNABLE OUT 1、スネアをASSIGNABLE OUT 2に割り当て、それ以外の楽器(ハイハットやクラップなど)はMIX OUTから出す。MIX OUT L/MONO・R(TRS)を、オーディオインターフェース「Focusrite Scarlett 18i20(第3世代)」のINPUT 1・INPUT 2(XLR/TRSコンボ)へ、TRSケーブルで接続する。ASSIGNABLE OUT 1・2(TSフォーン)を、INPUT 3・INPUT 4へTSケーブルで接続する。Scarlett 18i20とMacBook ProはUSBケーブルで接続しよう。",
        equipment: [
          {
            id: "tr8s",
            label: "Roland TR-8S(リズムマシン)",
            icon: "TR-8S",
            ports: [
              { id: "mixL", label: "MIX OUT L/MONO (TRS)", type: "trs", dir: "out" },
              { id: "mixR", label: "MIX OUT R (TRS)", type: "trs", dir: "out" },
              { id: "assign1", label: "ASSIGNABLE OUT 1 (TS)", type: "ts", dir: "out" },
              { id: "assign2", label: "ASSIGNABLE OUT 2 (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 18i20(第3世代)",
            icon: "18i20",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRSコンボ)", type: "trs", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRSコンボ)", type: "trs", dir: "in" },
              { id: "in3", label: "INPUT 3 (XLR/TRSコンボ)", type: "ts", dir: "in" },
              { id: "in4", label: "INPUT 4 (XLR/TRSコンボ)", type: "ts", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "xlr", "usb", "midi"],
        correctConnections: [
          { from: "tr8s.mixL", to: "interface.in1", cable: "trs" },
          { from: "tr8s.mixR", to: "interface.in2", cable: "trs" },
          { from: "tr8s.assign1", to: "interface.in3", cable: "ts" },
          { from: "tr8s.assign2", to: "interface.in4", cable: "ts" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "TR-8Sの背面には、全体の音をまとめて出すMIX OUT(L/R)のほかに、ASSIGNABLE OUT 1〜6という6つの個別出力がある。本体の設定で楽器ごとに出力先を選べるため、キックやスネアのように、あとで別々にEQやコンプをかけたい音だけを個別出力に振り分けておけば、DAWの別トラックとして録音できる。これを『パラアウト(パラレル・アウト)』と呼ぶ。個別出力に割り当てた楽器は、設定によってはMIX OUTから出なくなるので、録音前に各トラックのメーターを見て、音が二重に録られていないか、逆にどこからも出ていない楽器がないかを確認しよう。MIX OUTは左右2本でステレオの1組なので、DAWではINPUT 1・2をステレオトラックとして扱い、ASSIGNABLE OUTはモノラルのトラックとして録るのが基本。なお、ASSIGNABLE OUTは設定を切り替えると、外部のシンセやドラムマシンを鳴らすためのトリガー信号の出力(TRIGGER OUT)としても使える。トリガーに設定したままの出力にはドラムの音が出てこないので、パラアウトで使うときはオーディオ出力の設定になっているかを確認しておこう。",
      },
    },
    {
      id: "aby_box_dual_amp",
      order: 85,
      title: "ABYボックスで2台のギターアンプを切り替え・同時に鳴らす(Radial BigShot ABY)",
      category: "配線問題",
      hook: "クリーンはFender、歪みはVox——2台のアンプを足元で切り替えたり、両方同時に鳴らして厚みを出したりしたい。1本のギター信号を2台に分ける『ABYボックス』の配線を組もう。",
      patch: {
        scenario:
          "ライブで、2台のギターアンプ「Fender '65 Deluxe Reverb」と「Vox AC30C2」を使い分けたい。ギター「Fender Stratocaster」のOUTPUT(TS)を、ABYボックス「Radial BigShot ABY」のINPUT(TS)へ接続する。BigShot ABYのOUTPUT A(TS)をDeluxe ReverbのINPUT(TS)へ、OUTPUT B(TS)をAC30C2のINPUT(TS)へ接続する。BigShot ABYは信号を通すだけならどこからも電源をもらわない(パッシブ)が、どちらのアンプが選ばれているかを示すLEDを光らせるために、9VのDCアダプターを接続しよう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          { id: "psu", label: "9V DCアダプター(センターマイナス)", icon: "9V DC", ports: [{ id: "out", label: "DC OUT 9V", type: "power", dir: "out" }] },
          {
            id: "aby",
            label: "Radial BigShot ABY(ABYボックス)",
            icon: "BigShot",
            ports: [
              { id: "in", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A (TS)", type: "ts", dir: "out" },
              { id: "outB", label: "OUTPUT B (TS・ISOトランス付き)", type: "ts", dir: "out" },
              { id: "dc", label: "9V DC IN", type: "power", dir: "in" },
            ],
          },
          { id: "ampA", label: "Fender '65 Deluxe Reverb", icon: "Deluxe", ports: [{ id: "in", label: "INPUT (TS)", type: "ts", dir: "in" }] },
          { id: "ampB", label: "Vox AC30C2", icon: "AC30", ports: [{ id: "in", label: "INPUT (TS)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker", "power"],
        correctConnections: [
          { from: "guitar.out", to: "aby.in", cable: "ts" },
          { from: "aby.outA", to: "ampA.in", cable: "ts" },
          { from: "aby.outB", to: "ampB.in", cable: "ts" },
          { from: "psu.out", to: "aby.dc", cable: "power" },
        ],
        explain:
          "ABYボックスは、1本のギター信号を『Aだけ』『Bだけ』『AとBの両方(A+B=Y)』に振り分ける切り替え器。BigShot ABYは、信号を増幅したり作り替えたりする回路を通さないパッシブ設計で、ギターの音がそのままアンプへ届くとされる。ただし、2台のアンプを同時に鳴らすと、問題が2つ起こりやすい。1つめはハムノイズ。2台のアンプがそれぞれ別のコンセントからアース(電気の逃げ道)を取っていると、ギターのケーブルを介してアース同士がつながり『グラウンドループ』ができて、ブーンという低いノイズが出ることがある。BigShot ABYはOUTPUT BにISO(アイソレーション)トランスを内蔵しており、スイッチで入れるとB側の電気的なつながりを切って、このノイズを抑えられる。2つめは位相(波の向き)。アンプは回路によって、出てくる音の波の向きが上下逆になっていることがあり、2台を同時に鳴らすと波同士が打ち消し合って、低音が痩せた細い音になる。BigShot ABYにはB側の極性を180度反転させるスイッチがあり、A+Bで鳴らしながら低音がしっかり出るほうに合わせればよい。この極性反転スイッチは、ISOトランスを入れているときにだけ働く点も覚えておこう。なお、A+Bで鳴らすときは2台の音量差がそのまま音のバランスになるので、まず片方ずつ鳴らして、それぞれのアンプのボリュームを揃えてから同時に鳴らすと調整しやすい。",
      },
    },
    {
      id: "usb_midi_host_no_pc",
      order: 86,
      title: "PCなしでUSB-MIDIキーボードからハードシンセを鳴らす(Kenton MIDI USB Host mk3 + Korg minilogue xd)",
      category: "配線問題",
      hook: "USB端子しかないキーボードと、5ピンMIDI端子しかないシンセ。ふつうは間にパソコンを挟むが、ライブの機材を減らしたい——パソコンの代わりを務める『USBホスト』の配線を組もう。",
      patch: {
        scenario:
          "ライブで、USB-MIDIキーボード「Akai Professional MPK Mini mk3」を弾いて、アナログシンセ「Korg minilogue xd」を鳴らしたい。MPK Miniには5ピンのMIDI端子がなく、USBでつなぐしかないが、ステージにパソコンは持ち込みたくない。そこで、MIDIインターフェース「Kenton MIDI USB Host mk3」を使う。MPK MiniのUSB端子を、MIDI USB HostのUSB HOST端子(USB-A)へ接続する。MIDI USB HostのMIDI OUT(5ピンDIN)から、minilogue xdのMIDI INへ接続する。MIDI USB Hostには付属の5V DCアダプターを接続しよう。minilogue xdのOUTPUT L/MONO・R(TS)は、ミキサー「Yamaha MG10XU」のステレオチャンネル5/6のL/MONO・R入力へ接続する。",
        equipment: [
          { id: "keyboard", label: "Akai Professional MPK Mini mk3(USB-MIDIキーボード)", icon: "MPKmini", ports: [{ id: "usbOut", label: "USB", type: "usb", dir: "out" }] },
          { id: "psu", label: "5V DCアダプター(MIDI USB Host付属)", icon: "5V DC", ports: [{ id: "out", label: "DC OUT 5V", type: "power", dir: "out" }] },
          {
            id: "host",
            label: "Kenton MIDI USB Host mk3",
            icon: "USBHost",
            ports: [
              { id: "usbHost", label: "USB HOST (USB-A)", type: "usb", dir: "in" },
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
              { id: "dc", label: "5V DC IN", type: "power", dir: "in" },
            ],
          },
          {
            id: "synth",
            label: "Korg minilogue xd",
            icon: "mlogue xd",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "outL", label: "OUTPUT L/MONO (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG10XU",
            icon: "MG10XU",
            ports: [
              { id: "st56L", label: "CH5/6 L/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "st56R", label: "CH5/6 R (フォーン)", type: "ts", dir: "in" },
            ],
          },
        ],
        cablePalette: ["usb", "midi", "ts", "trs", "power"],
        correctConnections: [
          { from: "keyboard.usbOut", to: "host.usbHost", cable: "usb" },
          { from: "host.midiOut", to: "synth.midiIn", cable: "midi" },
          { from: "psu.out", to: "host.dc", cable: "power" },
          { from: "synth.outL", to: "mixer.st56L", cable: "ts" },
          { from: "synth.outR", to: "mixer.st56R", cable: "ts" },
        ],
        explain:
          "USBの世界には『ホスト(親機)』と『デバイス(子機)』の役割分担があり、通信の主導権を握るのはホスト側。USB-MIDIキーボードはデバイスなので、ふだんはホストであるパソコンにつないで初めて演奏データを送れる。キーボード同士やシンセの5ピンMIDI端子に直接つなげないのはこのためで、MIDI USB Hostのような機材が、パソコンの代わりにホスト役を務め、受け取った演奏データを5ピンMIDIに変換して送り出してくれる。キーボード側のUSBは『バスパワー』(USBケーブル経由で電源を受け取る仕組み)で動くことが多く、その電気もMIDI USB Hostが供給するため、MIDI USB Host自体にはDCアダプターでの給電が必要になる。また、つなげるのは特別なドライバーを入れなくても動く『クラスコンプライアント』のUSB機器に限られるとされるので、手持ちのキーボードが対応しているかを事前に確認しておこう。MIDI INは、ほかのMIDI機器の演奏データを合流(マージ)させたいときに使う端子なので、今回は空けておく。minilogue xdはステレオで出力できるため、ミキサーのステレオチャンネルにL・Rそろえてつなぐと、エフェクトの広がりも含めて再現できる。",
      },
    },
    {
      id: "dvs_turntable_serato",
      order: 87,
      title: "DVS(デジタル・バイナル・システム)でレコードを使ってPCの音源を操作する(Technics SL-1200MK7 ×2 + Rane Seventy-Two MKII)",
      category: "配線問題",
      hook: "ターンテーブルに乗っているのは、音楽ではなく『信号』が刻まれた特殊なレコード。針で読み取ったその信号でPCの曲を前後に動かす——レコードの手触りのままデジタル音源を操る『DVS』の配線を組もう。",
      patch: {
        scenario:
          "クラブで、DJソフト「Serato DJ Pro」のDVS機能を使ってプレイしたい。2台のターンテーブル「Technics SL-1200MK7」には、それぞれタイムコード(位置と速度を表す信号)が刻まれたコントロール用レコード「Serato Control Vinyl」を乗せる。1台目のPHONO OUT(RCA)をDJミキサー「Rane Seventy-Two MKII」のCH1 PHONO/LINE入力(RCA)へ、2台目のPHONO OUTをCH2 PHONO/LINE入力(RCA)へ接続する(入力の切り替えスイッチはPHONOにしておく)。Seventy-Two MKIIのUSB 1端子とMacBook ProをUSBケーブルで接続する。Seventy-Two MKIIのMAIN OUT L・R(XLR)を、会場のパワードスピーカー「QSC K12.2」2台のINPUT(XLR/TRSコンボ)へ接続しよう。",
        equipment: [
          { id: "tt1", label: "Technics SL-1200MK7(1台目)", icon: "1200MK7", ports: [{ id: "out", label: "PHONO OUT (RCA)", type: "rca", dir: "out" }] },
          { id: "tt2", label: "Technics SL-1200MK7(2台目)", icon: "1200MK7", ports: [{ id: "out", label: "PHONO OUT (RCA)", type: "rca", dir: "out" }] },
          {
            id: "mixer",
            label: "Rane Seventy-Two MKII(DJミキサー)",
            icon: "Rane72",
            ports: [
              { id: "ch1In", label: "CH1 PHONO/LINE IN (RCA)", type: "rca", dir: "in" },
              { id: "ch2In", label: "CH2 PHONO/LINE IN (RCA)", type: "rca", dir: "in" },
              { id: "usb1", label: "USB 1", type: "usb", dir: "out" },
              { id: "mainL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(Serato DJ Pro起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "spkL", label: "QSC K12.2(左)", icon: "K12.2", ports: [{ id: "in", label: "INPUT (XLR/TRSコンボ)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "QSC K12.2(右)", icon: "K12.2", ports: [{ id: "in", label: "INPUT (XLR/TRSコンボ)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["rca", "usb", "xlr", "trs", "optical"],
        correctConnections: [
          { from: "tt1.out", to: "mixer.ch1In", cable: "rca" },
          { from: "tt2.out", to: "mixer.ch2In", cable: "rca" },
          { from: "mixer.usb1", to: "pc.usbin", cable: "usb" },
          { from: "mixer.mainL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.mainR", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "DVSでは、ターンテーブルから出てくるのは曲の音ではなく、コントロール用レコードに刻まれたタイムコードの音(ピーという信号音)。ミキサーはそれを内蔵のオーディオインターフェースでデジタル化してUSB経由でPCへ送り、Serato DJ Proが『いまレコードのどの位置を、どの速さで、どちら向きに回しているか』を読み取って、PC内の曲を同じように再生・スクラッチする。PCで鳴らした曲の音は、同じUSBケーブルを通ってミキサーに戻り、各チャンネルのフェーダーやクロスフェーダーを通ってMAIN OUTから出ていく。つまり、ターンテーブル→ミキサー→PC→ミキサー→スピーカーと、USBケーブル1本の中で音が往復している。ターンテーブルの針から出る信号はとても小さいため、ミキサーの入力はPHONO(レコード用の増幅回路を通す設定)にしておく必要がある。LINEのままだと信号が小さすぎて、タイムコードを正しく読み取れないことがある。また、ターンテーブルのRCAケーブルの近くにある細いアース線は、ミキサーのアース端子(GND)にネジで留めておこう。外したままだと、ブーンというハムノイズが乗ったり、タイムコードの読み取りが不安定になったりする原因になる。メインの出力は、会場のスピーカーまで距離があっても雑音に強いXLR(バランス接続)で送るのが基本。",
      },
    },
    {
      id: "volca_sync_chain",
      order: 88,
      title: "Korg volcaシリーズをSYNC端子でつないでテンポを合わせる(volca beats + volca bass)",
      category: "配線問題",
      hook: "MIDI端子にはINしかない小さなシンセ2台。それでも、片方のスタートボタンを押すだけで2台が同じテンポで走り出す——3.5mmのミニケーブル1本で済む『アナログシンク』の配線を組もう。",
      patch: {
        scenario:
          "リズムマシン「Korg volca beats」と、ベースシンセ「Korg volca bass」を同じテンポで同時に再生したい。volca beatsをテンポの基準(マスター)にして、volca beatsのSYNC OUT(3.5mmモノラルミニ)から、volca bassのSYNC IN(3.5mmモノラルミニ)へ、モノラルのミニケーブルで接続する。それぞれの音は、ライン出力を兼ねたヘッドホン端子(3.5mmステレオミニ)から、ミニ→フォーンの変換ケーブルを使って、オーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」のLINE INPUT 3(volca beats)・LINE INPUT 4(volca bass)へ接続する。Scarlett 4i4とMacBook ProはUSBケーブルで接続しよう。",
        equipment: [
          {
            id: "beats",
            label: "Korg volca beats(マスター)",
            icon: "v.beats",
            ports: [
              { id: "syncIn", label: "SYNC IN (3.5mmモノラルミニ)", type: "cv", dir: "in" },
              { id: "syncOut", label: "SYNC OUT (3.5mmモノラルミニ)", type: "cv", dir: "out" },
              { id: "phones", label: "PHONES (3.5mmステレオミニ・ライン出力兼用)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "bass",
            label: "Korg volca bass(スレーブ)",
            icon: "v.bass",
            ports: [
              { id: "syncIn", label: "SYNC IN (3.5mmモノラルミニ)", type: "cv", dir: "in" },
              { id: "syncOut", label: "SYNC OUT (3.5mmモノラルミニ)", type: "cv", dir: "out" },
              { id: "phones", label: "PHONES (3.5mmステレオミニ・ライン出力兼用)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "line3", label: "LINE INPUT 3", type: "trs", dir: "in" },
              { id: "line4", label: "LINE INPUT 4", type: "trs", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro(DAW起動済み)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["cv", "ts", "trs", "midi", "usb"],
        correctConnections: [
          { from: "beats.syncOut", to: "bass.syncIn", cable: "cv" },
          { from: "beats.phones", to: "interface.line3", cable: "ts" },
          { from: "bass.phones", to: "interface.line4", cable: "ts" },
          { from: "interface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "volcaシリーズのSYNC端子は、MIDIクロックのような細かい情報ではなく、一定の間隔で『トン、トン』と電気のパルス(短い電圧の合図)を送るだけのシンプルな仕組み。スレーブ側はこのパルスが来るたびにシーケンスを先へ進めるので、マスターのテンポを変えるとスレーブも自動的に追従する。SYNC INにケーブルが挿さっていると、スレーブは自分のテンポではなく外からのパルスに従う。つなぐ向きは必ず『マスターのOUT→スレーブのIN』。逆にすると、どちらも相手の合図を待つ形になり、うまく同期しない。ここで使うケーブルは、モジュラーシンセのパッチに使うものと同じ3.5mmのモノラルミニケーブルでよい。ステレオのミニケーブルでは正しく動かないことがあるとされるので注意しよう。音声は、ヘッドホン端子がライン出力を兼ねているため、ここからオーディオインターフェースへ送る。ヘッドホン端子は音量つまみの影響を受けるので、録音前に2台の音量を揃え、オーディオインターフェース側の入力で音が割れていないかを確認しておこう。3台目のvolcaを足したい場合は、volca bassのSYNC OUTから3台目のSYNC INへとつないでいけば、数珠つなぎ(デイジーチェーン)で同期できる。",
      },
    },
    {
      id: "wireless_lav_camera",
      order: 89,
      title: "動画撮影用のワイヤレスピンマイクをカメラにつなぐ(RØDE Wireless PRO + Sony α7 IV)",
      category: "配線問題",
      hook: "カメラ内蔵のマイクでは、少し離れた出演者の声は部屋の響きに埋もれてしまう。服に付ける小さなピンマイクの声を、電波でカメラまで届ける——インタビュー動画の定番配線を組もう。",
      patch: {
        scenario:
          "アーティストのインタビュー動画を、2人の対談形式で撮影したい。ワイヤレスマイク「RØDE Wireless PRO」は、送信機(TX)2台と受信機(RX)1台のセット。出演者それぞれの服に付けるピンマイク(ラベリアマイク)「RØDE Lavalier II」を、TX1・TX2の3.5mm入力(ロック機構付き)へ挿す。TXとRXの間は電波(2.4GHz帯のデジタル無線)で飛ばすので、ケーブルはいらない。RXの3.5mm出力から、ミラーレスカメラ「Sony α7 IV」のMIC端子(3.5mmステレオミニ)へ、3.5mmのミニケーブルで接続する。撮影中に声を確認できるよう、α7 IVのヘッドホン端子(3.5mmステレオミニ)にモニター用ヘッドホン「Sony MDR-7506」を接続しよう。",
        equipment: [
          { id: "lav1", label: "RØDE Lavalier II(出演者A)", icon: "Lav II", ports: [{ id: "out", label: "3.5mm TRS", type: "trs", dir: "out" }] },
          { id: "lav2", label: "RØDE Lavalier II(出演者B)", icon: "Lav II", ports: [{ id: "out", label: "3.5mm TRS", type: "trs", dir: "out" }] },
          { id: "tx1", label: "Wireless PRO 送信機 TX1", icon: "TX1", ports: [{ id: "in", label: "MIC IN (3.5mm・ロック付き)", type: "trs", dir: "in" }] },
          { id: "tx2", label: "Wireless PRO 送信機 TX2", icon: "TX2", ports: [{ id: "in", label: "MIC IN (3.5mm・ロック付き)", type: "trs", dir: "in" }] },
          {
            id: "rx",
            label: "Wireless PRO 受信機 RX(カメラのシューに装着)",
            icon: "RX",
            ports: [{ id: "out", label: "OUTPUT (3.5mm・ヘッドホン出力兼用)", type: "trs", dir: "out" }],
          },
          {
            id: "camera",
            label: "Sony α7 IV",
            icon: "α7 IV",
            ports: [
              { id: "micIn", label: "MIC (3.5mmステレオミニ)", type: "trs", dir: "in" },
              { id: "hpOut", label: "ヘッドホン (3.5mmステレオミニ)", type: "trs", dir: "out" },
            ],
          },
          { id: "headphones", label: "Sony MDR-7506", icon: "7506", ports: [{ id: "in", label: "3.5mmステレオミニ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "xlr", "usb", "hdmi"],
        correctConnections: [
          { from: "lav1.out", to: "tx1.in", cable: "trs" },
          { from: "lav2.out", to: "tx2.in", cable: "trs" },
          { from: "rx.out", to: "camera.micIn", cable: "trs" },
          { from: "camera.hpOut", to: "headphones.in", cable: "trs" },
        ],
        explain:
          "ピンマイクは口元から20cm前後の近い位置で声を拾えるため、カメラが離れていても、部屋の反響や周りの雑音が少ないはっきりした声になる。Wireless PROのRXには、2台のTXの声を1つにまとめて左右両方に出す『マージ(Merged)』と、TX1を左・TX2を右に分けて出す『スプリット(Split)』のモードがある。対談ではスプリットにしておくと、あとから編集でそれぞれの声の音量を別々に調整できる。カメラのMIC端子は、本来カメラ用の小さなマイクを想定した入力なので、カメラ側の録音レベルを上げすぎると、カメラ内部の増幅回路のノイズ(サー音)が目立ちやすい。一般には、RX側の出力をある程度上げて、カメラ側の録音レベルは控えめにするほうがノイズを抑えやすいとされる。撮影前に必ずヘッドホンで、声が割れていないか、ノイズが乗っていないかを確かめよう。RXの3.5mm端子はヘッドホン出力を兼ねているが、今回はカメラへの出力に使っているので、モニターはカメラのヘッドホン端子から行う。こうすると『実際にカメラに録音されている音』を聞けるので、ケーブルの挿し忘れや接触不良にも気づける。また、Wireless PROのTXは本体の内部メモリーにも録音できるので、無線が途切れたときの保険として内部録音もオンにしておくと安心。",
      },
    },
    {
      id: "four_cable_method_hx_stomp",
      order: 90,
      title: "4ケーブルメソッドでマルチエフェクターをアンプの前と後ろに挟む(Line 6 HX Stomp + Marshall JVM410H)",
      category: "配線問題",
      hook: "ワウや歪みペダルはアンプの『前』、ディレイやリバーブはアンプの歪みの『後ろ』——1台のマルチエフェクターで両方をこなすために、4本のケーブルで行って帰って、また行って帰る配線を組もう。",
      patch: {
        scenario:
          "真空管アンプヘッド「Marshall JVM410H」の歪みを活かしつつ、マルチエフェクター「Line 6 HX Stomp」1台で、オーバードライブはアンプの前に、ディレイとリバーブはアンプのFXループ(プリアンプとパワーアンプの間)にかけたい。①ギター「Fender Stratocaster」のOUTPUTを、HX StompのINPUT L/MONOへ接続する。②HX StompのSENDから、JVM410HのINPUTへ接続する。③JVM410HのFX SENDから、HX StompのRETURN L/MONOへ接続する。④HX StompのOUTPUT L/MONOから、JVM410HのFX RETURNへ接続する。JVM410Hのスピーカー出力(16Ω)は、キャビネット「Marshall 1960A」の入力へスピーカーケーブルで接続しよう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "stomp",
            label: "Line 6 HX Stomp(マルチエフェクター)",
            icon: "HXStomp",
            ports: [
              { id: "inL", label: "INPUT L/MONO (TS)", type: "ts", dir: "in" },
              { id: "send", label: "SEND", type: "ts", dir: "out" },
              { id: "returnL", label: "RETURN L/MONO (TS)", type: "ts", dir: "in" },
              { id: "outL", label: "OUTPUT L/MONO (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "amp",
            label: "Marshall JVM410H(ギターアンプヘッド)",
            icon: "JVM410H",
            ports: [
              { id: "guitarIn", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "fxSend", label: "FX SEND (TS)", type: "ts", dir: "out" },
              { id: "fxReturn", label: "FX RETURN (TS)", type: "ts", dir: "in" },
              { id: "spkOut", label: "SPEAKER OUT (16Ω)", type: "speaker", dir: "out" },
            ],
          },
          { id: "cab", label: "Marshall 1960A(4×12キャビネット)", icon: "1960A", ports: [{ id: "in", label: "INPUT (16Ω MONO)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "speaker", "xlr", "midi"],
        correctConnections: [
          { from: "guitar.out", to: "stomp.inL", cable: "ts" },
          { from: "stomp.send", to: "amp.guitarIn", cable: "ts" },
          { from: "amp.fxSend", to: "stomp.returnL", cable: "ts" },
          { from: "stomp.outL", to: "amp.fxReturn", cable: "ts" },
          { from: "amp.spkOut", to: "cab.in", cable: "speaker" },
        ],
        explain:
          "4ケーブルメソッド(4CM)は、マルチエフェクターの中の信号の流れを、アンプのプリアンプ部(歪みを作る回路)の前後で2つに分ける配線。HX Stompの中では『INPUT→オーバードライブ→SEND』と『RETURN→ディレイ・リバーブ→OUTPUT』の2つの道を作っておき、SENDから出た音がアンプのプリアンプで歪み、FX SENDから戻ってきた歪んだ音に空間系のエフェクトをかけてから、FX RETURN経由でパワーアンプへ送り込む。ディレイやリバーブを歪みの前にかけると、響きまで一緒に歪んで濁った音になりやすいが、この配線なら残響がきれいなまま残る。HX Stomp側では、エフェクトの並びの途中に『FX Loop』ブロックを置き、そこを境に前段と後段を分ける設定が必要になる。ここで紹介したケーブルの番号①〜④のどこかを取り違えると、音が出なかったり、ハウリングのような発振が起きたりするので、1本ずつ確認しながらつなごう。また、アンプのINPUTはギターと同じ小さな信号、FX SEND/RETURNはアンプによってはもっと大きなライン信号を想定していることがあるため、HX Stompの設定で、SEND/RETURNと出力のレベルを、つなぐ先に合わせて切り替えておく。真空管アンプは、スピーカーをつながずに電源を入れると故障の原因になるため、キャビネットへのスピーカーケーブルは、電源を入れる前に必ず接続しておこう。",
      },
    },
    {
      id: "speaker_impedance_two_cabs",
      order: 91,
      title: "ギターアンプヘッドに2台のキャビネットをつなぐ(スピーカーのインピーダンス合わせ / Marshall JCM800 2203 + 1936 ×2)",
      category: "配線問題",
      hook: "スピーカー出力が2つあるから、キャビネットを2台挿すだけ——その前に、アンプ背面の『Ω(オーム)』のつまみを確認しよう。真空管アンプを長持ちさせる、インピーダンス合わせの配線を組もう。",
      patch: {
        scenario:
          "ライブハウスで、真空管アンプヘッド「Marshall JCM800 2203(100W)」に、2×12インチのキャビネット「Marshall 1936」を2台つないで鳴らしたい。2203の背面には、スピーカー出力(6.3mmフォーン)が2つと、インピーダンス(Ω)の切り替えスイッチ(16Ω / 8Ω / 4Ω)がある。1936はモノラルで使うと8Ωのキャビネット。ギター「Gibson Les Paul Standard」のOUTPUTを、2203のフロントパネルのINPUT(HIGH)へ接続する。2203のスピーカー出力1をキャビネットAのMONO入力へ、スピーカー出力2をキャビネットBのMONO入力へ、スピーカーケーブルで接続しよう(インピーダンススイッチは4Ωに合わせる)。",
        equipment: [
          { id: "guitar", label: "Gibson Les Paul Standard", icon: "LP", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "amp",
            label: "Marshall JCM800 2203(100Wヘッド・インピーダンス 4Ωに設定)",
            icon: "2203",
            ports: [
              { id: "inHigh", label: "INPUT HIGH (TS)", type: "ts", dir: "in" },
              { id: "inLow", label: "INPUT LOW (TS)", type: "ts", dir: "in" },
              { id: "spk1", label: "SPEAKER OUT 1", type: "speaker", dir: "out" },
              { id: "spk2", label: "SPEAKER OUT 2", type: "speaker", dir: "out" },
            ],
          },
          { id: "cabA", label: "Marshall 1936 キャビネットA(MONO 8Ω)", icon: "1936", ports: [{ id: "mono", label: "MONO INPUT (8Ω)", type: "speaker", dir: "in" }] },
          { id: "cabB", label: "Marshall 1936 キャビネットB(MONO 8Ω)", icon: "1936", ports: [{ id: "mono", label: "MONO INPUT (8Ω)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["ts", "speaker", "trs", "xlr"],
        correctConnections: [
          { from: "guitar.out", to: "amp.inHigh", cable: "ts" },
          { from: "amp.spk1", to: "cabA.mono", cable: "speaker" },
          { from: "amp.spk2", to: "cabB.mono", cable: "speaker" },
        ],
        explain:
          "インピーダンス(Ω)は、スピーカーが電気の流れにどれだけ『抵抗』するかを表す数字。真空管アンプは、出力トランス(真空管の出力をスピーカー向けに変換する部品)の設定と、つないだスピーカーのインピーダンスが合っているときに、いちばん安全かつ本来の音で鳴る。2203の2つのスピーカー出力は内部で『並列』につながっているため、8Ωのキャビネットを2台つなぐと、合計は8Ω ÷ 2 = 4Ωになる。だからインピーダンススイッチは4Ωに合わせる。1台だけつなぐなら8Ω、16Ωのキャビネット2台なら8Ωに合わせる、という考え方だ。設定がずれるとアンプに負担がかかり、特に『アンプの設定よりスピーカーのインピーダンスが高い』状態や、スピーカーをつながない状態で音を出すと、出力トランスや真空管を傷める原因になるとされる。また、ここで使うのは楽器用のシールドケーブルではなく、太い線でできたスピーカーケーブル。見た目は同じ6.3mmのフォーンプラグでも、シールドケーブルを代わりに使うと、大きな電流で線が発熱したり、音が細くなったりするので使い分けよう。INPUTのHIGHとLOWは入力の感度の違いで、通常のギターはHIGH、出力の大きなピックアップやエフェクターの影響で歪みすぎる場合はLOWを使う。なお、古い年代の2203には4Ωと8Ωしか選べない個体もあるとされるので、実際の機材では背面の表示を確認しよう。",
      },
    },
    {
      id: "midi_foot_controller_pedals",
      order: 92,
      title: "MIDIフットコントローラーで2台のエフェクターの設定を一度に切り替える(Morningstar MC6 MkII + Strymon TimeLine / BigSky)",
      category: "配線問題",
      hook: "曲のサビでディレイとリバーブの設定を同時に変えたい。でも両足で別々のペダルを踏むのは無理——フットスイッチ1つで2台の『記憶された設定』を呼び出す、MIDIの配線を組もう。",
      patch: {
        scenario:
          "ギタリストの足元で、ディレイ「Strymon TimeLine」とリバーブ「Strymon BigSky」の設定(プリセット)を、MIDIフットコントローラー「Morningstar MC6 MkII」のスイッチ1つで同時に切り替えたい。MIDIは、MC6 MkIIのMIDI OUT(5ピンDIN)からTimeLineのMIDI IN(5ピンDIN)へ接続し、TimeLineのMIDI OUT(THRUとして動作する設定にする)からBigSkyのMIDI IN(5ピンDIN)へ接続する。音の信号は、ギター「Fender Telecaster」のOUTPUTからTimeLineのINPUT L、TimeLineのOUTPUT LからBigSkyのINPUT L、BigSkyのOUTPUT Lからギターアンプ「Fender '65 Deluxe Reverb」のINPUT 1へ、すべてモノラルで接続しよう。",
        equipment: [
          { id: "guitar", label: "Fender Telecaster", icon: "Tele", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "mc6",
            label: "Morningstar MC6 MkII(MIDIフットコントローラー)",
            icon: "MC6",
            ports: [
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
            ],
          },
          {
            id: "timeline",
            label: "Strymon TimeLine(ディレイ / MIDIチャンネル1)",
            icon: "TimeLine",
            ports: [
              { id: "inL", label: "INPUT L (TS)", type: "ts", dir: "in" },
              { id: "outL", label: "OUTPUT L (TS)", type: "ts", dir: "out" },
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT/THRU (5ピンDIN)", type: "midi", dir: "out" },
            ],
          },
          {
            id: "bigsky",
            label: "Strymon BigSky(リバーブ / MIDIチャンネル2)",
            icon: "BigSky",
            ports: [
              { id: "inL", label: "INPUT L (TS)", type: "ts", dir: "in" },
              { id: "outL", label: "OUTPUT L (TS)", type: "ts", dir: "out" },
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT/THRU (5ピンDIN)", type: "midi", dir: "out" },
            ],
          },
          { id: "amp", label: "Fender '65 Deluxe Reverb(ギターアンプ)", icon: "Deluxe", ports: [{ id: "in1", label: "INPUT 1 (TS)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "midi", "trs", "usb", "speaker"],
        correctConnections: [
          { from: "mc6.midiOut", to: "timeline.midiIn", cable: "midi" },
          { from: "timeline.midiOut", to: "bigsky.midiIn", cable: "midi" },
          { from: "guitar.out", to: "timeline.inL", cable: "ts" },
          { from: "timeline.outL", to: "bigsky.inL", cable: "ts" },
          { from: "bigsky.outL", to: "amp.in1", cable: "ts" },
        ],
        explain:
          "この配線では、ケーブルが『音の道』と『命令の道』の2系統に分かれている。音の道はギター→ディレイ→リバーブ→アンプとふつうのエフェクターと同じ順番。命令の道はMIDIで、MC6 MkIIのスイッチを踏むと『プログラムチェンジ(=何番の設定を呼び出すかという番号の命令)』が送られる。MIDIには1〜16のチャンネル(=宛先の番号)があり、TimeLineをチャンネル1、BigSkyをチャンネル2に設定しておけば、MC6 MkII側で『スイッチAを踏んだらチャンネル1に5番、チャンネル2に12番』のように、2台に別々の番号を同時に送れる。TimeLineのMIDI OUTは、受け取ったMIDIをそのまま次へ流す『THRU』として働くように設定を切り替えられるため、1本のMIDIの流れで2台を数珠つなぎ(デイジーチェーン)にできる。この設定を忘れると、BigSkyにだけ命令が届かない。MIDIケーブルは音を運ばないので、ここを音のケーブルと取り違えないようにしよう。なお、MC6 MkIIやStrymonの新しいモデルにはTRS端子(6.3mmや3.5mm)でMIDIを送るものもあるが、TRS MIDIは機種によって配線の規格(タイプA/タイプB)が違うことがあるため、使う場合は説明書で対応を確認しよう。MC6 MkIIは9Vの電源アダプターで動かす(必要な電流は説明書で確認する)ため、パワーサプライの空き出力も事前に確保しておく。",
      },
    },
    {
      id: "multiport_midi_interface",
      order: 93,
      title: "マルチポートMIDIインターフェースで複数のハードシンセをDAWから個別に鳴らす(iConnectivity mioXM + Yamaha DX7 + Sequential Prophet-5)",
      category: "配線問題",
      hook: "USB端子のない昔のシンセを何台も、DAWの打ち込みでそれぞれ別のフレーズを鳴らしたい——MIDIの出入り口をいくつも持つ『マルチポートMIDIインターフェース』を中心に、行きと帰りのMIDIを配線しよう。",
      patch: {
        scenario:
          "USB端子を持たないハードウェアシンセ「Yamaha DX7」と「Sequential Prophet-5(Rev4)」を、DAW(Logic Pro)から別々に鳴らしたい。DX7の鍵盤は、DAWへの打ち込み用のキーボードとしても使う。MIDIインターフェース「iConnectivity mioXM」は、5ピンDINのMIDI入出力を4系統ずつ持つ。DX7のMIDI OUTからmioXMのMIDI IN 1へ、mioXMのMIDI OUT 1からDX7のMIDI INへ、mioXMのMIDI OUT 2からProphet-5のMIDI INへ接続する。mioXMはUSBでMac Studioへ接続する。音声は、DX7のOUTPUT(モノラル)をオーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」のLINE INPUT 3へ、Prophet-5のAUDIO OUT(モノラル)をLINE INPUT 4へ接続し、Scarlett 4i4もUSBでMac Studioへ接続しよう。",
        equipment: [
          {
            id: "dx7",
            label: "Yamaha DX7",
            icon: "DX7",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
              { id: "out", label: "OUTPUT (モノラル)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "p5",
            label: "Sequential Prophet-5(Rev4)",
            icon: "P-5",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "out", label: "AUDIO OUT (モノラル)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "mio",
            label: "iConnectivity mioXM(4×4 MIDIインターフェース)",
            icon: "mioXM",
            ports: [
              { id: "in1", label: "MIDI IN 1 (5ピンDIN)", type: "midi", dir: "in" },
              { id: "in2", label: "MIDI IN 2 (5ピンDIN)", type: "midi", dir: "in" },
              { id: "out1", label: "MIDI OUT 1 (5ピンDIN)", type: "midi", dir: "out" },
              { id: "out2", label: "MIDI OUT 2 (5ピンDIN)", type: "midi", dir: "out" },
              { id: "usb", label: "USB (コンピューター接続)", type: "usb", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "line3", label: "LINE INPUT 3", type: "trs", dir: "in" },
              { id: "line4", label: "LINE INPUT 4", type: "trs", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          {
            id: "pc",
            label: "Mac Studio(Logic Pro起動済み)",
            icon: "Mac",
            ports: [
              { id: "usb1", label: "USB-C 1", type: "usb", dir: "in" },
              { id: "usb2", label: "USB-C 2", type: "usb", dir: "in" },
            ],
          },
        ],
        cablePalette: ["midi", "ts", "trs", "usb", "xlr"],
        correctConnections: [
          { from: "dx7.midiOut", to: "mio.in1", cable: "midi" },
          { from: "mio.out1", to: "dx7.midiIn", cable: "midi" },
          { from: "mio.out2", to: "p5.midiIn", cable: "midi" },
          { from: "mio.usb", to: "pc.usb1", cable: "usb" },
          { from: "dx7.out", to: "interface.line3", cable: "ts" },
          { from: "p5.out", to: "interface.line4", cable: "ts" },
          { from: "interface.usb", to: "pc.usb2", cable: "usb" },
        ],
        explain:
          "MIDIの1本のケーブルで送れるのは16チャンネル(=宛先の番号)まで。マルチポートMIDIインターフェースは、その出入り口(ポート)を複数持っているので、DAWからは『OUT 1はDX7用』『OUT 2はProphet-5用』と、ポートごとに別の機材として扱える。シンセ側のMIDIチャンネルが同じ1番のままでも、ポートが分かれていれば混線しないのが大きな利点。DX7はMIDIの入り口と出口を両方つなぐのがポイントで、鍵盤を弾いた情報はMIDI OUT→mioXMのIN 1→DAWへ届いて録音され、DAWで打ち込んだフレーズはmioXMのOUT 1→DX7のMIDI INへ届いて鳴る。Prophet-5は今回は音源として鳴らすだけなので、行きのMIDI INだけでよい。注意したいのは『音が2回鳴る』現象。DX7の鍵盤を弾くと、本体の音源が直接鳴るのに加えて、DAWを経由して戻ってきたMIDIでも鳴ってしまうことがある。シンセ側に『ローカルコントロール(=鍵盤と本体の音源のつながり)』をオフにする設定がある機種ではオフにし、ない機種ではDAW側で、弾いているトラックのMIDIを同じシンセへ送り返さない設定にしよう。また、MIDIケーブルは音を運ばないので、シンセの音はオーディオインターフェースへ別に配線する必要がある。mioXMはUSBクラスコンプライアント(=専用ドライバーなしでコンピューターが認識できる規格)に対応しているとされ、Macにつなぐだけで各ポートが一覧に表示される。",
      },
    },
    {
      id: "hybrid_drum_trigger_spdsx",
      order: 94,
      title: "生ドラムにトリガーを付けてサンプルを重ねるハイブリッドドラムを組む(Roland RT-30K / RT-30HR + SPD-SX PRO)",
      category: "配線問題",
      hook: "生のキックとスネアはそのままに、叩いた瞬間に打ち込みのような重たいサンプルも同時に鳴らしたい——ドラムの胴に取り付ける小さな振動センサーを、サンプリングパッドの外部入力へつなぐ配線を組もう。",
      patch: {
        scenario:
          "ライブで、生ドラムのキックとスネアに、電子音のサンプルを重ねて鳴らしたい。キックのフープ(ヘッドを留める枠)に取り付けたアコースティックドラム用トリガー「Roland RT-30K」の出力を、サンプリングパッド「Roland SPD-SX PRO」のTRIG IN 1/2(6.3mm TRS)へ接続する。スネアに取り付けたデュアルトリガー(ヘッドとリムの2つのセンサーを持つ)「Roland RT-30HR」の出力は、TRIG IN 3/4(6.3mm TRS)へ接続する。どちらのトリガーも付属のTRS(ステレオ)ケーブルを使う。SPD-SX PROのMASTER OUT L/R(バランスTRS)は、デジタルミキサー「Yamaha DM3」のINPUT 15・16(XLR/TRSコンボ)へ、TRSケーブルで接続しよう。",
        equipment: [
          { id: "kickTrig", label: "Roland RT-30K(キック用トリガー)", icon: "RT-30K", ports: [{ id: "out", label: "OUTPUT (6.3mm)", type: "trs", dir: "out" }] },
          { id: "snareTrig", label: "Roland RT-30HR(スネア用デュアルトリガー)", icon: "RT-30HR", ports: [{ id: "out", label: "OUTPUT (6.3mm)", type: "trs", dir: "out" }] },
          {
            id: "spd",
            label: "Roland SPD-SX PRO(サンプリングパッド)",
            icon: "SPD-SX",
            ports: [
              { id: "trig12", label: "TRIG IN 1/2 (TRS)", type: "trs", dir: "in" },
              { id: "trig34", label: "TRIG IN 3/4 (TRS)", type: "trs", dir: "in" },
              { id: "masterL", label: "MASTER OUT L (バランスTRS)", type: "trs", dir: "out" },
              { id: "masterR", label: "MASTER OUT R (バランスTRS)", type: "trs", dir: "out" },
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha DM3(デジタルミキサー)",
            icon: "DM3",
            ports: [
              { id: "in15", label: "INPUT 15 (XLR/TRSコンボ)", type: "trs", dir: "in" },
              { id: "in16", label: "INPUT 16 (XLR/TRSコンボ)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["trs", "ts", "xlr", "midi", "usb"],
        correctConnections: [
          { from: "kickTrig.out", to: "spd.trig12", cable: "trs" },
          { from: "snareTrig.out", to: "spd.trig34", cable: "trs" },
          { from: "spd.masterL", to: "mixer.in15", cable: "trs" },
          { from: "spd.masterR", to: "mixer.in16", cable: "trs" },
        ],
        explain:
          "アコースティックドラム用トリガーは、ヘッドの振動を電気の合図に変えるセンサーで、音そのものを拾うマイクではない。SPD-SX PROは、その合図を受け取った瞬間に、あらかじめ割り当てておいたサンプル(キックの低音の膨らみやスネアのクラップなど)を鳴らす。SPD-SX PROのトリガー入力は『1/2』『3/4』のように2つの番号が1つの端子にまとまっていて、TRSケーブルの先端(チップ)と中間(リング)に別々の合図を通せる。RT-30HRのようなデュアルトリガーは、ヘッドを叩いたときとリム(枠)を叩いたときで別の合図を出すため、ステレオ(TRS)ケーブルで1本の端子につなぐと、2つのセンサーを別々のサンプルに割り当てられる。モノラル(TS)ケーブルを使うと片方の合図しか届かないので、付属のTRSケーブルを使おう。また、シングルのトリガー2つを1つの端子にまとめたい場合は、Y字に分かれたケーブルを使う方法もある。ライブ前には、SPD-SX PRO側で『どれくらいの強さから反応するか(感度)』や『隣のドラムの振動で誤って鳴らないか(クロストーク)』を必ず調整しよう。特にスネアは、キックやタムの振動を拾って勝手に鳴りやすい。MASTER OUTはバランス出力なので、TRSケーブルでミキサーにつなげば長い距離でもノイズに強い。生ドラムのマイクの音とサンプルの音は、ミキサーで別々のチャンネルとして音量を調整できる。",
      },
    },
    {
      id: "ms20_esp_guitar_synth",
      order: 95,
      title: "ギターの音程でシンセを鳴らす(Korg MS-20 miniの外部信号処理部をパッチする)",
      category: "配線問題",
      hook: "ギターで1音弾くと、その音程どおりにアナログシンセが鳴り、ギターの音そのものもシンセのフィルターで唸る——MS-20 miniに内蔵された『外部信号処理部(ESP)』に、パッチケーブル3本をつないでギターシンセにしよう。",
      patch: {
        scenario:
          "セミモジュラー(=最初から配線済みで、パッチケーブルで配線を変えられる)のアナログシンセ「Korg MS-20 mini」を、エレキギター「Fender Jazzmaster」でコントロールしたい。ギターのOUTPUTを、MS-20 miniのESP部のSIGNAL IN(3.5mm)へ、フォーン→ミニの変換ケーブルで接続する。次に、パッチパネルの中で、ESP部のCV OUTをVCO-1+VCO-2のCV IN(音程を決める電圧の入力)へ、ESP部のTRIG OUTをEG1+EG2のTRIG IN(エンベロープを動かし始める合図の入力)へ、ESP部のAMP OUTをVCF部のEXT SIGNAL IN(フィルターへの外部音声入力)へ、3.5mmのパッチケーブルでつなぐ。MS-20 miniのSIGNAL OUTPUT(3.5mmモノラル)は、ミニ→フォーンのケーブルでオーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」のLINE INPUT 3へ接続しよう。",
        equipment: [
          { id: "guitar", label: "Fender Jazzmaster", icon: "JM", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "esp",
            label: "MS-20 mini:ESP部(外部信号処理部)",
            icon: "ESP",
            ports: [
              { id: "signalIn", label: "SIGNAL IN (3.5mm)", type: "ts", dir: "in" },
              { id: "ampOut", label: "AMP OUT", type: "cv", dir: "out" },
              { id: "bpfOut", label: "BPF OUT", type: "cv", dir: "out" },
              { id: "cvOut", label: "CV OUT", type: "cv", dir: "out" },
              { id: "envOut", label: "ENV OUT", type: "cv", dir: "out" },
              { id: "trigOut", label: "TRIG OUT", type: "cv", dir: "out" },
            ],
          },
          {
            id: "synth",
            label: "MS-20 mini:シンセ部(VCO / VCF / EG)",
            icon: "MS-20",
            ports: [
              { id: "vcoCv", label: "VCO-1+VCO-2 CV IN", type: "cv", dir: "in" },
              { id: "egTrig", label: "EG1+EG2 TRIG IN", type: "cv", dir: "in" },
              { id: "vcfExt", label: "VCF EXT SIGNAL IN", type: "cv", dir: "in" },
              { id: "hpfCutoff", label: "HPF CUTOFF FREQ IN", type: "cv", dir: "in" },
              { id: "out", label: "SIGNAL OUTPUT (3.5mmモノラル)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "line3", label: "LINE INPUT 3", type: "trs", dir: "in" },
              { id: "line4", label: "LINE INPUT 4", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["cv", "ts", "trs", "midi", "usb"],
        correctConnections: [
          { from: "guitar.out", to: "esp.signalIn", cable: "ts" },
          { from: "esp.cvOut", to: "synth.vcoCv", cable: "cv" },
          { from: "esp.trigOut", to: "synth.egTrig", cable: "cv" },
          { from: "esp.ampOut", to: "synth.vcfExt", cable: "cv" },
          { from: "synth.out", to: "interface.line3", cable: "ts" },
        ],
        explain:
          "ESP(External Signal Processor)は、外から入ってきた音を分析して、シンセを動かすための電圧に変える回路。ギターの音程を読み取って『この高さの音を出せ』という電圧(CV)に変えてCV OUTから出し、ギターを弾いた瞬間には『音を鳴らし始めろ』という合図(トリガー)をTRIG OUTから出す。CV OUTをVCO(音のもとを作る発振器)の音程の入力へ、TRIG OUTをEG(音の立ち上がりや減衰の形を作る回路)の合図の入力へつなぐと、鍵盤の代わりにギターでシンセを演奏できる。さらに、ESPで増幅したギターの音そのもの(AMP OUT)をVCF(音色を削って変えるフィルター)の外部入力に入れると、ギターの音もシンセの音と一緒にフィルターを通るので、両方が混ざった荒々しい音になる。CV OUTやTRIG OUTは『電圧の合図』で、音として聞くための出力ではない。ここをオーディオインターフェースへつないでも、意図した音にはならないので注意しよう。音程の読み取りは、和音ではなく単音で、はっきり弾いたときに安定しやすい。ESP部のつまみで入力の音量やしきい値(=どの大きさから弾いたとみなすか)を調整し、ギター側は音程の基本となる成分が太く出やすいネック側(=指板に近い側)のピックアップを選ぶと、読み取りが安定しやすいとされる。また、MS-20 miniの入出力は3.5mmのミニ端子なので、ギターや録音機材とつなぐときは変換ケーブルが必要になる。",
      },
    },
    {
      id: "stereo_guitar_rig_two_amps",
      order: 96,
      title: "ステレオ出力のリバーブで2台のギターアンプを左右に鳴らす(Strymon BigSky + Fender '65 Twin Reverb + Vox AC30C2)",
      category: "配線問題",
      hook: "リバーブの響きが、ステージの左のアンプから右のアンプへと広がっていく——ギターはモノラルのまま、空間系エフェクトの『ステレオ出力』から2台のアンプに分ける、ステレオリグの配線を組もう。",
      patch: {
        scenario:
          "ギタリストが、リバーブの広がりを活かすために、2台のギターアンプでステレオのリグを組みたい。ギター「Gibson ES-335」のOUTPUTから、オーバードライブ「Ibanez TS9」のINPUTへ、TS9のOUTPUTから、リバーブ「Strymon BigSky」のINPUT L(MONO)へ接続する(ここまではモノラル)。BigSkyは『モノラルで入力し、ステレオで出力する』設定にしておき、OUTPUT Lをギターアンプ「Fender '65 Twin Reverb」のVIBRATOチャンネルのINPUT 1へ、OUTPUT Rをギターアンプ「Vox AC30C2」のTOP BOOSTチャンネルのHI入力へ、それぞれシールドケーブルで接続しよう。",
        equipment: [
          { id: "guitar", label: "Gibson ES-335", icon: "335", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "od",
            label: "Ibanez TS9(オーバードライブ)",
            icon: "TS9",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          {
            id: "bigsky",
            label: "Strymon BigSky(リバーブ / モノラル入力・ステレオ出力に設定)",
            icon: "BigSky",
            ports: [
              { id: "inL", label: "INPUT L (MONO)", type: "ts", dir: "in" },
              { id: "inR", label: "INPUT R", type: "ts", dir: "in" },
              { id: "outL", label: "OUTPUT L", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R", type: "ts", dir: "out" },
            ],
          },
          { id: "twin", label: "Fender '65 Twin Reverb(左)", icon: "Twin", ports: [{ id: "in1", label: "VIBRATO INPUT 1 (TS)", type: "ts", dir: "in" }] },
          { id: "ac30", label: "Vox AC30C2(右)", icon: "AC30", ports: [{ id: "hi", label: "TOP BOOST HI (TS)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "speaker", "xlr", "midi"],
        correctConnections: [
          { from: "guitar.out", to: "od.in", cable: "ts" },
          { from: "od.out", to: "bigsky.inL", cable: "ts" },
          { from: "bigsky.outL", to: "twin.in1", cable: "ts" },
          { from: "bigsky.outR", to: "ac30.hi", cable: "ts" },
        ],
        explain:
          "ギターそのものはモノラルの楽器なので、歪みペダルまではふつうに1本の流れでつなぎ、左右の違いを作れるリバーブやディレイの段階で初めてステレオに分ける。BigSkyのような空間系エフェクトは、左右の出力で響きの返ってくるタイミングや成分を少しずつ変えているため、2台のアンプを離して置くと、音がステージ全体に包み込むように広がる。INPUT R側には何もつながない。BigSky側の設定を『モノラル入力・ステレオ出力』にしておかないと、片側から音が出なかったり、広がりが出なかったりするので、つなぐ前に説明書どおりに設定を確認しよう。音の性格が違う2台(Fenderのクリーンで硬めの音と、Voxの中域が前に出る音)を組み合わせると、左右の音が混ざってより厚みのある音色になる。一方で、2台のアンプはそれぞれ別のコンセントから電源を取るため、電気の通り道が輪のようになってハムノイズ(ブーンという低い雑音)が出ることがある。その場合は、どちらかの経路にアイソレーション(電気的に切り離す)機能付きのボックスを挟むなどの対策がある。また、PAで2台のアンプにマイクを立てる場合、ライブハウスによってはPAがモノラルで客席に出していることもあるので、左右で大きく違う音にしすぎると、片方の音だけが目立ってしまう。事前にPAスタッフと相談しておくと安心。",
      },
    },
    {
      id: "power_sequencer_pa_rack",
      order: 97,
      title: "PAラックの電源を『順番に入る』コンセントへ振り分ける(TASCAM AV-P250S + Crown XLS 2502)",
      category: "配線問題",
      hook: "PAの電源を入れた瞬間、スピーカーから『ボンッ!』という大きな音——その原因は、機材の電源を入れる順番にある。スイッチ1つで正しい順番を自動で守ってくれる、電源の配線を組もう。",
      patch: {
        scenario:
          "小さなイベントスペースのPAラックを、スイッチ1つで安全に電源の入り切りができるようにしたい。パワーディストリビューター「TASCAM AV-P250S」の背面には、電源を入れると TIMING 1 → TIMING 2 → TIMING 3 の順に少しずつ遅れて電気が流れ、切るときは逆の順番で止まる『連動コンセント(SWITCHED)』がある。アナログミキサー「Yamaha MG12XU」の電源ケーブルをTIMING 1へ、グラフィックイコライザー「dbx 231s」の電源ケーブルをTIMING 2へ、パワーアンプ「Crown XLS 2502」の電源ケーブルをTIMING 3へ挿す。音の信号は、MG12XUのSTEREO OUT L/R(XLR)からdbx 231sのCH1/CH2 INPUT(XLR)へ、dbx 231sのCH1/CH2 OUTPUT(XLR)からXLS 2502のCH1/CH2 INPUT(XLR)へ、XLS 2502のCH1/CH2 OUTPUT(Speakon)からパッシブスピーカー「JBL JRX225」の左右へ接続しよう。",
        equipment: [
          {
            id: "power",
            label: "TASCAM AV-P250S(パワーディストリビューター)",
            icon: "AV-P250S",
            ports: [
              { id: "t1", label: "SWITCHED TIMING 1", type: "power", dir: "out" },
              { id: "t2", label: "SWITCHED TIMING 2", type: "power", dir: "out" },
              { id: "t3", label: "SWITCHED TIMING 3", type: "power", dir: "out" },
              { id: "front", label: "UNSWITCHED (前面・非連動)", type: "power", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU(アナログミキサー)",
            icon: "MG12XU",
            ports: [
              { id: "ac", label: "AC IN (電源)", type: "power", dir: "in" },
              { id: "outL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "eq",
            label: "dbx 231s(2ch グラフィックEQ)",
            icon: "231s",
            ports: [
              { id: "ac", label: "AC IN (電源)", type: "power", dir: "in" },
              { id: "in1", label: "CH1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "CH2 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out1", label: "CH1 OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "CH2 OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "amp",
            label: "Crown XLS 2502(パワーアンプ)",
            icon: "XLS2502",
            ports: [
              { id: "ac", label: "AC IN (電源)", type: "power", dir: "in" },
              { id: "in1", label: "CH1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "CH2 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out1", label: "CH1 OUTPUT (Speakon)", type: "speaker", dir: "out" },
              { id: "out2", label: "CH2 OUTPUT (Speakon)", type: "speaker", dir: "out" },
            ],
          },
          { id: "spkL", label: "JBL JRX225(左)", icon: "JRX225", ports: [{ id: "in", label: "INPUT (Speakon)", type: "speaker", dir: "in" }] },
          { id: "spkR", label: "JBL JRX225(右)", icon: "JRX225", ports: [{ id: "in", label: "INPUT (Speakon)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["power", "xlr", "speaker", "trs", "ts"],
        correctConnections: [
          { from: "power.t1", to: "mixer.ac", cable: "power" },
          { from: "power.t2", to: "eq.ac", cable: "power" },
          { from: "power.t3", to: "amp.ac", cable: "power" },
          { from: "mixer.outL", to: "eq.in1", cable: "xlr" },
          { from: "mixer.outR", to: "eq.in2", cable: "xlr" },
          { from: "eq.out1", to: "amp.in1", cable: "xlr" },
          { from: "eq.out2", to: "amp.in2", cable: "xlr" },
          { from: "amp.out1", to: "spkL.in", cable: "speaker" },
          { from: "amp.out2", to: "spkR.in", cable: "speaker" },
        ],
        explain:
          "PAの電源の基本ルールは『入れるときは音の上流(ミキサー)から順に、パワーアンプは最後』『切るときはパワーアンプを最初に』。ミキサーやイコライザーは、電源が入った瞬間や切れた瞬間に、出力から『ポン』という短い電気の揺れが出ることがある。このときパワーアンプがすでに動いていると、その揺れを大きく増幅してスピーカーへ送ってしまい、『ボンッ!』という大きな音でスピーカーを傷める原因になる。AV-P250Sの連動コンセントは、電源を入れるとTIMING 1→2→3の順に、それぞれ数秒ずつ遅れて電気を流し、切るときは3→2→1の順に止めてくれる。だから、パワーアンプのように最後に入れて最初に切りたい機材をTIMING 3へ、最初に入れたいミキサーをTIMING 1へつなぐ。前面の非連動コンセントは、本体のスイッチに関係なく電気が流れるため、スマートフォンの充電などに使い、PAの機材はつながないようにする。パワーアンプは電源を入れた瞬間に大きな電流が流れやすいので、全部の機材が同時に入るとブレーカーが落ちることもあるが、順番に入れることでこうした負担も分散できる。ただし、1台のパワーディストリビューターで使える電気の量には上限(AV-P250Sは15Aのブレーカー付き)があるため、大きなパワーアンプを何台も使う場合は、機材の消費電力の合計を確認し、必要なら電源を分けよう。",
      },
    },
    {
      id: "api_lunchbox_500_series_chain",
      order: 98,
      title: "500シリーズのラックにマイクプリとEQを入れて直列につなぐ(API 500-6B Lunchbox + API 512c + API 550A)",
      category: "配線問題",
      hook: "小さなモジュールを差し替えて、自分だけのチャンネルストリップを作れる『500シリーズ』。ただしモジュール同士は、ラックに差しただけでは勝手につながらない——マイクプリからEQへ、音の通り道を自分で配線しよう。",
      patch: {
        scenario:
          "自宅スタジオのボーカル録りで、500シリーズ(=幅の細い共通規格のモジュールを、専用ラックに差して使う仕組み)のマイクプリアンプとイコライザーを使いたい。6スロットのラック「API 500-6B Lunchbox」のスロット1にマイクプリアンプ「API 512c」、スロット2に3バンドEQ「API 550A」を差してある。Lunchboxの背面には、スロットごとにINPUT(XLR)とOUTPUT(XLR)が並んでいる。コンデンサーマイク「Neumann TLM 103」をスロット1のINPUTへ、スロット1のOUTPUTをスロット2のINPUTへつないで、マイクプリの後ろにEQが来るようにする。スロット2のOUTPUTからは、片側がXLR・もう片側がTRSフォーンになっているバランスケーブルで、オーディオインターフェース「Universal Audio Apollo x8」のLINE IN 5(TRS)へ接続しよう。スロット3は空きスロットなので使わない。",
        equipment: [
          { id: "mic", label: "Neumann TLM 103", icon: "TLM103", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "rack",
            label: "API 500-6B Lunchbox(500シリーズ用ラック)",
            icon: "Lunchbox",
            ports: [
              { id: "in1", label: "SLOT 1 INPUT (XLR) ※API 512c", type: "xlr", dir: "in" },
              { id: "in2", label: "SLOT 2 INPUT (XLR) ※API 550A", type: "xlr", dir: "in" },
              { id: "in3", label: "SLOT 3 INPUT (XLR) ※空き", type: "xlr", dir: "in" },
              { id: "out1", label: "SLOT 1 OUTPUT (XLR) ※API 512c", type: "xlr", dir: "out" },
              { id: "out2", label: "SLOT 2 OUTPUT (XLR) ※API 550A", type: "xlr", dir: "out" },
              { id: "out3", label: "SLOT 3 OUTPUT (XLR) ※空き", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Universal Audio Apollo x8",
            icon: "Apollo x8",
            ports: [
              { id: "mic1", label: "MIC/LINE IN 1 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "line5", label: "LINE IN 5 (TRS)", type: "trs", dir: "in" },
              { id: "line6", label: "LINE IN 6 (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb"],
        correctConnections: [
          { from: "mic.out", to: "rack.in1", cable: "xlr" },
          { from: "rack.out1", to: "rack.in2", cable: "xlr" },
          { from: "rack.out2", to: "interface.line5", cable: "trs" },
        ],
        explain:
          "500シリーズのラックは、モジュールに電源を配り、背面の端子と各モジュールをつなぐ『入れ物』で、スロット同士の音の通り道は基本的にはつながっていない(1つ目のモジュールの出力が、自動で隣のモジュールに流れるわけではない)。だから、マイクプリ→EQのように直列で使いたいときは、スロット1のOUTPUTからスロット2のINPUTへ、短いXLRケーブルで自分でつなぐ。順番は『まずマイクプリでマイクの小さな信号をラインレベルまで持ち上げ、その後でEQ』が基本。EQはライン信号を扱う前提の機材なので、マイクの信号をそのままEQに入れても、正しく働かない。コンデンサーマイクに必要な+48Vファンタム電源は、Lunchbox本体が電力を供給し、512cの前面の48Vスイッチで入り切りする。512cで増幅した後の信号はすでにラインレベルなので、Apollo x8ではマイクプリが入っているMIC/LINE IN 1のXLR側ではなく、LINE IN 5のようなライン入力で受けよう。マイクプリの入口に再びつなぐと、増幅が二重になり歪みやノイズの原因になる。なお512cの前面には、ギターやベースを直接挿せるHi-Z(=高インピーダンス。楽器の出力に合わせた入力)のフォーン入力もあり、モジュールを並べ替えるだけでチェーンを組み替えられるのが500シリーズの楽しさだ。",
      },
    },
    {
      id: "x32_rack_s16_aes50",
      order: 99,
      title: "デジタルミキサーとステージボックスをLANケーブル1本でつなぐ(Behringer X32 Rack + S16 / AES50)",
      category: "配線問題",
      hook: "ステージから客席の奥のミキサー卓まで、何十本ものケーブルを束ねた太いスネークを引き回すのは大変。ステージ側の箱でマイクの音をデジタルに変えれば、往復の音をLANケーブル1本で運べる——ステージボックスの配線を組もう。",
      patch: {
        scenario:
          "ライブハウスで、客席後方のミキサー席に置いたデジタルミキサー「Behringer X32 Rack」と、ステージ上のステージボックス(=マイクの入力と、スピーカーへの出力をまとめてステージ側に置く箱)「Behringer S16」をつなぎたい。ボーカルの「Shure SM58」をS16のINPUT 1へ、ギターアンプに立てた「Shure SM57」をS16のINPUT 2へ接続する。X32 RackのAES50 Aポートと、S16のAES50 Aポートを、シールド付きのLANケーブル(Cat5e)でつなぐ。ミキサーで作ったメインの左右の音は、S16のOUTPUT 1/2からステージ両脇のパワードスピーカー「Yamaha DBR12」(左右)へ、ボーカル用の返しはS16のOUTPUT 3から足元のパワードモニター「Yamaha DBR10」へ、それぞれXLRで接続しよう。X32 Rack本体のマイク入力は今回は使わない。",
        equipment: [
          { id: "vo", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "gt", label: "Shure SM57(ギターアンプ)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "s16",
            label: "Behringer S16(ステージボックス・ステージ上)",
            icon: "S16",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR)", type: "xlr", dir: "in" },
              { id: "aesA", label: "AES50 A (etherCON)", type: "ethernet", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR)", type: "xlr", dir: "out" },
              { id: "out3", label: "OUTPUT 3 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "x32",
            label: "Behringer X32 Rack(デジタルミキサー・客席後方)",
            icon: "X32 Rack",
            ports: [
              { id: "localIn1", label: "本体 INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "aesA", label: "AES50 A (etherCON)", type: "ethernet", dir: "out" },
              { id: "aesB", label: "AES50 B (etherCON)", type: "ethernet", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR12(左)", icon: "DBR12", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR12(右)", icon: "DBR12", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "wedge", label: "Yamaha DBR10(足元の返し)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ethernet", "trs", "usb", "speaker"],
        correctConnections: [
          { from: "vo.out", to: "s16.in1", cable: "xlr" },
          { from: "gt.out", to: "s16.in2", cable: "xlr" },
          { from: "x32.aesA", to: "s16.aesA", cable: "ethernet" },
          { from: "s16.out1", to: "spkL.in", cable: "xlr" },
          { from: "s16.out2", to: "spkR.in", cable: "xlr" },
          { from: "s16.out3", to: "wedge.in", cable: "xlr" },
        ],
        explain:
          "S16は、16系統のマイク入力と8系統の出力を持つステージボックスで、マイクの音をステージ上でデジタル信号に変え、AES50(=Behringerやミダスのデジタルミキサーで使われる、音声を双方向に送る規格)でミキサーへ送る。1本のLANケーブルの中を、ステージからミキサーへ向かうマイクの音と、ミキサーからステージへ戻るスピーカー用の音が同時に流れるので、何十本もの線を束ねたアナログスネークの代わりになる。マイクのゲイン(=入力の増幅量)も、ミキサー側から遠隔で調整できる。ケーブルを挿しただけでは音は出ず、X32側のルーティング(=どの入力・出力をどこへ割り当てるかの設定)で、AES50 Aから来る音をチャンネルに、メインとモニターの出力をAES50 A経由でS16の出力1〜3に割り当てる。AES50はLANケーブルと同じ形をしているが、パソコンのネットワークとは仕組みが違うため、間にルーターやスイッチングハブをはさまず機材同士を直接つなぐ。また、ステージの照明や電源ケーブルから来る雑音や、静電気によるトラブルを防ぐため、シールド付きのCat5eケーブルを使うことがメーカーから推奨されている。S16にはAES50 Bポートもあり、ここから2台目のS16へ数珠つなぎにすれば入力をさらに増やせる。",
      },
    },
    {
      id: "mpc_live2_resample_hardsynth",
      order: 100,
      title: "サンプラーからハードシンセを鳴らして、その音をサンプリングする(Akai MPC Live II + Korg minilogue xd)",
      category: "配線問題",
      hook: "パソコンを開かずに、MPCだけでビートを作りたい。MPCで打ち込んだフレーズでハードシンセを鳴らし、その音をそのままMPCに録り込めば、シンセの音もサンプルとして自由に切り貼りできる——『送る線』と『戻す線』の2系統を配線しよう。",
      patch: {
        scenario:
          "スタンドアローン(=パソコンにつながずに単体で動く)のサンプラー「Akai MPC Live II」で作ったシーケンス(=打ち込んだフレーズ)で、アナログシンセ「Korg minilogue xd」を鳴らしたい。MPC Live IIのMIDI OUT 1(5ピンDIN)から、minilogue xdのMIDI IN(5ピンDIN)へMIDIケーブルをつなぐ。minilogue xdのOUTPUT L/MONOとOUTPUT R(TSフォーン)は、MPC Live IIのLINE INPUT L/R(フォーン)へ戻して、シンセの音を録音(サンプリング)できるようにする。MPCで鳴らした全体の音は、MPC Live IIのOUTPUT 1/2(TRS)から、モニタースピーカー「Yamaha HS5」の左右へ接続しよう。背面のPHONO/LINE入力(RCA)はレコードプレーヤー用なので、今回は使わない。",
        equipment: [
          {
            id: "mpc",
            label: "Akai MPC Live II",
            icon: "MPC Live II",
            ports: [
              { id: "midiOut1", label: "MIDI OUT 1 (5ピンDIN)", type: "midi", dir: "out" },
              { id: "midiIn1", label: "MIDI IN 1 (5ピンDIN)", type: "midi", dir: "in" },
              { id: "inL", label: "LINE INPUT L (フォーン)", type: "trs", dir: "in" },
              { id: "inR", label: "LINE INPUT R (フォーン)", type: "trs", dir: "in" },
              { id: "phonoL", label: "PHONO/LINE IN L (RCA)", type: "rca", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (TRS)", type: "trs", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "synth",
            label: "Korg minilogue xd",
            icon: "minilogue xd",
            ports: [
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
              { id: "outL", label: "OUTPUT L/MONO (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (TS)", type: "ts", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha HS5(左)", icon: "HS5", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Yamaha HS5(右)", icon: "HS5", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["midi", "ts", "trs", "rca", "usb"],
        correctConnections: [
          { from: "mpc.midiOut1", to: "synth.midiIn", cable: "midi" },
          { from: "synth.outL", to: "mpc.inL", cable: "ts" },
          { from: "synth.outR", to: "mpc.inR", cable: "ts" },
          { from: "mpc.out1", to: "spkL.in", cable: "trs" },
          { from: "mpc.out2", to: "spkR.in", cable: "trs" },
        ],
        explain:
          "MIDIケーブルを流れるのは『どの鍵盤を、どの強さで、いつ押したか』という演奏の指示だけで、音そのものは流れない。だから、MPCからシンセを鳴らすには『MPCのMIDI OUT→シンセのMIDI IN』という指示の線と、『シンセのOUTPUT→MPCのINPUT』という音の線の、2系統の配線が必要になる。MIDIは必ずOUTからINへつなぐのが決まりで、OUT同士・IN同士では何も起きない。MPC側では、シーケンスのトラックをMIDIトラックにして、出力先をMIDI OUT 1と、minilogue xdが受け取る設定にしたMIDIチャンネル(=1本のMIDIケーブルで最大16台を区別するための番号)に合わせる。minilogue xdの出力はアンバランスのTSフォーンだが、MPCのフォーン入力に挿せばそのまま受けられる。シンセの音をMPCに戻しておけば、録音してサンプルにし、刻んだりピッチを変えたりと、MPCならではの加工ができる。録音中に入力の音をスピーカーから聞くには、MPC側の入力モニターの設定を有効にする。背面のRCA入力は、レコードプレーヤーをつなぐことを想定した入力で、PHONOの設定ではレコード針の小さな信号を大きく増幅する。そこにシンセのライン信号を入れると音が大きすぎて歪むので、シンセは素直にフォーンのLINE INPUTで受けよう。",
      },
    },
    {
      id: "radial_sw8_backup_playback",
      order: 101,
      title: "同期演奏のメインPCとバックアップPCを自動で切り替える(Radial SW8-USB)",
      category: "配線問題",
      hook: "本番中に、オケ(=同期演奏で流す伴奏トラック)を再生しているパソコンが突然止まったら、ライブはその場で止まってしまう。同じオケを2台のパソコンで同時に再生し、止まった瞬間に予備の方へ切り替わる仕組みを配線しよう。",
      patch: {
        scenario:
          "同期演奏をするバンドのライブで、オケとクリックを再生するパソコンを2台用意し、万一に備えたい。2台の「MacBook Pro」で同じDAWのセッションを同時に再生し、メイン機をオートスイッチャー兼オーディオインターフェース「Radial SW8-USB」のメインPC用USB端子へ、バックアップ機をバックアップPC用USB端子へ、それぞれUSBケーブルでつなぐ。SW8-USBのOUTPUT 1/2(XLR)にはオケの左右が出てくるので、ステージボックス「Behringer S16」のINPUT 9/10へ送る。OUTPUT 3(XLR)にはクリックだけが出てくるので、ドラマー用のイヤモニアンプ「Behringer P1」のINPUT(XLR/TRSコンボ)へ送ろう。",
        equipment: [
          { id: "macMain", label: "MacBook Pro(メイン機)", icon: "Mac A", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          { id: "macBackup", label: "MacBook Pro(バックアップ機)", icon: "Mac B", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          {
            id: "sw8",
            label: "Radial SW8-USB(オートスイッチャー兼オーディオI/F)",
            icon: "SW8-USB",
            ports: [
              { id: "usbMain", label: "USB (メインPC用)", type: "usb", dir: "in" },
              { id: "usbBackup", label: "USB (バックアップPC用)", type: "usb", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR) ※オケL", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR) ※オケR", type: "xlr", dir: "out" },
              { id: "out3", label: "OUTPUT 3 (XLR) ※クリック", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "s16",
            label: "Behringer S16(ステージボックス)",
            icon: "S16",
            ports: [
              { id: "in9", label: "INPUT 9 (XLR)", type: "xlr", dir: "in" },
              { id: "in10", label: "INPUT 10 (XLR)", type: "xlr", dir: "in" },
            ],
          },
          { id: "p1", label: "Behringer P1(ドラマー用イヤモニアンプ)", icon: "P1", ports: [{ id: "in", label: "INPUT (XLR/TRSコンボ)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["usb", "xlr", "trs", "ts", "ethernet"],
        correctConnections: [
          { from: "macMain.usb", to: "sw8.usbMain", cable: "usb" },
          { from: "macBackup.usb", to: "sw8.usbBackup", cable: "usb" },
          { from: "sw8.out1", to: "s16.in9", cable: "xlr" },
          { from: "sw8.out2", to: "s16.in10", cable: "xlr" },
          { from: "sw8.out3", to: "p1.in", cable: "xlr" },
        ],
        explain:
          "SW8-USBは、2台のパソコンそれぞれからUSBで音を受け取れるオーディオインターフェースで、普段はメイン機の音をOUTPUTへ出している。メイン機の再生が止まったり、USBの音が途切れたりしたことを検知すると、自動でバックアップ機の音に切り替わる(手元のボタンやフットスイッチで手動で切り替えることもできる)。この仕組みが働くには、2台のパソコンが『同じセッションを、同じ位置で、同時に』再生している必要がある。そのため、メイン機から再生・停止の指示を送ってバックアップ機を追いかけさせる設定(MIDIのタイムコードなど)を使うのが一般的だ。出力側は、ミキサーやステージボックスから見ると『いつも同じ1台の機材』なので、パソコンが切り替わってもケーブルを挿し替える必要はない。オケとクリックを別々のOUTPUTに分けておくのは、クリックをお客さんに聞かせず、ドラマーのイヤモニにだけ送るため。XLR出力は、ステージボックスまで長くケーブルを引き回してもノイズを拾いにくいバランス出力になっている。本番前のリハーサルでは、メイン機のUSBケーブルをわざと抜いて、切り替わりの瞬間に音が途切れないかを必ず確かめておこう。",
      },
    },
    {
      id: "mixer_insert_y_cable_comp",
      order: 102,
      title: "アナログミキサーのインサート端子にYケーブルでコンプを挿す(Mackie 1202VLZ4 + dbx 266xs)",
      category: "配線問題",
      hook: "ボーカルの声の大小のムラを、ミキサーのそのチャンネルだけでコンプレッサーに整えてほしい。そのための端子が『INSERT』——1つの穴で『送り』と『戻り』を同時にこなす、少し変わった端子の配線を組もう。",
      patch: {
        scenario:
          "小さなライブバーのPAで、アナログミキサー「Mackie 1202VLZ4」のCH1にボーカルマイク「Shure SM58」をつないでいる。このボーカルにだけ、2chコンプレッサー「dbx 266xs」をかけたい。1202VLZ4のCH1 INSERT端子(TRSフォーン)に、片側がTRSプラグ1本・もう片側がTSプラグ2本に分かれた『インサートケーブル(Yケーブル)』を挿す。Yケーブルの先のうち、TIP側(SEND=ミキサーから送り出す音)のTSプラグをdbx 266xsのCH1 INPUT(フォーン)へ、RING側(RETURN=ミキサーへ戻ってくる音)のTSプラグをdbx 266xsのCH1 OUTPUT(フォーン)へつなぐ。全体の音は、1202VLZ4のMAIN OUT L/R(XLR)からパワードスピーカー「Yamaha DBR10」の左右へ送ろう。",
        equipment: [
          { id: "mic", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Mackie 1202VLZ4(アナログミキサー)",
            icon: "1202VLZ4",
            ports: [
              { id: "mic1", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "insSend", label: "CH1 INSERT → Yケーブル TIP側(SEND)", type: "ts", dir: "out" },
              { id: "insRet", label: "CH1 INSERT → Yケーブル RING側(RETURN)", type: "ts", dir: "in" },
              { id: "mainL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "comp",
            label: "dbx 266xs(2ch コンプレッサー/ゲート)",
            icon: "266xs",
            ports: [
              { id: "in1", label: "CH1 INPUT (フォーン)", type: "trs", dir: "in" },
              { id: "out1", label: "CH1 OUTPUT (フォーン)", type: "trs", dir: "out" },
              { id: "in2", label: "CH2 INPUT (フォーン)", type: "trs", dir: "in" },
              { id: "out2", label: "CH2 OUTPUT (フォーン)", type: "trs", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR10(左)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(右)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "speaker", "rca"],
        correctConnections: [
          { from: "mic.out", to: "mixer.mic1", cable: "xlr" },
          { from: "mixer.insSend", to: "comp.in1", cable: "ts" },
          { from: "comp.out1", to: "mixer.insRet", cable: "ts" },
          { from: "mixer.mainL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.mainR", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "INSERT(インサート)は、チャンネルの音の通り道の途中に、外の機材を『割り込ませる』ための端子。1202VLZ4のインサートは、1つのTRSジャックの中で、TIP(=プラグの先端)が送り出し、RING(=先端の次の輪の部分)が戻りという役割を分けている。そのため、TRSの1本のプラグが2本のTSプラグに分かれたYケーブルを使い、送り側をコンプの入力へ、戻り側をコンプの出力へつなぐ。送りと戻りを逆に挿すと、音が出なくなったり、コンプがかからなかったりするので、プラグに書かれた印やケーブルの色を確かめよう。インサートにつないだ機材は、そのチャンネルだけにかかる。コンプのように音の大きさそのものを整える機材はインサートで使い、リバーブのように元の音に響きを足す機材はAUXのセンド/リターンで使うのが基本の使い分けだ。また、1202VLZ4のインサートは、チャンネルのイコライザーより手前に入るため、コンプで音量をならしたあとにEQで音色を整える流れになる。なお、Yケーブルの1本は2本の線で送りと戻りを運ぶため、バランス伝送にはならない。ノイズを避けるため、ミキサーとコンプはなるべく短いケーブルでつなごう。",
      },
    },
    {
      id: "moog_dfam_mother32_patch",
      order: 103,
      title: "ドラムシンセのシーケンサーでベースシンセを鳴らす(Moog DFAM + Mother-32)",
      category: "配線問題",
      hook: "DFAMの8ステップのシーケンサーは、自分のドラム音を鳴らすだけでなく、パッチケーブル1本で隣のシンセにも『ここで鳴らせ』『この高さで』と指示を出せる。セミモジュラーシンセ同士のCV/Gate配線を組もう。",
      patch: {
        scenario:
          "アナログのドラムシンセ「Moog DFAM」と、セミモジュラー(=配線しなくても音が出るが、パッチケーブルで内部のつながりを組み替えられる)のシンセ「Moog Mother-32」を並べている。DFAMのシーケンサーに合わせて、Mother-32でベースのフレーズを鳴らしたい。DFAMのパッチベイ(3.5mm)のTRIGGER出力を、Mother-32のGATE入力へ、DFAMのPITCH出力を、Mother-32のVCO 1V/OCT入力へつなぐ。さらに、DFAMのVELOCITY出力をMother-32のVCF CUTOFF入力へつないで、ステップごとに音の明るさが変わるようにする。2台の音は、それぞれのOUTPUT(フォーン)から、オーディオインターフェース「Focusrite Scarlett 4i4」のLINE IN 3とLINE IN 4(TRS)へ送ろう。",
        equipment: [
          {
            id: "dfam",
            label: "Moog DFAM(ドラムシンセ)",
            icon: "DFAM",
            ports: [
              { id: "trigOut", label: "TRIGGER OUT (3.5mm)", type: "cv", dir: "out" },
              { id: "pitchOut", label: "PITCH OUT (3.5mm)", type: "cv", dir: "out" },
              { id: "velOut", label: "VELOCITY OUT (3.5mm)", type: "cv", dir: "out" },
              { id: "vcaEgOut", label: "VCA EG OUT (3.5mm)", type: "cv", dir: "out" },
              { id: "audioOut", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "m32",
            label: "Moog Mother-32(セミモジュラーシンセ)",
            icon: "Mother-32",
            ports: [
              { id: "gateIn", label: "GATE IN (3.5mm)", type: "cv", dir: "in" },
              { id: "vcoIn", label: "VCO 1V/OCT IN (3.5mm)", type: "cv", dir: "in" },
              { id: "cutoffIn", label: "VCF CUTOFF IN (3.5mm)", type: "cv", dir: "in" },
              { id: "mixCvIn", label: "MIX CV IN (3.5mm)", type: "cv", dir: "in" },
              { id: "audioOut", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Focusrite Scarlett 4i4",
            icon: "4i4",
            ports: [
              { id: "line3", label: "LINE IN 3 (TRS)", type: "trs", dir: "in" },
              { id: "line4", label: "LINE IN 4 (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["cv", "ts", "trs", "midi", "usb"],
        correctConnections: [
          { from: "dfam.trigOut", to: "m32.gateIn", cable: "cv" },
          { from: "dfam.pitchOut", to: "m32.vcoIn", cable: "cv" },
          { from: "dfam.velOut", to: "m32.cutoffIn", cable: "cv" },
          { from: "dfam.audioOut", to: "interface.line3", cable: "ts" },
          { from: "m32.audioOut", to: "interface.line4", cable: "ts" },
        ],
        explain:
          "CV(=音の高さや明るさを電圧の大きさで伝える信号)とGate/Trigger(=『今、鳴らせ』という合図の電圧)は、MIDIを使わずにアナログシンセ同士を操るための昔ながらの方法だ。DFAMのシーケンサーは、ステップが進むたびにTRIGGER出力から『鳴らせ』の合図を出し、同時にPITCH出力から、そのステップのPITCHノブで決めた電圧を、VELOCITY出力から、そのステップのVELOCITYノブで決めた電圧を出している。これをMother-32のGATE入力(発音のタイミング)、VCO 1V/OCT入力(1Vで1オクターブ上がる約束の音程入力)、VCF CUTOFF入力(フィルターの開き具合)につなぐことで、DFAMのリズムに合わせてMother-32がフレーズを弾くようになる。ただし、DFAMのPITCHノブは無段階で回せるつまみなので、ドレミの音階にぴったり合うわけではない。耳で聞きながらノブを回して、音程を合わせよう。パッチケーブルは必ず『出力→入力』の向きでつなぐ。出力同士をつなぐと、2つの機材が電圧を押し合って正しく動かないので注意。3.5mmのパッチケーブルは見た目がイヤホンのプラグに似ているが、運んでいるのは音ではなく『指示の電圧』なので、オーディオインターフェースへの音の出力は、別にフォーンのケーブルでつなぐ。",
      },
    },
    {
      id: "ebtech_lls_level_shift_cassette",
      order: 104,
      title: "民生機の-10dBVをプロ機材の+4dBuに合わせる(TASCAM 202MKVII + Ebtech LLS-2-XLR + Manley Variable Mu)",
      category: "配線問題",
      hook: "カセットテープの音をスタジオのコンプに通したら、針がほとんど振れず、音も細い——原因は、家庭用の機材とプロ用の機材で『標準の音の大きさ』が違うことにある。2つの世界の橋渡しをする配線を組もう。",
      patch: {
        scenario:
          "ローファイな質感を出すため、2ミックスを一度カセットテープに録音し、その再生音をスタジオのステレオコンプレッサー「Manley Stereo Variable Mu」に通して、オーディオインターフェース「Universal Audio Apollo x8」に録り込みたい。カセットデッキ「TASCAM 202MKVII」のLINE OUT L/R(RCA)は家庭用機材の標準レベル(-10dBV)なので、そのままでは業務用の標準レベル(+4dBu)を前提としたManleyには小さすぎる。そこで、レベル変換器「Ebtech LLS-2-XLR」を間にはさむ。202MKVIIのLINE OUT L/Rから、RCA-フォーン変換ケーブルでLLS-2-XLRの-10dBV側CH1/CH2(フォーン)へ、LLS-2-XLRの+4dBu側CH1/CH2(XLR)からManleyのINPUT L/R(XLR)へつなぐ。ManleyのOUTPUT L/R(XLR)からは、片側がXLR・もう片側がTRSのバランスケーブルで、Apollo x8のLINE IN 5/6(TRS)へ送ろう。",
        equipment: [
          {
            id: "deck",
            label: "TASCAM 202MKVII(ダブルカセットデッキ)",
            icon: "202MKVII",
            ports: [
              { id: "outL", label: "LINE OUT L (RCA)", type: "rca", dir: "out" },
              { id: "outR", label: "LINE OUT R (RCA)", type: "rca", dir: "out" },
            ],
          },
          {
            id: "lls",
            label: "Ebtech LLS-2-XLR(ラインレベル・シフター)",
            icon: "LLS-2",
            ports: [
              { id: "lo1", label: "-10dBV側 CH1 (フォーン)", type: "trs", dir: "in" },
              { id: "lo2", label: "-10dBV側 CH2 (フォーン)", type: "trs", dir: "in" },
              { id: "hi1", label: "+4dBu側 CH1 (XLR)", type: "xlr", dir: "out" },
              { id: "hi2", label: "+4dBu側 CH2 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "comp",
            label: "Manley Stereo Variable Mu(真空管コンプレッサー)",
            icon: "Vari-Mu",
            ports: [
              { id: "inL", label: "INPUT L (XLR)", type: "xlr", dir: "in" },
              { id: "inR", label: "INPUT R (XLR)", type: "xlr", dir: "in" },
              { id: "outL", label: "OUTPUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "OUTPUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "interface",
            label: "Universal Audio Apollo x8",
            icon: "Apollo x8",
            ports: [
              { id: "line5", label: "LINE IN 5 (TRS)", type: "trs", dir: "in" },
              { id: "line6", label: "LINE IN 6 (TRS)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["rca", "xlr", "trs", "ts", "optical"],
        correctConnections: [
          { from: "deck.outL", to: "lls.lo1", cable: "rca" },
          { from: "deck.outR", to: "lls.lo2", cable: "rca" },
          { from: "lls.hi1", to: "comp.inL", cable: "xlr" },
          { from: "lls.hi2", to: "comp.inR", cable: "xlr" },
          { from: "comp.outL", to: "interface.line5", cable: "trs" },
          { from: "comp.outR", to: "interface.line6", cable: "trs" },
        ],
        explain:
          "オーディオ機材の『標準の音の大きさ』には、家庭用・アマチュア向けの-10dBVと、業務用の+4dBuの2種類がある。dBVとdBuは基準の違う単位だが、電圧に直すと、-10dBVは約0.32V、+4dBuは約1.23Vで、+4dBuのほうがおよそ4倍(約12dB)大きい。そのため、-10dBVの機材をそのまま+4dBuの機材につなぐと音が小さすぎ、コンプのように入力の大きさで効き方が変わる機材では、狙ったかかり方にならない。逆に、+4dBuの出力を-10dBVの入力に入れると、大きすぎて歪みやすい。LLS-2-XLRは、中に入ったトランス(=電気の通り道を磁気でつなぎ、レベルを変えながら信号を受け渡す部品)でこの差を埋める箱で、電源がいらない。さらに、アンバランスのRCA出力をバランスのXLRに変えてくれるので、スタジオの中で長いケーブルを引き回してもノイズを拾いにくくなり、トランスが機材同士の電気的なつながりを切ることで、ハムノイズ(=ブーンという低い雑音)の対策にもなる。なお、このような変換器はライン信号専用なので、マイクやギターを直接つないだり、パワードスピーカーの入力に使ったりするものではない。最近のオーディオインターフェースの中には、入力ごとに-10dBVと+4dBuを切り替えられるものもあるので、変換器を買う前に、つなぐ機材の設定を確認しよう。",
      },
    },
    {
      id: "harmonica_bullet_mic_amp",
      order: 105,
      title: "ブルースハープ用マイクをギターアンプで鳴らしてPAへ送る(Shure 520DX + Fender '59 Bassman LTD)",
      category: "配線問題",
      hook: "ブルースハープの、あの太くてザラッとした音は、マイクをミキサーに直接つないでも出ない。ハープ用マイクをいったんギターアンプで鳴らし、そのアンプの音をマイクで拾ってPAへ送る——ブルースの定番配線を組もう。",
      patch: {
        scenario:
          "ブルースバンドのライブで、ハーモニカ(ブルースハープ)奏者が、ハープ用ダイナミックマイク「Shure 520DX(Green Bullet)」を手に包むように持って吹く。520DXは、本体から伸びるケーブルの先が標準フォーンプラグになったハイインピーダンス(=ギターと同じ、高い抵抗値で信号を出すタイプ)のマイクなので、ミキサーのXLR入力ではなく、真空管ギターアンプ「Fender '59 Bassman LTD」のNORMAL INPUT 1(フォーン)に挿す。アンプのスピーカーの前に「Shure SM57」を立てて、アナログミキサー「Yamaha MG10XU」のCH1 MIC IN(XLR)へ送る。ボーカルの「Shure SM58」はCH2 MIC IN(XLR)へ。全体の音は、MG10XUのSTEREO OUT L/R(XLR)からパワードスピーカー「Yamaha DBR10」の左右へ送ろう。",
        equipment: [
          { id: "harp", label: "Shure 520DX(ハープ用マイク)", icon: "520DX", ports: [{ id: "out", label: "フォーンプラグ(本体ケーブル)", type: "ts", dir: "out" }] },
          {
            id: "amp",
            label: "Fender '59 Bassman LTD(真空管ギターアンプ)",
            icon: "Bassman",
            ports: [
              { id: "brightIn1", label: "BRIGHT INPUT 1 (フォーン)", type: "ts", dir: "in" },
              { id: "brightIn2", label: "BRIGHT INPUT 2 (フォーン)", type: "ts", dir: "in" },
              { id: "normIn1", label: "NORMAL INPUT 1 (フォーン)", type: "ts", dir: "in" },
              { id: "normIn2", label: "NORMAL INPUT 2 (フォーン)", type: "ts", dir: "in" },
            ],
          },
          { id: "ampMic", label: "Shure SM57(アンプ収音用)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "vox", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Yamaha MG10XU(アナログミキサー)",
            icon: "MG10XU",
            ports: [
              { id: "mic1", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "CH2 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "mainL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR10(左)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(右)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["ts", "xlr", "trs", "speaker", "rca"],
        correctConnections: [
          { from: "harp.out", to: "amp.normIn1", cable: "ts" },
          { from: "ampMic.out", to: "mixer.mic1", cable: "xlr" },
          { from: "vox.out", to: "mixer.mic2", cable: "xlr" },
          { from: "mixer.mainL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.mainR", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "マイクには、ボーカル用のSM58のように低い抵抗値(ローインピーダンス)でXLRから出すものと、520DXのように高い抵抗値(ハイインピーダンス)でフォーンプラグから出すものがある。520DXは、ギターアンプのような『ハイインピーダンスの入力』につなぐ前提で作られているので、変換プラグでミキサーのマイク入力に挿すと、音が小さく細くなりやすい。ブルースハープのあの歪んだ太い音は、マイクそのものではなく、真空管アンプが少し無理をして鳴ることで生まれる。だから、ハープの音はいったんアンプで鳴らし、その音をSM57で拾ってPAへ送る。Bassmanには4つの入力があり、BRIGHT(=高音を強調するチャンネル)とNORMALの2チャンネルに、それぞれINPUT 1(感度が高い)とINPUT 2(感度が低い)がある。ハープはキンキンしやすいので、今回はNORMALのINPUT 1を使ったが、好みに応じて別の入力を試してもよい。注意したいのはハウリング(=スピーカーの音をマイクがまた拾って、キーンと鳴り続ける現象)。520DXは全方向の音を拾うマイクなので、アンプの真正面に立たない、アンプの音量を上げすぎない、手でマイクをしっかり包む、などで対策しよう。",
      },
    },
    {
      id: "volume_pedal_tuner_out",
      order: 106,
      title: "ボリュームペダルのチューナー出力で、音を出さずにチューニングする(Boss FV-500H + TU-3)",
      category: "配線問題",
      hook: "曲間のチューニングで、チューニング中の音がアンプから鳴ってしまう——ボリュームペダルの『TUNER OUT』を使えば、ペダルを戻すだけで客席に音を出さずにチューナーへ信号を送れる。足元の配線を組もう。",
      patch: {
        scenario:
          "ライブ用の小さなペダルボードを組む。エレキギター「Fender Player Telecaster」の出力を、ハイインピーダンス(=ギターの出力を直接受けるのに向いた、高い抵抗値の入力)のボリュームペダル「Boss FV-500H」のINPUTへ直接つなぐ。FV-500HのOUTPUTからディレイ「Boss DD-8」のINPUT A/MONOへ、DD-8のOUTPUT A/MONOから真空管アンプ「Fender Blues Junior IV」のINPUTへ送る。チューナー「Boss TU-3」は、音の通り道には入れず、FV-500HのTUNER OUTからTU-3のINPUTへつなぐ。電源は、ACアダプター「Boss PSA-100S2」をTU-3のDC INに挿し、TU-3のDC OUTから、別売の分岐ケーブルでDD-8のDC INへ電気を分けよう。",
        equipment: [
          { id: "gtr", label: "Fender Player Telecaster", icon: "Tele", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "vol",
            label: "Boss FV-500H(ボリュームペダル)",
            icon: "FV-500H",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
              { id: "tunerOut", label: "TUNER OUT (フォーン)", type: "ts", dir: "out" },
              { id: "exp", label: "EXP (TRSフォーン)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "delay",
            label: "Boss DD-8(デジタルディレイ)",
            icon: "DD-8",
            ports: [
              { id: "in", label: "INPUT A/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT A/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "dcIn", label: "DC IN", type: "power", dir: "in" },
            ],
          },
          {
            id: "tuner",
            label: "Boss TU-3(チューナー)",
            icon: "TU-3",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
              { id: "dcIn", label: "DC IN", type: "power", dir: "in" },
              { id: "dcOut", label: "DC OUT", type: "power", dir: "out" },
            ],
          },
          { id: "amp", label: "Fender Blues Junior IV(ギターアンプ)", icon: "Blues Jr", ports: [{ id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" }] },
          { id: "psu", label: "Boss PSA-100S2(ACアダプター)", icon: "PSA", ports: [{ id: "out", label: "DC OUT", type: "power", dir: "out" }] },
        ],
        cablePalette: ["ts", "trs", "power", "xlr", "midi"],
        correctConnections: [
          { from: "gtr.out", to: "vol.in", cable: "ts" },
          { from: "vol.out", to: "delay.in", cable: "ts" },
          { from: "delay.out", to: "amp.in", cable: "ts" },
          { from: "vol.tunerOut", to: "tuner.in", cable: "ts" },
          { from: "psu.out", to: "tuner.dcIn", cable: "power" },
          { from: "tuner.dcOut", to: "delay.dcIn", cable: "power" },
        ],
        explain:
          "FV-500HのTUNER OUTは、ペダルを踏んだ深さで音量を変える前の信号を取り出す端子。取扱説明書では、ミニマム・ボリューム(=ペダルを戻したときの最小音量を決めるつまみ)を0にしておき、ペダルを戻した状態でチューニングすれば、アンプから音を出さずにチューニングできると案内されている。チューナーを音の通り道の途中に入れる方法もあるが、TUNER OUTから分けて取り出せば、チューナーを通らないぶん音の通り道が短くなり、ペダルを戻すだけで『消音+チューニング』ができる。このときTU-3のOUTPUTには何もつながないので、TU-3は『音を見るだけ』の役割になる。FV-500Hはハイインピーダンスで設計されたモデルなので、ギターから直接つなぐのが基本。並び順を『ボリュームペダル→ディレイ』にすると、ペダルを戻してもディレイの残響は自然に消えていき、演奏の終わりがきれいになる。逆に『ディレイ→ボリュームペダル』にすると、ペダルを戻した瞬間に残響もまとめて切れる。EXP端子は、FV-500Hを別の機材のエクスプレッションペダル(=つまみの代わりに足で値を動かすペダル)として使うときの出力で、今回は使わない。TU-3のDC OUTからほかのペダルへ電源を分けるときは、つないだペダルの消費電流の合計が、アダプターの供給できる範囲に収まるか、メーカーの案内で確かめよう。",
      },
    },
    {
      id: "smaart_transfer_function",
      order: 107,
      title: "測定ソフトSmaartでスピーカーの鳴り方を測る(2チャンネル測定 / dbx RTA-M + Scarlett 2i2)",
      category: "配線問題",
      hook: "会場で鳴らしたスピーカーの音が、ミキサーから送った音とどれくらい違って聞こえているのか——測定ソフトは『送った音』と『マイクで拾った音』を見比べてそれを調べる。だから入力が2つ必要になる。測定のための配線を組もう。",
      patch: {
        scenario:
          "ライブハウスのPAを任された。本番前に、測定ソフト「Smaart」を入れたノートPCで、メインスピーカーの鳴り方を測りたい。PCには、オーディオインターフェース「Focusrite Scarlett 2i2」をUSBでつないである。Smaartが出すピンクノイズ(=低音から高音まで、耳で聞いて均等に近いバランスで含んだ『シャー』という測定用の音)を、2i2のOUTPUT L(TRS)からアナログミキサー「Yamaha MG10XU」のCH5/6 L/MONO入力(フォーン)へ送る。MG10XUのSTEREO OUT L(XLR)からパワードスピーカー「Yamaha DBR10」へ。同じSTEREO OUT Lのフォーン端子からは、2i2のINPUT 2(TRS)へ『リファレンス(=比べる元の音)』として送り返す。客席に立てた測定用マイク「dbx RTA-M」は、2i2のINPUT 1(XLR)へつなぎ、48Vファンタム電源を入れよう。",
        equipment: [
          { id: "mic", label: "dbx RTA-M(測定用マイク)", icon: "RTA-M", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "interface",
            label: "Focusrite Scarlett 2i2",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRSコンボ)", type: "trs", dir: "in" },
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "ノートPC(Smaart)", icon: "PC", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          {
            id: "mixer",
            label: "Yamaha MG10XU(アナログミキサー)",
            icon: "MG10XU",
            ports: [
              { id: "st56L", label: "CH5/6 L/MONO (フォーン)", type: "trs", dir: "in" },
              { id: "stOutLxlr", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stOutLph", label: "STEREO OUT L (フォーン)", type: "trs", dir: "out" },
              { id: "stOutRxlr", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spk", label: "Yamaha DBR10(メインスピーカー)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "speaker"],
        correctConnections: [
          { from: "interface.usb", to: "pc.usb", cable: "usb" },
          { from: "interface.outL", to: "mixer.st56L", cable: "trs" },
          { from: "mixer.stOutLxlr", to: "spk.in", cable: "xlr" },
          { from: "mixer.stOutLph", to: "interface.in2", cable: "trs" },
          { from: "mic.out", to: "interface.in1", cable: "xlr" },
        ],
        explain:
          "Smaartのような測定ソフトの代表的な使い方が『伝達関数(トランスファーファンクション)測定』。これは、スピーカーへ送り出した音(リファレンス)と、客席のマイクで拾った音(メジャメント)を同時に録り、2つを見比べることで、『スピーカーと部屋を通ったあいだに、どの高さの音がどれだけ増えたり減ったりしたか』を調べる方法。そのため、オーディオインターフェースには最低2つの入力が必要で、1つは測定用マイク、もう1つはミキサーの出力から分けたリファレンスに使う。MG10XUのSTEREO OUTは、XLRとフォーンの両方の端子から同じ音が出るので、XLRをスピーカーへ、フォーンを2i2へ、と分けて使える。リファレンスをミキサーの出力から取ると、ミキサーのEQやフェーダーの影響は2つの信号に同じように入るので打ち消され、『スピーカーと部屋』の影響だけが見えるようになる。測定用マイクのRTA-Mはコンデンサーマイクで、全方向の音を均等に拾い、周波数ごとの感度のかたよりが小さく作られている。ファンタム電源を忘れると音が入らない。また、2つの信号が届くまでの時間の差(マイクまで音が空気中を進む時間)は、Smaart側の『ディレイ・ファインダー』機能で測って合わせる。右のスピーカーを測るときは、STEREO OUT Rに同じようにつなぎ替えよう。",
      },
    },
    {
      id: "xr18_external_router_ipad",
      order: 108,
      title: "デジタルミキサーを外付けWi-FiルーターにつないでiPadで操作する(Behringer XR18 + TP-Link Archer AX55)",
      category: "配線問題",
      hook: "本番中に、iPadのミキサー画面が急に固まった——お客さんのスマホのWi-Fiで電波が混み合うと、ミキサー内蔵のWi-Fiは不安定になりやすい。ミキサーをLANケーブルで外付けルーターにつなぎ、操作用のネットワークをしっかり作る配線を組もう。",
      patch: {
        scenario:
          "小さなライブバーのPAを、本体に操作画面のないデジタルミキサー「Behringer XR18」で組む。ミキサーの操作は、iPadの無料アプリ「X AIR」で客席から行い、PAブースのノートPC(アプリ「X AIR Edit」)でも同時に操作できるようにしたい。内蔵のWi-Fiではなく、Wi-Fiルーター「TP-Link Archer AX55」を使う。XR18のETHERNET端子(RJ45)から、ルーターのLANポート1へLANケーブルでつなぐ。ノートPCも、ルーターのLANポート2へLANケーブルで有線接続する(iPadはルーターのWi-Fiに無線でつなぐので、ケーブルはいらない)。ボーカルの「Shure SM58」はXR18のINPUT 1(XLR)へ。XR18のMAIN OUT L/R(XLR)からパワードスピーカー「Yamaha DBR10」の左右へ、AUX OUT 1(XLR)からステージの返しモニター「Yamaha DBR10」へ送ろう。",
        equipment: [
          { id: "mic", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Behringer XR18(デジタルミキサー)",
            icon: "XR18",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーンコンボ)", type: "xlr", dir: "in" },
              { id: "mainL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "aux1", label: "AUX OUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "eth", label: "ETHERNET (RJ45)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "router",
            label: "TP-Link Archer AX55(Wi-Fiルーター)",
            icon: "Archer",
            ports: [
              { id: "wan", label: "WANポート(インターネット側)", type: "ethernet", dir: "in" },
              { id: "lan1", label: "LANポート1", type: "ethernet", dir: "in" },
              { id: "lan2", label: "LANポート2", type: "ethernet", dir: "out" },
            ],
          },
          { id: "pc", label: "ノートPC(X AIR Edit)", icon: "PC", ports: [{ id: "eth", label: "LAN端子(RJ45)", type: "ethernet", dir: "in" }] },
          { id: "spkL", label: "Yamaha DBR10(メイン左)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(メイン右)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "wedge", label: "Yamaha DBR10(返しモニター)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["ethernet", "xlr", "usb", "trs", "speaker"],
        correctConnections: [
          { from: "mic.out", to: "mixer.in1", cable: "xlr" },
          { from: "mixer.eth", to: "router.lan1", cable: "ethernet" },
          { from: "router.lan2", to: "pc.eth", cable: "ethernet" },
          { from: "mixer.mainL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.mainR", to: "spkR.in", cable: "xlr" },
          { from: "mixer.aux1", to: "wedge.in", cable: "xlr" },
        ],
        explain:
          "XR18のように本体に画面やフェーダーのないデジタルミキサーは、タブレットやPCのアプリが操作パネルになる。そのため、操作をつなぐネットワークが切れると、本番中に音量を変えられなくなる。XR18はWi-Fiの電波を自分で出す機能も持っているが、内蔵のWi-Fiは同時につなげる台数が少なく、お客さんのスマホなどで電波が混み合う会場では不安定になりやすい、という声が多い。そこで、ETHERNET端子を外付けのルーターにつなぎ、ルーターのWi-Fiにタブレットをつなぐのが定番の方法だ。このとき、XR18の背面のスイッチを、内蔵Wi-Fiを使う設定から、外部のネットワークにつなぐ設定に切り替えておく。ルーターのWAN(=インターネット側)ポートは、外のネットワークにつなぐための入り口なので、ミキサーやPCはLANポート側につなぐ。LANケーブルは音を運ぶのではなく、ミキサーの『操作の指示』を運んでいる点に注意しよう(音はXLRで別に送っている)。PAブースのPCを有線でつないでおけば、Wi-Fiが不安定になっても、少なくとも1台は確実に操作を続けられる。電波の混み合いを避けるには、ルーターの設定で5GHz帯(=電子レンジやほかの機器と干渉しにくい電波の帯)を使い、ルーターを客席より高い位置に置くとよい。",
      },
    },
    {
      id: "hearing_loop_driver",
      order: 109,
      title: "補聴器を使うお客さんに音を届けるヒアリングループを配線する(Ampetronic ILD300)",
      category: "配線問題",
      hook: "補聴器をつけたお客さんには、会場のスピーカーの音が、反響やまわりの雑音と混ざって聞き取りにくいことがある。ミキサーの音を『磁気』に変えて、補聴器へ直接届ける——ヒアリングループ(磁気ループ)の配線を組もう。",
      patch: {
        scenario:
          "公民館のホールで、トークと弾き語りのイベントを行う。補聴器を使うお客さんのために、ヒアリングループを用意した。客席の床のまわりを1周するように、ループ線(=電線を輪にして床に敷いたもの)を敷いてある。アナログミキサー「Yamaha MG12XU」には、司会の「Shure SM58」をCH1 MIC INPUT(XLR)、弾き語りのボーカル「Shure SM58」をCH2 MIC INPUT(XLR)につなぐ。会場のスピーカーには、MG12XUのST OUT L/R(XLR)からパワードスピーカー「Yamaha DBR10」の左右へ。ヒアリングループ用には、MG12XUのAUX SEND 2(フォーン)から、ループドライバー(=ループ線に電流を流す専用アンプ)「Ampetronic ILD300」のLINE INPUT(フォーン)へ送り、ILD300のLOOP OUTPUT(着脱式の端子)にループ線の両端をつなごう。",
        equipment: [
          { id: "mc", label: "Shure SM58(司会)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "vox", label: "Shure SM58(弾き語りボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Yamaha MG12XU(アナログミキサー)",
            icon: "MG12XU",
            ports: [
              { id: "mic1", label: "CH1 MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "CH2 MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "stL", label: "ST OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "ST OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "aux2", label: "AUX SEND 2 (フォーン)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "loopDrv",
            label: "Ampetronic ILD300(ループドライバー)",
            icon: "ILD300",
            ports: [
              { id: "micIn", label: "MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "lineIn", label: "LINE INPUT (フォーン)", type: "trs", dir: "in" },
              { id: "loopOut", label: "LOOP OUTPUT (着脱式端子)", type: "speaker", dir: "out" },
            ],
          },
          { id: "loop", label: "ループ線(客席の床を1周)", icon: "LOOP", ports: [{ id: "ends", label: "ループ線の両端", type: "speaker", dir: "in" }] },
          { id: "spkL", label: "Yamaha DBR10(左)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(右)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "speaker", "ts", "rf"],
        correctConnections: [
          { from: "mc.out", to: "mixer.mic1", cable: "xlr" },
          { from: "vox.out", to: "mixer.mic2", cable: "xlr" },
          { from: "mixer.stL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.stR", to: "spkR.in", cable: "xlr" },
          { from: "mixer.aux2", to: "loopDrv.lineIn", cable: "trs" },
          { from: "loopDrv.loopOut", to: "loop.ends", cable: "speaker" },
        ],
        explain:
          "ヒアリングループは、ループ線に音の信号どおりの電流を流し、輪の内側に磁気の場を作るしくみ。多くの補聴器や人工内耳には、この磁気を受け取るTコイル(=磁気を音に戻す小さな部品)が入っていて、補聴器を『T』の設定に切り替えると、会場の反響やまわりの話し声に邪魔されず、マイクの声を直接聞ける。ループ線は普通のスピーカーと違い、『電圧』ではなく『電流』をきちんと流す必要があるため、一般的なパワーアンプではなく、専用のループドライバーを使うのが基本。ILD300にはマイクを直接つなぐXLR入力もあるが、今回はミキサーでまとめた音を送るので、LINE入力を使う。ミキサーから送るときは、メインのST OUTではなく、AUX SENDのように別に音量バランスを作れる出口を使うと、会場スピーカーの音量を変えても、ループの音量が一緒に変わってしまわない。ループ用のミックスには、言葉や歌がはっきり聞こえるマイクだけを入れ、客席の拍手を拾うマイクや大きすぎる楽器の音は控えめにするのがコツ。ILD300にはヘッドホンでループの音を確かめる端子もあるので、本番前に必ず聞いて確認しよう。会場の入口には、ループが使えることを示すマークや案内を掲示しておくと、お客さんが補聴器の設定を切り替えやすい。",
      },
    },
    {
      id: "online_piano_lesson_ag06",
      order: 110,
      title: "オンラインのピアノレッスンを、声もピアノもきれいに届ける配線(Roland FP-30X + Yamaha AG06MK2)",
      category: "配線問題",
      hook: "ノートPCの内蔵マイクでピアノのレッスンをすると、低音はこもり、強く弾くと音が途切れがち。電子ピアノのライン出力と先生のマイクを小さなミキサーでまとめて、PCへ直接送る——オンラインレッスンの配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅でピアノ教室を開いていて、遠方の生徒さんにはビデオ会議アプリでオンラインレッスンをしている。電子ピアノ「Roland FP-30X」のOUTPUT L/MONO・R(フォーン)から、USBミキサー「Yamaha AG06MK2」のCH3/4 LINE入力 L/MONO・R(フォーン)へつなぐ。説明する声は、コンデンサーマイク「Audio-Technica AT2020」をAG06MK2のCH1(XLR/フォーンのコンボ端子)につなぎ、+48Vのファンタム電源を入れて拾う。AG06MK2のUSB-C端子からノートPCへUSBケーブルでつなぎ、生徒さんの声とピアノは、AG06MK2のPHONES端子(フォーン)に挿したヘッドホン「Sony MDR-7506」で聞こう。",
        equipment: [
          {
            id: "piano",
            label: "Roland FP-30X(電子ピアノ)",
            icon: "FP-30X",
            ports: [
              { id: "outL", label: "OUTPUT L/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (フォーン)", type: "ts", dir: "out" },
            ],
          },
          { id: "mic", label: "Audio-Technica AT2020(コンデンサーマイク)", icon: "AT2020", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Yamaha AG06MK2(USBミキサー)",
            icon: "AG06MK2",
            ports: [
              { id: "ch1", label: "CH1 MIC/LINE (XLR/フォーンコンボ)", type: "xlr", dir: "in" },
              { id: "ch3", label: "CH3/4 LINE L/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "ch4", label: "CH3/4 LINE R (フォーン)", type: "ts", dir: "in" },
              { id: "ch56L", label: "CH5/6 LINE L (RCA)", type: "rca", dir: "in" },
              { id: "phones", label: "PHONES (ステレオフォーン)", type: "trs", dir: "out" },
              { id: "monOut", label: "MONITOR OUT (フォーン)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "hp", label: "Sony MDR-7506(ヘッドホン)", icon: "7506", ports: [{ id: "in", label: "ステレオフォーンプラグ", type: "trs", dir: "in" }] },
          { id: "pc", label: "ノートPC(ビデオ会議アプリ)", icon: "PC", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb", "rca"],
        correctConnections: [
          { from: "piano.outL", to: "mixer.ch3", cable: "ts" },
          { from: "piano.outR", to: "mixer.ch4", cable: "ts" },
          { from: "mic.out", to: "mixer.ch1", cable: "xlr" },
          { from: "mixer.phones", to: "hp.in", cable: "trs" },
          { from: "mixer.usb", to: "pc.usb", cable: "usb" },
        ],
        explain:
          "電子ピアノの音をマイクで拾うと、部屋の響きや電子ピアノのスピーカーのクセも一緒に入ってしまう。ライン出力から直接ミキサーへ送れば、ピアノの音そのものをきれいに届けられる。FP-30XのOUTPUTはL/MONO・Rの2つのフォーン端子なので、AG06MK2のCH3/4のLとRへそれぞれつなぐとステレオになる(L/MONOだけにつなぐとモノラル)。CH5/6のRCA端子もライン入力だが、FP-30Xの端子はフォーンなので、そのまま挿せるCH3/4を使う。AT2020はコンデンサーマイクなので、+48Vのファンタム電源がないと音が出ない。AG06MK2は、マイクとピアノの音をまとめてUSBでPCに送るので、ビデオ会議アプリの入力(マイク)と出力(スピーカー)の両方にAG06MK2を選ぶ。ここで大切なのがLOOPBACK(ループバック=PCから出た音を、もう一度PCへの送り返しに混ぜる機能)の設定。配信でBGMを流すときには便利だが、ビデオ会議では、生徒さんの声がそのまま生徒さんに返ってしまい、こだまのように聞こえる原因になるので、オフにしておく。また、ビデオ会議アプリは、話し声を聞きやすくするために雑音を消したり音量をならしたりする処理を自動でかけるため、ピアノの音が途切れたり小さくなったりしやすい。アプリの設定に、音楽向けに元の音をそのまま送るモードがあれば、オンにしておこう。",
      },
    },
    {
      id: "theater_qlab_multi_output",
      order: 111,
      title: "演劇の効果音を、PCから別々のスピーカーへ出し分ける(QLab + MOTU UltraLite mk5)",
      category: "配線問題",
      hook: "電話の着信音は舞台の上から、雷の低い音は客席の床から——演劇の効果音は『どこから聞こえるか』も演出のうち。効果音ソフトの音を、オーディオインターフェースの別々の出力からそれぞれのスピーカーへ送り分ける配線を組もう。",
      patch: {
        scenario:
          "小劇場の芝居で、あなたは音響オペレーターを担当する。効果音とBGMは、演劇の音出し用ソフト「QLab」を入れた「MacBook Pro」から出す。MacBook ProとオーディオインターフェースMOTU「UltraLite mk5」をUSB-Cケーブルでつなぐ。BGMは客席の左右に置いたパワードスピーカー「Yamaha DBR12」2台から流したいので、UltraLite mk5のLINE OUT 1・2(TRSフォーン)をそれぞれ左右のDBR12の入力へ。電話の着信音やドアのノックなど『舞台の上で鳴っている音』は、舞台奥のセットの陰に置いた「Yamaha DBR10」から鳴らすので、LINE OUT 3をつなぐ。雷や地鳴りの低い音は、客席の床に置いたサブウーファー「Yamaha DXS12mkII」だけから鳴らしたいので、LINE OUT 4をつなごう。DBR12とDBR10の入力はXLR/フォーンのコンボ端子なのでTRSフォーンケーブルで、DXS12mkIIの入力はXLR端子だけなので、片側がTRSフォーン・もう片側がXLRオスの変換ケーブル(バランス用。この問題ではTRSフォーンケーブルとして扱う)で配線する。",
        equipment: [
          { id: "mac", label: "MacBook Pro(QLab)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          {
            id: "motu",
            label: "MOTU UltraLite mk5(オーディオインターフェース)",
            icon: "UL mk5",
            ports: [
              { id: "usb", label: "USB-C", type: "usb", dir: "in" },
              { id: "micIn1", label: "MIC/LINE/INST IN 1 (コンボ)", type: "xlr", dir: "in" },
              { id: "out1", label: "LINE OUT 1 (TRSフォーン)", type: "trs", dir: "out" },
              { id: "out2", label: "LINE OUT 2 (TRSフォーン)", type: "trs", dir: "out" },
              { id: "out3", label: "LINE OUT 3 (TRSフォーン)", type: "trs", dir: "out" },
              { id: "out4", label: "LINE OUT 4 (TRSフォーン)", type: "trs", dir: "out" },
              { id: "out5", label: "LINE OUT 5 (TRSフォーン)", type: "trs", dir: "out" },
              { id: "spdifOut", label: "S/PDIF OUT (RCA)", type: "rca", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR12(客席・左)", icon: "DBR12", ports: [{ id: "in", label: "INPUT (XLR/フォーンコンボ)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR12(客席・右)", icon: "DBR12", ports: [{ id: "in", label: "INPUT (XLR/フォーンコンボ)", type: "trs", dir: "in" }] },
          { id: "spkStage", label: "Yamaha DBR10(舞台奥・セットの陰)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR/フォーンコンボ)", type: "trs", dir: "in" }] },
          { id: "sub", label: "Yamaha DXS12mkII(サブウーファー)", icon: "DXS12", ports: [{ id: "in", label: "INPUT L (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["usb", "trs", "ts", "xlr", "rca"],
        correctConnections: [
          { from: "mac.usb", to: "motu.usb", cable: "usb" },
          { from: "motu.out1", to: "spkL.in", cable: "trs" },
          { from: "motu.out2", to: "spkR.in", cable: "trs" },
          { from: "motu.out3", to: "spkStage.in", cable: "trs" },
          { from: "motu.out4", to: "sub.in", cable: "trs" },
        ],
        explain:
          "QLabは、効果音やBGMを『キュー』(=きっかけごとに用意した再生の単位)として順番に並べ、GOボタンを押すたびに次の音を出していく、演劇やイベントの定番ソフト。キューごとに『どの出力から鳴らすか』を決められるので、BGMのキューはOUT 1・2、着信音のキューはOUT 3、雷のキューはOUT 4、というように割り当てておけば、1台のPCから音の出どころを演出どおりに切り替えられる。役者が受話器を取る芝居なら、客席のスピーカーより舞台奥のスピーカーから鳴ったほうが、本当にその場で電話が鳴っているように聞こえる。サブウーファーに専用の出力を用意しておくと、雷や地鳴りのような低い音だけを足元から響かせ、セリフの邪魔になりやすいBGMの低音は送らない、といった使い分けができる。UltraLite mk5のLINE OUTはバランス出力(=ノイズを打ち消せる3芯の方式)なので、客席の後ろの操作席から舞台まで長く引き回しても、TRSケーブルならノイズが乗りにくい。DXS12mkIIのように入力がXLR端子だけの機材には、片側がTRS・もう片側がXLRのケーブルを使えば、バランスのまま接続できる。QLabは無料のままでは使える出力チャンネル数などに制限があるとされ、多チャンネルで出し分けるには有料のオーディオライセンスが必要になるので、最新の条件は公式サイトで確認しよう。配線や抜き差しは、スピーカーの電源を切ってから行い、電源を入れるときはPCとインターフェース→スピーカーの順、切るときはその逆にすると、大きな『ボン』という音でスピーカーを傷めずにすむ。",
      },
    },
    {
      id: "extc_pedals_as_outboard",
      order: 112,
      title: "ギター用エフェクターを、ミックス用の外部機材として使う(Radial EXTC-SA + Scarlett 18i20)",
      category: "配線問題",
      hook: "ソフトシンセのベースを、愛用のファズとディレイに通して汚したい。でも、オーディオインターフェースのライン出力をそのままペダルに挿すと、音が大きすぎて歪みすぎたり、ノイズが出たりする。レベルとインピーダンスを行き来で変換してくれる箱を挟んで、ペダルを『外部エフェクター』として配線しよう。",
      patch: {
        scenario:
          "DAWで打ち込んだソフトシンセのベースを、ファズ「Electro-Harmonix Big Muff Pi」とディレイ「Boss DD-8」に通して録り直したい。オーディオインターフェース「Focusrite Scarlett 18i20(第3世代)」はMacBook ProとUSBケーブルでつないである。18i20のLINE OUT 3(TRSフォーン)から、ギター用エフェクターとの橋渡しをする「Radial EXTC-SA」のINPUT(TRSフォーン、XLRと並列の端子)へ送る。EXTC-SAのSEND A(フォーン)からBig MuffのINPUTへ、Big MuffのOUTPUTからEXTC-SAのRECEIVE Aへ戻す。同じように、SEND BからDD-8のINPUT A/MONOへ、DD-8のOUTPUT A/MONOからRECEIVE Bへ戻す。最後に、EXTC-SAのOUTPUT(TRSフォーン)から、18i20のINPUT 5(コンボ端子のフォーン側=ライン入力)へ戻して録音しよう。",
        equipment: [
          { id: "mac", label: "MacBook Pro(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 18i20(オーディオインターフェース)",
            icon: "18i20",
            ports: [
              { id: "usb", label: "USB", type: "usb", dir: "out" },
              { id: "mon1", label: "MONITOR OUT 1 (TRSフォーン)", type: "trs", dir: "out" },
              { id: "out3", label: "LINE OUT 3 (TRSフォーン)", type: "trs", dir: "out" },
              { id: "in1Xlr", label: "INPUT 1 (コンボ・XLR側=マイク)", type: "xlr", dir: "in" },
              { id: "in5", label: "INPUT 5 (コンボ・フォーン側=ライン)", type: "trs", dir: "in" },
            ],
          },
          {
            id: "extc",
            label: "Radial EXTC-SA(エフェクター用インターフェース)",
            icon: "EXTC-SA",
            ports: [
              { id: "inTrs", label: "INPUT (TRSフォーン)", type: "trs", dir: "in" },
              { id: "outTrs", label: "OUTPUT (TRSフォーン)", type: "trs", dir: "out" },
              { id: "sendA", label: "SEND A (フォーン)", type: "ts", dir: "out" },
              { id: "recvA", label: "RECEIVE A (フォーン)", type: "ts", dir: "in" },
              { id: "sendB", label: "SEND B (フォーン)", type: "ts", dir: "out" },
              { id: "recvB", label: "RECEIVE B (フォーン)", type: "ts", dir: "in" },
            ],
          },
          { id: "fuzz", label: "Electro-Harmonix Big Muff Pi(ファズ)", icon: "Big Muff", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }, { id: "out", label: "OUTPUT", type: "ts", dir: "out" }] },
          { id: "delay", label: "Boss DD-8(ディレイ)", icon: "DD-8", ports: [{ id: "in", label: "INPUT A/MONO", type: "ts", dir: "in" }, { id: "out", label: "OUTPUT A/MONO", type: "ts", dir: "out" }] },
        ],
        cablePalette: ["usb", "trs", "ts", "xlr", "speaker"],
        correctConnections: [
          { from: "scarlett.usb", to: "mac.usb", cable: "usb" },
          { from: "scarlett.out3", to: "extc.inTrs", cable: "trs" },
          { from: "extc.sendA", to: "fuzz.in", cable: "ts" },
          { from: "fuzz.out", to: "extc.recvA", cable: "ts" },
          { from: "extc.sendB", to: "delay.in", cable: "ts" },
          { from: "delay.out", to: "extc.recvB", cable: "ts" },
          { from: "extc.outTrs", to: "scarlett.in5", cable: "trs" },
        ],
        explain:
          "オーディオインターフェースのライン出力は、プロ機材向けの大きな信号(+4dBu前後)を、バランス(=ノイズを打ち消せる3芯の方式)で、低いインピーダンス(=電気の流れにくさ。出力側は低いのが普通)で送り出す。一方、ギター用のペダルは、ギターから来る小さくて繊細な信号を受けることを前提に作られている。ライン出力をペダルに直接挿すと、入力が大きすぎてファズが歪みすぎたり、ペダルの戻りの小さな信号をライン入力で受けてノイズが目立ったりしやすい。EXTC-SAは、行きではライン信号をギターと同じくらいの大きさ・性質に変換してペダルへ送り、帰りではペダルの信号をライン信号に戻してくれる、『往復両方向』の変換器。リアンプボックス(=録音済みの音をアンプへ送り直すための、片道だけの変換器)との違いはここにある。SENDとRECEIVEのツマミで、行きと帰りの音量を別々に調整できる。ループAとBは1つずつでも、つなげて(直列で)使うこともできるので、今回は『ファズ→ディレイ』の順になる。EXTC-SAのINPUT・OUTPUTはXLRとTRSフォーンが並列についているので、どちらで配線してもよい。戻りを18i20のコンボ端子のXLR側に挿すと、マイク用の増幅回路を通って音が大きくなりすぎることがあるので、ライン入力として働くフォーン側に挿すのが基本。EXTC-SAには、元の音(ドライ)とペダルを通った音(ウェット)を混ぜるBLEND、混ぜたときに音が打ち消し合うのを防ぐ極性反転のスイッチもある。DAW側では、Logic Proの『I/O』プラグインやPro Toolsの『ハードウェアインサート』のように、外部機材へ送って戻す機能を使うと便利。外へ出て戻ってくるまでには少し時間がかかるので、その遅れを補正して、ほかのトラックとタイミングがずれないようにしよう(Logic ProのI/Oプラグインには、この遅れを自動で測る『Ping』ボタンがある)。",
      },
    },
    {
      id: "cafe_bgm_100v_line",
      order: 113,
      title: "カフェのBGMを、100Vラインのスピーカーで部屋ごとに流し分ける(TOA TA-2060 + PC-648R)",
      category: "配線問題",
      hook: "お店の天井に埋め込まれた小さなスピーカーは、ライブハウスのスピーカーとは配線の考え方がまるで違う。1台のアンプから、何台ものスピーカーを並列にぶら下げる『100Vライン(ハイインピーダンス)』方式で、フロア・トイレ・スタッフルームにBGMを配線しよう。",
      patch: {
        scenario:
          "あなたは知り合いのカフェから、店内BGMの設備を任された。BGMは業務用のメディアプレーヤー「Denon Professional DN-300Z」から流す。アンプは、5か所のスピーカーを個別にオン・オフできる卓上型アンプ「TOA TA-2060」(モノラル)。DN-300ZのOUT L(RCA)をTA-2060の予備入力1(RCA)へ、OUT R(RCA)を予備入力2(RCA)へつなぐ。スピーカーはすべて天井埋込型の「TOA PC-648R」で、TA-2060の局1(ねじ端子)からフロアの2台へそれぞれ、局2からトイレの1台へ、局3からスタッフルームの1台へ、スピーカーケーブルで配線しよう(1つの局に2台をつなぐのは並列接続)。",
        equipment: [
          {
            id: "player",
            label: "Denon Professional DN-300Z(メディアプレーヤー)",
            icon: "DN-300Z",
            ports: [
              { id: "outL", label: "OUT L (RCA)", type: "rca", dir: "out" },
              { id: "outR", label: "OUT R (RCA)", type: "rca", dir: "out" },
              { id: "balL", label: "BALANCED OUT L (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "amp",
            label: "TOA TA-2060(卓上型アンプ・5局)",
            icon: "TA-2060",
            ports: [
              { id: "aux1", label: "予備入力1 (RCA)", type: "rca", dir: "in" },
              { id: "aux2", label: "予備入力2 (RCA)", type: "rca", dir: "in" },
              { id: "lineOut", label: "ライン出力 (RCA)", type: "rca", dir: "out" },
              { id: "sp1", label: "スピーカー出力 局1 (ねじ端子)", type: "speaker", dir: "out" },
              { id: "sp2", label: "スピーカー出力 局2 (ねじ端子)", type: "speaker", dir: "out" },
              { id: "sp3", label: "スピーカー出力 局3 (ねじ端子)", type: "speaker", dir: "out" },
            ],
          },
          { id: "floorA", label: "TOA PC-648R(フロア・1台目)", icon: "PC-648R", ports: [{ id: "in", label: "入力端子 (100Vライン)", type: "speaker", dir: "in" }] },
          { id: "floorB", label: "TOA PC-648R(フロア・2台目)", icon: "PC-648R", ports: [{ id: "in", label: "入力端子 (100Vライン)", type: "speaker", dir: "in" }] },
          { id: "toilet", label: "TOA PC-648R(トイレ)", icon: "PC-648R", ports: [{ id: "in", label: "入力端子 (100Vライン)", type: "speaker", dir: "in" }] },
          { id: "staff", label: "TOA PC-648R(スタッフルーム)", icon: "PC-648R", ports: [{ id: "in", label: "入力端子 (100Vライン)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["rca", "speaker", "xlr", "trs", "power"],
        correctConnections: [
          { from: "player.outL", to: "amp.aux1", cable: "rca" },
          { from: "player.outR", to: "amp.aux2", cable: "rca" },
          { from: "amp.sp1", to: "floorA.in", cable: "speaker" },
          { from: "amp.sp1", to: "floorB.in", cable: "speaker" },
          { from: "amp.sp2", to: "toilet.in", cable: "speaker" },
          { from: "amp.sp3", to: "staff.in", cable: "speaker" },
        ],
        explain:
          "ライブハウスのPAでは、アンプ1台に4Ωや8Ωのスピーカーを1〜2台つなぐ『ローインピーダンス』方式が普通。店舗や学校、駅の放送では、アンプが高い電圧(日本では100Vが標準)で信号を送り出し、各スピーカーの中にあるトランス(=電圧を変える部品)で下げて鳴らす『ハイインピーダンス(100Vライン)』方式が使われる。この方式なら、細めのケーブルで長く引き回しても音が弱まりにくく、スピーカーを何台も並列にぶら下げられる。PC-648Rは、トランスのタップ(=つなぐ位置)を変えて、6W・3W・1Wから鳴らす大きさを選べる。たとえばフロアの2台を6W、トイレを1W、スタッフルームを3Wにすれば、合計は6+6+1+3=16Wで、TA-2060の定格60Wに十分おさまる。100Vライン方式では、スピーカーのワット数の合計がアンプの定格出力を超えないようにするのが基本で、あとからスピーカーを増やせるよう余裕をもたせておくとよい。TA-2060はモノラルのアンプなので、プレーヤーのLとRを予備入力1と2に分けて入れ、アンプの中で1つにまとめて鳴らす(Lだけをつなぐと、右側にしか入っていない楽器が聞こえなくなることがある)。天井のスピーカーはお客さんの頭の上から均等に鳴らすのが目的なので、ステレオにするより、モノラルで全体を同じように鳴らすほうが向いている。5局のセレクターで『閉店後はスタッフルームだけ』のように場所ごとにオン・オフできるのも、業務用アンプの便利なところ。なお、お店でBGMを流すときは、個人向けの音楽配信サービスは利用規約で店舗での利用が認められていないことが多いので、店舗向けのBGMサービスを使うか、JASRACなどへの手続きが必要かを確認しよう。",
      },
    },
    {
      id: "kick_three_mic_subkick",
      order: 114,
      title: "バスドラムを3本のマイクで録り分ける(Shure Beta 91A + Beta 52A + Yamaha SubKick)",
      category: "配線問題",
      hook: "バスドラム1つに、マイクを3本。胴の中で『アタック』を、前で『胴鳴り』を、そしてスピーカーを逆に使った特殊なマイクで『耳よりお腹に響く低音』を拾う。性質の違う3本を、ファンタム電源の要・不要に気をつけて配線しよう。",
      patch: {
        scenario:
          "レコーディングスタジオで、ロックバンドのドラムを録る。バスドラムだけで3本のマイクを使う。①胴の中の毛布の上に、ファンタム電源(=マイクケーブルを通じて送る+48Vの電気)が必要な境界型コンデンサーマイク「Shure Beta 91A」を置く。②前の皮に開けた穴の少し外に、ダイナミックマイク「Shure Beta 52A」を立てる。③前の皮のさらに外に、スピーカーを逆向きに使ってマイクにした「Yamaha SKRM-100 SubKick」を置く。オーディオインターフェース「Universal Audio Apollo x8p」の背面MIC/LINE IN 1〜3(XLR/フォーンのコンボ端子)に、①〜③を順にXLRケーブルでつなぐ。Apollo x8pはThunderbolt 3ケーブルでMac Studioへ、MONITOR OUT L/R(TRSフォーン)からモニタースピーカー「Yamaha HS8」の左右へつなごう(この問題ではThunderboltケーブルをUSBケーブルとして扱う)。",
        equipment: [
          { id: "inside", label: "Shure Beta 91A(胴の中・コンデンサー)", icon: "Beta91A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "outside", label: "Shure Beta 52A(前の皮の外・ダイナミック)", icon: "Beta52A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "subkick", label: "Yamaha SKRM-100 SubKick", icon: "SubKick", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "apollo",
            label: "Universal Audio Apollo x8p(オーディオインターフェース)",
            icon: "Apollo x8p",
            ports: [
              { id: "in1", label: "MIC/LINE IN 1 (コンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC/LINE IN 2 (コンボ)", type: "xlr", dir: "in" },
              { id: "in3", label: "MIC/LINE IN 3 (コンボ)", type: "xlr", dir: "in" },
              { id: "hiz1", label: "前面 Hi-Z IN 1 (フォーン)", type: "ts", dir: "in" },
              { id: "monL", label: "MONITOR OUT L (TRSフォーン)", type: "trs", dir: "out" },
              { id: "monR", label: "MONITOR OUT R (TRSフォーン)", type: "trs", dir: "out" },
              { id: "tb", label: "Thunderbolt 3", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac Studio(DAW)", icon: "Mac", ports: [{ id: "tb", label: "Thunderbolt", type: "usb", dir: "in" }] },
          { id: "spkL", label: "Yamaha HS8(左)", icon: "HS8-L", ports: [{ id: "in", label: "INPUT (XLR/TRSフォーン)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Yamaha HS8(右)", icon: "HS8-R", ports: [{ id: "in", label: "INPUT (XLR/TRSフォーン)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "speaker"],
        correctConnections: [
          { from: "inside.out", to: "apollo.in1", cable: "xlr" },
          { from: "outside.out", to: "apollo.in2", cable: "xlr" },
          { from: "subkick.out", to: "apollo.in3", cable: "xlr" },
          { from: "apollo.tb", to: "mac.tb", cable: "usb" },
          { from: "apollo.monL", to: "spkL.in", cable: "trs" },
          { from: "apollo.monR", to: "spkR.in", cable: "trs" },
        ],
        explain:
          "バスドラムは、ビーターが皮を叩く『カチッ』というアタックと、胴全体が鳴る『ドン』という低音、さらに耳では聞こえにくいほど低い空気の揺れが混ざった楽器。1本のマイクではすべてをバランスよく拾いにくいので、場所と種類の違うマイクを組み合わせ、ミックスで混ぜ具合を決める。胴の中のBeta 91Aはアタックをくっきり拾い、穴の外のBeta 52Aは胴鳴りと低音をまとめて拾う。SubKickは、スピーカーが『電気を振動に変える』のとは逆に、『空気の振動を電気に変える』しくみを利用したもので、大きな振動板が、普通のマイクでは拾いにくい低い帯域をよく拾う。ファンタム電源は、Beta 91A(1ch)にだけ入れる。Beta 52AとSubKickは電源のいらないタイプなので、Apollo x8pのコンソールアプリで、チャンネルごとに+48Vを切り替えておく。3本を同時に鳴らすときに大切なのが『位相』(=波の山と谷のタイミング)。胴の中と外のマイクは、皮からの距離が違うため音が届く時間がずれ、さらに向きの関係で波が逆さまになることもある。混ぜたときに低音が痩せて聞こえたら、DAWで片方の極性(=波の上下)を反転したり、波形を見て位置をずらしたりして、いちばん太く聞こえる状態を探そう。なお、SKRM-100は現在は生産終了とされ、中古で探すか、同じ考え方の他社製品を使うことになる。",
      },
    },
    {
      id: "theremin_cv_mother32",
      order: 115,
      title: "テルミンの手の動きでアナログシンセを鳴らす(Moog Claravox Centennial + Mother-32)",
      category: "配線問題",
      hook: "テルミンは、アンテナに手を近づけるだけで音の高さと大きさを操る楽器。その手の動きを『電圧』として取り出せば、別のアナログシンセの音程やフィルターまで動かせる。テルミン自身の音とシンセの音を、2本の線で並べて録る配線を組もう。",
      patch: {
        scenario:
          "あなたは映画のサウンドトラックで、不思議な浮遊感のある音を作りたい。テルミン「Moog Claravox Centennial」には、右手(音程のアンテナ)の位置を電圧で出すPITCH CV OUTと、左手(音量のアンテナ)の位置を電圧で出すVOLUME CV OUT(どちらも1/4インチのフォーン端子)がある。PITCH CV OUTをセミモジュラーシンセ「Moog Mother-32」のVCO 1V/OCT IN(3.5mm)へ、VOLUME CV OUTをVCF CUTOFF IN(3.5mm)へ、片側が1/4インチ・もう片側が3.5mmのケーブル(この問題ではCV/Gateケーブルとして扱う)でつなぐ。音は、ClaravoxのMAIN OUT(フォーン)をオーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」のINPUT 1(コンボ端子のフォーン側)へ、Mother-32のOUTPUT(フォーン)をINPUT 2へ送り、2i2はUSB-CケーブルでMacBook Airにつなごう。",
        equipment: [
          {
            id: "theremin",
            label: "Moog Claravox Centennial(テルミン)",
            icon: "Claravox",
            ports: [
              { id: "mainOut", label: "MAIN OUT (フォーン)", type: "ts", dir: "out" },
              { id: "tunerOut", label: "TUNER OUT (フォーン)", type: "ts", dir: "out" },
              { id: "pitchCv", label: "PITCH CV OUT (1/4インチ)", type: "cv", dir: "out" },
              { id: "volCv", label: "VOLUME CV OUT (1/4インチ)", type: "cv", dir: "out" },
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
            ],
          },
          {
            id: "m32",
            label: "Moog Mother-32(セミモジュラーシンセ)",
            icon: "Mother-32",
            ports: [
              { id: "vcoIn", label: "VCO 1V/OCT IN (3.5mm)", type: "cv", dir: "in" },
              { id: "cutoffIn", label: "VCF CUTOFF IN (3.5mm)", type: "cv", dir: "in" },
              { id: "gateIn", label: "GATE IN (3.5mm)", type: "cv", dir: "in" },
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "audioOut", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ・フォーン側)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ・フォーン側)", type: "ts", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Air(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["cv", "ts", "trs", "midi", "usb"],
        correctConnections: [
          { from: "theremin.pitchCv", to: "m32.vcoIn", cable: "cv" },
          { from: "theremin.volCv", to: "m32.cutoffIn", cable: "cv" },
          { from: "theremin.mainOut", to: "scarlett.in1", cable: "ts" },
          { from: "m32.audioOut", to: "scarlett.in2", cable: "ts" },
          { from: "scarlett.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "テルミンは、2本のアンテナと手のあいだの距離の変化を読み取って音を作る楽器で、鍵盤のように『この音』と区切られていないため、なめらかに音程が動くのが持ち味。Claravox Centennialは、その手の動きを、音とは別にCV(=音の高さや明るさを電圧の大きさで伝える信号)として出力できる。右手の位置をMother-32のVCO 1V/OCT IN(=1Vで1オクターブ上がる約束の音程入力)へ送れば、Mother-32の発振器がテルミンと一緒に音程を変え、左手の位置をVCF CUTOFF INへ送れば、手を動かすとフィルターが開いたり閉じたりして、音の明るさが変わる。Mother-32を鳴りっぱなしにしておくには、VCAのモードを『ON』にしておく(エンベロープのままだと、GATEの合図がないので音が出ない)。CVの出力電圧の範囲は、Claravox側の設定で選べるので、Mother-32の音程がテルミンとずれる場合は、出力の範囲や音程の合わせ込みを確かめよう。テルミンとMother-32は、どちらも別々の音として録っておくと、あとでミックスで混ぜ具合を決められる。MIDI OUTからMother-32のMIDI INへつなぐ方法もあるが、MIDIは音程を『半音ごとの番号+ピッチベンド』で伝えるため、テルミン特有のなめらかな音程の動きを、そのまま伝えるにはCVのほうが向いている。CVのケーブルは見た目がイヤホンのプラグに似ているが、運んでいるのは音ではなく『指示の電圧』なので、出力→入力の向きを守ってつなぎ、オーディオの入力には挿さないようにしよう。",
      },
    },
    {
      id: "ddj_flx4_pc_dj_minimum",
      order: 116,
      title: "パソコンDJの最小構成を配線する(Pioneer DJ DDJ-FLX4 + DM-50D)",
      category: "配線問題",
      hook: "DJを始めるのに、CDJ2台と大きなミキサーは要らない。ノートPCとDJコントローラー1台、小さなモニタースピーカー、ヘッドホンがあれば練習も小さなパーティーもできる。USB-Cが2つ、RCA、マイク端子——どこに何を挿すかを確かめながら、最小構成のDJセットを配線しよう。",
      patch: {
        scenario:
          "あなたは自宅でDJの練習を始め、友人のバーの小さなパーティーでも回すことになった。ノートPCにDJソフト「rekordbox」を入れ、DJコントローラー「Pioneer DJ DDJ-FLX4」の背面のUSB-C(PC接続用)とノートPCをUSBケーブルでつなぐ(もう1つのUSB-C端子は、スマートフォンやタブレットで使うときの給電用)。DDJ-FLX4のMASTER OUT L/R(RCA)から、アンプ内蔵スピーカー「Pioneer DJ DM-50D」のアクティブ側(左)のRCA入力 L/Rへつなぎ、アクティブ側のSPEAKER OUTからパッシブ側(右)のSPEAKER INへ、付属のスピーカーケーブルでつなぐ。曲の頭出しを聞くヘッドホン「Pioneer DJ HDJ-X5」は前面のPHONES(3.5mmミニ)へ、曲紹介に使うマイク「Shure SM58」は背面のMIC IN(フォーン)へ、XLR(メス)-フォーンのマイクケーブル(この問題ではXLRケーブルとして扱う)でつなごう。",
        equipment: [
          { id: "pc", label: "ノートPC(rekordbox)", icon: "PC", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          {
            id: "flx4",
            label: "Pioneer DJ DDJ-FLX4(DJコントローラー)",
            icon: "FLX4",
            ports: [
              { id: "usbPc", label: "USB-C (PC接続用)", type: "usb", dir: "out" },
              { id: "usbPow", label: "USB-C (給電用)", type: "usb", dir: "in" },
              { id: "masterL", label: "MASTER OUT L (RCA)", type: "rca", dir: "out" },
              { id: "masterR", label: "MASTER OUT R (RCA)", type: "rca", dir: "out" },
              { id: "micIn", label: "MIC IN (フォーン)", type: "xlr", dir: "in" },
              { id: "phones", label: "PHONES (3.5mmミニ)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "dmActive",
            label: "Pioneer DJ DM-50D(アクティブ側・左)",
            icon: "DM-50D L",
            ports: [
              { id: "rcaL", label: "INPUT L (RCA)", type: "rca", dir: "in" },
              { id: "rcaR", label: "INPUT R (RCA)", type: "rca", dir: "in" },
              { id: "trsIn", label: "INPUT (TRSフォーン)", type: "trs", dir: "in" },
              { id: "spOut", label: "SPEAKER OUT", type: "speaker", dir: "out" },
            ],
          },
          { id: "dmPassive", label: "Pioneer DJ DM-50D(パッシブ側・右)", icon: "DM-50D R", ports: [{ id: "spIn", label: "SPEAKER IN", type: "speaker", dir: "in" }] },
          { id: "hp", label: "Pioneer DJ HDJ-X5(DJ用ヘッドホン)", icon: "HDJ-X5", ports: [{ id: "in", label: "ステレオミニプラグ", type: "trs", dir: "in" }] },
          { id: "mic", label: "Shure SM58(マイク)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
        ],
        cablePalette: ["usb", "rca", "speaker", "xlr", "trs", "ts"],
        correctConnections: [
          { from: "flx4.usbPc", to: "pc.usb", cable: "usb" },
          { from: "flx4.masterL", to: "dmActive.rcaL", cable: "rca" },
          { from: "flx4.masterR", to: "dmActive.rcaR", cable: "rca" },
          { from: "dmActive.spOut", to: "dmPassive.spIn", cable: "speaker" },
          { from: "flx4.phones", to: "hp.in", cable: "trs" },
          { from: "mic.out", to: "flx4.micIn", cable: "xlr" },
        ],
        explain:
          "DDJ-FLX4は、2台のプレーヤーとミキサーの操作部をひとつにまとめたDJコントローラーで、音そのものはPCのDJソフトが作り、コントローラーに内蔵されたオーディオインターフェース(=PCの音を外に出す装置)を通ってMASTER OUTやPHONESから出てくる。PCとつなぐUSB-Cは、操作の情報と音の両方を運ぶので、PC接続用の端子に挿すのが大切。もう1つのUSB-C端子は、スマートフォンやタブレットでDJをするときに、コントローラーへ電気を補うための給電用で、PCをつなぐ端子ではない。DM-50Dは、左のスピーカーにだけアンプが入っている『アクティブ+パッシブ』の組み合わせ。PCの音は左のアクティブ側だけに入れ、左のSPEAKER OUTから、増幅した右チャンネルの信号をスピーカーケーブルで右のパッシブ側へ送る。右のスピーカーには電源もRCAの入力もないので、迷わないようにしよう。DJのヘッドホンは、お客さんに聞こえる音とは別に、次にかける曲を頭出ししたり、テンポを合わせたりする『キュー(下準備の音)』を聞くためのもの。MIC IN(アンバランスのフォーン端子)のマイクの音は、PCを通らずにコントローラーの中でマスターの音と混ぜられる。そのため、PCのソフトでミックスを録音しても、マイクの声は入らないとされるので、曲紹介まで録っておきたいときは、MASTER OUTの音を別の録音機で録るなどの工夫が必要。パーティーで、より大きなPAスピーカーにつなぐときも、MASTER OUTのRCAから先を付け替えるだけでよい。ケーブルの抜き差しは、スピーカーの音量を下げるか電源を切ってから行い、電源はコントローラーとPCが先、スピーカーが最後(切るときはスピーカーが先)にすると、大きなノイズを出さずにすむ。",
      },
    },
    {
      id: "sp404mk2_sampling_vinyl_mic",
      order: 117,
      title: "サンプラーにレコードと声を取り込む(Roland SP-404MKII + Audio-Technica AT-LP120XUSB)",
      category: "配線問題",
      hook: "レコードから好きなフレーズを切り取り、自分の声のかけ声を重ねて、ビートを組む——ヒップホップの定番の作り方。でもターンテーブルの出力は『PHONO』のままではサンプラーに入れられない。レコード・マイク・スピーカーを、正しい端子と設定でサンプラーにつなごう。",
      patch: {
        scenario:
          "あなたは部屋で、レコードをサンプリングしてビートを作りたい。サンプラー「Roland SP-404MKII」には、背面にLINE IN L/MONO・R(フォーン)、MIC/GUITAR INのMIC端子(TRSフォーン)、LINE OUT L/MONO・R(TRSフォーン)、PHONES(フォーン)がある。ターンテーブル「Audio-Technica AT-LP120XUSB」は、内蔵のプリアンプのスイッチを『LINE』にして、OUTPUT L/R(RCA)からSP-404MKIIのLINE IN L/MONO・Rへ、片側がRCA・もう片側がフォーンの変換ケーブル(この問題ではRCAケーブルとして扱う)でつなぐ。かけ声用のダイナミックマイク「Shure SM57」は、XLR(メス)-TRSフォーンのマイクケーブル(この問題ではXLRケーブルとして扱う)でMIC端子へ。音を聞くために、LINE OUT L/MONO・Rからモニタースピーカー「Yamaha HS5」の左右へ、TRSフォーンケーブルでつなごう。",
        equipment: [
          {
            id: "tt",
            label: "Audio-Technica AT-LP120XUSB(ターンテーブル・LINE出力に設定)",
            icon: "LP120X",
            ports: [
              { id: "outL", label: "OUTPUT L (RCA)", type: "rca", dir: "out" },
              { id: "outR", label: "OUTPUT R (RCA)", type: "rca", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "mic", label: "Shure SM57(ダイナミックマイク)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "sp",
            label: "Roland SP-404MKII(サンプラー)",
            icon: "SP-404MKII",
            ports: [
              { id: "lineInL", label: "LINE IN L/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "lineInR", label: "LINE IN R (フォーン)", type: "ts", dir: "in" },
              { id: "micIn", label: "MIC/GUITAR IN: MIC (TRSフォーン)", type: "trs", dir: "in" },
              { id: "gtrIn", label: "MIC/GUITAR IN: GUITAR (フォーン)", type: "ts", dir: "in" },
              { id: "outL", label: "LINE OUT L/MONO (TRSフォーン)", type: "trs", dir: "out" },
              { id: "outR", label: "LINE OUT R (TRSフォーン)", type: "trs", dir: "out" },
              { id: "midiIn", label: "MIDI IN (3.5mmミニ)", type: "midi", dir: "in" },
            ],
          },
          { id: "spkL", label: "Yamaha HS5(L)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Yamaha HS5(R)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["rca", "xlr", "trs", "ts", "usb", "midi"],
        correctConnections: [
          { from: "tt.outL", to: "sp.lineInL", cable: "rca" },
          { from: "tt.outR", to: "sp.lineInR", cable: "rca" },
          { from: "mic.out", to: "sp.micIn", cable: "xlr" },
          { from: "sp.outL", to: "spkL.in", cable: "trs" },
          { from: "sp.outR", to: "spkR.in", cable: "trs" },
        ],
        explain:
          "レコードの溝から針が拾う信号はとても小さく、しかも低音を弱め高音を強めた特殊なバランス(RIAAカーブ)で刻まれているため、そのままでは使えない。これを元に戻して大きくするのがフォノイコライザー(フォノプリアンプ)。AT-LP120XUSBにはこれが内蔵されていて、スイッチを『LINE』にするとライン入力にそのまま挿せる大きさの信号になる。SP-404MKIIにはPHONO入力がないので、スイッチが『PHONO』のままだと、音がとても小さく、低音のないシャカシャカした音になってしまう。SP-404MKIIのMIC端子にはファンタム電源がないとされるので、電源のいらないダイナミックマイクのSM57を使うのが手軽。GUITAR端子はギター用のハイインピーダンス入力なので、マイクはMIC側に挿す。どの入力の音をサンプリングするかや、入力の音量は本体の設定で調整する。録るときは、レベルメーターを見て、いちばん大きいところでも赤く振り切れない大きさにしておこう。AT-LP120XUSBにはUSB端子もあり、PCへ直接デジタルで録音することもできる。なお、市販のレコードをサンプリングした曲を作品として配信・販売するときは、原盤(録音そのもの)と作詞・作曲の権利者の両方から許可を得る『サンプリングのクリアランス』が必要になることが多いので、自分の練習用と、公開する作品とは分けて考えよう。",
      },
    },
    {
      id: "dd500_ev5_expression_feedback",
      order: 118,
      title: "エクスプレッションペダルでディレイの効き方を足で操作する(Boss DD-500 + Roland EV-5)",
      category: "配線問題",
      hook: "ソロの最後で、ディレイの音がどんどん重なって渦を巻くように盛り上げたい。でも、演奏中にしゃがんでツマミを回すわけにはいかない。そこで使うのがエクスプレッションペダル——踏み込む深さで、ツマミを回すのと同じ操作を足でできる。ギター・ディレイ・アンプ・ペダルを、正しい端子とケーブルで配線しよう。",
      patch: {
        scenario:
          "あなたはライブで、ギターソロの終わりにディレイのフィードバック(=やまびこの音が何回繰り返されるか)を足で増やして盛り上げたい。ギター「Fender Stratocaster」の出力を、ディレイ「Boss DD-500」のINPUT A/MONOへ、ギター用のシールド(TSフォーン)でつなぐ。今回はアンプ1台のモノラルの構成なので、DD-500のOUTPUT A/MONOからギターアンプ「Fender Blues Junior IV」のINPUTへ、TSフォーンでつなぐ(B側の端子は使わない)。エクスプレッションペダル「Roland EV-5」は、本体から出ているTRSフォーン(ステレオフォーン)のケーブルを、DD-500の背面のCTL 1,2/EXP端子に挿す。DD-500の設定画面で、ペダルの役割(EXP FUNC)を『FEEDBACK』にしておこう。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "dd500",
            label: "Boss DD-500(デジタルディレイ)",
            icon: "DD-500",
            ports: [
              { id: "inA", label: "INPUT A/MONO", type: "ts", dir: "in" },
              { id: "inB", label: "INPUT B", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A/MONO", type: "ts", dir: "out" },
              { id: "outB", label: "OUTPUT B", type: "ts", dir: "out" },
              { id: "ctlExp", label: "CTL 1,2/EXP (TRSフォーン)", type: "trs", dir: "in" },
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "ev5", label: "Roland EV-5(エクスプレッションペダル)", icon: "EV-5", ports: [{ id: "out", label: "ケーブル(TRSフォーンプラグ)", type: "trs", dir: "out" }] },
          { id: "amp", label: "Fender Blues Junior IV(ギターアンプ)", icon: "BluesJr", ports: [{ id: "in", label: "INPUT (TS)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "midi", "usb"],
        correctConnections: [
          { from: "guitar.out", to: "dd500.inA", cable: "ts" },
          { from: "dd500.outA", to: "amp.in", cable: "ts" },
          { from: "ev5.out", to: "dd500.ctlExp", cable: "trs" },
        ],
        explain:
          "エクスプレッションペダルは、それ自体は音を出さず、中に入っている可変抵抗(=ボリュームのツマミと同じ部品)の値を、つないだ機材に伝えるだけの装置。そのため、ギターの音の通り道(ギター→ディレイ→アンプ)には入れず、DD-500のCTL 1,2/EXP端子という『操作用の入り口』に挿す。この端子は、ペダルの値を読み取るために3本の線を使うので、ケーブルはTRSフォーン(ステレオフォーン)が必要になる。EV-5はTRSのケーブルが本体についているので、そのまま挿せばよい。普通のギター用シールド(TS)を使った延長などをすると、ペダルの効き方がおかしくなる原因になる。DD-500では、設定画面の『CONTROL』でEXP FUNC(ペダルの役割)を選ぶ。選べるのは、TIME(ディレイの間隔)、FEEDBACK(繰り返しの回数)、TONE(音色)、E.LEVEL(ディレイ音の大きさ)、MOD DEPTH / MOD RATE(揺れの深さ / 速さ)など。この設定は、パッチ(=音色の記憶場所)ごとに変えることも、全パッチで共通にすることもできる。FEEDBACKを踏み込みすぎると、音が止まらず大きくなり続ける『発振』の状態になるので、本番前に、どこまで踏むとどうなるかを確かめておこう。また、DD-500のINPUT A/MONO端子は電源スイッチを兼ねていて、プラグを挿すと電源が入り、抜くと切れる。モノラルで使うときは、入力も出力もA/MONO側だけを使う。DD-500の取扱説明書では、エクスプレッションペダルは指定のEV-5を使うよう書かれているので、他社のペダルを使うときは、対応しているかを先に確認しよう。EV-5の側面にある最小値のツマミは、ペダルを戻しきったときの値を決めるもので、ふつうは0にしておくと、ペダルの動きの幅を最大まで使える。",
      },
    },
    {
      id: "guitar_cab_two_mics_phase",
      order: 119,
      title: "ギターキャビネットを2本のマイクで録り、位相をそろえる(Shure SM57 + Royer R-121 + Apollo Twin X)",
      category: "配線問題",
      hook: "ギターの録音でよく使われるのが、性格の違う2本のマイクを同じスピーカーに向ける方法。ところが、2本を混ぜたとたんに音がスカスカに痩せてしまうことがある。原因は配線ではなく『位相』かもしれない。2本のマイクをインターフェースへ正しく配線し、ファンタム電源と位相の扱いまで確かめよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、ギターアンプ「Marshall DSL40CR」(スピーカー内蔵のコンボアンプ)の音を2本のマイクで録る。ダイナミックマイク「Shure SM57」はスピーカーの中心から少し外した位置にグリルが触れる寸前まで近づけ、リボンマイク「Royer R-121」はその横に、スピーカーからの距離がSM57とできるだけ同じになるように並べる。ギター「Gibson Les Paul Standard」はアンプのINPUTへTSフォーンで。SM57はオーディオインターフェース「Universal Audio Apollo Twin X」背面のMIC/LINE 1へ、R-121はMIC/LINE 2へ、それぞれXLRケーブルでつなぐ。Apollo Twin XとMacはThunderbolt 3ケーブルでつなぎ(この問題ではUSBケーブルとして扱う)、MONITOR OUT L/Rからモニタースピーカー「Yamaha HS5」の左右へTRSフォーンでつなごう。",
        equipment: [
          { id: "guitar", label: "Gibson Les Paul Standard", icon: "LesPaul", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          { id: "amp", label: "Marshall DSL40CR(コンボアンプ)", icon: "DSL40", ports: [{ id: "in", label: "INPUT (TS)", type: "ts", dir: "in" }] },
          { id: "sm57", label: "Shure SM57(ダイナミックマイク)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "r121", label: "Royer R-121(リボンマイク)", icon: "R-121", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "apollo",
            label: "Universal Audio Apollo Twin X",
            icon: "TwinX",
            ports: [
              { id: "hiz", label: "Hi-Z (前面・TS)", type: "ts", dir: "in" },
              { id: "in1", label: "MIC/LINE 1 (コンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC/LINE 2 (コンボ)", type: "xlr", dir: "in" },
              { id: "monL", label: "MONITOR OUT L (TRS)", type: "trs", dir: "out" },
              { id: "monR", label: "MONITOR OUT R (TRS)", type: "trs", dir: "out" },
              { id: "tb", label: "Thunderbolt 3", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "tb", label: "Thunderbolt", type: "usb", dir: "in" }] },
          { id: "spkL", label: "Yamaha HS5(L)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Yamaha HS5(R)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "usb", "speaker"],
        correctConnections: [
          { from: "guitar.out", to: "amp.in", cable: "ts" },
          { from: "sm57.out", to: "apollo.in1", cable: "xlr" },
          { from: "r121.out", to: "apollo.in2", cable: "xlr" },
          { from: "apollo.tb", to: "mac.tb", cable: "usb" },
          { from: "apollo.monL", to: "spkL.in", cable: "trs" },
          { from: "apollo.monR", to: "spkR.in", cable: "trs" },
        ],
        explain:
          "SM57はギターの中高域の芯や張りを、R-121は耳に痛い高域を抑えた太く温かい音を拾いやすく、2本を混ぜる量で音色を作れるのがこの録り方の利点。ギターはアンプに挿すもので、Apollo Twin X前面のHi-Z端子(ギターを直接挿す入り口)は今回は使わない。注意したいのは、2本のマイクのスピーカーからの距離がずれると、音が届く時間がずれることで、混ぜたときに一部の周波数が打ち消し合い、低音が抜けたような細い音になってしまう点(これを『位相のずれ』という)。音は1ミリ秒(1000分の1秒)で約34cm進むので、数cmのずれでも音色が変わる。録る前に、2本を混ぜた音をモノラルで聞きながら、片方のマイクを少しずつ前後に動かし、低音がいちばん太く聞こえる位置を探そう。それでも痩せて聞こえるときは、Apolloのコンソール画面で片方のチャンネルの『極性反転(Ø)』ボタンを押して比べる。また、R-121は前と後ろの両方から音を拾う『双指向性』のマイクで、後ろ側で拾うと信号のプラスとマイナスが逆になるので、ロゴのある正面をスピーカーに向けるのが基本。R-121はファンタム電源のいらないパッシブのリボンマイクで、正しく配線されていれば48Vで壊れることはまずないとされるが、ケーブルの不良やパッチベイの抜き差しで傷めるおそれがあるので、2チャンネル目の48Vはオフにしておくのが安全。SM57も電源のいらないダイナミックマイクなので、どちらのチャンネルも48Vは不要。ギターアンプの音はとても大きいので、マイクプリの入力の大きさは、いちばん大きく弾いたときでもメーターが赤くならない程度に控えめにしておこう。",
      },
    },
    {
      id: "zoom_f6_film_boom_lav",
      order: 120,
      title: "映像作品の同時録音で、ガンマイクとワイヤレスのピンマイクをフィールドレコーダーにまとめる(Sennheiser MKH 416 + Sony UWP-D21 + Zoom F6)",
      category: "配線問題",
      hook: "短編映画やミュージックビデオのセリフ録り。ガンマイクを竿の先につけて上から狙い、念のため役者の胸元にもワイヤレスのピンマイクを付ける。音の本番はフィールドレコーダーで録り、カメラには『あとで映像と音を合わせるための目印の音』を送る。電源の要るマイク・要らない受信機・カメラへの送り——それぞれの端子と設定を確かめながら配線しよう。",
      patch: {
        scenario:
          "あなたは友人の短編映画で録音を担当する。セリフは、竿(ブーム)の先につけたガンマイク「Sennheiser MKH 416」と、役者の胸元に付けたワイヤレスのピンマイク「Sony UWP-D21」(送信機UTX-B40+受信機URX-P40のセット)の2系統で録り、フィールドレコーダー「Zoom F6」に32bitフロートで記録する。MKH 416はXLRケーブルでF6のINPUT 1へ。URX-P40の出力(3.5mmミニ)は、セット付属の3.5mm-XLR(オス)の出力ケーブル(この問題ではXLRケーブルとして扱う)でF6のINPUT 2へ。F6のLINE OUT(3.5mmステレオミニ)から、カメラ「Sony α7 IV」のMIC端子(3.5mmステレオミニ)へ、ステレオミニケーブル(この問題ではTRSフォーンとして扱う)でガイド用の音を送る。録音の様子は、ヘッドホン「Sony MDR-7506」をF6のヘッドホン端子に挿して聞こう。",
        equipment: [
          { id: "boom", label: "Sennheiser MKH 416(ガンマイク・ブーム)", icon: "MKH416", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "rx",
            label: "Sony URX-P40(ワイヤレス受信機)",
            icon: "URX-P40",
            ports: [
              { id: "out", label: "OUTPUT (3.5mm → XLRケーブル)", type: "xlr", dir: "out" },
              { id: "phones", label: "PHONES (3.5mm)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "f6",
            label: "Zoom F6(フィールドレコーダー)",
            icon: "F6",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (XLR)", type: "xlr", dir: "in" },
              { id: "lineOut", label: "LINE OUT (3.5mmステレオミニ)", type: "trs", dir: "out" },
              { id: "phones", label: "ヘッドホン (3.5mmステレオミニ)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          {
            id: "cam",
            label: "Sony α7 IV(カメラ)",
            icon: "α7IV",
            ports: [
              { id: "mic", label: "MIC (3.5mmステレオミニ)", type: "trs", dir: "in" },
              { id: "hp", label: "ヘッドホン (3.5mm)", type: "trs", dir: "out" },
              { id: "hdmi", label: "HDMI OUT", type: "hdmi", dir: "out" },
            ],
          },
          { id: "hp", label: "Sony MDR-7506(ヘッドホン)", icon: "MDR-7506", ports: [{ id: "in", label: "ステレオミニプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "hdmi"],
        correctConnections: [
          { from: "boom.out", to: "f6.in1", cable: "xlr" },
          { from: "rx.out", to: "f6.in2", cable: "xlr" },
          { from: "f6.lineOut", to: "cam.mic", cable: "trs" },
          { from: "f6.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "映像の現場では、音の『本番』はカメラではなくフィールドレコーダーで録り、編集のときに映像と音を合わせる『ダブルシステム』という録り方がよく使われる。カメラに送る音は、編集ソフトで波形を見比べて映像と音のタイミングを合わせるための目印(ガイド音)で、万一レコーダーの録音に失敗したときの保険にもなる。MKH 416は、マイクの中で電気を使うタイプで、動かすのに48Vのファンタム電源が必要なので、F6のINPUT 1は48Vをオンにする。一方、ワイヤレスの受信機は自分の電池で動いていて電源は要らないので、INPUT 2の48Vはオフにしておく(不要な電源は送らないのが基本)。URX-P40の出力はマイクと同じくらいの小さな信号(マイクレベル)なので、F6のマイク入力にそのまま入れられる。F6は32bitフロート(=とても広い範囲の音の大きさをそのまま記録できる形式)で録れるので、役者が急に叫んでも、あとで音量を下げれば割れずに済むとされるが、マイクの向きや距離が悪い音は後から直せないので、ブームの位置合わせが最も大切。カメラのMIC端子は小さなマイクの信号を受ける入り口なので、F6のLINE OUTの大きな信号をそのまま入れると音が割れやすい。F6側の出力を下げるか、カメラの録音レベルを手動で下げて、ひずまない大きさに調整しよう。さらに本格的な現場では、F6のタイムコード端子(録音した時刻の情報をやり取りする端子)とカメラを同期させて、編集で自動的に映像と音を合わせることもある。ヘッドホンは、録音担当がマイクの音をずっと聞き続けるための大事な道具で、服のこすれる音や、遠くの車・エアコンの音が入っていないかを確かめながら録る。",
      },
    },
    {
      id: "decca_tree_string_ensemble",
      order: 121,
      title: "デッカツリーで弦楽合奏を録る(DPA 4006A ×5 + Focusrite Clarett+ 8Pre)",
      category: "配線問題",
      hook: "映画音楽やオーケストラの録音で何十年も使われてきた『デッカツリー』。3本の無指向性マイクを大きな三角形に並べ、さらに左右の外側に2本を足して、ホールの広がりと楽器の実在感を同時にとらえる。5本のマイクを、どの入力に・どの定位で受けるかを決めながら配線しよう。",
      patch: {
        scenario:
          "あなたは小さなホールで、12人編成の弦楽合奏を録音する。指揮者の少し後ろ・上方に、無指向性(=全方向の音を同じように拾う)のコンデンサーマイク「DPA 4006A」を3本、デッカツリーの形に組む。左右の2本はおよそ2m離し、中央の1本はそれより約1m前(演奏者側)に出す。さらに、編成の左右の端の近くに、同じ4006Aを2本、アウトリガー(=外側の補助マイク)として立てる。5本はすべてXLRケーブルで、オーディオインターフェース「Focusrite Clarett+ 8Pre」に、ツリー左→INPUT 1、ツリー中央→INPUT 2、ツリー右→INPUT 3、アウトリガー左→INPUT 4、アウトリガー右→INPUT 5の順でつなぐ。Clarett+ 8PreはUSBケーブルでノートPCへ、MONITOR OUT L/Rから、モニタースピーカー「Genelec 8030C」の左右へXLRケーブルでつなごう。",
        equipment: [
          { id: "treeL", label: "DPA 4006A(ツリー左)", icon: "4006A L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "treeC", label: "DPA 4006A(ツリー中央)", icon: "4006A C", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "treeR", label: "DPA 4006A(ツリー右)", icon: "4006A R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "outL", label: "DPA 4006A(アウトリガー左)", icon: "4006A OL", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "outR", label: "DPA 4006A(アウトリガー右)", icon: "4006A OR", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "clarett",
            label: "Focusrite Clarett+ 8Pre",
            icon: "Clarett+",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (コンボ)", type: "xlr", dir: "in" },
              { id: "in4", label: "INPUT 4 (コンボ)", type: "xlr", dir: "in" },
              { id: "in5", label: "INPUT 5 (コンボ)", type: "xlr", dir: "in" },
              { id: "in6", label: "INPUT 6 (コンボ)", type: "xlr", dir: "in" },
              { id: "monL", label: "MONITOR OUT L (TRS)", type: "trs", dir: "out" },
              { id: "monR", label: "MONITOR OUT R (TRS)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
              { id: "adatIn", label: "ADAT IN (光)", type: "optical", dir: "in" },
            ],
          },
          { id: "pc", label: "ノートPC(DAW)", icon: "PC", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "spkL", label: "Genelec 8030C(L)", icon: "8030C", ports: [{ id: "in", label: "INPUT (XLR・TRS-XLRケーブルで受ける)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Genelec 8030C(R)", icon: "8030C", ports: [{ id: "in", label: "INPUT (XLR・TRS-XLRケーブルで受ける)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "optical"],
        correctConnections: [
          { from: "treeL.out", to: "clarett.in1", cable: "xlr" },
          { from: "treeC.out", to: "clarett.in2", cable: "xlr" },
          { from: "treeR.out", to: "clarett.in3", cable: "xlr" },
          { from: "outL.out", to: "clarett.in4", cable: "xlr" },
          { from: "outR.out", to: "clarett.in5", cable: "xlr" },
          { from: "clarett.usb", to: "pc.usb", cable: "usb" },
          { from: "clarett.monL", to: "spkL.in", cable: "trs" },
          { from: "clarett.monR", to: "spkR.in", cable: "trs" },
        ],
        explain:
          "デッカツリーは、イギリスのレコード会社デッカの技術者たちが1950年代前半に考え出し、1954年に初めてレコード制作に使ったとされる録り方で、3本の無指向性マイクを離して置き、音がそれぞれのマイクに届く時間と大きさのわずかな差で、左右の広がりを表現する。中央のマイクを少し前に出すのは、真ん中の楽器の音をしっかり支え、左右2本だけで録ったときに起きやすい『真ん中がぽっかり空いたような音』を防ぐため。寸法は『左右の間隔1.5〜2m前後・中央が0.7〜1.5m前後前』など資料によって目安に幅があり、決まった正解はなく、ホールや編成に合わせて耳で調整する。DAWでは、ツリー左を左いっぱい、中央を真ん中、右を右いっぱいに振り、アウトリガーも左右いっぱいに振って、ツリーの音を土台に、端の楽器の輪郭や広がりが足りない分だけアウトリガーを足す。中央のマイクを上げすぎると音がモノラルっぽく狭くなるので、混ぜる量に注意しよう。5本ともコンデンサーマイクなので、Clarett+ 8Preの48Vファンタム電源を入れる必要がある。ファンタム電源のオン・オフは、マイクをつないでから、スピーカーの音量を下げた状態で行うと、大きなノイズでスピーカーを傷めずにすむ。マイクの数がもっと増えたときは、ADAT端子(光ケーブル1本で8チャンネル分のデジタル音声を送る端子)に別のマイクプリをつないで入力を増やせる。Genelec 8030Cの入力はXLRなので、MONITOR OUTのTRSからは、片側がTRS・片側がXLR(オス)のケーブルを使う(この問題ではTRSフォーンとして扱う)。",
      },
    },
    {
      id: "dm3_matrix_stream_mix",
      order: 122,
      title: "会場の音とは別に、客席の空気も入れた配信用ミックスを作る(Yamaha DM3 Standardのマトリクス + Rode NT5 ×2)",
      category: "配線問題",
      hook: "ライブハウスの客席ではちょうどよく聞こえていたのに、配信で聞くとボーカルばかり大きく、ドラムは遠く、拍手も聞こえない——小さな会場の配信でよく起きる失敗だ。原因は、会場のスピーカー用のミックスをそのまま配信に流していること。マトリクスという出力を使って、配信専用のミックスを別に作る配線を組もう。",
      patch: {
        scenario:
          "あなたは小さなライブハウスで、バンドのライブをPA(音響)しながら配信もする。ミキサーは「Yamaha DM3 Standard」。ボーカルマイク「Shure SM58」をINPUT 1へ(ほかの楽器のマイクは省略する)。客席の拍手や会場の響きを拾うため、ステージの左右の端から客席に向けたコンデンサーマイク「Rode NT5」2本をINPUT 15・16へつなぐ。この2本は会場のスピーカーには出さない。会場のスピーカー(メインのステレオミックス)は、OMNI OUT 1・2から、パワードスピーカー「Yamaha DZR10」の左右へ。配信用には、メインのステレオミックスに客席マイクを足したミックスを2つのマトリクス(MATRIX 1・2)で作り、OMNI OUT 7・8から出して、配信用PCにつないだオーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」のINPUT 1・2(ラインとして受ける)へ送る。OMNI OUT(XLR)からScarlettのコンボ端子のTRS側へは、XLR(メス)-TRSフォーンのケーブル(この問題ではTRSフォーンとして扱う)を使い、ScarlettとPCはUSBケーブルでつなごう。",
        equipment: [
          { id: "vo", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ambL", label: "Rode NT5(客席マイク・左)", icon: "NT5 L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ambR", label: "Rode NT5(客席マイク・右)", icon: "NT5 R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "dm3",
            label: "Yamaha DM3 Standard(デジタルミキサー)",
            icon: "DM3",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in15", label: "INPUT 15 (コンボ)", type: "xlr", dir: "in" },
              { id: "in16", label: "INPUT 16 (コンボ)", type: "xlr", dir: "in" },
              { id: "omni1", label: "OMNI OUT 1 (STEREO L)", type: "xlr", dir: "out" },
              { id: "omni2", label: "OMNI OUT 2 (STEREO R)", type: "xlr", dir: "out" },
              { id: "omni7", label: "OMNI OUT 7 (MATRIX 1)", type: "xlr", dir: "out" },
              { id: "omni8", label: "OMNI OUT 8 (MATRIX 2)", type: "xlr", dir: "out" },
              { id: "usb", label: "USB TO HOST", type: "usb", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DZR10(L)", icon: "DZR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DZR10(R)", icon: "DZR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(第4世代・配信用)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ・TRS側)", type: "trs", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ・TRS側)", type: "trs", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "配信用PC(OBS)", icon: "PC", ports: [{ id: "usb", label: "USB", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "ethernet"],
        correctConnections: [
          { from: "vo.out", to: "dm3.in1", cable: "xlr" },
          { from: "ambL.out", to: "dm3.in15", cable: "xlr" },
          { from: "ambR.out", to: "dm3.in16", cable: "xlr" },
          { from: "dm3.omni1", to: "spkL.in", cable: "xlr" },
          { from: "dm3.omni2", to: "spkR.in", cable: "xlr" },
          { from: "dm3.omni7", to: "scarlett.in1", cable: "trs" },
          { from: "dm3.omni8", to: "scarlett.in2", cable: "trs" },
          { from: "scarlett.usb", to: "pc.usb", cable: "usb" },
        ],
        explain:
          "小さな会場では、ドラムやギターアンプの音は、スピーカーを通さなくても客席に十分届いている。そのため会場用のミックスは、生音で足りない分(主にボーカル)だけを足した、偏ったバランスになっている。これをそのまま配信に流すと、ボーカルだけが大きく、楽器が遠い音になってしまう。そこで使うのがマトリクス。マトリクスは『できあがったミックスを、さらに混ぜ直して別の出口に送る』ための出力で、DM3はメインのステレオミックスに加えて、入力チャンネルの音も直接マトリクスへ送れる。ここでは、メインのステレオミックスに客席マイクのNT5を足して、拍手や会場の響きが聞こえる配信用のミックスを作っている。客席マイクは会場のスピーカーに出すと、ハウリング(スピーカーの音をマイクが拾ってキーンと鳴る現象)の原因になるので、メインのステレオには送らず、マトリクスにだけ送る。NT5はコンデンサーマイクなので、INPUT 15・16は48Vのファンタム電源をオンにする。注意したいのは、マトリクスに送ったメインのステレオミックスは、会場用のフェーダー操作の影響をそのまま受けること。ボーカルを会場向けに上げれば、配信でも上がる。だから、ヘッドホンでマトリクスの音を聞いて確かめながら、配信側のバランスを整えよう。DM3のOMNI OUTはラインレベル(=マイクより大きな信号)で出てくるので、Scarlettでは、マイク用のXLR側ではなく、ライン用のTRS側で受け、入力の大きさを下げめに設定する。なお、DM3はUSBで直接PCとつないで、マトリクスの音をPCへ送ることもできる。今回のように別のインターフェースを使う方法は、配信用PCをミキサーから離れた場所に置きたいときや、PAのPCと配信のPCを分けたいときに向いている。",
      },
    },
    {
      id: "crown_xls_bridge_sub_aux_fed",
      order: 123,
      title: "パワーアンプのブリッジ接続でサブウーファーを鳴らす(Crown XLS 2502 ×2 + JBL JRX218S)",
      category: "配線問題",
      hook: "低音をしっかり出すサブウーファーには、大きなパワーが必要になる。そこで使うのが、アンプの2チャンネル分の力を1台のスピーカーにまとめる『ブリッジ接続』。ただし、入力はCH1だけ、スピーカーケーブルの配線も特別、つなげるスピーカーの抵抗にも下限がある。左右のスピーカーとサブウーファーを、2台のアンプで正しく鳴らそう。",
      patch: {
        scenario:
          "あなたは小さなイベントホールのPAを組む。ミキサーは「Yamaha MG16XU」。左右のメインスピーカーは、パッシブ(アンプなし)の「JBL JRX212」(8Ω)2台、低音用にパッシブのサブウーファー「JBL JRX218S」(4Ω)1台を使う。アンプは「Crown XLS 2502」を2台用意し、アンプAはふつうのステレオモード(STEREO)でメインスピーカー用に、アンプBはブリッジモード(BRIDGE)でサブウーファー用にする。ミキサーのSTEREO OUT L/R(XLR)からアンプAのCH1・CH2の入力(XLR)へ。サブウーファーには、ミキサーのAUX SEND 4(TRSフォーン)を専用の送りとして使い、アンプBのCH1の入力(フォーン)へTRSフォーンでつなぐ(アンプBのCH2には何もつながない)。アンプAのCH1・CH2のスピコン出力から左右のJRX212へ、アンプBのCH1のスピコン出力からJRX218Sへ、スピーカーケーブルでつなごう(サブウーファー用のケーブルは、アンプ側のプラグをブリッジ用に配線したもの)。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG16XU(ミキサー)",
            icon: "MG16XU",
            ports: [
              { id: "stL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "aux1", label: "AUX SEND 1 (TRS)", type: "trs", dir: "out" },
              { id: "aux4", label: "AUX SEND 4 (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "ampA",
            label: "Crown XLS 2502 A(STEREOモード・メイン用)",
            icon: "XLS A",
            ports: [
              { id: "in1", label: "CH1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "CH2 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "sp1", label: "CH1 OUTPUT (スピコン)", type: "speaker", dir: "out" },
              { id: "sp2", label: "CH2 OUTPUT (スピコン)", type: "speaker", dir: "out" },
            ],
          },
          {
            id: "ampB",
            label: "Crown XLS 2502 B(BRIDGEモード・サブ用)",
            icon: "XLS B",
            ports: [
              { id: "in1", label: "CH1 INPUT (フォーン)", type: "trs", dir: "in" },
              { id: "in2", label: "CH2 INPUT (フォーン)", type: "trs", dir: "in" },
              { id: "sp1", label: "CH1 OUTPUT (スピコン)", type: "speaker", dir: "out" },
              { id: "sp2", label: "CH2 OUTPUT (スピコン)", type: "speaker", dir: "out" },
            ],
          },
          { id: "topL", label: "JBL JRX212(L・8Ω)", icon: "JRX212 L", ports: [{ id: "in", label: "INPUT (スピコン)", type: "speaker", dir: "in" }] },
          { id: "topR", label: "JBL JRX212(R・8Ω)", icon: "JRX212 R", ports: [{ id: "in", label: "INPUT (スピコン)", type: "speaker", dir: "in" }] },
          { id: "sub", label: "JBL JRX218S(サブウーファー・4Ω)", icon: "JRX218S", ports: [{ id: "in", label: "INPUT (スピコン)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "power"],
        correctConnections: [
          { from: "mixer.stL", to: "ampA.in1", cable: "xlr" },
          { from: "mixer.stR", to: "ampA.in2", cable: "xlr" },
          { from: "mixer.aux4", to: "ampB.in1", cable: "trs" },
          { from: "ampA.sp1", to: "topL.in", cable: "speaker" },
          { from: "ampA.sp2", to: "topR.in", cable: "speaker" },
          { from: "ampB.sp1", to: "sub.in", cable: "speaker" },
        ],
        explain:
          "ブリッジ接続は、アンプの2つのチャンネルを逆向きの信号で動かし、その間にスピーカーをつなぐことで、1台のスピーカーに2チャンネル分の力をまとめる方法。XLS 2502の取扱説明書では、ブリッジモードでは入力はCH1だけにつなぎ、スピコンを使う場合は、スピーカーのプラスをスピコンのピン1+、マイナスをピン2+につないだプラグを、CH1の出力に挿すよう書かれている。ふつうのステレオ用のスピーカーケーブル(1+と1−を使う配線)のままではブリッジの力が出ないので、ケーブルの中の配線が違うことを覚えておこう。アンプの前面のメニューで、AMP MODEを『BRIDGE』に切り替えるのも忘れずに。ブリッジ接続では、つなげるスピーカーの抵抗(インピーダンス)は4Ω以上とされている。JRX218Sは4Ωなのでぎりぎり使えるが、これを2台並べてつなぐと2Ωになり、アンプが過熱したり保護回路が働いて音が止まったりするので、2台目のサブを足すときはアンプも増やす。サブウーファーへの送りに、メインの左右の音ではなく専用のAUXを使うのは、低音が必要な楽器(バスドラムやベース)だけをサブに送り、ボーカルやトークのマイクの音は送らないようにするため。こうすると、声の低い『こもり』や、マイクを触ったときの『ボコッ』という音がサブから出にくくなる。フェーダーを下げたときにサブへの送りも一緒に下がるよう、フェーダーより後ろ(POST)で送るAUXを使うのが一般的とされる。アンプBでは、低い音だけを通すローパスフィルター(例:100Hz前後)を、アンプAでは、低すぎる音を切るハイパスフィルターをかけておくと、それぞれのスピーカーが得意な帯域に集中できる。電源は、ミキサーを先に入れてアンプを最後に入れ、切るときはアンプを先に切ろう。",
      },
    },
    {
      id: "hammond_leslie_11pin_miking",
      order: 124,
      title: "ハモンドオルガンをレスリースピーカーに11ピンでつなぎ、マイクで録る(Hammond XK-5 + Leslie 3300)",
      category: "配線問題",
      hook: "ハモンドオルガンの『ウワンウワン』と揺れる音は、スピーカーそのものが回転する『レスリースピーカー』から生まれる。本物のレスリーを鳴らすには、ふつうのシールドではなく、音と回転の切り替えをまとめて送る専用の11ピンケーブルを使う。そして録音では、回るホーン(高音)とローター(低音)をそれぞれマイクで狙う。オルガンからレスリー、レスリーからマイク、マイクからインターフェースまでを配線しよう。",
      patch: {
        scenario:
          "あなたはスタジオで、ハモンドオルガン「Hammond XK-5」を、回転スピーカー「Leslie 3300」で鳴らして録音する。XK-5の11ピンのレスリー端子から、Leslie 3300の11ピン入力へ、専用の11ピンケーブルでつなぐ(XK-5とLeslie 3300のLINE OUT/LINE INPUTはこの問題では使わない)。マイクは、上の段で回るホーンの左右のルーバー(=音が出てくるすき間)に向けてダイナミックマイク「Shure SM57」を2本、下の段のベースローターに向けてダイナミックマイク「Sennheiser MD 421-II」を1本立てる。3本とも、オーディオインターフェース「Focusrite Clarett+ 8Pre」のマイク入力へXLRケーブルでつなぎ、ホーン左をINPUT 1、ホーン右をINPUT 2、ローターをINPUT 3にする。",
        equipment: [
          {
            id: "xk5",
            label: "Hammond XK-5(オルガン)",
            icon: "XK-5",
            ports: [
              { id: "leslie", label: "LESLIE (11ピン)", type: "leslie11", dir: "out" },
              { id: "lineL", label: "LINE OUT L (フォーン)", type: "ts", dir: "out" },
              { id: "lineR", label: "LINE OUT R (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "leslie",
            label: "Leslie 3300(回転スピーカー)",
            icon: "3300",
            ports: [
              { id: "in11", label: "11-PIN 入力", type: "leslie11", dir: "in" },
              { id: "lineIn", label: "LINE INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "lineOut", label: "LINE OUT (フォーン)", type: "ts", dir: "out" },
            ],
          },
          { id: "hornL", label: "Shure SM57(ホーン・左)", icon: "SM57 L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "hornR", label: "Shure SM57(ホーン・右)", icon: "SM57 R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "rotor", label: "Sennheiser MD 421-II(ベースローター)", icon: "MD421", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "clarett",
            label: "Focusrite Clarett+ 8Pre(オーディオインターフェース)",
            icon: "8Pre",
            ports: [
              { id: "in1", label: "INPUT 1 (マイク)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (マイク)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (マイク)", type: "xlr", dir: "in" },
              { id: "in4", label: "INPUT 4 (マイク)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["leslie11", "xlr", "trs", "ts", "midi"],
        correctConnections: [
          { from: "xk5.leslie", to: "leslie.in11", cable: "leslie11" },
          { from: "hornL.out", to: "clarett.in1", cable: "xlr" },
          { from: "hornR.out", to: "clarett.in2", cable: "xlr" },
          { from: "rotor.out", to: "clarett.in3", cable: "xlr" },
        ],
        explain:
          "レスリースピーカーは、高音を出すホーンと、低音を受け持つドラム状のローターが、モーターで回転する仕組み。音の出る向きが回り続けるので、音の大きさと高さが周期的に揺れ、オルガン特有のうねりが生まれる。回転には、ゆっくりの『SLOW(コラール)』と速い『FAST(トレモロ)』があり、演奏中に切り替えるのが醍醐味だ。11ピンケーブルは、オルガンの音に加えて、この回転の切り替えなどの制御信号もまとめて送るケーブル。だから、XK-5の操作パネルやフットスイッチで、つないだ本物のレスリーの回転を切り替えられる。XK-5のクイックスタートガイドでは、11ピンでレスリーをつなぐと、XK-5の中に入っている『デジタル・レスリー』(=回転スピーカーの音をまねる機能)は使われなくなると説明されている。本物の回転にまかせるので、二重に揺れることはない。一方、LINE INPUT(フォーン)は、ハモンド以外のキーボードをつなぐための入力で、ここにつなぐとオルガンからは回転を切り替えられない。録音では、ホーンを左右から2本のマイクで狙うと、ホーンが回る様子が左右の動きとしてステレオで記録できる。ローターは低音が中心なので、低音に強いMD 421-IIを1本立てる。回転するものの風が当たるので、マイクはルーバーから少し離しておこう。SM57もMD 421-IIもダイナミックマイクなので、48Vのファンタム電源は必要ない。ミックスでは、ホーン左右を左右に広げ、ローターを真ん中に置くのが基本の形。なお、XK-5のLINE OUTは、11ピンでレスリーをつないでいる間も同時に使える。クイックスタートガイドでは、オルガン以外の音色(エクストラ・ボイス)を聞くために、LINE OUTをキーボードアンプへつなぐ使い方が紹介されている。",
      },
    },
    {
      id: "busking_battery_amp_cube_street",
      order: 125,
      title: "路上ライブ用の電池で動くアンプで、歌とギターとキーボードを鳴らす(Roland CUBE Street EX)",
      category: "配線問題",
      hook: "コンセントのない駅前の広場や公園でライブをするなら、電池で動くアンプが頼りになる。1台に歌のマイク・アコースティックギター・キーボードをまとめてつなげる便利な機材だが、どの入力に何を挿すかで音が大きく変わる。2人組の路上ライブの配線を組もう。",
      patch: {
        scenario:
          "あなたは2人組のユニットで路上ライブをする。アンプは、単3電池8本で動くステレオアンプ「Roland CUBE Street EX」。ボーカルマイク「Shure SM58」はCH1(MIC/INSTRUMENT)のコンボ端子へXLRケーブルで、ピックアップ付きのエレクトリック・アコースティックギター「Yamaha APX600」はCH2(MIC/GUITAR)のコンボ端子のフォーン側へTSフォーンでつなぐ。相方が弾くキーボード「Yamaha reface CP」は、本体のOUTPUT L/MONO・Rから、CH3のLINE IN L/MONO・Rへ、TSフォーン2本でステレオのままつなぐ。AUX IN、LINE OUT、i-CUBE LINK(スマートフォンをつなぐ端子)はこの問題では使わない。",
        equipment: [
          { id: "vo", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "gtr", label: "Yamaha APX600(エレアコ)", icon: "APX", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "reface",
            label: "Yamaha reface CP(キーボード)",
            icon: "reface",
            ports: [
              { id: "outL", label: "OUTPUT L/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "cube",
            label: "Roland CUBE Street EX(電池駆動アンプ)",
            icon: "CUBE",
            ports: [
              { id: "ch1", label: "CH1 MIC/INSTRUMENT (コンボ)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC/GUITAR (コンボ・フォーン側)", type: "ts", dir: "in" },
              { id: "lineL", label: "CH3 LINE IN L/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "lineR", label: "CH3 LINE IN R (フォーン)", type: "ts", dir: "in" },
              { id: "aux", label: "AUX IN / STEREO LINK IN (フォーン)", type: "ts", dir: "in" },
              { id: "lineOutL", label: "LINE OUT L/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "lineOutR", label: "LINE OUT R (フォーン)", type: "ts", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "power"],
        correctConnections: [
          { from: "vo.out", to: "cube.ch1", cable: "xlr" },
          { from: "gtr.out", to: "cube.ch2", cable: "ts" },
          { from: "reface.outL", to: "cube.lineL", cable: "ts" },
          { from: "reface.outR", to: "cube.lineR", cable: "ts" },
        ],
        explain:
          "CUBE Street EXは、4つのチャンネルを持つ小さなミキサー付きのステレオアンプ。CH1(MIC/INSTRUMENT)とCH2(MIC/GUITAR)は、XLRとフォーンのどちらも挿せるコンボ端子で、それぞれ専用の音量・EQ(=音質の調整)・リバーブを持つ。ボーカルは、SELECTスイッチをMICにしたCH1へ。ギターはCH2へつなぎ、TYPEスイッチを『A-GUITAR』(=ピックアップ付きのアコースティックギター向けの設定)にする。CH2のTYPEには、エレキギター用のCLEAN・CRUNCH・LEADや、エレキギターの音をアコースティックギター風に変える『ACOUSTIC SIM』もあるので、エレアコなのにLEADのままで歪んでしまう、という失敗に気をつけよう。キーボードはマイクやギターより大きなライン信号なので、マイク用の入力ではなく、CH3のLINE INへ。L/MONOとRの2本でつなげば、reface CPのコーラスやトレモロの左右の広がりもそのまま出せる(1本しかないときはL/MONOに挿せば、左右の音がまとまって出る)。電池の持ちは出力の設定で大きく変わり、Rolandの仕様では、アルカリ単3電池8本でMAX(50W)が約4時間、NORMAL(25W)が約8時間、ECO(10W)が約16時間とされている。路上では、広い場所でも意外とNORMALで足りることが多いので、まずは控えめの設定から試そう。もっと大きな会場で鳴らしたくなったら、LINE OUTから会場のミキサーへ送ったり、STEREO LINKで2台目のCUBE Street EXとつないで左右に1台ずつ置いたりもできる。なお、駅前や公園での演奏は、場所によって管理者や警察の許可が必要になるので、事前に確認しておこう。",
      },
    },
    {
      id: "distressor_stereo_link_drum_bus",
      order: 126,
      title: "2台のコンプをステレオリンクして、ドラムのまとめにかける(Empirical Labs Distressor EL8-X ×2)",
      category: "配線問題",
      hook: "ステレオのドラムに、モノラルのコンプを左右1台ずつかけると、左のタムを叩いたときだけ左側が縮み、ドラム全体が右に寄って聞こえる——こんな『左右のふらつき』が起きる。これを防ぐのが、2台のコンプの動きをそろえる『ステレオリンク』。リンク用のケーブルを正しく交差させて、DAWのドラムのまとめに外部コンプをかける配線を組もう。",
      patch: {
        scenario:
          "あなたはミックス中のドラムのステレオのまとめ(=ドラム全部を1つにまとめたトラック)に、ハードウェアのコンプ「Empirical Labs Distressor EL8-X」を2台使ってかける。オーディオインターフェース「Focusrite Clarett+ 8Pre」のLINE OUTPUT 3(左)・4(右)から、Distressor A(左用)とDistressor B(右用)のINPUT(XLR)へ送り、それぞれのOUTPUT(XLR)から、ClarettのINPUT 3・4(コンボ端子のTRS側・ラインとして受ける)へ戻す。TRS側とXLR側をつなぐケーブルは、TRSフォーン-XLRのケーブル(この問題ではTRSフォーンとして扱う)を使う。さらに、2台の動きをそろえるため、AのLINK OUTからBのLINK INへ、BのLINK OUTからAのLINK INへ、付属のバランスケーブル(TRSフォーン)でつなごう。",
        equipment: [
          {
            id: "clarett",
            label: "Focusrite Clarett+ 8Pre(オーディオインターフェース)",
            icon: "8Pre",
            ports: [
              { id: "out3", label: "LINE OUTPUT 3 (TRS)", type: "trs", dir: "out" },
              { id: "out4", label: "LINE OUTPUT 4 (TRS)", type: "trs", dir: "out" },
              { id: "in3", label: "INPUT 3 (コンボ・TRS側)", type: "trs", dir: "in" },
              { id: "in4", label: "INPUT 4 (コンボ・TRS側)", type: "trs", dir: "in" },
            ],
          },
          {
            id: "distA",
            label: "Distressor EL8-X A(左用)",
            icon: "Dist A",
            ports: [
              { id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "linkIn", label: "LINK IN (TRS)", type: "trs", dir: "in" },
              { id: "linkOut", label: "LINK OUT (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "distB",
            label: "Distressor EL8-X B(右用)",
            icon: "Dist B",
            ports: [
              { id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "linkIn", label: "LINK IN (TRS)", type: "trs", dir: "in" },
              { id: "linkOut", label: "LINK OUT (TRS)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "wordclock"],
        correctConnections: [
          { from: "clarett.out3", to: "distA.in", cable: "trs" },
          { from: "clarett.out4", to: "distB.in", cable: "trs" },
          { from: "distA.out", to: "clarett.in3", cable: "trs" },
          { from: "distB.out", to: "clarett.in4", cable: "trs" },
          { from: "distA.linkOut", to: "distB.linkIn", cable: "trs" },
          { from: "distB.linkOut", to: "distA.linkIn", cable: "trs" },
        ],
        explain:
          "コンプは、入ってきた音が大きいほど音量を下げる機材。左右を別々のコンプにかけると、左だけ大きな音が来たときに左だけ下がり、右は下がらないので、音の中心が右にずれて聞こえる。ステレオリンクは、2台のコンプが『どれだけ音量を下げるか』の情報をお互いに送り合い、左右を同じだけ下げるようにする仕組み。だから、LINKの配線はAからBへの1本だけでは足りず、BからAへのもう1本も必要で、2本を交差させるようにつなぐ。リンクのケーブルは音そのものではなく、コンプの動きを伝える信号を運んでいるので、ドラムの音はINPUT/OUTPUTの配線だけを通る。配線したら、2台の前面にあるリンクのスイッチを両方ともオンにし、入力・出力のレベルやアタック・リリースなどの設定も、左右で同じ値にそろえよう。片方だけ設定がずれていると、リンクしていても左右で音色が変わってしまう。DAWでは、Pro Toolsの『ハードウェア・インサート』や、Logic Proの『I/O』プラグインのように、外部機材を通る行き帰りをプラグインのように挿す機能を使うと便利。外部機材を通る間に音がわずかに遅れるので、これらの機能の遅れの測定(ピング)を使って、ほかのトラックとタイミングをそろえておこう。なお、ClarettのINPUT 3・4はマイク用のXLR側ではなく、ライン用のTRS側で受ける。XLR側に挿すと、マイク用のプリアンプを通って音が大きすぎたり、余計な色づけが加わったりするので注意。",
      },
    },
    {
      id: "pedal_order_fuzz_wah_chain",
      order: 127,
      title: "ギターのエフェクターを正しい順番でつなぐ(Cry Baby GCB95 + Fuzz Face Mini + Boss TU-3 / CE-2W / DD-8)",
      category: "配線問題",
      hook: "エフェクターは、つなぐ順番を変えるだけで音がまったく変わる。特にビンテージ系のファズは、前に置く機材によって、太い音が『ジリジリした細い音』に化けてしまうことがある。ワウ、ファズ、チューナー、コーラス、ディレイを、それぞれの性質に合った順番でつなごう。",
      patch: {
        scenario:
          "あなたは60年代のロックのような音を目指して、ペダルボードを組む。ギターは「Fender Stratocaster」、アンプは「Fender Blues Junior IV」。つなぐ順番は、ギター → ワウ「Dunlop Cry Baby GCB95」 → ゲルマニウム・ファズ「Dunlop FFM2 Fuzz Face Mini Germanium」 → チューナー「Boss TU-3」 → コーラス「Boss CE-2W」 → ディレイ「Boss DD-8」 → アンプのINPUT。CE-2WとDD-8はモノラルで使い、どちらもA(MONO)側の端子を使う(B側は使わない)。ペダル同士とギター・アンプは、すべてTSフォーンのシールドでつなごう。電源の配線はこの問題では省略する。",
        equipment: [
          { id: "gtr", label: "Fender Stratocaster(ギター)", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "wah",
            label: "Dunlop Cry Baby GCB95(ワウ)",
            icon: "Wah",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          {
            id: "fuzz",
            label: "Dunlop FFM2 Fuzz Face Mini Germanium(ファズ)",
            icon: "Fuzz",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          {
            id: "tuner",
            label: "Boss TU-3(チューナー)",
            icon: "TU-3",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          {
            id: "chorus",
            label: "Boss CE-2W(コーラス)",
            icon: "CE-2W",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A (MONO)", type: "ts", dir: "out" },
              { id: "outB", label: "OUTPUT B", type: "ts", dir: "out" },
            ],
          },
          {
            id: "delay",
            label: "Boss DD-8(ディレイ)",
            icon: "DD-8",
            ports: [
              { id: "inA", label: "INPUT A (MONO)", type: "ts", dir: "in" },
              { id: "inB", label: "INPUT B", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A (MONO)", type: "ts", dir: "out" },
              { id: "outB", label: "OUTPUT B", type: "ts", dir: "out" },
            ],
          },
          { id: "amp", label: "Fender Blues Junior IV(ギターアンプ)", icon: "BJ IV", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker", "power"],
        correctConnections: [
          { from: "gtr.out", to: "wah.in", cable: "ts" },
          { from: "wah.out", to: "fuzz.in", cable: "ts" },
          { from: "fuzz.out", to: "tuner.in", cable: "ts" },
          { from: "tuner.out", to: "chorus.in", cable: "ts" },
          { from: "chorus.outA", to: "delay.inA", cable: "ts" },
          { from: "delay.outA", to: "amp.in", cable: "ts" },
        ],
        explain:
          "この順番のポイントは、ゲルマニウム・ファズの前に何を置くか。Fuzz Faceのような古い設計のファズは、ギターのピックアップと直接つながったときにいちばん良い音が出るように作られていて、ギターのボリュームを絞ると歪みが減ってきれいな音に近づく、という反応も、この直接のつながりがあってこそ。ところが、Bossのコンパクトエフェクターの多くは、オフのときも信号が『バッファ』(=信号を整えて送り出す小さな回路)を通る仕組みになっている。これをファズの前に置くと、ファズから見るとギターではなくバッファがつながっている状態になり、太い音がジリジリした細い音に変わりやすいと言われる。だからチューナーのTU-3はファズの後ろに置き、ファズの前には、オフのときに信号が素通りする(バッファを通らない)ワウだけを置いている。ワウとファズの順番は好みが分かれるところで、ワウ→ファズはジミ・ヘンドリックスのような、ワウの動きがファズで強調される音、ファズ→ワウは、歪んだ音をワウで削るような音になる。ただ、ファズの後ろにワウを置くと、組み合わせによってはファズの音が崩れることがあるので、実際に鳴らして確かめよう。コーラスやディレイのような、音を揺らしたり繰り返したりするエフェクターは、歪みの後ろに置くのが基本。ディレイを歪みの前に置くと、繰り返しの音まで一緒に歪んで、にごった音になりやすい。チューナーをこの位置に置くと、チューニングのときはファズとワウを必ずオフにしておく必要がある(オンのままだと音程を正しく測れない)。なお、CE-2WとDD-8はステレオにも対応していて、アンプを2台使うときはB側の端子も使える。今回はアンプ1台なので、A(MONO)側だけでつなごう。",
      },
    },
    {
      id: "delay_fill_speakers_dcx2496",
      order: 128,
      title: "会場の後ろに、音を遅らせて鳴らす『ディレイスピーカー』を足す(Behringer DCX2496 + Yamaha DZR12 / DZR10)",
      category: "配線問題",
      hook: "奥行きのある会場では、ステージのスピーカーの音が後ろの席まで届きにくい。そこで客席の途中にスピーカーを足すのだが、ただ同じ音を流すだけでは、近くのスピーカーの音と、遅れて届くステージの音が二重に聞こえて、エコーのように濁ってしまう。足したスピーカーの音を、ちょうどよい時間だけ遅らせる配線を組もう。",
      patch: {
        scenario:
          "あなたは奥行き約40mの体育館で行われる音楽イベントのPAを担当する。ミキサーは「Yamaha MG16XU」。ミキサーのSTEREO OUT L/R(XLR)から、スピーカー用のプロセッサー「Behringer DCX2496 ULTRADRIVE PRO」のINPUT A・Bへつなぐ。DCX2496のOUTPUT 1・2からは、ステージの左右に置くパワードスピーカー「Yamaha DZR12」(メイン)へ。OUTPUT 3・4からは、ステージから20m離れた客席の途中の左右に置くパワードスピーカー「Yamaha DZR10」(ディレイスピーカー)へつなぐ。すべてXLRケーブルを使う。DCX2496のINPUT CとOUTPUT 5・6はこの問題では使わない。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG16XU(ミキサー)",
            icon: "MG16XU",
            ports: [
              { id: "stL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "dcx",
            label: "Behringer DCX2496(スピーカープロセッサー)",
            icon: "DCX2496",
            ports: [
              { id: "inA", label: "INPUT A (XLR)", type: "xlr", dir: "in" },
              { id: "inB", label: "INPUT B (XLR)", type: "xlr", dir: "in" },
              { id: "inC", label: "INPUT C (XLR)", type: "xlr", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR)", type: "xlr", dir: "out" },
              { id: "out3", label: "OUTPUT 3 (XLR)", type: "xlr", dir: "out" },
              { id: "out4", label: "OUTPUT 4 (XLR)", type: "xlr", dir: "out" },
              { id: "out5", label: "OUTPUT 5 (XLR)", type: "xlr", dir: "out" },
              { id: "out6", label: "OUTPUT 6 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "mainL", label: "Yamaha DZR12(メイン・L)", icon: "DZR12 L", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "mainR", label: "Yamaha DZR12(メイン・R)", icon: "DZR12 R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "delayL", label: "Yamaha DZR10(ディレイ・L)", icon: "DZR10 L", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "delayR", label: "Yamaha DZR10(ディレイ・R)", icon: "DZR10 R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "ethernet"],
        correctConnections: [
          { from: "mixer.stL", to: "dcx.inA", cable: "xlr" },
          { from: "mixer.stR", to: "dcx.inB", cable: "xlr" },
          { from: "dcx.out1", to: "mainL.in", cable: "xlr" },
          { from: "dcx.out2", to: "mainR.in", cable: "xlr" },
          { from: "dcx.out3", to: "delayL.in", cable: "xlr" },
          { from: "dcx.out4", to: "delayR.in", cable: "xlr" },
        ],
        explain:
          "電気の信号はほぼ一瞬でスピーカーに届くが、空気中の音は1秒に約340m(気温20℃で約343m)しか進まない。ステージから20m離れた席には、メインの音が約58ミリ秒(20 ÷ 343 ≒ 0.058秒)遅れて届く。ディレイスピーカーを遅らせずに鳴らすと、その席では『近くのスピーカーの音』と『58ミリ秒遅れたメインの音』が二重に聞こえ、言葉が聞き取りにくくなる。そこで、DCX2496の出力ごとの遅延(ディレイ)機能で、OUTPUT 3・4だけを約58ミリ秒遅らせて、メインの音が届くのとタイミングをそろえる。さらに、そこから10ミリ秒前後だけ多めに遅らせるのがよく使われるコツ。人の耳は、先に届いた音の方向から音が鳴っていると感じる性質(先行音効果、ハース効果)があるので、メインの音がほんの少し先に届くようにすると、すぐ近くのスピーカーが鳴っていても、音はステージから聞こえてくるように感じられる。遅延の量は、メインとディレイスピーカーの距離をメジャーやレーザー距離計で測って計算し、最後は測定マイクや自分の耳で確かめて調整する。DCX2496は、出力ごとに最大で約582ミリ秒(距離にして約200m)まで遅らせられるとされる。ディレイスピーカーは、後ろの席の聞こえにくさを補うためのものなので、メインより音量を控えめにし、低音もあまり出さないようにする(低音を出しすぎると、会場全体がもやもやしやすい)。OUTPUT 1・2(メイン)とOUTPUT 3・4(ディレイ)が別々の出力になっているので、遅延・音量・EQをそれぞれ別に設定できる。これが、ミキサーからスピーカーへ直接つながず、間にプロセッサーをはさむ理由だ。",
      },
    },
    {
      id: "tube_mic_psu_u67",
      order: 129,
      title: "真空管マイクを専用の電源ユニット経由でつなぐ(Neumann U 67 + NU 67 V + Avalon VT-737sp)",
      category: "配線問題",
      hook: "真空管マイクは、ふつうのコンデンサーマイクのようにXLRケーブル1本でプリアンプにつなぐことはできない。真空管を動かす電気を送るために、専用の電源ユニットと、たくさんのピンを持つ専用ケーブルが必要になる。マイクから電源ユニット、電源ユニットからプリアンプ、そしてオーディオインターフェースまでを配線しよう。",
      patch: {
        scenario:
          "あなたはボーカル録音で、真空管マイク「Neumann U 67」を使う。U 67は、付属の7ピンケーブル「UC 5」で専用の電源ユニット「NU 67 V」につなぎ、NU 67 VのAUDIO OUT(XLR)から、マイクプリアンプとコンプが一体になったチャンネルストリップ「Avalon VT-737sp」のMIC INPUT(XLR)へ。VT-737spのOUTPUT(XLR)からは、オーディオインターフェース「Universal Audio Apollo x8p」のINPUT 1(コンボ端子のTRS側・ラインとして受ける)へ、XLR(メス)-TRSフォーンのケーブル(この問題ではTRSフォーンとして扱う)でつなぐ。NU 67 Vの電源は、電源タップから電源ケーブルでとる(VT-737spとApolloの電源はこの問題では省略する)。",
        equipment: [
          { id: "mic", label: "Neumann U 67(真空管マイク)", icon: "U 67", ports: [{ id: "out", label: "マイク端子 (7ピン)", type: "tube7pin", dir: "out" }] },
          {
            id: "psu",
            label: "Neumann NU 67 V(専用電源ユニット)",
            icon: "NU 67 V",
            ports: [
              { id: "micIn", label: "MIC (7ピン)", type: "tube7pin", dir: "in" },
              { id: "out", label: "AUDIO OUT (XLR)", type: "xlr", dir: "out" },
              { id: "ac", label: "AC IN (電源)", type: "power", dir: "in" },
            ],
          },
          {
            id: "avalon",
            label: "Avalon VT-737sp(チャンネルストリップ)",
            icon: "VT-737",
            ports: [
              { id: "micIn", label: "MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "lineIn", label: "LINE INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "apollo",
            label: "Universal Audio Apollo x8p(オーディオインターフェース)",
            icon: "x8p",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ・TRS側)", type: "trs", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ・TRS側)", type: "trs", dir: "in" },
            ],
          },
          { id: "tap", label: "電源タップ", icon: "AC", ports: [{ id: "out", label: "コンセント", type: "power", dir: "out" }] },
        ],
        cablePalette: ["tube7pin", "xlr", "trs", "ts", "power"],
        correctConnections: [
          { from: "mic.out", to: "psu.micIn", cable: "tube7pin" },
          { from: "psu.out", to: "avalon.micIn", cable: "xlr" },
          { from: "avalon.out", to: "apollo.in1", cable: "trs" },
          { from: "tap.out", to: "psu.ac", cable: "power" },
        ],
        explain:
          "ふつうのコンデンサーマイクは、プリアンプからXLRケーブルを通って届く48Vのファンタム電源で動く。しかし真空管マイクは、真空管を温めるための電気や、高い電圧が必要で、ファンタム電源ではまかなえない。そこで、専用の電源ユニットから、何本もの線をまとめた多ピンのケーブルで電気を送り、同じケーブルでマイクの音を電源ユニットまで戻してくる。電源ユニットのAUDIO OUTは、ふつうのマイクと同じXLRの出力になっているので、ここから先はふつうのマイクと同じようにプリアンプにつなげばよい。間違えやすいのは、マイクをいきなりプリアンプにつなごうとすること。U 67の端子は7ピンなので、そもそもXLRケーブルは挿さらない。もう一つの注意は、プリアンプの48V。電源ユニットからマイクに電気が送られているので、VT-737spのファンタム電源は必要なく、オフにしておくのが一般的な習慣だ。また、真空管は電源を入れてすぐには音が安定しないので、録音の少し前(数分〜十数分ほど)に電源を入れて温めておこう。電源を入れる前にマイクのケーブルをつなぎ、外すときは先に電源を切るのも、機材を守るための基本の順番。VT-737spは、マイクプリアンプ・コンプ・EQ(=音質の調整)が1台になっていて、録る段階で音を整えられる。VT-737spから出てくるのはライン(=マイクより大きな信号)なので、ApolloではマイクのXLR側ではなく、ライン用のTRS側で受ける。XLR側に挿すと、Apolloのマイクプリアンプでもう一度増幅されてしまい、音が大きすぎたり、ノイズが増えたりする原因になる。",
      },
    },
    {
      id: "studio_subwoofer_hs8s",
      order: 130,
      title: "モニタースピーカーにサブウーファーを足す(Yamaha HS8S + HS5 + Scarlett 2i2)",
      category: "配線問題",
      hook: "小さなモニタースピーカーでは、キックやベースのいちばん低い音が聞こえず、ミックスの低音が『出すぎ』か『足りない』か判断できない。そこでサブウーファーを足すのだが、ただ部屋に置いて同じ音を鳴らすだけでは、低音が二重に重なってボワボワしてしまう。オーディオインターフェース→サブウーファー→左右のモニターの順に通す配線を組もう。",
      patch: {
        scenario:
          "あなたの宅録デスクには、オーディオインターフェース「Focusrite Scarlett 2i2」と、左右1台ずつのパワードモニター「Yamaha HS5」がある。ここに、スタジオ用のパワードサブウーファー「Yamaha HS8S」を足す。Scarlett 2i2のLINE OUTPUT L/R(TRS)から、HS8SのINPUT L/R(TRS側)へTRSケーブルでつなぐ。HS8SのOUTPUT L/R(XLR)からは、左右のHS5のINPUT(XLR)へXLRケーブルでつなぐ。HS8SのINPUTはXLRとTRSの両方の端子があるが、同じチャンネルで同時には使えないので、この問題ではTRS側だけを使う。",
        equipment: [
          {
            id: "interface",
            label: "Focusrite Scarlett 2i2(オーディオインターフェース)",
            icon: "2i2",
            ports: [
              { id: "outL", label: "LINE OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "LINE OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "sub",
            label: "Yamaha HS8S(サブウーファー)",
            icon: "HS8S",
            ports: [
              { id: "inL", label: "INPUT L (TRS)", type: "trs", dir: "in" },
              { id: "inR", label: "INPUT R (TRS)", type: "trs", dir: "in" },
              { id: "outL", label: "OUTPUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "OUTPUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha HS5(L)", icon: "HS5 L", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha HS5(R)", icon: "HS5 R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["trs", "xlr", "ts", "rca", "speaker"],
        correctConnections: [
          { from: "interface.outL", to: "sub.inL", cable: "trs" },
          { from: "interface.outR", to: "sub.inR", cable: "trs" },
          { from: "sub.outL", to: "spkL.in", cable: "xlr" },
          { from: "sub.outR", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "ポイントは、サブウーファーを左右のモニターの『横に並べる』のではなく、インターフェースとモニターの『間に挟む』こと。HS8Sは、INPUT L/Rに入ってきた音を中で1つにまとめて、低い音だけを自分のスピーカーで鳴らす。同時に、入ってきた左右の音をそのままOUTPUT L/Rから送り出すので、ここから左右のHS5へつなぐ。こうすると、HS8Sの背面にあるつまみで、①サブウーファーがどの高さの音まで鳴らすか(HIGH CUT)と、②HS5へ送る音から低い音を削るかどうか(LOW CUT)を、80Hz〜120Hzの範囲で決められる。HS5が鳴らせる低音はおおよそ50Hzあたりまでなので、LOW CUTを使わないと、サブウーファーとHS5の両方が同じ低音を鳴らして、その帯域だけ膨らんでしまう。LOW CUTをオンにしてHS5の負担を減らし、HIGH CUTを同じくらいの周波数に合わせて、低音を『受け渡す』ように設定するのが基本の考え方(どの値がよいかは部屋によって変わるので、聴き慣れた曲で確かめよう)。HS8SにはPHASE(=位相)の切り替えスイッチもあり、置く場所によってはこれを切り替えたほうが低音がしっかり出ることがある。よくある間違いは、インターフェースのヘッドホン端子や、RCAの民生用端子からつなごうとすること。業務用のTRS/XLRのバランス接続(=ノイズに強い接続)でつなげば、ケーブルが長くなってもノイズを拾いにくい。また、スピーカーケーブルはパッシブスピーカー(=アンプを内蔵していないスピーカー)用なので、パワードのHS8SとHS5の間では使わない。サブウーファーは床に置くことが多く、部屋の角に近いほど低音が強く出やすい。左右のHS5の真ん中あたりの、少し前か後ろから始めて、置き場所を少しずつ動かして確かめよう。",
      },
    },
    {
      id: "partyline_intercom_clearcom",
      order: 131,
      title: "舞台スタッフ用のインカムを配線する(Clear-Com MS-702 + RS-701)",
      category: "配線問題",
      hook: "コンサートや演劇の本番中、音響・照明・舞台袖のスタッフは、離れた場所にいながらヘッドセットで声をかけ合って、きっかけ(=次の操作に入るタイミング)をそろえている。この『インカム』は、実はふつうのマイクケーブル1本で何人もつなげる仕組みになっている。メインステーションからベルトパック、そしてヘッドセットまでを配線しよう。",
      patch: {
        scenario:
          "あなたはホールコンサートの音響チーフで、客席後方の音響卓の横にインカムのメインステーション「Clear-Com MS-702」(2チャンネル)を置く。チャンネルAは『舞台進行』用で、舞台監督(上手袖)と、下手袖の舞台スタッフがつながる。チャンネルBは『照明』用で、照明オペレーターがつながる。MS-702の背面には、チャンネルごとにINTERCOM(XLR 3ピン・オス)が3つずつある。各スタッフは1チャンネル用のベルトパック「Clear-Com RS-701」を腰につけ、片耳のヘッドセット「Clear-Com CC-300」をつなぐ。RS-701には、ラインの入口(XLR 3ピン・メス)と、次のベルトパックへ送るための送り出し(XLR 3ピン・オス)がある。舞台監督のベルトパックから下手袖のベルトパックへは、送り出し端子から数珠つなぎ(=デイジーチェーン)にする。インカムのラインはふつうのマイク用XLRケーブルでつなぐ。CC-300のケーブルの先はXLR 4ピンだが、この問題ではXLRケーブルとして扱う。MS-702の残りのINTERCOM端子は使わない。",
        equipment: [
          {
            id: "ms",
            label: "Clear-Com MS-702(メインステーション)",
            icon: "MS-702",
            ports: [
              { id: "a1", label: "CH A INTERCOM 1 (XLR-3M)", type: "xlr", dir: "out" },
              { id: "a2", label: "CH A INTERCOM 2 (XLR-3M)", type: "xlr", dir: "out" },
              { id: "b1", label: "CH B INTERCOM 1 (XLR-3M)", type: "xlr", dir: "out" },
              { id: "b2", label: "CH B INTERCOM 2 (XLR-3M)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "bpSM",
            label: "Clear-Com RS-701(舞台監督・上手袖)",
            icon: "RS-701 SM",
            ports: [
              { id: "in", label: "INTERCOM IN (XLR-3F)", type: "xlr", dir: "in" },
              { id: "thru", label: "INTERCOM 送り出し (XLR-3M)", type: "xlr", dir: "out" },
              { id: "hs", label: "HEADSET (XLR-4M)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "bpSL",
            label: "Clear-Com RS-701(下手袖スタッフ)",
            icon: "RS-701 下手",
            ports: [
              { id: "in", label: "INTERCOM IN (XLR-3F)", type: "xlr", dir: "in" },
              { id: "thru", label: "INTERCOM 送り出し (XLR-3M)", type: "xlr", dir: "out" },
              { id: "hs", label: "HEADSET (XLR-4M)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "bpLX",
            label: "Clear-Com RS-701(照明オペレーター)",
            icon: "RS-701 照明",
            ports: [
              { id: "in", label: "INTERCOM IN (XLR-3F)", type: "xlr", dir: "in" },
              { id: "thru", label: "INTERCOM 送り出し (XLR-3M)", type: "xlr", dir: "out" },
              { id: "hs", label: "HEADSET (XLR-4M)", type: "xlr", dir: "out" },
            ],
          },
          { id: "hsSM", label: "Clear-Com CC-300(舞台監督のヘッドセット)", icon: "CC-300", ports: [{ id: "in", label: "ケーブル (XLR-4F)", type: "xlr", dir: "in" }] },
          { id: "hsSL", label: "Clear-Com CC-300(下手袖のヘッドセット)", icon: "CC-300", ports: [{ id: "in", label: "ケーブル (XLR-4F)", type: "xlr", dir: "in" }] },
          { id: "hsLX", label: "Clear-Com CC-300(照明のヘッドセット)", icon: "CC-300", ports: [{ id: "in", label: "ケーブル (XLR-4F)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ethernet", "speaker", "power"],
        correctConnections: [
          { from: "ms.a1", to: "bpSM.in", cable: "xlr" },
          { from: "bpSM.thru", to: "bpSL.in", cable: "xlr" },
          { from: "ms.b1", to: "bpLX.in", cable: "xlr" },
          { from: "bpSM.hs", to: "hsSM.in", cable: "xlr" },
          { from: "bpSL.hs", to: "hsSL.in", cable: "xlr" },
          { from: "bpLX.hs", to: "hsLX.in", cable: "xlr" },
        ],
        explain:
          "このようなインカムは『パーティーライン』と呼ばれ、同じチャンネルにつながった人全員が、電話の会議通話のように同時に話したり聞いたりできる。1本のXLRケーブルの中には3本の線があり、Clear-Comの方式では、1番ピンが共通のアース、2番ピンがベルトパックを動かすための直流の電気(約28〜30V)、3番ピンが声の信号を運ぶ。だから、ベルトパックには電池も電源ケーブルもいらず、メインステーションから届く電気で動く。舞台監督と下手袖のスタッフは同じチャンネルAなので、メインステーションから1本ずつ引かなくても、ベルトパックの送り出し端子から次のベルトパックへ数珠つなぎにすれば同じラインに入れる。一方、照明はチャンネルBにつながっているので、照明への指示(『照明さん、スタンバイ』など)はチャンネルBで話し、舞台進行の会話とは混ざらない。MS-702は2つのチャンネルをつなげて(LINK)全員で話すこともできる。注意したいのは、インカムのラインには直流の電気が流れていること。見た目は同じXLRなので、ミキサーのマイク入力に挿したり、逆にマイクの代わりにつないだりしないよう、インカム用のケーブルにはテープで印をつけておく現場も多い。また、ベルトパックを何台もつなぐほど電気を多く使うので、メインステーションが何台まで動かせるかを、仕様書で確かめておこう。ヘッドセットは、ベルトパック側の4ピンの端子につなぐ(4本の線で、マイクの行きとイヤホンの帰りを別々に運ぶ)。ケーブルを長く引き回すときは、舞台上で人がつまずかないよう、床に養生テープで固定するのも大事な仕事だ。",
      },
    },
    {
      id: "noise_gate_loop_ns2",
      order: 132,
      title: "ノイズゲートのSEND/RETURNで、歪みのノイズだけを消す(Boss NS-2 + DS-1 + DD-8)",
      category: "配線問題",
      hook: "歪みのエフェクターを強くかけると、弾いていないときに『サーッ』『ジー』というノイズが目立つ。ノイズゲート(=音が小さいときだけ音を止める機械)を足せば消せるが、ただ並べてつなぐだけだと、弾いた音の伸び(サステイン)まで途中でブツッと切れてしまうことがある。ノイズゲートのSEND/RETURN端子を使って、歪みを『ループの中』に入れる配線を組もう。",
      patch: {
        scenario:
          "あなたはギタリストで、ディストーション「Boss DS-1」の後ろにディレイ「Boss DD-8」を置いて、ギターアンプ「Fender Blues Junior IV」で鳴らしている。DS-1のノイズを抑えるため、ノイズサプレッサー「Boss NS-2」を足す。ギター「Fender Stratocaster」のOUTPUTからNS-2のINPUTへつなぎ、NS-2のSENDからDS-1のINPUTへ、DS-1のOUTPUTからNS-2のRETURNへ戻す。NS-2のOUTPUTからDD-8のINPUT A(MONO)へ、DD-8のOUTPUT A(MONO)からアンプのINPUTへつなぐ。ケーブルはすべてギター用のシールドケーブル(TSフォーン)を使う。DD-8のINPUT B・OUTPUT Bと、各エフェクターの電源はこの問題では省略する。",
        equipment: [
          { id: "gtr", label: "Fender Stratocaster(エレキギター)", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "ns2",
            label: "Boss NS-2(ノイズサプレッサー)",
            icon: "NS-2",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "send", label: "SEND", type: "ts", dir: "out" },
              { id: "ret", label: "RETURN", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          {
            id: "ds1",
            label: "Boss DS-1(ディストーション)",
            icon: "DS-1",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          {
            id: "dd8",
            label: "Boss DD-8(ディレイ)",
            icon: "DD-8",
            ports: [
              { id: "inA", label: "INPUT A (MONO)", type: "ts", dir: "in" },
              { id: "inB", label: "INPUT B", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A (MONO)", type: "ts", dir: "out" },
              { id: "outB", label: "OUTPUT B", type: "ts", dir: "out" },
            ],
          },
          { id: "amp", label: "Fender Blues Junior IV(ギターアンプ)", icon: "BluesJr", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker"],
        correctConnections: [
          { from: "gtr.out", to: "ns2.in", cable: "ts" },
          { from: "ns2.send", to: "ds1.in", cable: "ts" },
          { from: "ds1.out", to: "ns2.ret", cable: "ts" },
          { from: "ns2.out", to: "dd8.inA", cable: "ts" },
          { from: "dd8.outA", to: "amp.in", cable: "ts" },
        ],
        explain:
          "ノイズゲートは『音が小さくなったら、音を止める』という仕組みなので、何の音の大きさを見て判断するかがとても大事になる。DS-1の後ろにNS-2をふつうに並べると、NS-2は歪んでノイズの混ざった音を見て判断することになり、ノイズを消そうと効きを強くすると、弾いた音が小さくなっていく途中で音まで止められて、サステインが不自然に切れてしまう。SEND/RETURNを使うと、NS-2はINPUTに入ってきた『ギターそのままのきれいな音』を見て判断しながら、実際に音を止めるのはRETURNから戻ってきた『歪んだ音』のほうになる、とBossは説明している。弦が鳴っている間はギターの音を正しく感じ取れるので、ノイズはしっかり消しつつ、音の伸びは残しやすい。間違えやすいのはSENDとRETURNの向き。SENDは『NS-2から外へ送り出す』端子なのでDS-1のINPUTへ、RETURNは『NS-2へ戻ってくる』端子なのでDS-1のOUTPUTから受ける。逆につなぐと音が出ない。ディレイをループの中に入れないのもポイント。ディレイの繰り返し音は、ギターを弾き終えた後も鳴り続けるのが持ち味なのに、ループに入れるとギターの音が止まった瞬間に、繰り返しの音まで止められてしまう。だからディレイやリバーブは、NS-2のOUTPUTより後ろに置く(NS-2の取扱説明書でも、ディレイやリバーブはループに入れず、NS-2とアンプの間につなぐよう案内されている)。歪みのエフェクターを2台以上使うときは、それらをまとめてSENDとRETURNの間に並べればよい。ノイズゲートの効き具合(THRESHOLD)は、強くしすぎると小さく弾いた音まで消えてしまうので、弾かないときのノイズがちょうど消えるくらいから少しずつ上げていこう。",
      },
    },
    {
      id: "glyn_johns_drums_id44",
      order: 133,
      title: "グリン・ジョンズ方式で、4本のマイクだけでドラムを録る(Audio-Technica AT4040 ×2 + Shure SM57 + AKG D112 MKII + Audient iD44 MKII)",
      category: "配線問題",
      hook: "ドラムを録るには、太鼓1つずつにマイクを立てて10本以上使うやり方もあるが、マイクプリアンプが4つしかないオーディオインターフェースでも、迫力のあるドラムは録れる。レッド・ツェッペリンやザ・フーなどの録音で知られるエンジニアの名前がついた『グリン・ジョンズ方式』で、4本のマイクを配線しよう。",
      patch: {
        scenario:
          "あなたはリハーサルスタジオでバンドのデモを録る。オーディオインターフェースは、マイクプリアンプを4つ持つ「Audient iD44 MKII」。マイクは、ドラムセットの上に立てる1本目のオーバーヘッド(スネアの真上あたり)と、フロアタムの横から、スネアの方向へ向けて低めに立てる2本目に、コンデンサーマイク「Audio-Technica AT4040」を1本ずつ使う。スネアにはダイナミックマイク「Shure SM57」、バスドラムにはバスドラム用のダイナミックマイク「AKG D112 MKII」を使う。iD44 MKIIのMIC/LINE INPUT 1にバスドラム、2にスネア、3にスネア上のオーバーヘッド、4にフロアタム横のマイクをXLRケーブルでつなぐ。iD44 MKIIのUSB-Cは、MacBook ProのUSB-Cへつなぐ。",
        equipment: [
          { id: "kick", label: "AKG D112 MKII(バスドラム)", icon: "D112", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "snare", label: "Shure SM57(スネア)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ohTop", label: "Audio-Technica AT4040(スネア上のオーバーヘッド)", icon: "AT4040 上", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ohSide", label: "Audio-Technica AT4040(フロアタム横)", icon: "AT4040 横", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "iface",
            label: "Audient iD44 MKII(オーディオインターフェース)",
            icon: "iD44",
            ports: [
              { id: "in1", label: "MIC/LINE INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC/LINE INPUT 2 (XLR)", type: "xlr", dir: "in" },
              { id: "in3", label: "MIC/LINE INPUT 3 (XLR)", type: "xlr", dir: "in" },
              { id: "in4", label: "MIC/LINE INPUT 4 (XLR)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Pro", icon: "MacBk", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "optical"],
        correctConnections: [
          { from: "kick.out", to: "iface.in1", cable: "xlr" },
          { from: "snare.out", to: "iface.in2", cable: "xlr" },
          { from: "ohTop.out", to: "iface.in3", cable: "xlr" },
          { from: "ohSide.out", to: "iface.in4", cable: "xlr" },
          { from: "iface.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "グリン・ジョンズ方式の主役は、2本のオーバーヘッド。1本はドラムセットの上から全体を、もう1本はフロアタムの外側からスネアの方向へ向けて、セットを横から捉える。この2本だけで、シンバルからタムまでドラムセット全体の音と、左右の広がりが録れる。そこに、輪郭をはっきりさせるためのスネアとバスドラムのマイクを足したのが、4本の形だ。この方式では、2本のオーバーヘッドの『スネアからの距離』をそろえるのがよく言われるコツ。スネアの音が2本のマイクに届く時間がずれると、2つの音が打ち消し合って、スネアが細く、遠い音になってしまう(位相のずれ)。マイクケーブルの端をスネアの中心に当てて、それぞれのマイクまでの長さを測ってそろえるやり方がよく紹介されている。コンデンサーマイクのAT4040は、48Vのファンタム電源で動くので、iD44 MKIIの入力3と4だけ48Vをオンにする(iD44 MKIIは入力ごとにオン・オフできる)。ダイナミックマイクのSM57とD112 MKIIには電源は要らない。ミックスでは、2本のオーバーヘッドを左右に振って広がりを作り、スネアとバスドラムは真ん中に置くのが基本。2本のオーバーヘッドは完全に左右いっぱいに振らず、少し内側に寄せたほうがまとまりよく聞こえる、とも言われる。マイクの数が少ないぶん、部屋の響きや、ドラマー自身の叩くバランスがそのまま録音に出る。録る前にドラマーに叩いてもらい、ヘッドホンで聴きながらマイクの位置を少しずつ動かして決めよう。",
      },
    },
    {
      id: "binaural_dummy_head_ku100",
      order: 134,
      title: "ダミーヘッドマイクでバイノーラル録音をする(Neumann KU 100 + RME Babyface Pro FS)",
      category: "配線問題",
      hook: "ヘッドホンで聴くと、すぐ耳元でささやかれたり、後ろを人が歩いていったりするように聞こえる『バイノーラル録音』。ASMRや音声ドラマ、ライブの臨場感を伝える録音で使われる。人の頭の形をしたマイクは、左右の耳に1つずつマイクが入っているのに、出口の端子は1つしかない。左右2本の信号に分けて、オーディオインターフェースへ配線しよう。",
      patch: {
        scenario:
          "あなたは音声ドラマの収録で、人の頭の形をしたダミーヘッドマイク「Neumann KU 100」を使う。KU 100の下側には、左右2チャンネルをまとめて出す5ピンのXLR出力(XLR 5ピン・オス)がある。ここから5ピンのXLR延長ケーブルで、Neumannの分岐ケーブル「AC 20」(XLR 5ピン・メス1つを、XLR 3ピン・オス2つに分けるY字ケーブル)へつなぐ。AC 20のL側をオーディオインターフェース「RME Babyface Pro FS」のMIC 1(XLR)へ、R側をMIC 2(XLR)へつなぐ。AC 20の先はそのまま挿さるが、この問題では、AC 20とBabyface Pro FSの間もXLRケーブルでつなぐものとする。5ピンの延長ケーブルも、この問題ではXLRケーブルとして扱う。Babyface Pro FSのUSBはMacBook Airへ、ヘッドホン「Sony MDR-CD900ST」はBabyface Pro FSのPHONES(φ6.3 TRS)へつなぐ。",
        equipment: [
          { id: "head", label: "Neumann KU 100(ダミーヘッドマイク)", icon: "KU 100", ports: [{ id: "out", label: "OUTPUT (XLR 5ピン)", type: "xlr", dir: "out" }] },
          {
            id: "ac20",
            label: "Neumann AC 20(5ピン→3ピン×2の分岐ケーブル)",
            icon: "AC 20",
            ports: [
              { id: "in", label: "XLR 5ピン・メス", type: "xlr", dir: "in" },
              { id: "outL", label: "L (XLR 3ピン・オス)", type: "xlr", dir: "out" },
              { id: "outR", label: "R (XLR 3ピン・オス)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "bf",
            label: "RME Babyface Pro FS(オーディオインターフェース)",
            icon: "Babyface",
            ports: [
              { id: "mic1", label: "MIC 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC 2 (XLR)", type: "xlr", dir: "in" },
              { id: "phones", label: "PHONES (φ6.3 TRS)", type: "trs", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Sony MDR-CD900ST(ヘッドホン)", icon: "900ST", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "rca"],
        correctConnections: [
          { from: "head.out", to: "ac20.in", cable: "xlr" },
          { from: "ac20.outL", to: "bf.mic1", cable: "xlr" },
          { from: "ac20.outR", to: "bf.mic2", cable: "xlr" },
          { from: "bf.usb", to: "mac.usb", cable: "usb" },
          { from: "bf.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "人は、左右の耳に届く音の『わずかな時間の差』と『大きさの差』、そして頭や耳たぶの形によって音色がどう変わるかを手がかりに、音がどこから来たかを感じ取っている。ダミーヘッドは、人の頭と耳の形を再現し、耳の穴の位置にマイクを入れることで、この手がかりごと録音する。だからヘッドホンで聴くと、その場で自分の耳で聴いているような立体感が生まれる。逆に、スピーカーで聴くと左右の音が両方の耳に混ざってしまい、立体感はかなり薄れる。録音しながら確かめるときも、必ずヘッドホンで聴こう。KU 100の出力は、左右2チャンネルを1つの5ピンXLRにまとめたものなので、ふつうのマイク入力にそのままは挿さらない。AC 20のような分岐ケーブルで、左と右の2本の3ピンXLRに分けてから、インターフェースの2つのマイク入力に入れる。左右を逆につなぐと、音の左右がまるごと入れ替わってしまうので、Lは入力1、Rは入力2とそろえておくと、録音後も迷わない。KU 100は48Vのファンタム電源でも動き、その場合は左右両方のチャンネルに48Vを送る必要があるとされる。Babyface Pro FSは入力ごとに48Vをオン・オフできるので、MIC 1とMIC 2の両方をオンにする(KU 100は電池や付属の電源でも動かせる)。左右のマイクプリアンプのゲイン(=増幅の量)は、必ず同じ値にそろえる。左右で音量がずれると、音の位置が片方に寄って聞こえてしまうからだ。Babyface Pro FSのようにゲインを数字で設定できる機材なら、そろえやすい。耳元でのささやき声は、とても大きな音になることもあるので、ゲインは余裕をもって控えめに設定しておこう。",
      },
    },
    {
      id: "voice_transformer_stream_vt4",
      order: 135,
      title: "ボイストランスフォーマーで声を変えて配信する(Roland VT-4 + Audio-Technica AT2020)",
      category: "配線問題",
      hook: "配信やバーチャルキャラクターの活動で、声の高さや雰囲気をリアルタイムに変えたいことがある。パソコンのソフトでもできるが、専用の機材を使うと、パソコンの負担を増やさずに、つまみ1つで声を変えられる。コンデンサーマイクの声をボイストランスフォーマーで変えて、そのままパソコンの配信ソフトへ送る配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅からライブ配信をする。マイクはコンデンサーマイク「Audio-Technica AT2020」(XLR出力)。声を変える機材として、ローランドのボイストランスフォーマー「Roland VT-4」を使う。AT2020のXLR出力から、VT-4背面のMIC IN(XLR/TRSのコンボ端子)へXLRケーブルでつなぐ。VT-4のUSB(Type-B)からWindowsパソコンのUSBへつなぎ、VT-4をオーディオインターフェースとして使って、配信ソフトに声を送る。自分の声を確かめるヘッドホン「Audio-Technica ATH-M50x」は、VT-4のPHONES(ステレオミニ)へつなぐ(この問題ではTRSケーブルとして扱う)。VT-4の前面のMIC IN(ステレオミニ)とLINE OUTは、この問題では使わない。",
        equipment: [
          { id: "mic", label: "Audio-Technica AT2020(コンデンサーマイク)", icon: "AT2020", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "vt4",
            label: "Roland VT-4(ボイストランスフォーマー)",
            icon: "VT-4",
            ports: [
              { id: "micRear", label: "MIC IN 背面 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "micFront", label: "MIC IN 前面 (ステレオミニ)", type: "trs", dir: "in" },
              { id: "lineL", label: "LINE OUT L/MONO", type: "ts", dir: "out" },
              { id: "lineR", label: "LINE OUT R", type: "ts", dir: "out" },
              { id: "phones", label: "PHONES (ステレオミニ)", type: "trs", dir: "out" },
              { id: "usb", label: "USB (Type-B)", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "Windowsパソコン(配信ソフト)", icon: "PC", ports: [{ id: "usb", label: "USB", type: "usb", dir: "in" }] },
          { id: "hp", label: "Audio-Technica ATH-M50x(ヘッドホン)", icon: "M50x", ports: [{ id: "in", label: "プラグ (ステレオミニ)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "rca"],
        correctConnections: [
          { from: "mic.out", to: "vt4.micRear", cable: "xlr" },
          { from: "vt4.usb", to: "pc.usb", cable: "usb" },
          { from: "vt4.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "VT-4には、声の高さ(ピッチ)を上げ下げするつまみと、声の太さや性別っぽさを左右する『フォルマント』のつまみが別々にある。ピッチだけを上げると、早回しのような声になりやすいが、フォルマントも一緒に動かすと、自然に『別の人の声』らしく聞こえる。ロボット声やハーモニーをつける効果も、ボタンで切り替えられる。配線のポイントは、マイクを背面のMIC INにつなぐこと。背面はXLRとTRSのどちらも挿せるコンボ端子で、ファンタム電源(48V)を送れるので、電気で動くコンデンサーマイクのAT2020も使える。前面のステレオミニのMIC INは、プラグインパワー(=小さなピンマイクなどを動かす、弱い電気)用の入り口で、XLRのコンデンサーマイクはつなげない。VT-4はUSBでパソコンにつなぐと、オーディオインターフェースとしても働く(USBから電気をもらって動くこともできる)。だから、別のオーディオインターフェースを用意しなくても、変えた声をそのまま配信ソフトの『マイク』として選べる。ヘッドホンで聴くときは、VT-4のPHONESにつなぐと、パソコンの処理を通らない分、遅れのない声で確かめられる。よくある失敗は、ファンタム電源をオンにし忘れて『マイクの音が入らない』と悩むこと。また、ダイナミックマイクに替えるときは、ファンタム電源をオフに戻しておこう。声を変える配信では、地声がそのまま入らないように、マイクの近くにほかの音の出口(パソコンのスピーカーなど)を置かず、ヘッドホンで聴くのが基本だ。",
      },
    },
    {
      id: "helix_powercab_l6link",
      order: 136,
      title: "マルチエフェクターと専用スピーカーを、デジタルの1本でつなぐ(Line 6 Helix Floor + Powercab 112 Plus / L6 LINK)",
      category: "配線問題",
      hook: "アンプの音をパソコンのように作り出すマルチエフェクターは、そのままPAにも送れるが、ステージで自分が聴くためのスピーカーも欲しい。Helixと専用スピーカーPowercab Plusなら、見た目はマイクケーブルそっくりの『L6 LINK』1本で、デジタルのまま音を送れる。足元のスピーカーと、客席へ届けるPAへの送り出しを、同時に配線しよう。",
      patch: {
        scenario:
          "あなたはライブハウスでギターを弾く。ギター「Fender Stratocaster」を、マルチエフェクター「Line 6 Helix Floor」背面のGUITAR INへシールド(TSケーブル)でつなぐ。ステージで自分が聴くスピーカーには、Line 6のギター用パワードスピーカー「Powercab 112 Plus」を使う。HelixのL6 LINK端子から、Powercab 112 PlusのL6 LINK IN端子へ、AES/EBU用のデジタルケーブル(XLRの形をした110Ωのケーブル)でつなぐ。客席のPAへは、HelixのXLR OUT L/MONOから、ステージ上のマルチケーブルの差し込み口(ステージボックスのCH 7)へ、XLRケーブルでモノラルで送る。Helixの1/4\" OUTとPowercab 112 Plusのアナログ入力は、この問題では使わない。",
        equipment: [
          { id: "gtr", label: "Fender Stratocaster(エレキギター)", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "helix",
            label: "Line 6 Helix Floor(マルチエフェクター)",
            icon: "Helix",
            ports: [
              { id: "gtrIn", label: "GUITAR IN (TS)", type: "ts", dir: "in" },
              { id: "link", label: "L6 LINK (AES/EBU OUT)", type: "aes", dir: "out" },
              { id: "xlrL", label: "XLR OUT L/MONO", type: "xlr", dir: "out" },
              { id: "xlrR", label: "XLR OUT R", type: "xlr", dir: "out" },
              { id: "qL", label: "1/4\" OUT L/MONO", type: "ts", dir: "out" },
            ],
          },
          {
            id: "pcab",
            label: "Line 6 Powercab 112 Plus(ギター用パワードスピーカー)",
            icon: "Powercab",
            ports: [
              { id: "linkIn", label: "L6 LINK IN (AES/EBU)", type: "aes", dir: "in" },
              { id: "anaIn", label: "アナログ INPUT", type: "ts", dir: "in" },
            ],
          },
          { id: "stage", label: "ステージボックス(客席のPAへ)", icon: "Stage", ports: [{ id: "ch7", label: "CH 7 (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "aes", "ts", "trs", "speaker"],
        correctConnections: [
          { from: "gtr.out", to: "helix.gtrIn", cable: "ts" },
          { from: "helix.link", to: "pcab.linkIn", cable: "aes" },
          { from: "helix.xlrL", to: "stage.ch7", cable: "xlr" },
        ],
        explain:
          "L6 LINKは、AES/EBU(=プロ用の、2チャンネルのデジタル音声を1本のケーブルで送る方式)を使ったLine 6独自のつなぎ方。端子の形はXLRなので、マイクケーブルでも挿さってしまうが、デジタル信号を安定して送るには、AES/EBU用の110Ωのケーブルを使うのが基本とされる。マイクケーブルを使うと、音が途切れたり、まったく出なかったりすることがある。デジタルのまま送るので、アナログで送るときのような雑音が乗りにくく、左右2チャンネル分の音を1本で送れる。さらにL6 LINKでは、Helixのプリセットを切り替えたときに、Powercab Plus側の設定(スピーカーの鳴り方のモードなど)も一緒に切り替えられるとされる。Powercab Plusには、ギターアンプのスピーカーらしい鳴り方を再現するモードと、音に色をつけずにそのまま鳴らす『フラット』(FRFR=どの音域も同じように鳴らす、という意味)のモードがある。Helixの中でキャビネット(スピーカーの箱)の音まで作っているなら、Powercab Plusはフラットにするのが一般的だ。逆に、Helix側でキャビネットの音を外して、Powercab Plusのスピーカーの鳴り方を使うやり方もあるが、その場合はPAへ送るXLR OUTの音にもキャビネットの音が入らなくなるので、ルーティング(=音の通り道)を分けるなどの工夫が必要になる。PAへの送り出しは、HelixのXLR OUTからそのままステージボックスへつなげばよく、DIボックス(=楽器の信号をPA向けに変換する箱)は要らない。Helixの設定でXLR OUTの出力レベルを『Mic』にしておくと、ステージボックスのマイク入力と合わせやすい。ライブハウスのPAはモノラルで鳴らすことも多いので、L/MONOだけをつなぐと、左右の音がまとめて送られるとされる。ステレオで送るかどうかは、事前にPAスタッフと打ち合わせておこう。",
      },
    },
    {
      id: "silent_piano_sh3_night_recording",
      order: 137,
      title: "夜中でも、消音ピアノの音をそのまま録音する(Yamaha SILENT Piano SH3 + Steinberg UR22C)",
      category: "配線問題",
      hook: "アップライトピアノを夜に弾きたい、でも生の音は近所に響く——そこで使われるのが、弦を鳴らさずに、鍵盤の動きをセンサーで読み取ってデジタルの音を出す『消音ピアノ』。その音は、マイクを立てなくても、ケーブルでそのまま録音できる。消音ユニットの出力からオーディオインターフェースへ配線しよう。",
      patch: {
        scenario:
          "あなたは自宅のヤマハのアップライトピアノで、深夜に曲のデモを録る。ピアノには消音ユニット「SILENT Piano SH3」が付いている。SH3のコントロールユニットには、ヘッドホン端子(ステレオミニ)が2つ、音楽プレーヤーなどの音を入れるAUX IN(ステレオミニ)、外の機器へ音を出すAUX OUT [L/L+R] と [R](標準フォーン)、パソコンとつなぐUSB TO HOST端子がある。AUX OUT [L/L+R] から、オーディオインターフェース「Steinberg UR22C」のINPUT 1(XLR/TRSのコンボ端子)へ、AUX OUT [R] からINPUT 2へ、それぞれTRSケーブルでつなぐ(この問題ではTRSケーブルとして扱う)。UR22CのUSB-CはMacBook ProのUSB-Cへつなぐ。弾きながら聴くヘッドホン「Sony MDR-7506」は、SH3のヘッドホン端子(ステレオミニ。この問題ではTRSとして扱う)へつなぐ。AUX INとUSB TO HOSTは、この問題では使わない。",
        equipment: [
          {
            id: "sh3",
            label: "Yamaha SILENT Piano SH3(消音ユニットのコントロールユニット)",
            icon: "SH3",
            ports: [
              { id: "auxL", label: "AUX OUT [L/L+R] (標準フォーン)", type: "trs", dir: "out" },
              { id: "auxR", label: "AUX OUT [R] (標準フォーン)", type: "trs", dir: "out" },
              { id: "auxIn", label: "AUX IN (ステレオミニ)", type: "trs", dir: "in" },
              { id: "phones", label: "PHONES 1 (ステレオミニ)", type: "trs", dir: "out" },
              { id: "usb", label: "USB TO HOST", type: "usb", dir: "out" },
            ],
          },
          {
            id: "ur",
            label: "Steinberg UR22C(オーディオインターフェース)",
            icon: "UR22C",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRSコンボ)", type: "trs", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRSコンボ)", type: "trs", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Pro", icon: "MacBk", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Sony MDR-7506(ヘッドホン)", icon: "7506", ports: [{ id: "in", label: "プラグ (ステレオミニ)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "rca"],
        correctConnections: [
          { from: "sh3.auxL", to: "ur.in1", cable: "trs" },
          { from: "sh3.auxR", to: "ur.in2", cable: "trs" },
          { from: "ur.usb", to: "mac.usb", cable: "usb" },
          { from: "sh3.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "消音ピアノは、消音モードにすると、ハンマーが弦をたたく手前で止まるようになり、弦がほとんど鳴らなくなる。そのかわりに、鍵盤やハンマーの動きをセンサーで読み取り、ヤマハのグランドピアノなどから録った音をデジタルで鳴らす。だからヘッドホンをつなげば、夜中でも本物に近いピアノの音で練習できる(鍵盤をたたく『コトコト』という打鍵の音だけは残る)。このデジタルの音は、AUX OUTから外の機器へ出せる。マイクで録るのと違って、部屋の響きやエアコンの音、外の車の音が入らないので、デモ録りにはとても便利だ。AUX OUTは2つに分かれていて、[L/L+R] と [R] の両方をつなぐとステレオ、[L/L+R] だけをつなぐと左右の音をまとめたモノラルで出る(端子の名前の『L+R』はその意味)。ピアノは低い音が左、高い音が右に広がるステレオで鳴ることが多いので、デモでも両方つないでステレオで録るのがおすすめ。UR22Cの入力は、XLRとフォーンのどちらも挿せるコンボ端子なので、フォーンのプラグをそのまま挿す。マイクではなくライン(=機器どうしの、ある程度大きなレベルの信号)の音なので、ファンタム電源(48V)はオフのままでよい。ゲインのつまみは控えめから始め、いちばん強く弾いたときに音が割れないように調整しよう。なお、SH3はUSB TO HOST端子でパソコンに直接つなぐと、オーディオインターフェースとして音を送ることもできるとされる。手持ちの機材が少ないなら、その方がケーブルは1本で済む。一方で、今回のようにオーディオインターフェースを通すと、マイクで録った歌と同じ機材の中でまとめて扱え、ヘッドホンの音量や遅れの管理もしやすい。なお、消音ピアノの音は、ふつうのピアノと同じように、鍵盤をたたく強さで音色が変わる。デモを録るときも、生ピアノと同じ感覚で強弱をつけて弾こう。",
      },
    },
    {
      id: "horn_section_dpa4099_clip",
      order: 138,
      title: "管楽器にクリップで付ける小さなマイクを、変換アダプター経由でミキサーへつなぐ(DPA 4099 ×3 + DAD4099-BC + Yamaha MG12XU)",
      category: "配線問題",
      hook: "サックスやトランペットは、演奏しながら体ごと動くので、スタンドに立てたマイクからはすぐ離れてしまう。そこで、楽器のベルにクリップで留める小さなコンデンサーマイクを使う。ただし、そのマイクの先についているのは、XLRではなく細くて小さな専用の端子。変換アダプターをはさんで、3人のホーンセクションをミキサーへ配線しよう。",
      patch: {
        scenario:
          "あなたは、アルトサックス・トランペット・トロンボーンの3人のホーンセクションが入るバンドのライブで、音響を担当する。それぞれの楽器のベルに、DPAの管楽器用クリップ「STC4099」で、楽器用の小型コンデンサーマイク「DPA 4099」を留める。4099のケーブルの先は『MicroDot』という小さな専用端子なので、DPAの変換アダプター「DAD4099-BC」(MicroDotを3ピンのXLRに変えるアダプター。ベルトクリップ付き)に挿し、アダプターは演奏者のベルトに留める。この問題では、マイクと変換アダプターを1つの機材として扱い、アダプターのXLR出力から先を配線する。サックスはミキサー「Yamaha MG12XU」のCH 1、トランペットはCH 2、トロンボーンはCH 3のマイク入力(XLR)へ、XLRケーブルでつなぐ。MG12XUのSTEREO OUT L/R(XLR)から、パワードスピーカー「Yamaha DBR10」の左右それぞれのINPUT(XLR/TRSコンボ)へXLRケーブルでつなぐ。",
        equipment: [
          { id: "sax", label: "DPA 4099 + DAD4099-BC(アルトサックス)", icon: "4099 Sax", ports: [{ id: "out", label: "XLR OUT (アダプター)", type: "xlr", dir: "out" }] },
          { id: "tp", label: "DPA 4099 + DAD4099-BC(トランペット)", icon: "4099 Tp", ports: [{ id: "out", label: "XLR OUT (アダプター)", type: "xlr", dir: "out" }] },
          { id: "tb", label: "DPA 4099 + DAD4099-BC(トロンボーン)", icon: "4099 Tb", ports: [{ id: "out", label: "XLR OUT (アダプター)", type: "xlr", dir: "out" }] },
          {
            id: "mg",
            label: "Yamaha MG12XU(アナログミキサー)",
            icon: "MG12XU",
            ports: [
              { id: "ch1", label: "CH 1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH 2 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch3", label: "CH 3 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "outL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spL", label: "Yamaha DBR10(左のパワードスピーカー)", icon: "DBR10 L", ports: [{ id: "in", label: "INPUT (XLR/TRSコンボ)", type: "xlr", dir: "in" }] },
          { id: "spR", label: "Yamaha DBR10(右のパワードスピーカー)", icon: "DBR10 R", ports: [{ id: "in", label: "INPUT (XLR/TRSコンボ)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "power"],
        correctConnections: [
          { from: "sax.out", to: "mg.ch1", cable: "xlr" },
          { from: "tp.out", to: "mg.ch2", cable: "xlr" },
          { from: "tb.out", to: "mg.ch3", cable: "xlr" },
          { from: "mg.outL", to: "spL.in", cable: "xlr" },
          { from: "mg.outR", to: "spR.in", cable: "xlr" },
        ],
        explain:
          "楽器に付けるクリップマイクのいちばんの良さは、演奏者が動いても、マイクと楽器の距離が変わらないこと。スタンドのマイクだと、楽器が少し横を向いただけで音が細くなったり、急に大きくなったりするが、ベルに留めておけばいつも同じ音量・同じ音色で拾える。ほかの楽器の音が混ざりにくいので、ステージの返しのスピーカーを大きくしてもハウリング(=スピーカーの音をマイクが拾って『キーン』と鳴る現象)が起きにくいのも利点だ。DPA 4099は、とても小さく軽くするために、ケーブルの先がMicroDotという専用の小さな端子になっている。そのままではミキサーに挿さらないので、DAD4099-BCのような変換アダプターでXLRに変える。このアダプターは、ミキサーから送られるファンタム電源(48V)をマイクに届ける役目と、80Hzより低い音を少し削る(ローカット)役目も持つとされる。管楽器では、ベルにキーを押す音や、体の動きで生まれる低い雑音が入りやすいので、このローカットが役に立つ。4099はコンデンサーマイクなので、ファンタム電源が必要。MG12XUのファンタム電源は、チャンネルごとではなく、マイク入力にまとめてオン・オフするスイッチになっている。もし同じミキサーに、ファンタム電源を送ると壊れるおそれのある古いリボンマイクなどをつなぐなら、別の入力やミキサーを使うなど注意しよう(ふつうのダイナミックマイクは、ファンタム電源が来ていても問題なく使える)。電源を入れる順番も大事で、ファンタム電源をオンにするのは、マイクをすべてつないでから、スピーカーの音量を下げた状態で行う。管楽器はとても大きな音が出るので、ゲイン(=増幅の量)は控えめから始めよう。サックスは音がベルだけでなく、キーの穴(トーンホール)全体から出るため、マイクをベルの奥に向けすぎず、少し外側から全体を狙うように向きを調整するとよいとされる。",
      },
    },
    {
      id: "field_hydrophone_geofon_mixpre6",
      order: 139,
      title: "水の中の音と、地面の振動と、空気の音を同時に録る(Aquarian H2a-XLR + LOM Geofón + Sennheiser MKH 8020 ×2 + Sound Devices MixPre-6 II)",
      category: "配線問題",
      hook: "映画の効果音や、環境音を使った音楽(サウンドスケープ)では、ふつうのマイクでは聞こえない音が素材になる。川の水の中の音、橋の欄干を伝わる振動——それぞれ専用のマイクがあり、電源が要るものと要らないものが混ざっている。屋外で、1台のフィールドレコーダーにまとめて配線しよう。",
      patch: {
        scenario:
          "あなたは、川にかかる古い鉄橋で、サウンドスケープの素材を録る。レコーダーは、4つのXLR/TRSコンボ入力を持つ「Sound Devices MixPre-6 II」。水中の音は、ハイドロフォン(=水中マイク)「Aquarian Audio H2a-XLR」を川に沈めて録り、MixPre-6 IIのINPUT 1へXLRケーブルでつなぐ。橋の欄干を伝わる振動は、物に押し当てて振動を拾うコンタクトマイク「LOM Geofón」で録り、INPUT 2へXLRケーブルでつなぐ。空気中の音は、無指向性(=全方向の音を拾う)の小型コンデンサーマイク「Sennheiser MKH 8020」を2本、間を離して立て(A-B方式)、左をINPUT 3、右をINPUT 4へXLRケーブルでつなぐ。録りながら聴くヘッドホン「Sony MDR-7506」は、MixPre-6 IIのヘッドホン端子(ステレオミニ。この問題ではTRSとして扱う)へつなぐ。3.5mmのAUX/MIC入力は、この問題では使わない。",
        equipment: [
          { id: "hydro", label: "Aquarian Audio H2a-XLR(ハイドロフォン)", icon: "H2a", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "geo", label: "LOM Geofón(コンタクトマイク)", icon: "Geofón", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "micL", label: "Sennheiser MKH 8020(左)", icon: "8020 L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "micR", label: "Sennheiser MKH 8020(右)", icon: "8020 R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mp6",
            label: "Sound Devices MixPre-6 II(フィールドレコーダー)",
            icon: "MixPre-6",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in4", label: "INPUT 4 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "aux", label: "AUX/MIC IN (3.5mm)", type: "trs", dir: "in" },
              { id: "phones", label: "ヘッドホン (ステレオミニ)", type: "trs", dir: "out" },
            ],
          },
          { id: "hp", label: "Sony MDR-7506(ヘッドホン)", icon: "7506", ports: [{ id: "in", label: "プラグ (ステレオミニ)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "rca"],
        correctConnections: [
          { from: "hydro.out", to: "mp6.in1", cable: "xlr" },
          { from: "geo.out", to: "mp6.in2", cable: "xlr" },
          { from: "micL.out", to: "mp6.in3", cable: "xlr" },
          { from: "micR.out", to: "mp6.in4", cable: "xlr" },
          { from: "mp6.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "どれも同じXLRケーブルでつなぐが、マイクによって『電源が要るかどうか』が違うのが、この配線のポイント。H2a-XLRは、中に小さな回路を持つハイドロフォンで、ファンタム電源(48V)で動く。MKH 8020もコンデンサーマイクなので、ファンタム電源が必要だ。一方、Geofónは、磁石とコイルだけでできた電源の要らない仕組み(ダイナミックマイクと同じ考え方)で、ファンタム電源を送っても壊れはしないが、意味もないとメーカーは説明している。MixPre-6 IIは入力ごとにファンタム電源をオン・オフできるので、入力1・3・4をオン、入力2はオフにしておくと、電池の減りも少しおさえられる。屋外では電池で動かすことが多いので、要らない電源を切っておくのは大事な習慣だ。ハイドロフォンは、空気中で使うためのものではなく、水に沈めて初めて本来の音で録れる。空気中で振り回すと、ケーブルがこすれる音ばかり入るので、先に水に沈めてから録音を始めよう。ケーブルが岸や橋の上でこすれる音も、水の中へ伝わって入るので、ケーブルは固定しておくのがコツ。コンタクトマイクは空気の音をほとんど拾わず、触れている物の振動だけを拾う。橋の欄干なら、車が通ったり風が吹いたりしたときの、金属の『うなり』のような低い音が録れる。こうした低い音はとても大きく入ることがあるので、ゲイン(=増幅の量)は控えめにしておく。MixPre-6 IIは32ビット浮動小数点(32-bit float)という形式で録音でき、多少大きすぎる音でも、あとから音量を下げれば割れずに戻せるとされる。それでもヘッドホンで聴いて、音が割れて聞こえないかは確かめよう。A-B方式は、2本の無指向性マイクを数十cm〜数mほど離して立て、左右のマイクに音が届く時間の差で広がりを録るやり方で、川の流れや風のように周りを包む音に向いている。",
      },
    },
    {
      id: "optical_spdif_adi2dac_check",
      order: 140,
      title: "オーディオインターフェースの光デジタル出力から、外付けのDACへ音を送る(RME Babyface Pro FS + ADI-2 DAC FS)",
      category: "配線問題",
      hook: "ミックスの最終確認は、いつもと違う『耳』でも聴きたい。そこで、デジタルの音をアナログに変える専用の機械(DAC)を追加して、そこからヘッドホンとスピーカーを鳴らす。オーディオインターフェースとDACの間は、光の信号で音を運ぶ『光デジタルケーブル』1本でつなげる。光ケーブルとアナログのケーブルを使い分けて配線しよう。",
      patch: {
        scenario:
          "あなたは自宅の作業部屋で、ミックスの最終チェック用の環境を作る。オーディオインターフェースは「RME Babyface Pro FS」で、USBでMacBook Proにつながっている。Babyface Pro FSの光デジタル出力(OPTICAL OUT)を、設定でADATではなくS/PDIF(=2チャンネルのデジタル音声の方式)にして、DAC(=デジタルの音をアナログの音に変える機械)「RME ADI-2 DAC FS」の光デジタル入力(OPTICAL IN)へ、光デジタルケーブル(TOSLINK)でつなぐ。ADI-2 DAC FSのアナログ出力(XLR)のLとRから、モニタースピーカー「Genelec 8030C」の左右それぞれのINPUT(XLR)へXLRケーブルでつなぐ。ヘッドホン「Sennheiser HD 600」は、ADI-2 DAC FS前面のPHONES(φ6.3 TRS)へつなぐ。ADI-2 DAC FSの同軸デジタル入力(RCA)とRCAのアナログ出力は、この問題では使わない。",
        equipment: [
          { id: "mac", label: "MacBook Pro", icon: "MacBk", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          {
            id: "bf",
            label: "RME Babyface Pro FS(オーディオインターフェース)",
            icon: "Babyface",
            ports: [
              { id: "usb", label: "USB", type: "usb", dir: "in" },
              { id: "optOut", label: "OPTICAL OUT (S/PDIF)", type: "optical", dir: "out" },
            ],
          },
          {
            id: "dac",
            label: "RME ADI-2 DAC FS(DAC・ヘッドホンアンプ)",
            icon: "ADI-2",
            ports: [
              { id: "optIn", label: "OPTICAL IN", type: "optical", dir: "in" },
              { id: "coaxIn", label: "COAXIAL IN (RCA)", type: "rca", dir: "in" },
              { id: "xlrL", label: "ANALOG OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "xlrR", label: "ANALOG OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "rcaL", label: "ANALOG OUT L (RCA)", type: "rca", dir: "out" },
              { id: "phones", label: "PHONES (φ6.3 TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "spL", label: "Genelec 8030C(左のモニタースピーカー)", icon: "8030C L", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spR", label: "Genelec 8030C(右のモニタースピーカー)", icon: "8030C R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "hp", label: "Sennheiser HD 600(ヘッドホン)", icon: "HD 600", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "rca", "usb", "optical"],
        correctConnections: [
          { from: "mac.usb", to: "bf.usb", cable: "usb" },
          { from: "bf.optOut", to: "dac.optIn", cable: "optical" },
          { from: "dac.xlrL", to: "spL.in", cable: "xlr" },
          { from: "dac.xlrR", to: "spR.in", cable: "xlr" },
          { from: "dac.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "光デジタルケーブルは、電気ではなく光の点滅で音のデータを運ぶ。電気が流れないので、機材どうしをつないでもハムノイズ(=『ブーン』という電源由来の雑音)の原因になる電気の回り道ができない、という利点がある。同じ光の端子(TOSLINK)でも、運べる方式は2つある。1つはADATで、1本で最大8チャンネルを送れるが、プロ用・録音用の機材どうしで使う方式。もう1つはS/PDIFで、2チャンネル(ステレオ)だけを送る方式で、CDプレーヤーやテレビ、DACなど、家庭用の機器でも広く使われる。ケーブルは同じでも、送る側と受ける側の方式がそろっていないと音は出ない。Babyface Pro FSの光出力は、設定でADATとS/PDIFを切り替えられるとされ、DACにつなぐ今回はS/PDIFにする(ADI-2 DAC FSはADATの信号も受けられるが、そのうちの2チャンネルだけを鳴らす使い方になる)。デジタルで送ると、Babyface Pro FSの中ではアナログに変換されず、ADI-2 DAC FSで初めてアナログに変わる。つまり、聴こえる音の最後の仕上がりは、DACの性能で決まる。録音や作業はいつものインターフェースで、最終確認だけは別のDACで、という使い分けができる。ADI-2 DAC FSのXLR出力は、出力の大きさを何段階かに切り替えられるので、スピーカーの入力に合わせて、音が大きすぎない段を選ぶ。光デジタルケーブルは、強く折り曲げると中の光の通り道が傷ついて、音が途切れる原因になるので、きつく曲げずにゆるく取り回そう。また、片方の機材のサンプリングレート(=1秒あたりのデータの細かさ。44.1kHzや48kHzなど)を変えると、DAC側がそれに合わせ直すまで一瞬音が途切れることがある。チェック中に『プツッ』と鳴っても、故障とは限らない。",
      },
    },
    {
      id: "aerophone_stereo_out_prod2",
      order: 141,
      title: "ウインドシンセの『1つの端子から出るステレオ』を、左右に分けてPAへ送る(Roland Aerophone Pro AE-30 + Radial ProD2)",
      category: "配線問題",
      hook: "サックスのように吹いて演奏するデジタル管楽器(ウインドシンセ)は、内蔵の音源で鳴らし、そのままPAへ送れる。ただし出力端子は1つだけ——その1つの端子に、左右2チャンネル分のステレオの音がまとめて出ている。ふつうのギター用シールドを挿すと、半分の音しか届かない。分岐ケーブルとDIボックスを使って、正しく配線しよう。",
      patch: {
        scenario:
          "あなたはライブで、デジタル管楽器「Roland Aerophone Pro AE-30」を吹く。AE-30のOUTPUT端子は1つで、標準サイズのステレオフォーン端子(TRS)になっている。ここに、TRSのプラグ1つを、TSのプラグ2つ(LとR)に分ける分岐ケーブルの『TRS側』を挿す。この問題では、分岐ケーブルを1つの機材として扱い、AE-30から分岐ケーブルまでをTRSケーブル、分岐ケーブルの先をTSケーブルとして配線する。分岐ケーブルのLを、ステレオのDIボックス(=楽器の信号をPA向けのマイクと同じ形の信号に変える箱)「Radial ProD2」のINPUT L(フォーン)へ、RをINPUT R(フォーン)へつなぐ。ProD2のOUTPUT L(XLR)とOUTPUT R(XLR)から、ステージボックスのCH 9とCH 10へXLRケーブルでつなぐ。AE-30のPHONES(ステレオミニ)とProD2のTHRU端子は、この問題では使わない。",
        equipment: [
          {
            id: "ae30",
            label: "Roland Aerophone Pro AE-30(デジタル管楽器)",
            icon: "AE-30",
            ports: [
              { id: "out", label: "OUTPUT (ステレオフォーン)", type: "trs", dir: "out" },
              { id: "phones", label: "PHONES (ステレオミニ)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "ycab",
            label: "分岐ケーブル(TRS×1 → TS×2)",
            icon: "Y",
            ports: [
              { id: "in", label: "TRS (ステレオ)", type: "trs", dir: "in" },
              { id: "outL", label: "L (TS)", type: "ts", dir: "out" },
              { id: "outR", label: "R (TS)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "di",
            label: "Radial ProD2(ステレオDIボックス)",
            icon: "ProD2",
            ports: [
              { id: "inL", label: "INPUT L (フォーン)", type: "ts", dir: "in" },
              { id: "inR", label: "INPUT R (フォーン)", type: "ts", dir: "in" },
              { id: "thruL", label: "THRU L (フォーン)", type: "ts", dir: "out" },
              { id: "outL", label: "OUTPUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "OUTPUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "stage",
            label: "ステージボックス(客席のPAへ)",
            icon: "Stage",
            ports: [
              { id: "ch9", label: "CH 9 (XLR)", type: "xlr", dir: "in" },
              { id: "ch10", label: "CH 10 (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "midi"],
        correctConnections: [
          { from: "ae30.out", to: "ycab.in", cable: "trs" },
          { from: "ycab.outL", to: "di.inL", cable: "ts" },
          { from: "ycab.outR", to: "di.inR", cable: "ts" },
          { from: "di.outL", to: "stage.ch9", cable: "xlr" },
          { from: "di.outR", to: "stage.ch10", cable: "xlr" },
        ],
        explain:
          "TRSのプラグには、先端(Tip)・中間の輪(Ring)・根元(Sleeve)の3つの接点がある。同じTRSでも、使い方は2通りある。1つは、1チャンネルの音を『バランス』(=雑音を打ち消せる送り方)で送る使い方。もう1つは、先端に左、中間の輪に右の音を乗せて、1本でステレオを送る使い方で、ヘッドホンのプラグがその代表だ。AE-30のOUTPUTは後者の、ステレオの出力とされる。ここに接点が2つしかないTSのシールドを挿すと、先端の左の音しか届かず、右の音が抜け落ちる。内蔵音源のコーラスやリバーブは左右に広がる作りになっていることが多いので、片方だけだと、響きが薄くなったり、音色によっては音量が下がったりする。そこで、TRS1つをTS2つに分ける分岐ケーブル(Yケーブル、インサートケーブルとも呼ばれる)で、左と右に分ける。この分岐ケーブルは、ミキサーのインサート端子用のものと形が同じでも、どの接点がどちらに出るかの組み合わせが同じとは限らないので、ステレオ用(先端=L、輪=R)と書かれたものを選ぶ。分けたLとRは、ステレオのDIボックスProD2に入れて、XLRに変えてPAへ送る。フォーンの出力をそのまま長いケーブルでPA卓まで引くと雑音を拾いやすいが、DIボックスでマイクと同じ形の信号に変えれば、ステージボックスのマイク入力にそのまま入れられる。PA側でモノラルにまとめたい場合も、いったん左右2本で受け取ってから、ミキサーでまとめる方が確実だ。なお、AE-30はUSB(Type-C)でパソコンにつなぎ、MIDIの演奏データや音を送ることもできる。吹く息の強さ(ブレス)の情報もMIDIとして送れるので、パソコンのソフト音源を、息の強弱で表情をつけて鳴らすこともできる。",
      },
    },
    {
      id: "apollo_multi_unit_cascade",
      order: 142,
      title: "Apollo 2台をThunderboltでつないで、マイク入力を増やす(Universal Audio Apollo x8 + Apollo x6)",
      category: "配線問題",
      hook: "バンドのドラムまで一度に録りたいのに、手元のオーディオインターフェースだけではマイクの入力が足りない。同じメーカーのApolloをもう1台買い足せば、パソコンからは『入力の多い1台』のように扱える。ただし、つなぐのはThunderboltケーブルだけでよく、ワードクロックのケーブルは2台の間に挿さない。正しく配線しよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、バンドのリハーサルをまとめて録る。メインのオーディオインターフェースは「Universal Audio Apollo x8」(マイクプリアンプ4つ)で、これまでThunderbolt 3ケーブルでMac Studioにつないで使ってきた。今回、マイクの入力を増やすため「Apollo x6」(マイクプリアンプ2つ)を追加する。Mac StudioのThunderbolt端子からApollo x8のTHUNDERBOLT 1へつなぎ、Apollo x8のTHUNDERBOLT 2からApollo x6のTHUNDERBOLT 1へつなぐ(数珠つなぎ)。この問題ではThunderboltケーブルをUSBケーブルとして扱う。スピーカーとヘッドホンは、これまで通りApollo x8から鳴らす:MONITOR OUT L/R(TRSフォーン)からモニタースピーカー「Yamaha HS8」の左右へ。追加するマイクは、タム用の「Sennheiser MD 421-II」2本で、Apollo x6のMIC IN 1と2へXLRケーブルでつなぐ。2台のApolloのWORD CLOCK端子(BNC)は、この問題では使わない。",
        equipment: [
          { id: "mac", label: "Mac Studio(DAW)", icon: "Mac", ports: [{ id: "tb", label: "Thunderbolt", type: "usb", dir: "out" }] },
          {
            id: "x8",
            label: "Universal Audio Apollo x8(1台目・モニター用)",
            icon: "x8",
            ports: [
              { id: "tb1", label: "THUNDERBOLT 1", type: "usb", dir: "in" },
              { id: "tb2", label: "THUNDERBOLT 2", type: "usb", dir: "out" },
              { id: "wcOut", label: "WORD CLOCK OUT (BNC)", type: "wordclock", dir: "out" },
              { id: "monL", label: "MONITOR OUT L (TRS)", type: "trs", dir: "out" },
              { id: "monR", label: "MONITOR OUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "x6",
            label: "Universal Audio Apollo x6(2台目・追加分)",
            icon: "x6",
            ports: [
              { id: "tb1", label: "THUNDERBOLT 1", type: "usb", dir: "in" },
              { id: "wcIn", label: "WORD CLOCK IN (BNC)", type: "wordclock", dir: "in" },
              { id: "mic1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
            ],
          },
          { id: "tom1", label: "Sennheiser MD 421-II(ハイタム用)", icon: "421 ①", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "tom2", label: "Sennheiser MD 421-II(フロアタム用)", icon: "421 ②", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "spL", label: "Yamaha HS8(左)", icon: "HS8 L", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
          { id: "spR", label: "Yamaha HS8(右)", icon: "HS8 R", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "wordclock", "optical"],
        correctConnections: [
          { from: "mac.tb", to: "x8.tb1", cable: "usb" },
          { from: "x8.tb2", to: "x6.tb1", cable: "usb" },
          { from: "tom1.out", to: "x6.mic1", cable: "xlr" },
          { from: "tom2.out", to: "x6.mic2", cable: "xlr" },
          { from: "x8.monL", to: "spL.in", cable: "trs" },
          { from: "x8.monR", to: "spR.in", cable: "trs" },
        ],
        explain:
          "Universal Audioのメーカーは、Thunderboltでつないだ複数のApolloを、専用ソフト(Console)の上で1台の大きなインターフェースのようにまとめて使える仕組みを用意しており、これを『カスケード』(=数珠つなぎで増設すること)と呼ぶ。Thunderbolt接続のApolloなら、機種が違っても最大4台までまとめられるとされる(USB接続のモデルとは混ぜられない)。まとめたときは、スピーカーやヘッドホンを鳴らす1台が『モニター用』の親機になり、ほかの台は子機として、親機のテンポの基準(クロック=デジタル録音の『1秒を何回に刻むか』のタイミング)に合わせて動く。この合わせ込みはThunderboltのケーブルを通して自動で行われるので、2台の間にワードクロック(=タイミングを合わせるための専用の信号)のケーブルをつなぐ必要はない。それどころかメーカーは、Thunderboltでつないだ Apollo どうしの間を、ワードクロックや光デジタル(ADAT)のケーブルでさらにつなぐことは避けるよう案内している。タイミングの基準が2重になって、音が途切れたりノイズが出たりする原因になるからだ。ワードクロックの端子は、Apollo以外の外部のデジタル機材とタイミングを合わせたいときに、親機の端子を使う。スピーカーは親機のMONITOR OUTにつないだままでよく、子機のマイクの音も、Consoleの上で親機の音と一緒にミックスされて聴こえる。子機の電源は、パソコンや親機より先に入れておき、録音の途中で子機の電源を切ったりケーブルを抜いたりしないこと。台数を増やすと、パソコンに入る音の数(チャンネル数)も増えるので、DAWの入力の割り当ては、増えた入力の名前を確かめてから設定しよう。",
      },
    },
    {
      id: "afs2_feedback_suppressor_wedge",
      order: 143,
      title: "ステージの返しスピーカーの前に、ハウリングを自動で抑える機械を挟む(dbx AFS2 + Yamaha MG16XU)",
      category: "配線問題",
      hook: "ボーカルが『返しをもっと大きくして』と言うのに、上げると『キーン』とハウリングしてしまう。そこで、ミキサーと返しのスピーカーの間に、ハウリングの音程だけを見つけて細く削る機械を挟む。ミキサーの出口と、スピーカーの入口の間に正しく割り込ませて配線しよう。",
      patch: {
        scenario:
          "あなたはライブハウスでPAを担当する。アナログミキサー「Yamaha MG16XU」のAUX SEND 1(フォーン、インピーダンスバランス)はボーカルの足元の返しスピーカー用、AUX SEND 2はギタリストの足元の返しスピーカー用に使う。この2つの音を、ハウリングを抑える機械(フィードバックサプレッサー)「dbx AFS2」の CH 1 と CH 2 にそれぞれ通してから、返しスピーカー(電源内蔵のパワードスピーカー)「Yamaha DBR10」2台へ送る。MG16XUのAUX SEND 1からAFS2の CH 1 INPUT(TRSフォーン)へ、AUX SEND 2から CH 2 INPUT(TRSフォーン)へ、TRSケーブルでつなぐ。AFS2の CH 1 OUTPUT(XLR)からボーカル用のDBR10へ、CH 2 OUTPUT(XLR)からギター用のDBR10へ、XLRケーブルでつなぐ。AFS2のXLRの入力端子と、背面のUSB端子は、この問題では使わない。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG16XU(アナログミキサー)",
            icon: "MG16XU",
            ports: [
              { id: "aux1", label: "AUX SEND 1 (フォーン)", type: "trs", dir: "out" },
              { id: "aux2", label: "AUX SEND 2 (フォーン)", type: "trs", dir: "out" },
              { id: "stL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "afs",
            label: "dbx AFS2(フィードバックサプレッサー)",
            icon: "AFS2",
            ports: [
              { id: "in1Trs", label: "CH 1 INPUT (TRS)", type: "trs", dir: "in" },
              { id: "in2Trs", label: "CH 2 INPUT (TRS)", type: "trs", dir: "in" },
              { id: "in1Xlr", label: "CH 1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out1", label: "CH 1 OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "CH 2 OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "in" },
            ],
          },
          { id: "wedgeVo", label: "Yamaha DBR10(ボーカル用の返し)", icon: "DBR10 Vo", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "xlr", dir: "in" }] },
          { id: "wedgeGt", label: "Yamaha DBR10(ギター用の返し)", icon: "DBR10 Gt", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "usb"],
        correctConnections: [
          { from: "mixer.aux1", to: "afs.in1Trs", cable: "trs" },
          { from: "mixer.aux2", to: "afs.in2Trs", cable: "trs" },
          { from: "afs.out1", to: "wedgeVo.in", cable: "xlr" },
          { from: "afs.out2", to: "wedgeGt.in", cable: "xlr" },
        ],
        explain:
          "ハウリングは、スピーカーから出た音をマイクがまた拾い、それがまたスピーカーから出て……とぐるぐる回るうちに、特定の高さの音(周波数)だけが急に大きくなって起きる。返しのスピーカーは、マイクのすぐ近くで、しかもマイクの方を向けて置くので、客席のスピーカーよりハウリングが起きやすい。AFS2のようなフィードバックサプレッサーは、流れてくる音を見張っていて、ハウリングが始まった高さの音だけを、とても幅の狭いフィルター(=特定の高さの音だけを下げる仕組み)で削る。歌や楽器の音全体を下げるわけではないので、音の変化が少ないまま、返しの音量をもう少し上げられるようになる。挟む場所は、ミキサーのAUX SEND(=返し用の音の出口)と、返しスピーカーの間。返しごとにハウリングしやすい高さは違うので、ボーカル用とギター用を、それぞれ別のチャンネルに通す。AFS2の入力はXLRとTRSのどちらでも受けられるが、メーカーは1つのチャンネルの2つの入力に同時につながないよう注意している。MG16XUのAUX SENDはフォーン端子なので、今回はTRSの入力を使う。背面には、つなぐ機材の音の大きさの基準に合わせる+4dBu / -10dBVの切り替えスイッチがチャンネルごとにあるので、業務用のミキサーなら+4dBuを選ぶ。本番前のリハーサルで、返しの音量を少しずつ上げてハウリングの起きやすい高さを先に見つけさせ、その削り方を固定しておく使い方(固定フィルター)と、本番中に新しく起きたハウリングをその場で削る使い方(ライブフィルター)を組み合わせるのが一般的とされる。ただし、削れる量には限りがあり、マイクとスピーカーの向きや距離を見直す方が効果が大きい場面も多い。機械に任せきりにせず、まずは置き方を整えよう。",
      },
    },
    {
      id: "buttkicker_drum_throne",
      order: 144,
      title: "ドラマーの椅子を震わせて、キックとベースを体で感じる(ButtKicker Concert + BKA1000-P + Shure PSM300)",
      category: "配線問題",
      hook: "イヤモニにしたら、ステージの音はきれいに聴こえるようになったのに、『キックとベースの迫力が体に来なくて、ノリにくい』とドラマーが言う。そこで、椅子に振動する装置を取り付け、低い音だけを『揺れ』として返す。イヤモニ用の音とは別の出口から送って、正しく配線しよう。",
      patch: {
        scenario:
          "あなたはライブのPAを担当する。ドラマーはイヤモニ(=耳に入れる小型のモニター)を使っており、アナログミキサー「Yamaha MG16XU」のAUX SEND 3(フォーン)から、イヤモニの送信機「Shure PSM300 P3T」のINPUT(XLR/フォーンのコンボ端子)へTRSケーブルでつないでいる。今回、ドラムの椅子(スローン)の脚に、振動で低音を伝える装置(トランスデューサー)「ButtKicker Concert」を取り付ける。MG16XUのAUX SEND 4には、キックとベースだけを送る設定にして、ここから専用のパワーアンプ「ButtKicker BKA1000-P」の HIGH LEVEL INPUT(バランスのTRSフォーン)へTRSケーブルでつなぐ。BKA1000-Pの SPEAKER OUTPUT(バインディングポスト=ネジで線をはさむ端子)から、ButtKicker Concertへスピーカーケーブルでつなぐ。BKA1000-PのLINE LEVEL INPUT(RCA)と、PSM300の電波の出力(アンテナ)は、この問題では使わない。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG16XU(アナログミキサー)",
            icon: "MG16XU",
            ports: [
              { id: "aux3", label: "AUX SEND 3 (フォーン)", type: "trs", dir: "out" },
              { id: "aux4", label: "AUX SEND 4 (フォーン)", type: "trs", dir: "out" },
            ],
          },
          { id: "iem", label: "Shure PSM300 P3T(イヤモニ送信機)", icon: "P3T", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "trs", dir: "in" }] },
          {
            id: "amp",
            label: "ButtKicker BKA1000-P(ButtKicker専用パワーアンプ)",
            icon: "BKA1000",
            ports: [
              { id: "rcaIn", label: "LINE LEVEL INPUT (RCA)", type: "rca", dir: "in" },
              { id: "trsIn", label: "HIGH LEVEL INPUT (TRS)", type: "trs", dir: "in" },
              { id: "spOut", label: "SPEAKER OUTPUT (バインディングポスト)", type: "speaker", dir: "out" },
            ],
          },
          { id: "shaker", label: "ButtKicker Concert(椅子に付ける振動ユニット)", icon: "Concert", ports: [{ id: "in", label: "INPUT (スピーカー線)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "rca", "speaker", "ts"],
        correctConnections: [
          { from: "mixer.aux3", to: "iem.in", cable: "trs" },
          { from: "mixer.aux4", to: "amp.trsIn", cable: "trs" },
          { from: "amp.spOut", to: "shaker.in", cable: "speaker" },
        ],
        explain:
          "イヤモニは耳の中で鳴らすので、音程やリズムははっきり聴こえるが、大きなスピーカーの前に立ったときのような『お腹に来る低音』は感じにくい。ButtKicker Concertは、スピーカーのように空気を震わせるのではなく、取り付けた物そのものを震わせる装置で、ドラムの椅子に付ければ、キックやベースの低い音を体で感じられる。メーカーも、イヤモニを使う演奏者向けの製品として案内している。ポイントは、イヤモニとは別のAUXから送ること。同じAUXから分けると、イヤモニの中身(ボーカルやギターなど)まで椅子が震わせようとしてしまい、ドラマーがイヤモニの音量を変えるたびに振動の強さも変わってしまう。AUX SEND 4にはキックとベースだけを入れ、振動の強さは、AUX 4の全体のつまみで別に調整できるようにしておく。ButtKickerのアンプはスピーカー用のパワーアンプと同じく、大きな電力を送るので、アンプからユニットまではギター用のシールドではなく、スピーカーケーブルでつなぐ(メーカーは16ゲージ以上の太さの線を勧めている)。バインディングポストは、プラス(赤)とマイナス(黒)を間違えないようにつなぐ。アンプの入力は2種類あり、RCAの入力は家庭用の機器のような小さな信号用、TRSの入力はミキサーのような業務用の大きな信号用とされているので、ミキサーからはTRSの方に入れる。アンプの電源は、ミキサーより後に入れて、先に切る(つないだ瞬間の『ボン』という大きな音で、ユニットや椅子に強い衝撃が伝わるのを防ぐ)。振動は、思ったより周りの床やマイクスタンドにも伝わる。椅子の近くに立てたマイクが揺れを拾っていないか、リハーサルで確かめよう。",
      },
    },
    {
      id: "studio_tie_line_wall_panel",
      order: 145,
      title: "ブースの壁の差し込み口(タイライン)を通して、マイクをコントロールルームへ届ける(Neumann U 87 Ai + KM 184 + AMS Neve 1073SPX)",
      category: "配線問題",
      hook: "レコーディングスタジオでは、歌う部屋(ブース)と、録音機材のある部屋(コントロールルーム)が壁で分かれている。マイクケーブルを毎回ドアの隙間から引き回すのではなく、壁の中にあらかじめ通してある線(タイライン)を使う。壁の『ブース側』と『コントロールルーム側』で番号をそろえて、正しく配線しよう。",
      patch: {
        scenario:
          "あなたはレコーディングスタジオで、弾き語りの歌とアコースティックギターを同時に録る。ブースの壁にはマイク用の差し込み口(壁パネル)があり、ブース側の「MIC 1」「MIC 2」(XLRのメス)に挿した音が、壁の中の線を通って、コントロールルーム側の壁パネルの「TIE 1」「TIE 2」(XLRのオス)からそのまま出てくる。この問題では、壁パネルを1つの機材として扱う。歌用のコンデンサーマイク「Neumann U 87 Ai」をブース側のMIC 1へ、ギター用の小型コンデンサーマイク「Neumann KM 184」をMIC 2へ、XLRケーブルでつなぐ。コントロールルームでは、TIE 1からマイクプリアンプ「AMS Neve 1073SPX」のMIC INPUT(XLR)へつなぎ、1073SPXのLINE OUTPUT(XLR)からオーディオインターフェース「Universal Audio Apollo x8」のMIC/LINE IN 1(XLR/フォーンのコンボ端子、ライン入力として使う)へつなぐ。TIE 2は、Apollo x8のMIC/LINE IN 2(マイク入力として使う)へ直接つなぐ。壁パネルのMIC 3 / TIE 3は、この問題では使わない。",
        equipment: [
          { id: "u87", label: "Neumann U 87 Ai(歌用)", icon: "U 87", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "km184", label: "Neumann KM 184(アコースティックギター用)", icon: "KM 184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "wall",
            label: "壁パネル(ブース側 ⇄ コントロールルーム側のタイライン)",
            icon: "WALL",
            ports: [
              { id: "mic1", label: "ブース側 MIC 1 (XLR メス)", type: "xlr", dir: "in" },
              { id: "mic2", label: "ブース側 MIC 2 (XLR メス)", type: "xlr", dir: "in" },
              { id: "mic3", label: "ブース側 MIC 3 (XLR メス)", type: "xlr", dir: "in" },
              { id: "tie1", label: "コントロールルーム側 TIE 1 (XLR オス)", type: "xlr", dir: "out" },
              { id: "tie2", label: "コントロールルーム側 TIE 2 (XLR オス)", type: "xlr", dir: "out" },
              { id: "tie3", label: "コントロールルーム側 TIE 3 (XLR オス)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "neve",
            label: "AMS Neve 1073SPX(マイクプリアンプ)",
            icon: "1073SPX",
            ports: [
              { id: "micIn", label: "MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "lineOut", label: "LINE OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "apollo",
            label: "Universal Audio Apollo x8(オーディオインターフェース)",
            icon: "x8",
            ports: [
              { id: "in1", label: "MIC/LINE IN 1 (コンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC/LINE IN 2 (コンボ)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "speaker"],
        correctConnections: [
          { from: "u87.out", to: "wall.mic1", cable: "xlr" },
          { from: "km184.out", to: "wall.mic2", cable: "xlr" },
          { from: "wall.tie1", to: "neve.micIn", cable: "xlr" },
          { from: "neve.lineOut", to: "apollo.in1", cable: "xlr" },
          { from: "wall.tie2", to: "apollo.in2", cable: "xlr" },
        ],
        explain:
          "タイラインとは、離れた2つの場所の間に、あらかじめ固定で通しておくケーブルのこと。スタジオでは、ブースとコントロールルームの壁の中や床下に何本も通してあり、両側の壁パネルに同じ番号の差し込み口が付いている。ドアを開けてケーブルを引き回すと、防音のためのドアがきちんと閉まらず、音が漏れたり、人がケーブルにつまずいたりする。タイラインを使えば、ドアを閉めたまま、ブースのマイクの音をコントロールルームへ届けられる。考え方は、ライブで使うマルチケーブル(スネーク)の、建物に作り付けた版だと思えばよい。ブース側のMIC 1に挿したものは、必ずコントロールルーム側のTIE 1から出てくるので、『何番に何を挿したか』をメモしておくことが大切。録音のトラブルの多くは、番号の思い違いから起きる。タイラインは、ただの線なので、マイクに必要な電気もそのまま通る。U 87 AiやKM 184のようなコンデンサーマイクは、ファンタム電源(=マイクケーブルを通して送る+48Vの電気)が必要で、今回はコントロールルーム側の1073SPXやApollo x8から、タイラインを通ってブースのマイクまで電気が届く。つなぎ直すときは、ファンタム電源を切ってから抜き挿しすること。1073SPXで増幅した音は、マイクの小さな信号ではなく、ラインの大きな信号になっているので、Apolloのコンボ端子はライン入力として受ける(マイク入力のまま受けると、もう一度増幅されて音が割れる)。KM 184は、Apolloのマイクプリアンプでそのまま増幅する。タイラインは長い距離を通っているぶん、どこかで接触が悪くなっていることもある。セッションの前に、1本ずつ声を出して音が来るかを確かめておこう。",
      },
    },
    {
      id: "sync_x_video_reference",
      order: 146,
      title: "映像の基準信号にPro Toolsを合わせる(Avid Pro Tools | SYNC X + HD I/O + AJA GEN10)",
      category: "配線問題",
      hook: "映画やドラマの音を仕上げる部屋では、映像と音が1コマもずれないことが求められる。そのため、部屋の中のすべての機材を、1台の『基準の信号』に合わせて動かす。映像の基準信号を同期専用の機械に入れ、そこからオーディオインターフェースへ、ぐるっと輪になるように配線しよう。",
      patch: {
        scenario:
          "あなたはMA(=映像に音を付けて仕上げる作業)のスタジオで、Pro Tools HDXのシステムを組む。同期専用の機械「Avid Pro Tools | SYNC X」は、Macに入っているHDXカードのDigiSerial端子へ、付属のシリアルケーブルで接続済みとする。映像の基準信号(ビデオリファレンス)は、同期信号発生器「AJA GEN10」が作る。GEN10のREF OUT 1から、SYNC XのVIDEO REF IN(BNC)へつなぐ。SYNC XのVIDEO REF OUT(BNC)からは、映像を再生するための機械「Blackmagic Design UltraStudio 4K Mini」のREF IN(BNC)へつなぐ。さらに、SYNC XのLOOP SYNC OUTから、オーディオインターフェース「Avid HD I/O」のLOOP SYNC INへ、HD I/OのLOOP SYNC OUTから、SYNC XのLOOP SYNC INへつないで、輪(ループ)にする。ここまでの4本は、すべてBNC同軸ケーブルを使う。SYNC XのWORD CLOCK OUTと、HD I/OのEXT CLOCK IN(ワードクロック入力)は、この問題では使わない。",
        equipment: [
          { id: "gen", label: "AJA GEN10(同期信号発生器)", icon: "GEN10", ports: [{ id: "ref1", label: "REF OUT 1 (BNC)", type: "bnc", dir: "out" }] },
          {
            id: "syncx",
            label: "Avid Pro Tools | SYNC X(同期用の機械)",
            icon: "SYNC X",
            ports: [
              { id: "vrefIn", label: "VIDEO REF IN (BNC)", type: "bnc", dir: "in" },
              { id: "vrefOut", label: "VIDEO REF OUT (BNC)", type: "bnc", dir: "out" },
              { id: "loopOut", label: "LOOP SYNC OUT (BNC)", type: "bnc", dir: "out" },
              { id: "loopIn", label: "LOOP SYNC IN (BNC)", type: "bnc", dir: "in" },
              { id: "wcOut", label: "WORD CLOCK OUT 1 (BNC)", type: "wordclock", dir: "out" },
            ],
          },
          {
            id: "hdio",
            label: "Avid HD I/O(オーディオインターフェース)",
            icon: "HD I/O",
            ports: [
              { id: "loopIn", label: "LOOP SYNC IN (BNC)", type: "bnc", dir: "in" },
              { id: "loopOut", label: "LOOP SYNC OUT (BNC)", type: "bnc", dir: "out" },
              { id: "extIn", label: "EXT CLOCK IN (BNC)", type: "wordclock", dir: "in" },
            ],
          },
          { id: "ultra", label: "Blackmagic Design UltraStudio 4K Mini(映像の再生用)", icon: "UltraStudio", ports: [{ id: "refIn", label: "REF IN (BNC)", type: "bnc", dir: "in" }] },
        ],
        cablePalette: ["bnc", "wordclock", "xlr", "digilink", "usb"],
        correctConnections: [
          { from: "gen.ref1", to: "syncx.vrefIn", cable: "bnc" },
          { from: "syncx.vrefOut", to: "ultra.refIn", cable: "bnc" },
          { from: "syncx.loopOut", to: "hdio.loopIn", cable: "bnc" },
          { from: "hdio.loopOut", to: "syncx.loopIn", cable: "bnc" },
        ],
        explain:
          "デジタルの音は、1秒を44,100回や48,000回に細かく刻んで記録している。この『刻むタイミング』(クロック)が機材ごとにわずかでも違うと、長い映像の終わりの方で音と映像がずれてきたり、『プチッ』というノイズが出たりする。映像の世界にも、1秒を何コマに刻むかの基準があり、スタジオでは同期信号発生器(ハウスシンク)が作る1つの基準信号(ビデオリファレンス)に、映像の機械も音の機械もすべて合わせる。SYNC Xは、その映像の基準信号を受け取り、それに正確に合わせた音用のクロックを作ってPro Toolsのシステムへ配る役目の機械。HDXカードとつないだシリアルケーブルを通して、Pro Toolsからの操作や、タイムコード(=映像の何時何分何秒何コマ目かを示す番地)の受け渡しも行う。ループシンクは、Avidの HD シリーズのオーディオインターフェースどうしで、クロックを数珠つなぎに受け渡すための専用の信号。親になる機械(今回はSYNC X)のOUTから1台目のINへ、最後の台のOUTから親のINへ戻して、必ず輪になるようにつなぐ。HD I/Oを2台以上使う場合も、1台目のOUTから2台目のINへ……と順につなぎ、最後の台から親のINへ戻す。見た目は同じBNC端子でも、映像の基準信号、ループシンク、ワードクロック(=音の機材どうしでタイミングを合わせる信号)は中身が別物なので、端子の名前を必ず読んでつなぐこと。どれか1つでも基準を受け取れていないと、Pro Toolsの画面でクロックの表示が外れ、録音や再生はできても、映像と少しずつずれていく。セッションの前に、Pro Toolsのハードウェア設定画面で、クロックの元が正しく選ばれ、ロック(=基準に合っている状態)の表示になっているかを確かめよう。",
      },
    },
    {
      id: "ead10_acoustic_drum_record",
      order: 147,
      title: "生ドラムのバスドラムに付けたセンサーで、ドラム全体の音を録る(Yamaha EAD10 + Focusrite Scarlett 2i2)",
      category: "配線問題",
      hook: "ドラムを録るのに、マイクを何本も立てる時間も場所もない。バスドラムのふちに付けたセンサー1つで、キックの振動とドラム全体の音をまとめて拾い、専用のモジュールでステレオの音にして録る。練習用の伴奏を流す入口、録音する出口、ヘッドホンの出口を間違えずに配線しよう。",
      patch: {
        scenario:
          "あなたはリハーサルスタジオで、自分のドラム演奏を練習用に録音する。バスドラムの打面のふち(フープ)に、マイクとキック用のセンサーが入った「EAD10」のセンサーユニットを取り付け、付属の専用ケーブルで、本体(モジュール)背面のTO SENSOR UNIT端子へ接続済みとする。EAD10本体の OUTPUT L/MONO と R(どちらも標準のフォーン端子、アンバランス)から、オーディオインターフェース「Focusrite Scarlett 2i2」の INPUT 1 と INPUT 2(XLR/フォーンのコンボ端子、ライン入力として使う)へ、TSのフォーンケーブルでつなぐ。Scarlett 2i2はUSBでノートパソコンにつなぐ。曲に合わせて叩けるよう、スマートフォンのヘッドホン端子(ステレオミニ)からEAD10の AUX IN(ステレオミニ)へ、ステレオミニのケーブル(この問題ではTRSケーブルとして扱う)でつなぐ。叩きながら聴くヘッドホン「Audio-Technica ATH-M50x」は、EAD10の PHONES(ステレオフォーン)へつなぐ。EAD10の USB TO DEVICE 端子と、トリガー入力(KICK/SNARE など)は、この問題では使わない。",
        equipment: [
          { id: "phone", label: "スマートフォン(伴奏の再生)", icon: "Phone", ports: [{ id: "out", label: "ヘッドホン端子 (ステレオミニ)", type: "trs", dir: "out" }] },
          {
            id: "ead",
            label: "Yamaha EAD10(本体モジュール)",
            icon: "EAD10",
            ports: [
              { id: "auxIn", label: "AUX IN (ステレオミニ)", type: "trs", dir: "in" },
              { id: "trig", label: "KICK / SNARE (トリガー入力)", type: "ts", dir: "in" },
              { id: "outL", label: "OUTPUT L/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (フォーン)", type: "ts", dir: "out" },
              { id: "phones", label: "PHONES (ステレオフォーン)", type: "trs", dir: "out" },
              { id: "usbDev", label: "USB TO DEVICE", type: "usb", dir: "out" },
            ],
          },
          {
            id: "if",
            label: "Focusrite Scarlett 2i2(オーディオインターフェース)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ)", type: "ts", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "ノートパソコン(DAW)", icon: "PC", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Audio-Technica ATH-M50x(ヘッドホン)", icon: "M50x", ports: [{ id: "in", label: "φ6.3 ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb", "midi"],
        correctConnections: [
          { from: "phone.out", to: "ead.auxIn", cable: "trs" },
          { from: "ead.outL", to: "if.in1", cable: "ts" },
          { from: "ead.outR", to: "if.in2", cable: "ts" },
          { from: "if.usb", to: "pc.usb", cable: "usb" },
          { from: "ead.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "EAD10のセンサーユニットには、ドラムセット全体の音を左右に分けて拾うステレオのマイクと、バスドラムの振動を検知するセンサーが入っている。本体はそのマイクの音にリバーブなどのエフェクトをかけたり、キックのセンサーをきっかけに電子音(サンプル)を重ねたりして、ステレオの音として出力する。マイクを何本も立てなくても、ドラム全体を手軽にまとまった音で録れるのが強みだ(1本1本の太鼓を別々に調整したい本格的なレコーディングには、従来通りのマルチマイクが向く)。OUTPUTは左右2つのフォーン端子で、ステレオで録るならLとRの両方を使う。モノラルでよいときはL/MONOだけを使う、と説明書に書かれている。出力はアンバランス(=雑音を打ち消す仕組みがない送り方)なので、TSのケーブルで短めにつなぐのがよい。Scarlett 2i2側はライン入力として受け、INSTボタン(ギター用の入力切り替え)はオフにしておく。AUX INにつないだスマートフォンの伴奏は、ヘッドホンで聴こえるように本体の中で混ぜられるが、設定によっては OUTPUT にも伴奏が混ざって録音されることがある。ドラムだけを録りたいときは、伴奏が録音にも入っていないか、録った音を聴いて確かめよう。USB TO DEVICE端子は、USBメモリーをつなぐための端子で、説明書ではほかのUSB機器はつなげないとされている。パソコンとつなぐ端子ではない。端子の名前が似ていても、何のための端子かを確かめてからつなぐこと。",
      },
    },
    {
      id: "octatrack_external_input_fx",
      order: 148,
      title: "サンプラーの入力にドラムマシンの音を通し、テンポを合わせてエフェクトをかける(Elektron Octatrack MKII + Roland TR-8S)",
      category: "配線問題",
      hook: "ライブで、ドラムマシンの音をサンプラーに通し、テンポに合ったディレイをかけたり、その場で切り刻んだりしたい。そのためには、音の線と、テンポを伝えるMIDIの線の2つが必要になる。MIDIの『OUT』と『THRU』の違いに気をつけて配線しよう。",
      patch: {
        scenario:
          "あなたはクラブイベントで、ドラムマシン「Roland TR-8S」とサンプラー「Elektron Octatrack MKII」でライブをする。テンポの基準(MIDIクロック)はOctatrackが出す。OctatrackのMIDI OUTからTR-8SのMIDI INへ、MIDIケーブルでつなぐ。TR-8Sの MIX OUT L と R(フォーン)から、OctatrackのINPUT A と INPUT B(フォーン)へ、TSのフォーンケーブルでつなぎ、Octatrackの中でエフェクトをかけたり録音して切り刻んだりする。OctatrackのMAIN OUT L と R(フォーン、インピーダンスバランス)から、会場のミキサー「Yamaha MG10XU」のステレオチャンネル LINE IN 5(L)と 6(R)へ、TRSのフォーンケーブルでつなぐ。自分で確認するためのヘッドホン「Sennheiser HD 25」は、OctatrackのHEADPHONES(ステレオフォーン)へつなぐ。OctatrackのMIDI THRU、INPUT C / D、CUE OUT、USBは、この問題では使わない。",
        equipment: [
          {
            id: "tr8s",
            label: "Roland TR-8S(ドラムマシン)",
            icon: "TR-8S",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "outL", label: "MIX OUT L (フォーン)", type: "ts", dir: "out" },
              { id: "outR", label: "MIX OUT R (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "ot",
            label: "Elektron Octatrack MKII(サンプラー)",
            icon: "OT",
            ports: [
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
              { id: "midiThru", label: "MIDI THRU", type: "midi", dir: "out" },
              { id: "inA", label: "INPUT A (フォーン)", type: "ts", dir: "in" },
              { id: "inB", label: "INPUT B (フォーン)", type: "ts", dir: "in" },
              { id: "inC", label: "INPUT C (フォーン)", type: "ts", dir: "in" },
              { id: "mainL", label: "MAIN OUT L (フォーン)", type: "trs", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (フォーン)", type: "trs", dir: "out" },
              { id: "cueL", label: "CUE OUT L (フォーン)", type: "trs", dir: "out" },
              { id: "hp", label: "HEADPHONES (ステレオフォーン)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG10XU(会場のミキサー)",
            icon: "MG10XU",
            ports: [
              { id: "in5", label: "CH 5/6 LINE IN 5 (L)", type: "trs", dir: "in" },
              { id: "in6", label: "CH 5/6 LINE IN 6 (R)", type: "trs", dir: "in" },
            ],
          },
          { id: "phones", label: "Sennheiser HD 25(ヘッドホン)", icon: "HD 25", ports: [{ id: "in", label: "φ6.3 ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["midi", "ts", "trs", "xlr", "usb"],
        correctConnections: [
          { from: "ot.midiOut", to: "tr8s.midiIn", cable: "midi" },
          { from: "tr8s.outL", to: "ot.inA", cable: "ts" },
          { from: "tr8s.outR", to: "ot.inB", cable: "ts" },
          { from: "ot.mainL", to: "mixer.in5", cable: "trs" },
          { from: "ot.mainR", to: "mixer.in6", cable: "trs" },
          { from: "ot.hp", to: "phones.in", cable: "trs" },
        ],
        explain:
          "この配線では、音とテンポの情報が逆向きに流れる。テンポの基準(MIDIクロック=『今この速さで進んでいる』という合図を細かく送り続ける信号)は、Octatrack → TR-8S の向き。音は、TR-8S → Octatrack → ミキサー の向き。Octatrackのディレイやルーパーなどは、Octatrack自身のテンポに合わせて動くので、TR-8SをOctatrackのテンポに従わせておけば、ドラムの音にかけたディレイの間隔や、録音して切り刻んだ音の長さが、ぴったりそろう。TR-8S側では、テンポを外部から受け取る設定(クロックの元をMIDIにする設定)にしておく必要がある。MIDIの端子は3種類ある。OUTは、その機械自身が作ったMIDI(クロックや演奏の情報)を送り出す端子。INは受け取る端子。THRUは、INに入ってきたMIDIを、そのまま次の機械へ受け流すだけの端子で、その機械自身のクロックは出てこない。OctatrackのクロックをTR-8Sへ送りたいのに、THRUにつなぐと何も届かない、というのはよくある間違いだ(Octatrackは設定によって、受け取ったMIDIをOUTからも送り直せるとされるが、THRUの基本の働きは『受け流すだけ』と覚えておこう)。Octatrackの入力は4つあり、AとBの組、CとDの組で、それぞれステレオの音として扱える。今回はTR-8SのステレオのMIX OUTを、AとBの組に入れる。入力の音は、Octatrackの中でそのまま出力へ通したり(素通しの音量を設定で調整できる)、エフェクトをかけたトラックとして鳴らしたりできるので、同じ音が2重に出て大きくなりすぎないよう、リハーサルで音量のバランスを確かめよう。CUE OUTは、本番のメインの音とは別に、次に出す音を自分だけで確認したいときなどに使う出口で、DJミキサーのヘッドホン確認(キュー)と同じ考え方の端子だ。",
      },
    },
    {
      id: "trs_midi_adapter_microfreak",
      order: 149,
      title: "ミニプラグのMIDI端子に、付属の変換アダプターでキーボードをつなぐ(Arturia KeyStep 37 + MicroFreak)",
      category: "配線問題",
      hook: "最近の小型シンセには、MIDIの端子がおなじみの丸い5ピンではなく、イヤホンと同じ形の小さな穴(3.5mmのミニプラグ)になっているものがある。見た目はイヤホン端子でも、中身はMIDI。付属の変換アダプターを使って、キーボードからシンセを鳴らす配線をしよう。",
      patch: {
        scenario:
          "あなたは自宅で、キーボード「Arturia KeyStep 37」を弾いて、シンセ「Arturia MicroFreak」を鳴らし、その音をDAWに録音したい。KeyStep 37のMIDI OUT(丸い5ピンのDIN端子)から、MIDIケーブルを出す。MicroFreakのMIDI INは3.5mmのミニジャックなので、MicroFreakに付属している灰色の変換アダプター(3.5mmのプラグ ⇄ 5ピンDINのメス)を、あらかじめMicroFreakのMIDI INに挿してある。MIDIケーブルは、このアダプターのDIN側に挿す。MicroFreakの音は、本体背面のLINE OUT(φ6.3のTRSフォーン、モノラル)から、オーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」のINPUT 1(XLRとフォーンの両方が挿せるコンボ端子)へ、TRSのフォーンケーブルで送る。Scarlett 2i2はUSB-Cでパソコンにつなぎ、モニター用のヘッドホン「Audio-Technica ATH-M50x」はScarlett 2i2のヘッドホン端子につなぐ。KeyStep 37も、電源をもらうためにUSBでパソコンにつなぐ。MicroFreakのヘッドホン端子(3.5mm)、CLOCK、CV/GATEの端子は、この問題では使わない。",
        equipment: [
          {
            id: "keystep",
            label: "Arturia KeyStep 37(キーボード)",
            icon: "KeyStep",
            ports: [
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
              { id: "cvOut", label: "PITCH CV OUT (3.5mm)", type: "cv", dir: "out" },
            ],
          },
          {
            id: "mf",
            label: "Arturia MicroFreak(シンセ)",
            icon: "MicroFreak",
            ports: [
              { id: "midiIn", label: "MIDI IN(付属アダプターのDIN側)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT(付属アダプターのDIN側)", type: "midi", dir: "out" },
              { id: "lineOut", label: "LINE OUT (φ6.3 TRS・モノラル)", type: "trs", dir: "out" },
              { id: "phones", label: "HEADPHONES (3.5mm)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "if",
            label: "Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ: XLR / フォーン)", type: "trs", dir: "in" },
              { id: "hp", label: "ヘッドホン端子", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "ノートパソコン(DAW)", icon: "PC", ports: [{ id: "usb1", label: "USB-C 1", type: "usb", dir: "in" }, { id: "usb2", label: "USB-C 2", type: "usb", dir: "in" }] },
          { id: "hp", label: "Audio-Technica ATH-M50x(ヘッドホン)", icon: "M50x", ports: [{ id: "in", label: "φ6.3 ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["midi", "trs", "ts", "usb", "cv"],
        correctConnections: [
          { from: "keystep.midiOut", to: "mf.midiIn", cable: "midi" },
          { from: "mf.lineOut", to: "if.in1", cable: "trs" },
          { from: "if.usb", to: "pc.usb1", cable: "usb" },
          { from: "keystep.usb", to: "pc.usb2", cable: "usb" },
          { from: "if.hp", to: "hp.in", cable: "trs" },
        ],
        explain:
          "MIDIの信号は、もともと丸い5ピンのDIN端子でやりとりする決まりだった。しかし5ピンの端子は大きく、薄くて小さな機材には載せにくい。そこで、イヤホンと同じ3.5mmのミニジャック(TRS=先端・中間の輪・根元の3つの接点を持つ端子)でMIDIを送る機材が増えた。困ったのは、メーカーによって、3つの接点のどこにどの線を割り当てるかが違っていたことだ。のちにMIDIの規格を決める団体(MIDI Association)が『Type A』という割り当てを正式な決まりにしたが、それ以前から別の割り当てを使っているメーカーもあり、こちらは『Type B』と呼ばれる。KorgやMake Noiseなどの機材はType A、ArturiaやNovationの機材はType Bを使っているとされ、MicroFreakもType Bとされる。Type AとType Bは、見た目がまったく同じなのに中の配線が逆なので、違う方式のアダプターやケーブルを使うと、つながっているように見えても信号が届かない(故障ではないので、壊れたと勘違いしやすい)。いちばん確実なのは、その機材に付属しているアダプターを使うこと。MicroFreakの説明書でも、付属のアダプター(3.5mmのTRS ⇄ 5ピンDIN、灰色)を使うように書かれている。アダプターを付けてしまえば、あとはふつうのMIDIケーブルで、KeyStep 37のMIDI OUTからMicroFreakのMIDI INへつなぐだけだ。MIDIは『OUTからINへ』が基本なので、MicroFreakのMIDI OUT側のアダプターに挿してしまわないよう注意しよう。また、ミニジャックのMIDI端子に、ふつうのオーディオ用のステレオミニケーブルで別の機材のMIDI端子を直接つなぐのも、方式が合っていない限りうまく動かない。音の出口は、背面のLINE OUT。説明書ではバランス出力(=雑音を打ち消す仕組みのある送り方)のTRSジャックとされ、TRSのケーブルでつなぐとノイズが少なくなる。出力はモノラルなので、オーディオインターフェースの入力も1つでよい。KeyStep 37とMicroFreakで、送るMIDIチャンネルと受けるMIDIチャンネルが合っていないと音が鳴らないので、鳴らないときは配線の次にチャンネル設定を確かめよう。",
      },
    },
    {
      id: "digitakt2_overbridge_multitrack",
      order: 150,
      title: "USBケーブル1本で、ドラムマシンの音をトラックごとにDAWへ録る(Elektron Digitakt II + Overbridge)",
      category: "配線問題",
      hook: "ドラムマシンの音を、キック・スネア・ハイハット……と別々のトラックで録りたい。昔なら出力の数だけケーブルとオーディオインターフェースの入力が必要だったが、Digitakt IIはOverbridgeという仕組みで、USBケーブル1本で全部のトラックをパソコンへ送れる。どのケーブルが本当に必要かを見極めて配線しよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、サンプラー兼ドラムマシン「Elektron Digitakt II」で作ったビートを、DAWにトラックごとに録音したい。Digitakt IIは、Elektron社の無料ソフト「Overbridge」をパソコンに入れ、本体の設定(SETTINGS → SYSTEM → USB CONFIG)をOVERBRIDGEにしてある。Digitakt IIのUSB端子(Type B)から、パソコンのUSB端子へ、付属のUSBケーブルでつなぐ。パソコンの音を聴くためのオーディオインターフェース「Audient iD14 MKII」はUSB-Cで同じパソコンにつなぎ、背面のLINE OUT 1 と 2(TRSフォーン、バランス)から、モニタースピーカー「Yamaha HS5」のL と R へ、TRSのフォーンケーブルでつなぐ。さらに、シンセ「Korg minilogue xd」の音をDigitakt IIでサンプリング(録音して素材にすること)したいので、minilogue xdのOUTPUT(φ6.3、モノラル)から、Digitakt IIのIN L へ、TSのフォーンケーブルでつなぐ。Digitakt IIのOUT L/R、HEADPHONES、MIDI端子は、この問題では使わない。",
        equipment: [
          {
            id: "mlxd",
            label: "Korg minilogue xd(シンセ)",
            icon: "mlxd",
            ports: [{ id: "out", label: "OUTPUT (φ6.3 モノラル)", type: "ts", dir: "out" }],
          },
          {
            id: "dt",
            label: "Elektron Digitakt II(サンプラー/ドラムマシン)",
            icon: "DT II",
            ports: [
              { id: "inL", label: "IN L (フォーン)", type: "trs", dir: "in" },
              { id: "inR", label: "IN R (フォーン)", type: "trs", dir: "in" },
              { id: "outL", label: "OUT L (フォーン)", type: "trs", dir: "out" },
              { id: "outR", label: "OUT R (フォーン)", type: "trs", dir: "out" },
              { id: "phones", label: "HEADPHONES (ステレオフォーン)", type: "trs", dir: "out" },
              { id: "midiOut", label: "MIDI OUT/SYNC A", type: "midi", dir: "out" },
              { id: "usb", label: "USB (Type B)", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "Mac(DAW + Overbridge)", icon: "Mac", ports: [{ id: "usb1", label: "USB 1", type: "usb", dir: "in" }, { id: "usb2", label: "USB-C 2", type: "usb", dir: "in" }] },
          {
            id: "iface",
            label: "Audient iD14 MKII(オーディオインターフェース)",
            icon: "iD14",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ: XLR / TRS)", type: "trs", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ: XLR / TRS)", type: "trs", dir: "in" },
              { id: "out1", label: "LINE OUT 1 (TRS)", type: "trs", dir: "out" },
              { id: "out2", label: "LINE OUT 2 (TRS)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha HS5(L)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
          { id: "spkR", label: "Yamaha HS5(R)", icon: "HS5", ports: [{ id: "in", label: "LINE IN (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["usb", "trs", "ts", "xlr", "midi"],
        correctConnections: [
          { from: "mlxd.out", to: "dt.inL", cable: "ts" },
          { from: "dt.usb", to: "pc.usb1", cable: "usb" },
          { from: "iface.usb", to: "pc.usb2", cable: "usb" },
          { from: "iface.out1", to: "spkL.in", cable: "trs" },
          { from: "iface.out2", to: "spkR.in", cable: "trs" },
        ],
        explain:
          "Overbridgeは、Elektronの機材とパソコンをUSBケーブル1本で深く結びつけるソフト。Digitakt IIでは2024年のOS 1.03から使えるようになり、16個のトラックの音を、それぞれ別々のステレオの音としてDAWへ送れるとされる。DAWの中では、Overbridgeのプラグインを立ち上げると、Digitakt IIの画面のつまみをパソコン上で操作したり、DAWに設定を保存しておいて次に開いたときに元通りに戻したり(トータルリコール)できる。そのため、キックだけ、スネアだけ、とトラックごとに音量やEQを後から調整したい場合でも、Digitakt IIの OUT L/R からオーディオインターフェースへケーブルを何本もつなぐ必要はない。ここが、従来の『パラアウト(個別出力)』の考え方との大きな違いだ。ただし、Digitakt IIのUSBには、USB MIDI・USB AUDIO/MIDI(ドライバー不要のふつうのオーディオ機器として使うモード)・OVERBRIDGEの3つのモードがあり、どれか1つしか選べない。Overbridgeで録るときは、OVERBRIDGEを選んでおくこと。Overbridgeで送る個別トラックの音は、ディレイやリバーブなどの『センドエフェクト』がかかる前の音になる、とする説明もあるので、エフェクトも含めて録りたいときは、何がどこで送られているかを録る前に確かめよう。モニタースピーカーは、Digitakt IIではなく、オーディオインターフェースから鳴らす。DAWで録った音も、DAWの他のトラックの音も、全部パソコンを通ってオーディオインターフェースから出てくるので、聴く場所を1か所にまとめておくと混乱しない。シンセのサンプリングは、Digitakt IIの背面のIN L/R を使う。説明書では、IN L/RはTRS(バランス)でもTS(アンバランス)でも挿せるとされ、minilogue xdの出力はモノラルなのでTSケーブル1本で IN L へ入れる。片側だけに入れた音は左にかたよって聞こえることがあるので、Digitakt IIの入力の設定(左右のバランスなど)で調整しよう。",
      },
    },
    {
      id: "upright_bass_pickup_mic_blend",
      order: 151,
      title: "ウッドベースのピックアップとマイクを、ミキサーで混ぜてPAへ送る(David Gage The Realist + Radial PZ-DI + Neumann KM 184)",
      category: "配線問題",
      hook: "ウッドベース(コントラバス)は、ピックアップだけだと硬い音になりやすく、マイクだけだとハウリング(スピーカーの音をマイクが拾ってキーンと鳴る現象)が起きやすい。そこで、両方を別々のチャンネルに立ち上げて、ミキサーでちょうどよく混ぜるのが定番のやり方だ。ピックアップの信号に合ったDIを選んで配線しよう。",
      patch: {
        scenario:
          "ジャズのライブで、ウッドベースの音をPAから出す。ウッドベースの駒(弦を支える木の部品)には、パッシブ(電池を使わない)のピエゾピックアップ「David Gage The Realist」が付いていて、出力はφ6.3のフォーン(TS)。この出力を、ピエゾ用のDI「Radial PZ-DI」のINPUTへ、TSのフォーンケーブルでつなぐ。PZ-DIの入力インピーダンス(=信号を受け取る側の『受け止めの重さ』)の切り替えは、ピエゾ用の10MΩにしておく。PZ-DIのTHRU(入力の音をそのまま分けて出す端子、フォーン)から、ステージのベースアンプ「Gallien-Krueger MB200」のINPUTへ、TSのフォーンケーブルでつなぐ。PZ-DIのXLR OUTPUTから、ミキサー「Yamaha MG10XU」のCH 1 MIC INへ、XLRケーブルでつなぐ。さらに、f字孔(胴体の表板にあるf字形の穴)の近くに向けてスタンドに立てたコンデンサーマイク「Neumann KM 184」を、MG10XUのCH 2 MIC INへ、XLRケーブルでつなぐ。MG10XUのSTEREO OUT L と R(XLR)から、客席用のパワードスピーカー「Yamaha DBR10」のL と R のINPUTへ、XLRケーブルでつなぐ。MG10XUの+48V(ファンタム電源)のスイッチは入れておく。",
        equipment: [
          { id: "bass", label: "ウッドベース(David Gage The Realist 付き)", icon: "Realist", ports: [{ id: "out", label: "OUTPUT (φ6.3 TS)", type: "ts", dir: "out" }] },
          {
            id: "pzdi",
            label: "Radial PZ-DI(ピエゾ用DI)",
            icon: "PZ-DI",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "thru", label: "THRU (フォーン)", type: "ts", dir: "out" },
              { id: "xlr", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "amp", label: "Gallien-Krueger MB200(ベースアンプ)", icon: "MB200", ports: [{ id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" }] },
          { id: "mic", label: "Neumann KM 184(コンデンサーマイク)", icon: "KM184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Yamaha MG10XU(ミキサー)",
            icon: "MG10XU",
            ports: [
              { id: "ch1", label: "CH 1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH 2 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch3", label: "CH 3 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "outL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR10(L)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(R)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker"],
        correctConnections: [
          { from: "bass.out", to: "pzdi.in", cable: "ts" },
          { from: "pzdi.thru", to: "amp.in", cable: "ts" },
          { from: "pzdi.xlr", to: "mixer.ch1", cable: "xlr" },
          { from: "mic.out", to: "mixer.ch2", cable: "xlr" },
          { from: "mixer.outL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.outR", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "ピエゾピックアップは、駒の振動を直接電気に変えるので、ハウリングに強く、大きな音のバンドの中でも音量を上げやすい。その代わり、楽器の胴体が響いた『木の鳴り』や空気感は拾いにくく、硬くて細い音になりがちだ。マイクはその逆で、自然な響きを拾える代わりに、音量を上げるとハウリングしやすく、周りの楽器の音も入ってくる。そこで、ピックアップを音の土台(音量と芯)、マイクを響きの足し算として、別々のチャンネルで受けて混ぜる。ピエゾのような信号は、受け止める側の入力インピーダンスが低いと、低音がやせて硬い音になりやすい。PZ-DIは、入力インピーダンスを220kΩ・1MΩ・10MΩから選べ、パッシブのピエゾには10MΩが用意されている。The Realistは、メーカーの説明ではプリアンプなしでも使えるとされるが、高いインピーダンスで受けたほうが太い音になった、という使用者の声も多い。PZ-DIは48Vのファンタム電源で動くアクティブのDIなので、ミキサー側の+48Vを入れておかないと音が出ない。MG10XUのファンタム電源は、複数のマイク入力にまとめてかかる1つのスイッチで、KM 184(コンデンサーマイク)もファンタム電源で動くので、今回はどちらにとっても都合がよい(ただし、ファンタム電源で壊れるおそれのある古いリボンマイクなどを同じミキサーにつなぐときは注意)。THRUは、入力の音をそのまま分けて出す端子なので、DIの音をPAへ送りつつ、ステージのベースアンプにも同じ音を送れる。混ぜるときに気をつけたいのは、マイクとピックアップで音が届くタイミングが少しずれること。マイクは楽器から離れた分だけ遅れて音を拾うので、混ぜると特定の低音が打ち消し合って薄く聞こえることがある。両方のフェーダーを上げて低音がやせたと感じたら、マイクの位置を少し動かしたり、ミキサーやDAWの位相(極性)反転を試したりして、いちばん太く聞こえるところを探そう。",
      },
    },
    {
      id: "panel_talk_automixer",
      order: 152,
      title: "トークイベントで、話している人のマイクだけを自動で上げるオートミキサーを使う(Behringer X32 Compact + Shure SM58 ×4)",
      category: "配線問題",
      hook: "4人が並んで話すトークイベントでは、全員のマイクを上げっぱなしにすると、ハウリングしやすく、こもった音にもなる。かといって、話す人が変わるたびにフェーダーを上げ下げするのは大変。デジタルミキサーの『オートミキサー』機能を使う前提で、どのチャンネルにマイクを挿せばよいかを考えて配線しよう。",
      patch: {
        scenario:
          "あなたは公民館のホールで、4人の登壇者によるトークイベントのPAを担当する。ミキサーはデジタルミキサー「Behringer X32 Compact」で、ファームウェア(本体を動かすソフト)はオートミキサー機能のあるバージョン3以降。X32のオートミキサーは、入力チャンネル1〜8で使える機能なので、登壇者4人のダイナミックマイク「Shure SM58」を、それぞれX32 CompactのMIC IN 1・2・3・4へ、XLRケーブルでつなぐ(席の左から順に1〜4)。X32 Compactの背面のOUTPUT 1 と 2(XLR)には、メインのステレオミックスのL と R が出るように、あらかじめ割り当て(ルーティング)をしてある。OUTPUT 1 を客席左のパワードスピーカー「Yamaha DXR10mkII」のINPUTへ、OUTPUT 2 を客席右の同じスピーカーのINPUTへ、XLRケーブルでつなぐ。X32 CompactのMIC IN 9 以降と、OUTPUT 3 以降は、この問題では使わない。",
        equipment: [
          { id: "mic1", label: "Shure SM58(登壇者1)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic2", label: "Shure SM58(登壇者2)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic3", label: "Shure SM58(登壇者3)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic4", label: "Shure SM58(登壇者4)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "x32",
            label: "Behringer X32 Compact(デジタルミキサー)",
            icon: "X32C",
            ports: [
              { id: "in1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
              { id: "in3", label: "MIC IN 3 (XLR)", type: "xlr", dir: "in" },
              { id: "in4", label: "MIC IN 4 (XLR)", type: "xlr", dir: "in" },
              { id: "in9", label: "MIC IN 9 (XLR)", type: "xlr", dir: "in" },
              { id: "in10", label: "MIC IN 10 (XLR)", type: "xlr", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR・メインL)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR・メインR)", type: "xlr", dir: "out" },
              { id: "out3", label: "OUTPUT 3 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DXR10mkII(客席左)", icon: "DXR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DXR10mkII(客席右)", icon: "DXR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "ethernet"],
        correctConnections: [
          { from: "mic1.out", to: "x32.in1", cable: "xlr" },
          { from: "mic2.out", to: "x32.in2", cable: "xlr" },
          { from: "mic3.out", to: "x32.in3", cable: "xlr" },
          { from: "mic4.out", to: "x32.in4", cable: "xlr" },
          { from: "x32.out1", to: "spkL.in", cable: "xlr" },
          { from: "x32.out2", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "会議やトークの音響には、『開いているマイクの数が2倍になるごとに、ハウリングが起きるまでに上げられる音量が約3dB下がる』という考え方がある。4本全部を上げっぱなしにすると、1本だけのときより約6dB分も余裕が減り、さらに、話していない人のマイクが会場の響きや別の人の声を少し遅れて拾うので、声がこもって聞こえる。オートミキサーは、マイクに入ってくる声の大きさを見て、いま話している人のマイクの音量を自動で上げ、話していない人のマイクを下げる仕組み。X32のオートミキサーは、アメリカの音響技術者ダン・ドゥーガンが考えた方式に近い『ゲインシェアリング』で、グループに入れたチャンネル全体の音量の合計を一定に保ちながら、話している人の割合が大きくなるように、なめらかに配分するとされる。2人が同時に話せば2人の音量がそれぞれ少し下がって分け合うので、合計の音量が急に大きくならず、ハウリングもしにくい。X32では、この機能がチャンネル1〜8の入力に用意されていて、XとYの2つのグループに分けて使える。だから、登壇者のマイクは9番以降ではなく、1〜8番に挿しておく必要がある(9番に挿すと、そのマイクだけオートミキサーが効かない)。客席から質問を受けるワイヤレスマイクなどを足すときも、オートミキサーに入れたいなら5〜8番を空けておくとよい。一方、パソコンの映像の音やBGMのように『話し声ではない音』は、オートミキサーのグループに入れないこと。オートミキサーに入れると、誰かが話し始めたとたんにBGMが下がってしまう。オートミキサーは『フェーダー操作の手間を減らす道具』で、マイクごとの入力の大きさ(ゲイン)やEQは、本番前に1人ずつ声を出してもらって合わせておくのが前提だ。SM58はダイナミックマイクなので、ファンタム電源は必要ない。",
      },
    },
    {
      id: "snare_top_bottom_polarity",
      order: 153,
      title: "スネアを上と下の2本のマイクで録り、下のマイクの極性を反転する(Shure SM57 + Beyerdynamic M 201 TG)",
      category: "配線問題",
      hook: "スネアの『タン!』という皮の音は上から、『ザッ』というスナッピー(裏側に張られた細い金属の線)の音は下から録ると、あとで混ぜ具合を選べる。ただし、上と下のマイクは、同じ皮の動きを反対側から見ているので、そのまま混ぜると音が打ち消し合ってしまう。配線したうえで、どこで何を反転すればよいかまで考えよう。",
      patch: {
        scenario:
          "あなたは自宅のリハーサル部屋で、スネアドラムの音色をじっくり録りたい。スネアの上の皮(打面)に向けて「Shure SM57」を、下の皮(スナッピー側)に向けて「Beyerdynamic M 201 TG」をセットした。どちらもダイナミックマイクで、ファンタム電源は使わない。SM57をオーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」のINPUT 1(コンボ端子)へ、M 201 TGをINPUT 2(コンボ端子)へ、それぞれXLRケーブルでつなぐ。Scarlett 2i2はUSB-Cでパソコンにつなぎ、ドラマーが聴くヘッドホン「Sony MDR-CD900ST」をScarlett 2i2のヘッドホン端子につなぐ。DAWでは、INPUT 1 を『Snare Top』、INPUT 2 を『Snare Bottom』という別々のトラックに録る。",
        equipment: [
          { id: "top", label: "Shure SM57(スネア上・打面)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "bottom", label: "Beyerdynamic M 201 TG(スネア下・スナッピー側)", icon: "M201", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "if",
            label: "Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ: XLR / フォーン)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ: XLR / フォーン)", type: "xlr", dir: "in" },
              { id: "hp", label: "ヘッドホン端子", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "ノートパソコン(DAW)", icon: "PC", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Sony MDR-CD900ST(ドラマー用)", icon: "900ST", ports: [{ id: "in", label: "φ6.3 ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb"],
        correctConnections: [
          { from: "top.out", to: "if.in1", cable: "xlr" },
          { from: "bottom.out", to: "if.in2", cable: "xlr" },
          { from: "if.usb", to: "pc.usb", cable: "usb" },
          { from: "if.hp", to: "hp.in", cable: "trs" },
        ],
        explain:
          "スティックで打面を叩くと、上の皮は下へへこみ、その動きにつられて下の皮も下へ動く。上のマイクから見ると皮は『遠ざかる』のに、下のマイクから見ると皮は『近づいてくる』。マイクは、空気に押されるか引かれるかで電気の向きが決まるので、上と下のマイクの信号は、同じ瞬間に正反対の向き(プラスとマイナスが逆)になる。これをそのまま混ぜると、特にスネアの胴鳴りの太い成分が打ち消し合って、薄く、細い音になってしまう。そこで、下のマイクの信号の『極性』(=信号のプラスとマイナスの向き)を反転させて、上のマイクと向きをそろえる。多くのDAWでは、トラックやプラグインに『Ø』の記号のボタンがあり、これを押すと極性を反転できる。ミキサーやマイクプリアンプによっては、入力のところに同じスイッチがある。Scarlett 2i2(第4世代)の本体には極性反転のスイッチがないので、今回は録ったあとにDAWの『Snare Bottom』のトラックで反転する。反転したら、上下のフェーダーを両方上げて、反転のオン・オフを切り替えて聴き比べ、低音が太く、芯のある音になるほうを選ぶ。よく『位相を反転する』と言われるが、正確には、時間をずらす『位相』の調整ではなく、向きをひっくり返す『極性』の反転だ。下のマイクは、すぐ近くにあるハイハットやキックの音も拾いやすい。M 201 TGのような、正面以外の音を拾いにくい指向性(ハイパーカーディオイド)のマイクがよく使われるのはそのためで、ミックスでは、下のマイクの低音をEQで少し削ると、スナッピーの音だけを足しやすくなる。下のマイクはあくまで『ザッ』という成分の味付けなので、上のマイクを主役に、少しずつ足していくのが基本だ。",
      },
    },
    {
      id: "djm_send_return_space_echo",
      order: 154,
      title: "DJミキサーのSEND/RETURNに、テープエコー風のペダルをステレオでつなぐ(Pioneer DJ DJM-900NXS2 + Boss RE-202)",
      category: "配線問題",
      hook: "DJミキサーに内蔵されているエフェクトに飽きてきたら、外部のエフェクターをつないでみよう。DJM-900NXS2の背面には、外のエフェクターへ音を送り出してまた戻すための『SEND』と『RETURN』の端子がある。どちらがエフェクターの入口で、どちらが出口かを間違えないように配線しよう。",
      patch: {
        scenario:
          "あなたはクラブのDJブースに、自分のテープエコー風ディレイペダル「Boss RE-202 Space Echo」を持ち込んで、DJミキサー「Pioneer DJ DJM-900NXS2」につなぎたい。2台のDJプレーヤー「Pioneer DJ CDJ-3000」のAUDIO OUT(RCAのL/Rが一組になったケーブル)は、DJM-900NXS2のCH 2 と CH 3 のLINE入力にすでにつながっている(この問題では、この2本は配線済みとする)。DJM-900NXS2の背面のSEND L(MONO) と SEND R(φ6.3のフォーン)から、RE-202のINPUT A/MONO と INPUT B へ、TSのフォーンケーブルでつなぐ。RE-202のOUTPUT A/MONO と OUTPUT B から、DJM-900NXS2の背面のRETURN L(MONO) と RETURN R へ、TSのフォーンケーブルでつなぐ。RE-202は、楽器用ではなくラインレベル(ミキサーなどの機材どうしでやりとりする大きさの信号)で使う設定にしておく。DJM-900NXS2のMASTER1 L と R(XLR)から、クラブのPAシステムにつながるステージボックスの入力 1 と 2 へ、XLRケーブルでつなぐ。BOOTH出力とREC OUTは、この問題では使わない。",
        equipment: [
          {
            id: "djm",
            label: "Pioneer DJ DJM-900NXS2(DJミキサー)",
            icon: "DJM-900",
            ports: [
              { id: "sendL", label: "SEND L (MONO) (フォーン)", type: "ts", dir: "out" },
              { id: "sendR", label: "SEND R (フォーン)", type: "ts", dir: "out" },
              { id: "returnL", label: "RETURN L (MONO) (フォーン)", type: "ts", dir: "in" },
              { id: "returnR", label: "RETURN R (フォーン)", type: "ts", dir: "in" },
              { id: "master1L", label: "MASTER1 L (XLR)", type: "xlr", dir: "out" },
              { id: "master1R", label: "MASTER1 R (XLR)", type: "xlr", dir: "out" },
              { id: "boothL", label: "BOOTH L (MONO) (フォーン)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "re202",
            label: "Boss RE-202 Space Echo(ディレイペダル)",
            icon: "RE-202",
            ports: [
              { id: "inA", label: "INPUT A/MONO", type: "ts", dir: "in" },
              { id: "inB", label: "INPUT B", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A/MONO", type: "ts", dir: "out" },
              { id: "outB", label: "OUTPUT B", type: "ts", dir: "out" },
            ],
          },
          {
            id: "stagebox",
            label: "PAのステージボックス(会場のスピーカーシステムへ)",
            icon: "PA",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "xlr", "rca", "ethernet"],
        correctConnections: [
          { from: "djm.sendL", to: "re202.inA", cable: "ts" },
          { from: "djm.sendR", to: "re202.inB", cable: "ts" },
          { from: "re202.outA", to: "djm.returnL", cable: "ts" },
          { from: "re202.outB", to: "djm.returnR", cable: "ts" },
          { from: "djm.master1L", to: "stagebox.in1", cable: "xlr" },
          { from: "djm.master1R", to: "stagebox.in2", cable: "xlr" },
        ],
        explain:
          "SENDは『ミキサーからエフェクターへ音を送り出す出口』、RETURNは『エフェクターを通った音が戻ってくる入口』。だから、SEND → エフェクターのINPUT、エフェクターのOUTPUT → RETURN、という向きでつなぐ。説明書でも、SENDは外部エフェクターの入力端子へ、RETURNは外部エフェクターの出力端子へつなぐように書かれている。DJの音はステレオなので、左右2本ずつ、合計4本でつなぐのが基本。モノラルのエフェクターしかない場合は、L(MONO)だけをつなげばよく、RETURNのL(MONO)だけに音を戻すと、同じ音がR側にも入るようになっている。DJM-900NXS2には、戻ってきた音の扱い方が2種類ある。前面のRETURN TYPEを『INSERT』にすると、エフェクトチャンネルで選んだチャンネル(またはマスター)の音がまるごとエフェクターを通って、そのチャンネルに戻ってくる。原音とエフェクト音の混ぜ具合は、RE-202側のつまみで決める。『AUX』にすると、エフェクターから戻ってきた音を、どれかのチャンネルの入力切り替えを『RETURN AUX』にして、ふつうの1つのチャンネルとして受ける。こうすると、エフェクトの音だけをフェーダーやEQで自由に操作できる(AUXのときは、少なくとも1つのチャンネルでRETURN AUXを選んでおかないと、戻ってきた音が聞こえない)。また、前面のSEND/RETURNの切り替えを『1/4インチジャック』にしておかないと、背面の端子ではなく、スマートフォンなどをつなぐUSB端子のほうが使われてしまう。音が戻ってこないときは、まずこの切り替えを確かめよう。ギター用のペダルの多くは、ギターの小さな信号を前提に作られているので、DJミキサーの大きなライン信号を入れると音が割れやすい。RE-202は、ギター用とライン機器用を切り替えられるとされるので、ライン側に設定しておく。そうした切り替えのないペダルを使うときは、AUXのときはSEND/RETURN LEVELのつまみ(INSERTのときは戻りの量、AUXのときは送りの量を調整する)で送る量を控えめにし、INSERTのときはペダル側の入力の設定を見直して、音が割れないところを探そう。",
      },
    },
    {
      id: "bass_preamp_pedal_di",
      order: 155,
      title: "ベース用プリアンプペダルのDI出力をPAへ、フォーン出力をステージのアンプへ送る(Darkglass Microtubes B7K Ultra V2)",
      category: "配線問題",
      hook: "ベーシストの足元にあるプリアンプペダルには、アンプへつなぐフォーンの出力のほかに、PAへ直接送るためのXLRの出力(DI)が付いていることが多い。これを使えば、会場のDIを借りなくても、自分で作った音をそのままPAへ渡せる。どの線をどこへつなぐか、そして電源の極性にも気をつけて配線しよう。",
      patch: {
        scenario:
          "あなたはライブハウスで演奏するベーシスト。ベース「Fender Jazz Bass」の出力(TS)から、足元のプリアンプペダル「Darkglass Microtubes B7K Ultra V2」のINPUTへ、TSのフォーンケーブルでつなぐ。B7K UltraのOUTPUT(φ6.3のフォーン)から、ステージのベースアンプ「Markbass Little Mark IV」のINPUTへ、TSのフォーンケーブルでつなぐ。B7K UltraのDIRECT OUT(XLR、バランス)から、ステージ上のステージボックス(PAのミキサーへつながる中継箱)のCH 5へ、XLRケーブルでつなぐ。電源は、9V・センターマイナス(プラグの中心がマイナス)のACアダプター「Boss PSA-100S2」を、B7K Ultraの9V DC INにつなぐ。B7K UltraのAUX IN(3.5mm)、PHONES(3.5mm)、USBは、この問題では使わない。",
        equipment: [
          { id: "bass", label: "Fender Jazz Bass", icon: "J-Bass", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "b7k",
            label: "Darkglass Microtubes B7K Ultra V2(ベース用プリアンプ)",
            icon: "B7K",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
              { id: "di", label: "DIRECT OUT (XLR・バランス)", type: "xlr", dir: "out" },
              { id: "phones", label: "PHONES (3.5mm)", type: "trs", dir: "out" },
              { id: "usb", label: "USB (Micro-B)", type: "usb", dir: "in" },
              { id: "dcin", label: "9V DC IN(センターマイナス)", type: "power", dir: "in" },
            ],
          },
          { id: "amp", label: "Markbass Little Mark IV(ベースアンプ)", icon: "LM IV", ports: [{ id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" }] },
          {
            id: "stagebox",
            label: "ステージボックス(PAミキサーへの中継)",
            icon: "BOX",
            ports: [
              { id: "ch5", label: "CH 5 (XLR)", type: "xlr", dir: "in" },
              { id: "ch6", label: "CH 6 (XLR)", type: "xlr", dir: "in" },
            ],
          },
          { id: "psu", label: "Boss PSA-100S2(9V ACアダプター)", icon: "PSA", ports: [{ id: "dcout", label: "DC 9V OUT(センターマイナス)", type: "power", dir: "out" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb", "power"],
        correctConnections: [
          { from: "bass.out", to: "b7k.in", cable: "ts" },
          { from: "b7k.out", to: "amp.in", cable: "ts" },
          { from: "b7k.di", to: "stagebox.ch5", cable: "xlr" },
          { from: "psu.dcout", to: "b7k.dcin", cable: "power" },
        ],
        explain:
          "ベースのPAへの送り方には、大きく分けて『ベースアンプのスピーカーにマイクを立てる』『DIでラインの音を送る』の2つがあり、ライブハウスでは両方を混ぜることも多い。B7K Ultraのようなプリアンプペダルは、歪み・EQ・音量の調整がひとつになっていて、本体にバランスのXLR出力(DIRECT OUT)を持っている。DIの役割(=楽器の出力を、ミキサーのマイク入力が受けやすいバランスの信号に変えて、長いケーブルでも雑音が乗りにくくする)を、ペダル自身が受け持ってくれるので、会場のDIを使わなくてもステージボックスへ直接送れる。しかも、自分で作った歪みやEQのかかった音がそのままPAへ届くので、どの会場でも同じ音を出しやすい。MASTERのつまみは、全体の音量であると同時に、DIの出力レベルの調整も兼ねていると説明書に書かれている。本番中にMASTERを大きく動かすと、PAへ送る音量も変わってしまうので、PAの担当者と相談してから決めよう。DIRECT OUTには、スピーカーキャビネットの響きを再現する機能(キャビネットシミュレーター)を切り替えるスイッチがある。アンプを通さない音は高い音が耳に痛く聞こえやすいので、オンにしておくと、アンプのスピーカーで鳴らしたような、まとまった音でPAへ送れる。また、DIRECT OUTには、アースの線を切り離して『ブーン』というハムノイズ(グラウンドループ)を断つためのグラウンドリフトのスイッチもあり、このスイッチは フォーンの OUTPUT には影響しないとされる。ノイズが出たときに試してみよう。足元のスイッチは2つあり、歪みだけをオン/オフするものと、ペダル全体をバイパス(素通し)するものに分かれている。電源は、9Vの『センターマイナス』を使う。プラグの見た目が同じでも、中心がプラスのアダプターや、電圧の違うアダプターを挿すと故障の原因になるので、アダプターに書かれた電圧と極性の印を必ず確かめよう。B7K Ultraは電池では動かないので、電源をつなぎ忘れると、ベースの音はどこからも出ない。",
      },
    },
    {
      id: "fm9_fc12_faslink_xlr",
      order: 156,
      title: "ギター用マルチエフェクターに、足元のコントローラーをXLRケーブル1本でつなぐ(Fractal Audio FM9 + FC-12)",
      category: "配線問題",
      hook: "ギター用のアンプシミュレーター(=本物のアンプの音をデジタルで再現する機材)を、ライブで足元から操作したい。FM9と専用のフットコントローラーFC-12は、なんとマイク用と同じXLRケーブル1本でつながる。ただし、そのXLR端子は音を出す端子ではない。音の出口と操作用の線を取り違えないように配線しよう。",
      patch: {
        scenario:
          "あなたはライブハウスで演奏するギタリスト。足元のアンプシミュレーター兼マルチエフェクター「Fractal Audio FM9」だけで音を作り、PAとステージの返し(モニター)の両方へ送りたい。ギター「Gibson Les Paul Standard」の出力から、FM9の INPUT 1(INSTRUMENT、フォーン)へ、TSのフォーンケーブルでつなぐ。FM9の背面の OUTPUT 1 L と R(XLR)から、ステージボックス(PAのミキサーへつながる中継箱)の CH 7 と CH 8 へ、XLRケーブルでつなぐ。足元の自分用の返しとして、パワードスピーカー(アンプ内蔵スピーカー)「Yamaha DXR10mkII」を1台だけ置く。FM9の OUTPUT 3 L(フォーン)から、DXR10mkIIの INPUT 1(XLR/フォーンのコンボ端子)へ、TRSのフォーンケーブルでつなぐ。足りない踏みスイッチを増やすため、フットコントローラー「Fractal Audio FC-12」を足す。FM9の FASLINK II 端子から、FC-12の FASLINK II 端子へ、XLRケーブルでつなぐ(FC-12の電源は、このケーブルを通してFM9から送られるので、ACアダプターは使わない)。ワウやボリューム操作用のエクスプレッションペダル「Fractal Audio EV-1」は、FC-12の PEDAL 1 へ、TRSのフォーンケーブルでつなぐ。FM9の OUTPUT 2 と USB、FC-12の FASLINK II THRU は、この問題では使わない。",
        equipment: [
          { id: "gtr", label: "Gibson Les Paul Standard", icon: "LP", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "fm9",
            label: "Fractal Audio FM9(アンプシミュレーター兼マルチエフェクター)",
            icon: "FM9",
            ports: [
              { id: "in1", label: "INPUT 1 (INSTRUMENT・フォーン)", type: "ts", dir: "in" },
              { id: "out1L", label: "OUTPUT 1 L (XLR)", type: "xlr", dir: "out" },
              { id: "out1R", label: "OUTPUT 1 R (XLR)", type: "xlr", dir: "out" },
              { id: "out2L", label: "OUTPUT 2 L (XLR)", type: "xlr", dir: "out" },
              { id: "out3L", label: "OUTPUT 3 L (フォーン・Humbuster)", type: "trs", dir: "out" },
              { id: "faslink", label: "FASLINK II (XLR・フットコントローラー専用)", type: "xlr", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "in" },
            ],
          },
          {
            id: "fc12",
            label: "Fractal Audio FC-12(フットコントローラー)",
            icon: "FC-12",
            ports: [
              { id: "faslink", label: "FASLINK II (XLR)", type: "xlr", dir: "in" },
              { id: "pedal1", label: "PEDAL 1 (フォーン)", type: "trs", dir: "in" },
              { id: "thru", label: "FASLINK II THRU (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "ev1", label: "Fractal Audio EV-1(エクスプレッションペダル)", icon: "EV-1", ports: [{ id: "out", label: "EXPRESSION OUT (フォーン)", type: "trs", dir: "out" }] },
          {
            id: "stagebox",
            label: "ステージボックス(PAミキサーへの中継)",
            icon: "BOX",
            ports: [
              { id: "ch7", label: "CH 7 (XLR)", type: "xlr", dir: "in" },
              { id: "ch8", label: "CH 8 (XLR)", type: "xlr", dir: "in" },
            ],
          },
          { id: "wedge", label: "Yamaha DXR10mkII(パワードスピーカー・足元の返し)", icon: "DXR10", ports: [{ id: "in1", label: "INPUT 1 (XLR/フォーン コンボ)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb", "power", "midi"],
        correctConnections: [
          { from: "gtr.out", to: "fm9.in1", cable: "ts" },
          { from: "fm9.out1L", to: "stagebox.ch7", cable: "xlr" },
          { from: "fm9.out1R", to: "stagebox.ch8", cable: "xlr" },
          { from: "fm9.out3L", to: "wedge.in1", cable: "trs" },
          { from: "fm9.faslink", to: "fc12.faslink", cable: "xlr" },
          { from: "ev1.out", to: "fc12.pedal1", cable: "trs" },
        ],
        explain:
          "この配線のいちばんの落とし穴は、FM9の背面にXLRの端子が何個も並んでいること。OUTPUT 1 と OUTPUT 2 のXLRは音の出口だが、FASLINK II は、フットコントローラーとやりとりするための専用の端子で、音は出てこない。Fractal Audioは、FC-12とFM9は『ふつうのXLRケーブル1本』で双方向にやりとりでき、1台目のFCにはFASLINK IIを通して電源も送られると説明している。マイクケーブルがそのまま使えるのは便利だが、逆に言えば、FASLINK IIの線をステージボックスへ挿してしまうミスも起こりやすい。説明書でも、FASLINK II はFCシリーズ専用で、ほかの機材とは互換性がないと注意されている。ステージで線を挿す前に、端子の表示を指で確かめるくせをつけよう。音の出口は、PA用とモニター用で分けるのが基本。OUTPUT 1 はメインの出力で、XLRとフォーンの両方の端子を持つ。ここではXLRでステージボックスへ送り、PAに左右(ステレオ)で届ける。足元の返しは、FM9の別の出力(OUTPUT 3)から送っている。こうすると、PAへ送る音量を変えずに、自分の返しの音量や音色だけを変えられる(どの出力に何を送るかは、FM9の中のルーティングや出力ごとの設定で決める)。FM9のフォーンの出力には、Humbuster(ハムバスター)という、グラウンドループ(=機材どうしのアースの電位の差でブーンというノイズが出る現象)を減らす仕組みが付いている。Humbusterの効果を生かすには、FM9側がTRSになったケーブルを使うとされる。今回の返しのスピーカーはバランス入力なので、TRSのケーブルでつなげばよい。エクスプレッションペダル(=踏み込む角度でワウやボリュームを連続的に操作するペダル)は、TRSのケーブルでFC-12のPEDAL端子へつなぐ。FM9本体のPEDAL端子へ直接つなぐこともできるが、足元のコントローラー側にまとめておくと、FM9本体を足元から離れた場所に置いたときも、ペダルの線を長く引き回さずにすむ。つないだら、FM9の設定画面で、どのペダル端子をどのつまみの操作に使うかを割り当て、ペダルの踏み込みの端から端までを覚えさせる作業(キャリブレーション)をしておこう。",
      },
    },
    {
      id: "bricasti_m7_aes_digital_insert",
      order: 157,
      title: "ハードウェアのリバーブを、デジタル(AES/EBU)のまま送って返す(Bricasti M7 + RME Fireface UFX III)",
      category: "配線問題",
      hook: "名機と呼ばれるハードウェアのリバーブを、ミックスの外部エフェクトとして使いたい。アナログでつなぐこともできるが、オーディオインターフェースとリバーブの両方にAES/EBU(=業務用のデジタル音声の規格)の端子があるなら、デジタルのまま往復させられる。見た目はXLRと同じ端子なので、どのケーブルを選ぶかと、どちらの機材が『時計役』になるかに気をつけて配線しよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオでミックスをしている。オーディオインターフェース「RME Fireface UFX III」を使っていて、ハードウェアのリバーブ「Bricasti Design M7」を、DAWのセンド(=トラックの音の一部を分けてエフェクトへ送る経路)のリバーブとして使いたい。M7の背面には、アナログの入出力(XLR)と、AES/EBUのデジタル入出力(XLR)の両方がある。今回はデジタルでつなぐ。UFX IIIの AES/EBU OUT から、M7の AES IN へ、AES/EBU用のデジタルケーブル(110Ωのケーブル)でつなぐ。M7の AES OUT から、UFX IIIの AES/EBU IN へ、同じくAES/EBU用のケーブルでつなぐ。M7は、メニューで入力をデジタル(AES)に切り替えておく。UFX IIIのクロック(=デジタル音声のタイミングを合わせる基準の時計)は内部(マスター)のままにして、M7は送られてきたAESの信号に合わせて動かす。モニタースピーカー「Genelec 8030C」2台へは、UFX IIIの背面の OUTPUT 1 と OUTPUT 2(XLR)から、XLRケーブルでつなぐ。M7のアナログ入出力は、この問題では使わない。",
        equipment: [
          {
            id: "ufx",
            label: "RME Fireface UFX III(オーディオインターフェース)",
            icon: "UFX III",
            ports: [
              { id: "aesOut", label: "AES/EBU OUT (XLR)", type: "aes", dir: "out" },
              { id: "aesIn", label: "AES/EBU IN (XLR)", type: "aes", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR)", type: "xlr", dir: "out" },
              { id: "wcOut", label: "WORD CLOCK OUT (BNC)", type: "wordclock", dir: "out" },
            ],
          },
          {
            id: "m7",
            label: "Bricasti Design M7(ステレオ・リバーブ)",
            icon: "M7",
            ports: [
              { id: "aesIn", label: "AES IN (XLR)", type: "aes", dir: "in" },
              { id: "aesOut", label: "AES OUT (XLR)", type: "aes", dir: "out" },
              { id: "anInL", label: "ANALOG IN L (XLR)", type: "xlr", dir: "in" },
              { id: "anInR", label: "ANALOG IN R (XLR)", type: "xlr", dir: "in" },
              { id: "anOutL", label: "ANALOG OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "anOutR", label: "ANALOG OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spkL", label: "Genelec 8030C(左)", icon: "8030C L", ports: [{ id: "in", label: "ANALOG IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Genelec 8030C(右)", icon: "8030C R", ports: [{ id: "in", label: "ANALOG IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "aes", "wordclock", "optical", "trs"],
        correctConnections: [
          { from: "ufx.aesOut", to: "m7.aesIn", cable: "aes" },
          { from: "m7.aesOut", to: "ufx.aesIn", cable: "aes" },
          { from: "ufx.out1", to: "spkL.in", cable: "xlr" },
          { from: "ufx.out2", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "AES/EBUは、1本のケーブルで左右2チャンネルのデジタル音声を送れる業務用の規格で、端子はマイクと同じXLRを使う。だから、行き(UFX III → M7)と帰り(M7 → UFX III)の2本だけで、ステレオのリバーブを往復させられる。アナログでつなぐと、送るときにデジタル→アナログ、戻すときにアナログ→デジタルの変換がそれぞれ入るが、デジタルのままなら変換を挟まないので、音の劣化やレベル合わせの手間が少ない。注意したいのはケーブル。AES/EBUは、インピーダンス(=ケーブルの電気的な性質を表す値)が110Ωのケーブルを使う規格になっている。マイク用のXLRケーブルでも短ければ音が出てしまうことがあるが、長くなるほど信号が乱れて、プツプツというノイズや音切れの原因になりやすい。見た目が同じでも、デジタル用のケーブルを選ぼう。もう1つの大事な点が『時計役(クロックのマスター)』を1台に決めること。デジタルの機材どうしは、1秒間に何回音を記録するか(サンプルレート)のタイミングをぴったりそろえないと、ノイズや音切れが起きる。今回はUFX IIIを内部クロックのマスターにして、M7は送られてきたAESの信号に合わせて動く。Bricastiは、M7が入ってくる信号のサンプルレート(44.1kHz〜192kHz)に自動で合わせると説明している。UFX IIIは、M7から戻ってくるAESの信号も、自分のクロックで動いたM7が返してきたものなので、そのまま受け取れる。もし両方をマスターにしたり、UFX IIIをAESに同期させる設定にしてしまうと、お互いがお互いに合わせようとして、同期が取れなくなることがある。今回は2台だけなので、ワードクロックのケーブル(=時計の信号だけを送る専用の線)はいらない。DAW側では、UFX IIIのAESの出力をセンドの行き先にし、AESの入力を新しいステレオのトラックで受けて、DAWに入っているハードウェア・インサート(=外部機材を通す)機能などで遅れ(レイテンシー)を補正しておくと、リバーブの立ち上がりがずれない。M7の中では、原音とリバーブ音の混ぜ具合を『リバーブ音だけ』にしておくのが、センドで使うときの基本だ。",
      },
    },
    {
      id: "push3_standalone_live_minilogue",
      order: 158,
      title: "パソコンなしのライブで、Push 3から外部シンセを鳴らして、音をまとめてPAへ送る(Ableton Push 3 スタンドアローン + Korg minilogue xd)",
      category: "配線問題",
      hook: "Ableton Push 3のスタンドアローン版は、パソコンなしでAbleton Liveの曲を動かせる。外部のシンセもPush 3から演奏させ、その音をPush 3に戻して、まとめてPAへ送ってみよう。Push 3のMIDI端子は、よく見る丸い5ピンではなく、イヤホンと同じ小さな3.5mmの端子。変換アダプターの種類にも気をつけて配線しよう。",
      patch: {
        scenario:
          "あなたは小さなクラブで、パソコンを使わずにライブをする。曲はPush 3(スタンドアローン)の中のAbleton Liveで動かし、シンセのフレーズだけは、外部のアナログシンセ「Korg minilogue xd」をPush 3から演奏させたい。Push 3の背面の MIDI OUT(3.5mmのTRS端子)に、TRS-MIDIの変換アダプター(Type A)を挿し、その5ピンDIN側から、minilogue xdの MIDI IN へ、MIDIケーブルでつなぐ。minilogue xdの OUTPUT L/MONO と R(φ6.3、アンバランス)から、Push 3の INPUT 1 と INPUT 2(フォーン)へ、TSのフォーンケーブルでつなぐ(Push 3の入力の設定はラインにする)。Push 3の OUTPUT 1 と OUTPUT 2(フォーン・バランス)から、ステージボックスの CH 9 と CH 10(XLR/フォーンのコンボ端子)へ、TRSのフォーンケーブルでつなぐ。サスティンペダル「Roland DP-10」を、Push 3の PEDAL 1 へつなぐ(DP-10のケーブルはTSのフォーン)。本番は1時間を超えるので、内蔵バッテリーだけに頼らず、Push 3付属の電源アダプターを Push 3の DC IN につなぐ。Push 3のヘッドホン端子と MIDI IN、minilogue xdの MIDI OUT は、この問題では使わない。",
        equipment: [
          {
            id: "push",
            label: "Ableton Push 3(スタンドアローン)",
            icon: "Push 3",
            ports: [
              { id: "midiOut", label: "MIDI OUT(3.5mm TRS → 変換アダプターのDIN側)", type: "midi", dir: "out" },
              { id: "midiIn", label: "MIDI IN(3.5mm TRS → 変換アダプターのDIN側)", type: "midi", dir: "in" },
              { id: "in1", label: "INPUT 1 (フォーン)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (フォーン)", type: "ts", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (フォーン・バランス)", type: "trs", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (フォーン・バランス)", type: "trs", dir: "out" },
              { id: "phones", label: "HEADPHONES (フォーン)", type: "trs", dir: "out" },
              { id: "pedal1", label: "PEDAL 1 (フォーン)", type: "ts", dir: "in" },
              { id: "dcin", label: "DC IN(電源)", type: "power", dir: "in" },
            ],
          },
          {
            id: "xd",
            label: "Korg minilogue xd(アナログシンセ)",
            icon: "xd",
            ports: [
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
              { id: "outL", label: "OUTPUT L/MONO (φ6.3・アンバランス)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (φ6.3・アンバランス)", type: "ts", dir: "out" },
            ],
          },
          { id: "pedal", label: "Roland DP-10(サスティンペダル)", icon: "DP-10", ports: [{ id: "out", label: "プラグ (TSフォーン)", type: "ts", dir: "out" }] },
          {
            id: "stagebox",
            label: "ステージボックス(PAミキサーへの中継)",
            icon: "BOX",
            ports: [
              { id: "ch9", label: "CH 9 (XLR/フォーン コンボ)", type: "trs", dir: "in" },
              { id: "ch10", label: "CH 10 (XLR/フォーン コンボ)", type: "trs", dir: "in" },
            ],
          },
          { id: "psu", label: "Push 3付属の電源アダプター", icon: "PSU", ports: [{ id: "dcout", label: "DC OUT", type: "power", dir: "out" }] },
        ],
        cablePalette: ["midi", "ts", "trs", "xlr", "usb", "power", "cv"],
        correctConnections: [
          { from: "push.midiOut", to: "xd.midiIn", cable: "midi" },
          { from: "xd.outL", to: "push.in1", cable: "ts" },
          { from: "xd.outR", to: "push.in2", cable: "ts" },
          { from: "push.out1", to: "stagebox.ch9", cable: "trs" },
          { from: "push.out2", to: "stagebox.ch10", cable: "trs" },
          { from: "pedal.out", to: "push.pedal1", cable: "ts" },
          { from: "psu.dcout", to: "push.dcin", cable: "power" },
        ],
        explain:
          "Push 3のスタンドアローン版は、それ自体がAbleton Liveを動かすコンピューターであり、オーディオインターフェース(=音の入出力の機材)でもある。だから、外部シンセを『Push 3から演奏させる(MIDI OUT)』『シンセの音をPush 3に戻す(INPUT)』『全部まとめてPAへ送る(OUTPUT)』という3つの流れを、Push 3を中心に組める。シンセの音をいったんPush 3に入れておくと、Live の中でエフェクトをかけたり、曲の他のパートと一緒に音量のバランスを取ってから、2本の線でPAへ渡せる。PAの担当者にとっても、受け取るチャンネルが少ないほうが扱いやすい。MIDIの端子には注意が必要。Push 3の MIDI IN/OUT は、3.5mmのTRS端子で、Sound On Soundのレビューでは『Type A』の方式だと紹介されている。TRS-MIDIには、Type A と Type B という、線のつなぎ方が違う2つの方式がある。違う方式のアダプターを使うと、形はぴったり挿さるのに信号が届かない。手元のアダプターが Type A かどうかを確かめよう。MIDIは、送る側の MIDI OUT から受ける側の MIDI IN へ、という向きでつなぐ。minilogue xd側では、Push 3が送ってくるMIDIのチャンネルと、minilogue xdが受け取るチャンネルをそろえておく。シンセの出力はアンバランスのラインレベルなので、TSのケーブルで Push 3の入力へつなぎ、Push 3の入力の設定をラインにする(楽器用のインストゥルメント設定のままだと、音が大きすぎてひずみやすい)。Push 3の出力はバランスなので、TRSのケーブルでステージボックスのコンボ端子のフォーン側へ挿せば、長く引き回しても雑音が乗りにくい(ステージボックスまでの距離が長いときや、会場の入力がXLRしかないときは、間にDIを挟む)。Ableton によると、内蔵バッテリーで動かせるのは2〜2.5時間ほど。リハーサルから本番まで電池だけで乗り切るのは心もとないので、コンセントが使える場所では電源アダプターをつないでおこう。Ableton のよくある質問では、PEDAL端子でサスティンペダルは使えるが、エクスプレッションペダルは使えないと案内されている。PEDAL端子は、設定によってCV(=モジュラーシンセなどを動かす電圧の信号)を出す端子にもなる。",
      },
    },
    {
      id: "wired_iem_drummer_fischer",
      order: 159,
      title: "ドラマーのイヤモニを有線で組み、クリックとバンドの音量を手元で混ぜる(Fischer Amps In-Ear Amp 2)",
      category: "配線問題",
      hook: "ドラマーはステージの奥でほとんど動かないので、イヤモニ(=耳に入れるイヤホン型のモニター)はワイヤレスでなくても困らない。有線のイヤモニ用アンプを使えば、電波の混信や電池切れの心配がない。しかも、バンドの音とクリック(=テンポを刻むメトロノームの音)を別々の線で受ければ、ドラマーが自分の手元でバランスを変えられる。どの線をどこへ挿すか配線しよう。",
      patch: {
        scenario:
          "あなたはバンドのドラマー。同期の音源(=あらかじめ録音しておき、ライブで一緒に流す音)を使うので、クリックを聞きながら演奏する。PAのミキサーからは、2つのモニター用の送りを用意してもらった。MIX 1 はバンド全体の音(ドラムの返しを含む)、MIX 2 はクリックだけ。この2つは、ステージボックス(PAのミキサーとステージをつなぐ中継箱)の RETURN 1 と RETURN 2(XLRの出力)から出てくる。ステージボックスの RETURN 1 から、ドラムの横に置いた有線のイヤモニ用アンプ「Fischer Amps In-Ear Amp 2」の INPUT CH 1(XLR/フォーンのコンボ端子)へ、XLRケーブルでつなぐ。ステージボックスの RETURN 2 から、In-Ear Amp 2 の INPUT CH 2 へ、XLRケーブルでつなぐ。In-Ear Amp 2 は、2つの入力を混ぜて両耳に送るモードにする。イヤホン「Shure SE215」は、φ6.3の変換プラグを付けて、In-Ear Amp 2 のヘッドホン出力 PHONES 1 へ挿す(このイヤホンのケーブルの延長には、TRSのフォーンケーブルを使う)。In-Ear Amp 2 の電源ケーブルを、ステージの電源タップにつなぐ。In-Ear Amp 2 の LINK OUT CH 1 / CH 2(XLR)、SHAKER の出力、正面の AUX IN は、この問題では使わない。",
        equipment: [
          {
            id: "stagebox",
            label: "ステージボックス(PAミキサーからのモニター送り)",
            icon: "BOX",
            ports: [
              { id: "ret1", label: "RETURN 1 (XLR) ← MIX 1:バンドの音", type: "xlr", dir: "out" },
              { id: "ret2", label: "RETURN 2 (XLR) ← MIX 2:クリック", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "iem",
            label: "Fischer Amps In-Ear Amp 2(有線のイヤモニ用アンプ)",
            icon: "IEA 2",
            ports: [
              { id: "in1", label: "INPUT CH 1 (XLR/フォーン コンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT CH 2 (XLR/フォーン コンボ)", type: "xlr", dir: "in" },
              { id: "link1", label: "LINK OUT CH 1 (XLR)", type: "xlr", dir: "out" },
              { id: "link2", label: "LINK OUT CH 2 (XLR)", type: "xlr", dir: "out" },
              { id: "phones1", label: "PHONES 1 (フォーン)", type: "trs", dir: "out" },
              { id: "shaker", label: "SHAKER LINE OUT (フォーン)", type: "ts", dir: "out" },
              { id: "acin", label: "電源 (AC IN)", type: "power", dir: "in" },
            ],
          },
          { id: "ear", label: "Shure SE215(イヤホン・φ6.3変換プラグ付き)", icon: "SE215", ports: [{ id: "in", label: "ステレオプラグ", type: "trs", dir: "in" }] },
          { id: "tap", label: "ステージの電源タップ", icon: "AC", ports: [{ id: "out", label: "コンセント", type: "power", dir: "out" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "rf", "power"],
        correctConnections: [
          { from: "stagebox.ret1", to: "iem.in1", cable: "xlr" },
          { from: "stagebox.ret2", to: "iem.in2", cable: "xlr" },
          { from: "iem.phones1", to: "ear.in", cable: "trs" },
          { from: "tap.out", to: "iem.acin", cable: "power" },
        ],
        explain:
          "ワイヤレスのイヤモニは、送信機と受信機(ベルトパック)の間を電波で飛ばすので、動き回るボーカルやギターには便利だが、電波の周波数の管理や、受信機の電池の残りに気を配る必要がある。ドラマーやキーボーディストのように、演奏中に持ち場を離れないパートなら、有線のイヤモニ用アンプで十分なことが多い。音が電波を通らないので、混信や音切れの心配がなく、ワイヤレスの機材より安く組めることも多い。ポイントは、バンドの音とクリックを1本にまとめてもらわず、『別々の送り(MIX 1 と MIX 2)』で受け取っていること。In-Ear Amp 2 は入力が2つあり、入力ごとに音量(ゲイン)のつまみがある。2つの入力を混ぜて両耳に送るモードにすれば、『今日はクリックをもう少し大きく』という調整を、本番中でもPAの担当者に頼まずに自分の手元でできる。片方の入力を左耳、もう片方を右耳に分けて聞くモードもあるとされるが、片耳にクリックだけが聞こえる状態は疲れやすいので、まずは混ぜるモードから試そう。LINK OUT は、入ってきた信号をそのまま次の機材へ渡すための出口。たとえばベーシストも同じバンドの音とクリックを聞きたいなら、LINK OUT から2台目のイヤモニ用アンプへつなげば、PAのミキサーの送りを増やさずに済む(ただし、その場合は2人が同じ送りを聞くことになり、音のバランスはそれぞれの手元で調整する)。SHAKER の出力は、椅子に取り付けて低音を体で感じる振動装置(ボディーソニック)をつなぐためのもので、今回は使わない。イヤモニで気をつけたいのは音量。イヤホンは耳のすぐ近くで鳴るので、大きすぎると耳を傷めやすい。In-Ear Amp 2 には、急に大きな音が出たときに出力を抑えるリミッターが付いているとされるが、それに頼りきらず、最初は音量を絞った状態でイヤホンを耳に入れ、少しずつ上げていこう。電源を入れる順番は、ミキサー → イヤモニ用アンプ、切るときはその逆が基本。イヤホンを耳に入れたまま電源を入れ切りすると、『ボツッ』という大きな音が耳に直接入ることがあるので、電源の操作はイヤホンを外してから行う。",
      },
    },
    {
      id: "h90_mono_synth_stereo_line",
      order: 160,
      title: "モノラルのシンセを、ギター用のマルチエフェクターでステレオに広げて録る(Novation Bass Station II + Eventide H90)",
      category: "配線問題",
      hook: "Eventide H90は、ギタリストの足元でおなじみの空間系(=ディレイやリバーブなど、音に広がりを足すエフェクト)の機材だが、入出力をライン用に切り替えれば、シンセやスタジオの機材にも使える。モノラルのシンセを1本で入れて、ステレオの2本で戻し、DAWのテンポにディレイを合わせるところまで配線しよう。",
      patch: {
        scenario:
          "あなたは自宅で打ち込みの曲を作っている。モノラル出力のアナログシンセ「Novation Bass Station II」のリード音に、ギター用のマルチエフェクター「Eventide H90」でステレオのディレイとリバーブをかけて、オーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」で録音したい。Bass Station IIの演奏データ(MIDI)は、DAWから送る。Scarlett 4i4の MIDI OUT(5ピンDIN)から、Bass Station IIの MIDI IN へ、MIDIケーブルでつなぐ。Bass Station IIの LINE OUT(φ6.3・モノラル)から、H90の INPUT 1 へ、TSのフォーンケーブルでつなぐ。H90の OUTPUT 1 と OUTPUT 2 から、Scarlett 4i4の背面の LINE INPUT 3 と LINE INPUT 4 へ、TSのフォーンケーブルでつなぐ(H90の INPUT 1、OUTPUT 1、OUTPUT 2 は、設定でラインレベルにしておく)。ディレイの速さをDAWのテンポに合わせるため、H90の USB-C 端子を、パソコンのUSB端子へ、USBケーブルでつなぐ(DAWから、USB経由でMIDIクロック(=テンポの情報)を送る)。Scarlett 4i4の USB-C 端子も、パソコンのもう1つのUSB端子へ、USBケーブルでつなぐ。H90の電源には、付属の 12V のACアダプターを使う。H90の INPUT 2、EXP/CTL、MIDI DIN の端子、Bass Station IIのヘッドホン端子は、この問題では使わない。",
        equipment: [
          {
            id: "bs2",
            label: "Novation Bass Station II(モノラルのアナログシンセ)",
            icon: "BS II",
            ports: [
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "lineOut", label: "LINE OUT (φ6.3・モノラル)", type: "ts", dir: "out" },
              { id: "phones", label: "HEADPHONES (φ6.3)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "h90",
            label: "Eventide H90(マルチエフェクター)",
            icon: "H90",
            ports: [
              { id: "in1", label: "INPUT 1 (TSフォーン・ラインに設定)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (TSフォーン)", type: "ts", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (TSフォーン・ラインに設定)", type: "ts", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (TSフォーン・ラインに設定)", type: "ts", dir: "out" },
              { id: "exp", label: "EXP/CTL 1 (TRSフォーン)", type: "trs", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
              { id: "dcin", label: "DC IN 12V(センタープラス)", type: "power", dir: "in" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
              { id: "in3", label: "LINE INPUT 3 (フォーン)", type: "ts", dir: "in" },
              { id: "in4", label: "LINE INPUT 4 (フォーン)", type: "ts", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          {
            id: "pc",
            label: "パソコン(DAW)",
            icon: "PC",
            ports: [
              { id: "usb1", label: "USB 1", type: "usb", dir: "in" },
              { id: "usb2", label: "USB 2", type: "usb", dir: "in" },
            ],
          },
          { id: "psu", label: "H90付属のACアダプター(12V・センタープラス)", icon: "12V", ports: [{ id: "dcout", label: "DC OUT 12V", type: "power", dir: "out" }] },
        ],
        cablePalette: ["ts", "trs", "midi", "usb", "power", "xlr"],
        correctConnections: [
          { from: "scarlett.midiOut", to: "bs2.midiIn", cable: "midi" },
          { from: "bs2.lineOut", to: "h90.in1", cable: "ts" },
          { from: "h90.out1", to: "scarlett.in3", cable: "ts" },
          { from: "h90.out2", to: "scarlett.in4", cable: "ts" },
          { from: "h90.usb", to: "pc.usb1", cable: "usb" },
          { from: "scarlett.usb", to: "pc.usb2", cable: "usb" },
          { from: "psu.dcout", to: "h90.dcin", cable: "power" },
        ],
        explain:
          "この配線の主役は『モノラルで入れて、ステレオで出す』という使い方。Bass Station IIの出力は1本(モノラル)だが、H90のステレオのディレイやリバーブは、左右で違う響きを作って音を広げる。だから、入力は INPUT 1 の1本だけ、出力は OUTPUT 1 と 2 の2本を使い、DAWでは2本をステレオのトラック1つとして録音する。H90の説明書では、入力と出力はそれぞれ『楽器レベル』と『ラインレベル』を切り替えられ、ラインに設定した端子は背面のランプで分かるようになっている。ギター用の初期設定のままシンセのライン信号を入れると、入力が大きすぎて音がひずみやすく、逆に出力を楽器レベルのままにするとオーディオインターフェースに届く音が小さくなる。シンセやスタジオの機材と組み合わせるときは、まず入出力をラインに切り替えよう。H90の端子は、すべてアンバランスのTS(=チップとスリーブの2極)なので、TSのケーブルでつなぐ。Scarlettの入力はTRSにも対応しているが、TSのケーブルを挿せばアンバランスの信号としてそのまま受けられる。ディレイの繰り返しの間隔を曲のテンポにぴったり合わせるには、DAWからMIDIクロック(=テンポを知らせる信号)を送る。H90は、MIDI DIN IN のほか、USB経由でもMIDIを受け取れると説明されているので、今回はUSBケーブル1本で済ませている(DAWの設定で、H90あてにMIDIクロックを送る項目をオンにする)。Bass Station IIへの演奏データは、Scarlett 4i4の MIDI OUT から5ピンDINのMIDIケーブルで送る。電源は要注意。多くのギター用ペダルは9V・センターマイナスだが、Eventideの説明書では、H90は付属の12V・1A、センタープラスのアダプターを使うように書かれている。プラグの形が同じでも、ほかのペダル用の電源を流用すると故障の原因になるので、付属品を使うか、仕様が同じことを必ず確かめよう。",
      },
    },
    {
      id: "rhodes_stage_di_thru_twin",
      order: 161,
      title: "電源のないエレピ、Fender Rhodesを、DIのTHRUでアンプへ、XLRでPAへ送る(Rhodes Mark I Stage + Radial J48 + Fender Twin Reverb)",
      category: "配線問題",
      hook: "ビンテージのエレクトリックピアノ「Fender Rhodes」のステージモデルは、コンセントにつながず、金属の棒が鳴る振動をピックアップ(=振動を電気信号に変えるマイクのような部品)で拾うだけの楽器。エレキギターと同じく信号がとても繊細なので、そのまま長いケーブルでPAへ送るのは苦手だ。DIを1台挟んで、ステージのアンプとPAの両方へ届けよう。",
      patch: {
        scenario:
          "あなたはソウルバンドのキーボーディスト。ライブハウスに「Rhodes Mark I Stage 73」を持ち込んだ。Rhodesの音は、ステージ上のギターアンプ「Fender '65 Twin Reverb」で鳴らしつつ、PAへも送りたい。RhodesのOUTPUT(フォーン)から、DI「Radial J48」の INPUT へ、TSのフォーンケーブルでつなぐ。J48の THRU から、Twin Reverbの INPUT 1(Vibrato チャンネル)へ、TSのフォーンケーブルでつなぐ。J48の OUTPUT(XLR)から、ステージボックスの CH 11 へ、XLRケーブルでつなぐ。J48は、PAのミキサーのCH 11のファンタム電源(48V)で動かす。アンプの響きも混ぜたいので、Twin Reverbのスピーカーの前に立てたマイク「Shure SM57」から、ステージボックスの CH 12 へ、XLRケーブルでつなぐ。Twin Reverbの電源ケーブルは、ステージの電源タップにつなぐ。Rhodes本体には電源の端子はない。Twin Reverbの INPUT 2 と、ステージボックスの CH 13 は、この問題では使わない。",
        equipment: [
          { id: "rhodes", label: "Rhodes Mark I Stage 73(エレクトリックピアノ)", icon: "Rhodes", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "di",
            label: "Radial J48(アクティブDI)",
            icon: "J48",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "thru", label: "THRU (フォーン)", type: "ts", dir: "out" },
              { id: "out", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "twin",
            label: "Fender '65 Twin Reverb(ギターアンプ)",
            icon: "Twin",
            ports: [
              { id: "in1", label: "VIBRATO INPUT 1 (フォーン)", type: "ts", dir: "in" },
              { id: "in2", label: "VIBRATO INPUT 2 (フォーン)", type: "ts", dir: "in" },
              { id: "acin", label: "電源プラグ", type: "power", dir: "in" },
            ],
          },
          { id: "sm57", label: "Shure SM57(アンプ用のマイク)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "stagebox",
            label: "ステージボックス(PAミキサーへの中継)",
            icon: "BOX",
            ports: [
              { id: "ch11", label: "CH 11 (XLR)", type: "xlr", dir: "in" },
              { id: "ch12", label: "CH 12 (XLR)", type: "xlr", dir: "in" },
              { id: "ch13", label: "CH 13 (XLR)", type: "xlr", dir: "in" },
            ],
          },
          { id: "tap", label: "ステージの電源タップ", icon: "AC", ports: [{ id: "out", label: "コンセント", type: "power", dir: "out" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker", "power"],
        correctConnections: [
          { from: "rhodes.out", to: "di.in", cable: "ts" },
          { from: "di.thru", to: "twin.in1", cable: "ts" },
          { from: "di.out", to: "stagebox.ch11", cable: "xlr" },
          { from: "sm57.out", to: "stagebox.ch12", cable: "xlr" },
          { from: "tap.out", to: "twin.acin", cable: "power" },
        ],
        explain:
          "Rhodesのステージモデルは、電源を使わない『パッシブ』の楽器。鍵盤を弾くとハンマーが金属の棒をたたき、その振動をピックアップが電気の信号に変える。エレキギターと同じで、出てくる信号は小さく、インピーダンス(=信号の流れにくさを表す値)が高い。こういう信号をそのまま何十メートルもあるケーブルでPAまで送ると、雑音が乗ったり、高い音がこもったりしやすい。そこでDIを挟み、PAのミキサーが受けやすいバランスの信号(XLR)に変えて送る。パッシブの楽器は、受ける側の入力インピーダンスが低いと高い音が削られやすいとされるため、電源で動くアクティブDIを選ぶことが多い。J48はファンタム電源(=ミキサーからマイクケーブルを通して送られる48Vの電気)で動くので、PAの担当者にCH 11のファンタム電源をオンにしてもらう必要がある。オンにし忘れると、PAには何も届かない。J48の THRU は、INPUT に入ってきた信号をそのまま外へ出す端子。ここからアンプへつなげば、1本の楽器の出力を『ステージのアンプ』と『PA』の2か所へ分けられる。Rhodesの音作りで定番なのが、Fender のギターアンプで鳴らすこと。真空管アンプの温かいひずみや、Vibrato チャンネルのトレモロ(=音量が周期的に揺れる効果)、スプリングリバーブは、Rhodesと相性がよいとされる。PA側では、DIで送ったまっすぐな音(CH 11)と、アンプにマイクを立てた音(CH 12)を混ぜて、輪郭とアンプの味わいのバランスを決める。2つの音を混ぜたときに低音が薄くなるなら、どちらかの位相(=波の向き)を反転すると改善することがある。アンプから『ブーン』というハムノイズが出るときは、J48のグラウンドリフトのスイッチ(=アースの線を切り離して、ノイズの原因になる電気の通り道を断つ)を試してみよう。Rhodes本体には電源の端子がないので、電源をつなぐのはアンプだけでよい。",
      },
    },
    {
      id: "clavinova_midi_and_audio_record",
      order: 162,
      title: "電子ピアノの演奏を、MIDIと音の両方でパソコンに録る(Yamaha Clavinova CLP-835 + Scarlett 2i2)",
      category: "配線問題",
      hook: "自宅の電子ピアノでピアノのパートを弾いて、DAWに録りたい。電子ピアノには、『どの鍵盤をどの強さで弾いたか』という演奏データ(MIDI)を送る端子と、ピアノの音そのものを送る端子の両方がある。2種類を同時に録っておけば、あとで音色を差し替えることも、電子ピアノの音をそのまま使うこともできる。どの端子がどちらの役目かを見分けて配線しよう。",
      patch: {
        scenario:
          "あなたは自宅で作曲をしている。電子ピアノ「Yamaha Clavinova CLP-835」で弾いたピアノのパートを、DAWに『MIDI』と『音(オーディオ)』の両方で録りたい。CLP-835の USB TO HOST(USB Type B)から、パソコンのUSB端子へ、USBケーブルでつなぐ(演奏データ=MIDIをパソコンへ送る)。CLP-835の AUX OUT L/L+R と R(フォーン・アンバランス)から、オーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」の INPUT 1 と INPUT 2(XLR/フォーンのコンボ端子)へ、TSのフォーンケーブルでつなぐ(Scarlettの入力はラインの設定にする)。Scarlett 2i2の USB-C 端子から、パソコンのもう1つのUSB端子へ、USBケーブルでつなぐ。Scarlett 2i2の LINE OUTPUT L と R(TRS・バランス)から、モニタースピーカー「Yamaha HS5」の左と右の INPUT(XLR/フォーンのコンボ端子)へ、TRSのフォーンケーブルでつなぐ。CLP-835の電源は、付属のACアダプターを DC IN につなぐ。CLP-835の USB TO DEVICE、AUX IN、ヘッドホン端子は、この問題では使わない。",
        equipment: [
          {
            id: "clp",
            label: "Yamaha Clavinova CLP-835(電子ピアノ)",
            icon: "CLP-835",
            ports: [
              { id: "usbHost", label: "USB TO HOST (Type B)", type: "usb", dir: "out" },
              { id: "usbDevice", label: "USB TO DEVICE (Type A・USBメモリー用)", type: "usb", dir: "out" },
              { id: "auxOutL", label: "AUX OUT L/L+R (フォーン)", type: "ts", dir: "out" },
              { id: "auxOutR", label: "AUX OUT R (フォーン)", type: "ts", dir: "out" },
              { id: "auxIn", label: "AUX IN (3.5mmステレオミニ)", type: "trs", dir: "in" },
              { id: "phones", label: "PHONES (φ6.3ステレオ)", type: "trs", dir: "out" },
              { id: "dcin", label: "DC IN (16V)", type: "power", dir: "in" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "outL", label: "LINE OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "LINE OUTPUT R (TRS)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          {
            id: "pc",
            label: "パソコン(DAW)",
            icon: "PC",
            ports: [
              { id: "usb1", label: "USB 1", type: "usb", dir: "in" },
              { id: "usb2", label: "USB 2", type: "usb", dir: "in" },
            ],
          },
          { id: "hsL", label: "Yamaha HS5(左)", icon: "HS5 L", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "trs", dir: "in" }] },
          { id: "hsR", label: "Yamaha HS5(右)", icon: "HS5 R", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "trs", dir: "in" }] },
          { id: "psu", label: "CLP-835付属のACアダプター", icon: "PSU", ports: [{ id: "dcout", label: "DC OUT", type: "power", dir: "out" }] },
        ],
        cablePalette: ["usb", "ts", "trs", "midi", "xlr", "power"],
        correctConnections: [
          { from: "clp.usbHost", to: "pc.usb1", cable: "usb" },
          { from: "clp.auxOutL", to: "scarlett.in1", cable: "ts" },
          { from: "clp.auxOutR", to: "scarlett.in2", cable: "ts" },
          { from: "scarlett.usb", to: "pc.usb2", cable: "usb" },
          { from: "scarlett.outL", to: "hsL.in", cable: "trs" },
          { from: "scarlett.outR", to: "hsR.in", cable: "trs" },
          { from: "psu.dcout", to: "clp.dcin", cable: "power" },
        ],
        explain:
          "電子ピアノからパソコンへ送れるものは2種類ある。1つはMIDI(=どの鍵盤を、いつ、どの強さで弾いたかという演奏の記録)で、音そのものは入っていない。もう1つはオーディオ(=実際に鳴っているピアノの音)。MIDIで録っておくと、弾き間違えた音だけを直したり、あとからDAWの中の別のピアノ音源に差し替えたりできる。オーディオで録っておくと、Clavinovaのピアノの音をそのまま作品に使える。今回は両方を同時に録っておき、あとでどちらを使うか決められるようにしている。USB TO HOST は、パソコンとつなぐための端子(Type B)。最近の電子ピアノは、5ピンのMIDI端子の代わりに、この端子でMIDIをやりとりすることが多い。よく似た USB TO DEVICE(Type A)は、USBメモリーなどを挿して録音や曲データを保存するための端子なので、パソコンとはつながらない。音の出口は AUX OUT。ここからオーディオインターフェースの入力へつなぐ。L/L+R という表示は、『Rにケーブルを挿さないときは、Lから左右を混ぜたモノラルの音が出る』という意味。ステレオで録りたいなら L と R の2本ともつなぐ。電子ピアノの出力はラインレベルのアンバランスなので、TSのケーブルでつなぎ、Scarlett側の入力はライン(または楽器用ではない設定)にする。機種によっては USB TO HOST から音も送れるものがあるが(USBオーディオインターフェース機能)、対応しているかどうかは機種ごとに違うので、説明書で確かめよう。気をつけたいのが『音の二重鳴り』。DAWでMIDIを録りながら、DAWの中のピアノ音源で鳴らすと、Clavinova自身の音と、DAWから返ってきた音の両方が鳴ってしまうことがある。Yamahaの資料では、パソコンと組み合わせるときは、Clavinova側の『ローカルコントロール』(=鍵盤と内部の音源のつながり)をオフにすることが案内されている。今回のように Clavinova の音もオーディオで録るなら、ローカルコントロールはオンのままにして、DAW側でMIDIトラックの音を鳴らさない(MIDIを本体に送り返さない)設定にしよう。録音中にClavinovaのスピーカーからも音が出ていると、スタジオのモニタースピーカーの音と混ざって聞き分けにくいので、Clavinova本体の音量を下げ、HS5で聞きながら録るとよい(AUX OUT からの出力レベルも本体の音量と連動する機種があるので、Scarlettの入力レベルのランプで確認する)。",
      },
    },
    {
      id: "motu_avb_switch_network",
      order: 163,
      title: "AVBのスイッチで、3台のオーディオインターフェースをLANケーブルでつなぐ(MOTU 1248 + 8M ×2 + MOTU AVB Switch)",
      category: "配線問題(プロ環境)",
      hook: "ライブハウスの舞台に置いたマイク入力の箱と、離れた録音席のパソコンを、太いマルチケーブルではなく細いLANケーブルでつなぎたい。MOTUの機材は『AVB』というネットワークの仕組みで音を送り合える。2台ならケーブル1本で直結できるが、3台以上になると専用のスイッチが必要になる。どの端子をどこへつなぐか、普通のネットワーク機器と何が違うのかを確かめながら配線しよう。",
      patch: {
        scenario:
          "あなたはライブハウスで、バンドのライブを全チャンネル録音する。舞台の上手と下手に、マイクプリアンプを8つずつ持つオーディオインターフェース「MOTU 8M」を1台ずつ置き、録音席には「MOTU 1248」を置いて、パソコン(Mac)とつなぐ。3台のあいだはAVB(=LANケーブルで多チャンネルの音を送り合う規格)で音をやりとりする。3台以上をつなぐので、AVB対応のスイッチ「MOTU AVB Switch」を使う。1248の Thunderbolt 端子から、MacのThunderbolt端子へ、Thunderboltケーブルでつなぐ(パソコンとつなぐのは1248の1台だけ)。1248・上手の8M・下手の8Mの NETWORK(AVB)端子から、MOTU AVB Switch の AVB NETWORK 1・2・3 へ、それぞれLANケーブル(CAT-5e以上)でつなぐ。MOTU AVB Switch の ETHERNET 端子(AVBではない、普通のネットワーク用)、8Mの Thunderbolt と USB 端子、Macの Ethernet 端子、録音席にある普通のネットワークハブは、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "m1248",
            label: "MOTU 1248(録音席のオーディオインターフェース)",
            icon: "1248",
            ports: [
              { id: "tb", label: "Thunderbolt", type: "usb", dir: "out" },
              { id: "net", label: "NETWORK (AVB)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "m8mA",
            label: "MOTU 8M(舞台・上手)",
            icon: "8M 上手",
            ports: [
              { id: "net", label: "NETWORK (AVB)", type: "ethernet", dir: "out" },
              { id: "tb", label: "Thunderbolt", type: "usb", dir: "out" },
              { id: "usb", label: "USB 2.0", type: "usb", dir: "out" },
            ],
          },
          {
            id: "m8mB",
            label: "MOTU 8M(舞台・下手)",
            icon: "8M 下手",
            ports: [
              { id: "net", label: "NETWORK (AVB)", type: "ethernet", dir: "out" },
              { id: "tb", label: "Thunderbolt", type: "usb", dir: "out" },
              { id: "usb", label: "USB 2.0", type: "usb", dir: "out" },
            ],
          },
          {
            id: "avbsw",
            label: "MOTU AVB Switch(AVB対応スイッチ)",
            icon: "AVB SW",
            ports: [
              { id: "avb1", label: "AVB NETWORK 1", type: "ethernet", dir: "in" },
              { id: "avb2", label: "AVB NETWORK 2", type: "ethernet", dir: "in" },
              { id: "avb3", label: "AVB NETWORK 3", type: "ethernet", dir: "in" },
              { id: "eth", label: "ETHERNET (AVBではない普通のネットワーク用)", type: "ethernet", dir: "in" },
            ],
          },
          {
            id: "hub",
            label: "普通のネットワークハブ(AVB非対応)",
            icon: "HUB",
            ports: [
              { id: "p1", label: "PORT 1", type: "ethernet", dir: "in" },
              { id: "p2", label: "PORT 2", type: "ethernet", dir: "in" },
            ],
          },
          {
            id: "mac",
            label: "Mac(DAW)",
            icon: "Mac",
            ports: [
              { id: "tb", label: "Thunderbolt", type: "usb", dir: "in" },
              { id: "eth", label: "Ethernet", type: "ethernet", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ethernet", "usb", "xlr", "madi"],
        correctConnections: [
          { from: "m1248.tb", to: "mac.tb", cable: "usb" },
          { from: "m1248.net", to: "avbsw.avb1", cable: "ethernet" },
          { from: "m8mA.net", to: "avbsw.avb2", cable: "ethernet" },
          { from: "m8mB.net", to: "avbsw.avb3", cable: "ethernet" },
        ],
        explain:
          "AVB(Audio Video Bridging)は、LANケーブルで多チャンネルの音を、決まった遅れのまま確実に届けるためのネットワーク規格。MOTUのAVB対応インターフェースどうしなら、1本のLANケーブルで、アナログのマルチケーブル(=何十本分ものケーブルを束ねた太いケーブル)の代わりに多くのチャンネルを送れる。舞台と録音席が離れていても、運ぶのは細いケーブル1本で済む。2台だけなら、NETWORK端子どうしをLANケーブルで直結できる。しかしMOTUの説明書では、3台以上をつなぐにはAVBに対応したスイッチが必要とされていて、普通の家庭用やオフィス用のネットワークハブ(スイッチ)ではAVBの音は流れない。見た目は同じLANの差し込み口でも、AVB対応かどうかで中身がまったく違う、という点がこの問題のいちばんの落とし穴。MOTU AVB Switch には、AVB用の差し込み口が5つと、AVBではない普通のネットワーク用の ETHERNET 端子が1つある。インターフェースは必ずAVB用の差し込み口へつなぐ。ETHERNET 端子は、インターフェースの設定画面(ブラウザで開く操作画面)を使うために、パソコンやWi-Fiのルーターをつなぐ場所として用意されている。パソコンとつなぐのは、ネットワーク上の1台だけでよい。MOTUの説明では、1台をThunderboltかUSBでパソコンにつなげば、パソコンからネットワーク上のすべてのインターフェースのチャンネルを扱えるとされている。だから舞台の8MのThunderboltやUSBには何も挿さない。どのマイクの音をパソコンのどのチャンネルへ送るかは、MOTUの設定画面で割り当てる(ケーブルを挿しただけでは、音の行き先はまだ決まっていない)。LANケーブルはCAT-5e以上の、できればシールド付きのものを使い、1本の長さは一般的なLANと同じく最大100mまでが目安。もっと遠くへ送るときや5台を超えるときは、スイッチを増やして段階的につなぐ。なお、MOTU AVB Switch は販売を終えている地域もあるので、新しく組むときは、ほかのAVB対応スイッチが使えるかを含めて、最新の情報を確認しよう。",
      },
    },
    {
      id: "royer_sf24_blumlein_stereo",
      order: 164,
      title: "1本のステレオリボンマイクで、ブラムライン方式の録音をする(Royer SF-24 + Audient iD14 MKII)",
      category: "配線問題",
      hook: "部屋で鳴っている弦楽器のアンサンブルを、まるでその場にいるような広がりで録りたい。Royer SF-24は、1本の中に2つのリボンマイクが上下に重なっている『ステレオマイク』。出口は1つの5ピンのXLRで、それを付属のケーブルで2本の普通のXLRに分けてから、オーディオインターフェースの2つの入力へつなぐ。どちらのマイク入力にも『ファンタム電源』が必要な点に気をつけながら配線しよう。",
      patch: {
        scenario:
          "あなたは自宅の広めの部屋で、ヴァイオリン・ヴィオラ・チェロの弦楽三重奏を録音する。ステレオのリボンマイク「Royer SF-24」を1本だけ立て、オーディオインターフェース「Audient iD14 MKII」で録る。SF-24の OUTPUT(5ピンXLR)から、付属のブレイクアウトケーブル(=1本のケーブルを2本に分ける変換ケーブル)の 5ピン側へつなぐ。ブレイクアウトケーブルの UPPER(上のマイク)の3ピンXLRを、iD14 MKIIの INPUT 1 へ、LOWER(下のマイク)の3ピンXLRを INPUT 2 へつなぐ。どちらもXLRケーブルとして扱う。iD14 MKIIの48Vファンタム電源はオンにする。iD14 MKIIの USB-C 端子から、パソコンのUSB端子へ、USBケーブルでつなぐ。演奏を確かめるヘッドホン「Sony MDR-CD900ST」は、iD14 MKIIの φ6.3mmのヘッドホン端子へつなぐ。iD14 MKIIの正面の楽器用入力(DI)、LINE OUTPUT、3.5mmのヘッドホン端子は、この問題では使わない。",
        equipment: [
          {
            id: "sf24",
            label: "Royer SF-24(ステレオ・アクティブリボンマイク)",
            icon: "SF-24",
            ports: [{ id: "out", label: "OUTPUT (5ピンXLR・2チャンネル分)", type: "xlr", dir: "out" }],
          },
          {
            id: "breakout",
            label: "SF-24付属のブレイクアウトケーブル(5ピン → 3ピン×2)",
            icon: "Y分岐",
            ports: [
              { id: "in", label: "5ピンXLR(メス)", type: "xlr", dir: "in" },
              { id: "upper", label: "UPPER(上のマイク)3ピンXLR", type: "xlr", dir: "out" },
              { id: "lower", label: "LOWER(下のマイク)3ピンXLR", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "id14",
            label: "Audient iD14 MKII(オーディオインターフェース)",
            icon: "iD14",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーン コンボ・48V)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/フォーン コンボ・48V)", type: "xlr", dir: "in" },
              { id: "di", label: "正面のDI入力(楽器用・INPUT 1と共用)", type: "ts", dir: "in" },
              { id: "lineOut1", label: "LINE OUTPUT 1 (TRS)", type: "trs", dir: "out" },
              { id: "phones", label: "PHONES (φ6.3mm)", type: "trs", dir: "out" },
              { id: "phonesMini", label: "PHONES (3.5mm)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "パソコン(DAW)", icon: "PC", ports: [{ id: "usb", label: "USB", type: "usb", dir: "in" }] },
          { id: "hp", label: "Sony MDR-CD900ST", icon: "900ST", ports: [{ id: "in", label: "φ6.3 ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "usb"],
        correctConnections: [
          { from: "sf24.out", to: "breakout.in", cable: "xlr" },
          { from: "breakout.upper", to: "id14.in1", cable: "xlr" },
          { from: "breakout.lower", to: "id14.in2", cable: "xlr" },
          { from: "id14.usb", to: "pc.usb", cable: "usb" },
          { from: "id14.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "ブラムライン方式は、前と後ろの両方の音を拾う『8の字』の向きを持つマイクを2本、ぴったり重ねて90度に開き、正面から左右45度ずつに向けるステレオ録音のやり方。2つのマイクが同じ場所にあるので、左右の音が届く時間のずれがなく、モノラルにまとめても音が痩せにくい。そして後ろ側でも部屋の響きを拾うので、その場の空気感まで自然に入る。Royer SF-24は、この2本のリボンマイクを1本の本体の中に上下に重ねて収めたステレオマイクで、出口は5ピンのXLR1つにまとめられている。5ピンの中に2チャンネル分の信号が通っているので、そのままでは普通のマイク入力に挿せない。付属のケーブルで UPPER(上のマイク)と LOWER(下のマイク)の2本の3ピンXLRに分けてから、2つの入力へつなぐ。SF-24は『アクティブ』と呼ばれるタイプで、マイクの中に電気で動く回路があり、Royerの仕様では48Vのファンタム電源(=マイクケーブルを通して、オーディオインターフェースからマイクへ送る電気)が必要とされている。2つの入力の両方でファンタム電源をオンにしないと、片方のチャンネルだけ音が出ない。古いタイプのリボンマイク(回路を持たない『パッシブ』のもの)は、配線の不具合があるとファンタム電源で傷むことがあると言われるので、リボンマイク=ファンタム電源は禁止、と覚えている人もいる。しかしSF-24のようなアクティブのリボンマイクは、逆にファンタム電源がないと動かない。マイクの種類ごとに説明書で確かめよう。もう1つの注意点は、2つの入力の録音レベルをそろえること。左右で音量が違うと、音の真ん中が片側に寄ってしまう。iD14 MKIIのつまみは入力ごとに別々なので、目盛りを同じ位置に合わせ、録音したあとにDAWの画面で左右の波形の大きさを見比べる。上下どちらのマイクを左にするかは、マイクの向きで決まる。試しに部屋の左側で手を叩いて、DAWで左に聞こえるかを確かめてからパン(=左右の振り分け)を決めよう。正面のDI入力は INPUT 1 と共用とされていて、楽器用に使うと INPUT 1 のマイクとは同時に使えないので、このステレオ録音のときは何も挿さない。",
      },
    },
    {
      id: "shure_mv7plus_usb_xlr_dual",
      order: 165,
      title: "USBとXLRを同時に使えるマイクで、配信しながら会場のスピーカーにも声を出す(Shure MV7+ + Yamaha MG10XU)",
      category: "配線問題",
      hook: "カフェでトークイベントを開き、同時にネット配信もしたい。マイクは1本だけ。Shure MV7+は、パソコンにつなぐUSB-C端子と、ミキサーにつなぐXLR端子の両方を持ち、2つを同時に使える。1本のマイクの声を、USBでは配信用のパソコンへ、XLRでは会場のスピーカーへ。2つの出口で音がどう違うのかも知りながら配線しよう。",
      patch: {
        scenario:
          "あなたはカフェでトークイベントを開き、その様子をノートパソコンからネット配信する。話し手の声は、ダイナミックマイク「Shure MV7+」1本で拾う。MV7+の USB-C 端子から、ノートパソコンのUSB端子へ、USBケーブルでつなぐ(配信用)。MV7+の XLR OUT から、会場のアナログミキサー「Yamaha MG10XU」の CH1 の MIC 入力(XLR)へ、XLRケーブルでつなぐ(会場のスピーカー用)。MG10XUの STEREO OUT L と R(XLR)から、パワードスピーカー「Yamaha DBR10」の左と右の INPUT(XLR/フォーン コンボ)へ、XLRケーブルでつなぐ。配信の声を耳で確かめるため、イヤホン付きのヘッドホンを MV7+ のヘッドホン端子(3.5mm)へつなぐ。MG10XUの USB端子、PHONES、MONITOR OUT は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "mv7",
            label: "Shure MV7+(USB/XLR両対応ダイナミックマイク)",
            icon: "MV7+",
            ports: [
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
              { id: "xlr", label: "XLR OUT", type: "xlr", dir: "out" },
              { id: "phones", label: "ヘッドホン端子 (3.5mm)", type: "trs", dir: "out" },
            ],
          },
          { id: "laptop", label: "ノートパソコン(配信ソフト)", icon: "PC", ports: [{ id: "usb", label: "USB", type: "usb", dir: "in" }] },
          {
            id: "mg10",
            label: "Yamaha MG10XU(アナログミキサー)",
            icon: "MG10XU",
            ports: [
              { id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "stL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "monL", label: "MONITOR OUT L (フォーン)", type: "trs", dir: "out" },
              { id: "phones", label: "PHONES", type: "trs", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR10(左)", icon: "DBR10 L", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(右)", icon: "DBR10 R", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "xlr", dir: "in" }] },
          { id: "hp", label: "配信確認用のヘッドホン", icon: "HP", ports: [{ id: "in", label: "3.5mm ステレオミニプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["usb", "xlr", "trs", "ts", "speaker"],
        correctConnections: [
          { from: "mv7.usb", to: "laptop.usb", cable: "usb" },
          { from: "mv7.xlr", to: "mg10.ch1", cable: "xlr" },
          { from: "mg10.stL", to: "spkL.in", cable: "xlr" },
          { from: "mg10.stR", to: "spkR.in", cable: "xlr" },
          { from: "mv7.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "USBマイクは、マイクの中にオーディオインターフェースの役目(=音をデジタルに変えてパソコンへ送る回路)が入っているので、ケーブル1本でパソコンに直接つなげる。一方XLRの出口は、普通のマイクと同じアナログの信号を出す。MV7+は両方を持つ『ハイブリッド』のマイクで、販売店の説明などでは、USBとXLRを同時に使えるとされている。だから1本のマイクの声を、USBでは配信用のパソコンへ、XLRでは会場のミキサーへと、2か所に同時に届けられる。ここで知っておきたいのが、2つの出口では音の中身が少し違うこと。MV7+の内部にある音の処理(声の大きさをそろえるコンプレッサーやノイズを減らす機能などで、専用ソフトで設定する)は、USB側の音にかかり、XLR側には処理なしの素の音が出る、と説明されている。配信の声は整っているのに会場では素っ気なく聞こえる、という違いが出るのはこのため。会場側の音作りは、MG10XUのチャンネルのEQやコンプで行う。MV7+はダイナミックマイク(=ファンタム電源がなくても音が出るマイク)なので、MG10XUのファンタム電源はオンにしなくてよい。MG10XUのファンタム電源は全チャンネルまとめて入る1つのスイッチなので、ほかにコンデンサーマイクを使うときにオンにすることはあるが、ダイナミックマイクはファンタム電源がかかっても通常は問題ないとされる。配信の声を確かめるヘッドホンは、ミキサーではなくMV7+のヘッドホン端子につなぐ。こうすると、配信に乗っているUSB側の音(処理がかかった音)を、遅れなく聞ける。会場のスピーカーとパソコンが近いと、スピーカーから出た声をマイクが再び拾ってハウリング(=キーンという音)が起きやすいので、スピーカーは話し手より前に置き、マイクの後ろ側に向けない。ミキサーのUSB端子からも音をパソコンへ送れるが、それを配信に使うと、マイクのUSBと合わせて同じ声が二重に入ってしまう。今回は配信の音をMV7+のUSBに一本化する。",
      },
    },
    {
      id: "xtouch_extender_daw_control",
      order: 166,
      title: "DAWを手で操作するコントローラーを、増設ユニットと一緒につなぐ(Behringer X-Touch + X-Touch Extender)",
      category: "配線問題",
      hook: "マウスでフェーダーを1本ずつ動かすミックスに疲れてきた。X-Touchは、DAWの音量やパンを、本物のミキサーのようにつまみとフェーダーで操作できる『フィジカルコントローラー』。8本では足りないので、増設用のX-Touch Extenderも足して16チャンネルを同時に触れるようにしたい。音のケーブルは1本も使わないこの配線、どこに何を挿せばDAWが反応するだろうか。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、DAWのミックスをもっと手で操作したい。フィジカルコントローラー(=DAWの画面のフェーダーやボタンを、手で触れる本物のつまみやフェーダーで操作する機材)「Behringer X-Touch」と、増設用の「Behringer X-Touch Extender」を使う。X-Touchの USB(Type B)端子から、パソコンのUSB端子1へ、USBケーブルでつなぐ。X-Touch Extenderの USB(Type B)端子から、パソコンのUSB端子2へ、USBケーブルでつなぐ(Extenderは、X-Touchを経由せず、パソコンへ直接つなぐ)。録音の開始と停止を足で操作するため、フットスイッチ「Boss FS-5U」を X-Touch の FOOTSWITCH 1 へ、TSのフォーンケーブルでつなぐ。X-Touchの MIDI IN/OUT(5ピン)、両方の機材の ETHERNET(REMOTE)端子と USB HUB(Type A)端子は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "xtouch",
            label: "Behringer X-Touch(フィジカルコントローラー本体)",
            icon: "X-Touch",
            ports: [
              { id: "usb", label: "USB (Type B・パソコン用)", type: "usb", dir: "out" },
              { id: "hub", label: "USB HUB (Type A・マウス等用)", type: "usb", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピン)", type: "midi", dir: "out" },
              { id: "midiIn", label: "MIDI IN (5ピン)", type: "midi", dir: "in" },
              { id: "eth", label: "ETHERNET (REMOTE)", type: "ethernet", dir: "out" },
              { id: "fs1", label: "FOOTSWITCH 1 (フォーン)", type: "ts", dir: "in" },
            ],
          },
          {
            id: "ext",
            label: "Behringer X-Touch Extender(増設ユニット)",
            icon: "X-Touch EXT",
            ports: [
              { id: "usb", label: "USB (Type B・パソコン用)", type: "usb", dir: "out" },
              { id: "eth", label: "ETHERNET (REMOTE)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "pc",
            label: "パソコン(DAW)",
            icon: "PC",
            ports: [
              { id: "usb1", label: "USB 1", type: "usb", dir: "in" },
              { id: "usb2", label: "USB 2", type: "usb", dir: "in" },
              { id: "eth", label: "Ethernet", type: "ethernet", dir: "in" },
            ],
          },
          { id: "fs", label: "Boss FS-5U(フットスイッチ)", icon: "FS-5U", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
        ],
        cablePalette: ["usb", "midi", "ethernet", "ts", "xlr"],
        correctConnections: [
          { from: "xtouch.usb", to: "pc.usb1", cable: "usb" },
          { from: "ext.usb", to: "pc.usb2", cable: "usb" },
          { from: "fs.out", to: "xtouch.fs1", cable: "ts" },
        ],
        explain:
          "フィジカルコントローラーは音を通す機材ではなく、『このフェーダーをここまで動かした』『このボタンを押した』という操作の情報を、MIDIのしくみでパソコンへ送る機材。だから音のケーブルは1本もいらず、USBケーブルでパソコンとつなぐだけで働く。DAWの側では、Mackie Control(=Mackieというメーカーが作った、コントローラーとDAWのやりとりの決まりごと。多くのDAWが対応している)や、Pro Toolsなどで使われるHUIという決まりごとを選んで、X-Touchを登録する。X-Touch本体はチャンネル用のフェーダーが8本(とマスター用の1本)で、それ以上のトラックを同時に触りたいときに足すのがExtender(増設ユニット)。Extenderも1台の独立したコントローラーとしてパソコンにつなぎ、DAWの設定では『Mackie Control』の隣に『Mackie Control Extender』として登録して、どちらが左(1〜8ch)でどちらが右(9〜16ch)かを指定する。この登録の順番を間違えると、画面とコントローラーのチャンネルの並びがずれるので気をつけよう。X-TouchのUSB HUB端子は、Behringerの説明ではマウスやキーボードなどをつなぐための差し込み口とされている。今回は、確実に動かすためにExtenderをパソコンへ直接つないでいる。ETHERNET(REMOTE)端子は、RTP-MIDI(=LANケーブルやネットワークでMIDIを送るしくみ)に対応したDAWで、USBの代わりに使う端子なので、USBでつなぐなら使わない。5ピンのMIDI端子は、パソコンを使わずにほかのMIDI機器を操作するようなときに使う。モーターで動くフェーダー(DAWの画面でオートメーションを再生すると、手を触れていないのにフェーダーが動く)と、指で触れたことを感じ取るフェーダーのおかげで、オートメーション(=音量などの動きを記録して自動で再現する機能)を手で書き込める。フットスイッチの役割は、DAWとの組み合わせやコントローラーの設定で変わるので、録音の開始と停止に割り当てられるかは、説明書とDAW側の設定で確かめよう。",
      },
    },
    {
      id: "crown_pcc160_stage_boundary",
      order: 167,
      title: "舞台の床に置くバウンダリーマイクで、演劇のセリフを拾う(Crown PCC-160 ×3 + Allen & Heath ZEDi-10)",
      category: "配線問題",
      hook: "小劇場の演劇で、役者さんにピンマイクを付けるほどではないけれど、客席の後ろまでセリフをもう少し届けたい。そんなときに使われるのが、舞台の床にぺたっと置く平たいマイク『バウンダリーマイク』。床そのものを利用して音を拾う、ちょっと変わったマイクだ。電源が必要なマイクであることに気をつけながら、3本をミキサーへ配線しよう。",
      patch: {
        scenario:
          "あなたは小劇場の音響スタッフ。舞台の一番前の床(客席に近い縁)に、バウンダリーマイク「Crown PCC-160」を下手・中央・上手に1本ずつ、合計3本置く。PCC-160は本体側が小さな専用の差し込み口で、付属のケーブルの先が普通のXLR(オス)になっている。下手・中央・上手のPCC-160の付属ケーブルのXLRから、ミキサー「Allen & Heath ZEDi-10」の CH1・CH2・CH3 の MIC 入力(XLR)へ、XLRケーブルで延長してつなぐ。ZEDi-10の48Vファンタム電源はオンにする。ZEDi-10の MAIN OUT L と R(XLR)から、客席の左右に置いたパワードスピーカー「Yamaha DBR10」の INPUT へ、XLRケーブルでつなぐ。ZEDi-10の Hi-Z 入力、STEREO LINE 入力、MONITOR OUT(RCA)、USB端子は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          { id: "micL", label: "Crown PCC-160(下手)", icon: "PCC下手", ports: [{ id: "out", label: "付属ケーブルの先 XLR(オス)", type: "xlr", dir: "out" }] },
          { id: "micC", label: "Crown PCC-160(中央)", icon: "PCC中央", ports: [{ id: "out", label: "付属ケーブルの先 XLR(オス)", type: "xlr", dir: "out" }] },
          { id: "micR", label: "Crown PCC-160(上手)", icon: "PCC上手", ports: [{ id: "out", label: "付属ケーブルの先 XLR(オス)", type: "xlr", dir: "out" }] },
          {
            id: "zedi",
            label: "Allen & Heath ZEDi-10(ミキサー)",
            icon: "ZEDi-10",
            ports: [
              { id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch3", label: "CH3 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "hiz", label: "Hi-Z 切替付きのフォーン入力(楽器用)", type: "ts", dir: "in" },
              { id: "stLine", label: "STEREO LINE IN L (フォーン)", type: "trs", dir: "in" },
              { id: "mainL", label: "MAIN OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "monOut", label: "MONITOR OUT (RCA)", type: "rca", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR10(客席・左)", icon: "DBR10 L", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(客席・右)", icon: "DBR10 R", ports: [{ id: "in", label: "INPUT (XLR/フォーン コンボ)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "rca", "speaker"],
        correctConnections: [
          { from: "micL.out", to: "zedi.ch1", cable: "xlr" },
          { from: "micC.out", to: "zedi.ch2", cable: "xlr" },
          { from: "micR.out", to: "zedi.ch3", cable: "xlr" },
          { from: "zedi.mainL", to: "spkL.in", cable: "xlr" },
          { from: "zedi.mainR", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "バウンダリーマイク(=床や机などの平らな面に置いて使うマイク)は、マイクの音を拾う部分を面のすぐ近くに置くことで、まっすぐ届く声と、床に跳ね返ってから届く声が、ほぼ同じタイミングでマイクに入るようにしている。普通のマイクをスタンドで床の近くに立てると、この2つの声がわずかにずれて届き、特定の高さの音が打ち消し合って、こもったような音になりやすい。バウンダリーマイクはこの問題を避けられるので、舞台の床や会議の机でよく使われる。Crown PCC-160は、舞台の床に置く定番のバウンダリーマイクとして知られ、Crownの資料では、前方(舞台の奥、役者の方向)に向いた指向性を持ち、横や後ろ(客席やオーケストラピット)からの音を拾いにくい形とされている。置くときは、マイクの正面を舞台の奥に向けることを忘れずに。PCC-160はコンデンサーマイク(=電気で動く回路を持ち、ファンタム電源=マイクケーブルを通してミキサーから送る電気が必要なマイク)で、仕様では12〜48Vのファンタム電源で動くとされている。ZEDi-10の48Vのスイッチは、すべてのマイク入力にまとめて電気を送るしくみなので、1つ押せば3本とも動く。逆に、ファンタム電源を入れ忘れると、配線が正しくても音が出ない。電源を入れる・切るときは、スピーカーから大きなポップ音が出ないよう、ミキサーの音量を下げておく。PCC-160の本体側は小さな専用の差し込み口なので、付属のケーブルを外したまま普通のXLRケーブルを挿すことはできない。付属ケーブルのXLR側からは、普通のXLRケーブルで延長できる。舞台の床のマイクは、役者さんの足音や、床を歩く振動も拾いやすい。チャンネルのローカット(=低い音を削るスイッチ)を入れると、足音のドスドスという低い音を減らせる。また、バウンダリーマイクはピンマイクより口から遠いので、音量を上げすぎるとスピーカーの音を拾ってハウリングしやすい。スピーカーはマイクより客席側に置き、マイクで声を『少し補う』くらいのつもりで使おう。",
      },
    },
    {
      id: "widi_master_bluetooth_midi",
      order: 168,
      title: "MIDIインターフェースなしで、ヴィンテージシンセとパソコンをBluetoothのMIDIでつなぐ(CME WIDI Master + Roland Juno-106)",
      category: "配線問題",
      hook: "中古で手に入れた1980年代のシンセ、Roland Juno-106。USB端子はなく、5ピンのMIDI端子しかない。パソコンにもオーディオインターフェースにもMIDI端子がない。MIDIインターフェースを買い足す代わりに、シンセのMIDI端子に挿すだけでBluetoothのMIDIに変えてくれる小さな機械『WIDI Master』を使ってみよう。ケーブルが要るところと、要らないところを見分けながら配線しよう。",
      patch: {
        scenario:
          "あなたは自宅で、ヴィンテージのシンセ「Roland Juno-106」をDAWから鳴らし、その音を録音したい。パソコン(Mac)にもオーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」にも5ピンのMIDI端子はない。そこで、BluetoothのMIDI(=無線でMIDIを送る規格)の変換器「CME WIDI Master」を使う。WIDI Masterには5ピンのプラグが2つあり、MIDIを送り出す側(OUT)のプラグをJuno-106の MIDI IN へ、MIDIを受け取る側(IN)のプラグをJuno-106の MIDI OUT へ、それぞれ直接挿す(この2本はMIDIケーブルとして扱う)。WIDI MasterとMacのあいだは無線なので、ケーブルはいらない。Juno-106の OUTPUT(フォーン・モノラル)から、Scarlett 2i2の INPUT 1(XLR/フォーンのコンボ端子・ラインの設定)へ、TSのフォーンケーブルでつなぐ。Scarlett 2i2の USB-C 端子から、MacのUSB端子へ、USBケーブルでつなぐ。Juno-106の MIDI THRU、ヘッドホン端子は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "juno",
            label: "Roland Juno-106(ヴィンテージ・シンセサイザー)",
            icon: "Juno-106",
            ports: [
              { id: "midiIn", label: "MIDI IN (5ピン)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピン)", type: "midi", dir: "out" },
              { id: "midiThru", label: "MIDI THRU (5ピン)", type: "midi", dir: "out" },
              { id: "out", label: "OUTPUT (フォーン・モノラル)", type: "ts", dir: "out" },
              { id: "phones", label: "PHONES (ステレオ)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "widi",
            label: "CME WIDI Master(BluetoothのMIDI変換器)",
            icon: "WIDI",
            ports: [
              { id: "outPlug", label: "送り出す側(OUT)のプラグ", type: "midi", dir: "out" },
              { id: "inPlug", label: "受け取る側(IN)のプラグ", type: "midi", dir: "in" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW・Bluetooth内蔵)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["midi", "ts", "trs", "usb", "xlr"],
        correctConnections: [
          { from: "widi.outPlug", to: "juno.midiIn", cable: "midi" },
          { from: "juno.midiOut", to: "widi.inPlug", cable: "midi" },
          { from: "juno.out", to: "scarlett.in1", cable: "ts" },
          { from: "scarlett.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "MIDIは『どの鍵盤を、いつ、どの強さで弾いたか』という演奏の情報で、音そのものではない。だから、この配線には2種類の道がある。1つは、DAWからJuno-106へ演奏の情報を送り、Juno-106のつまみの動きをDAWへ返す『MIDIの道』。もう1つは、Juno-106が鳴らした音をオーディオインターフェースで録る『音の道』。WIDI Masterが無線にしてくれるのはMIDIの道だけで、音の道には今までどおりケーブルが必要。ここを取り違えないことが大切。MIDIの端子をつなぐときは、『出口(OUT)は入口(IN)へ』が基本。WIDI Masterの送り出す側のプラグ(パソコンから来た演奏の情報が出てくる側)はシンセのMIDI INへ、受け取る側のプラグはシンセのMIDI OUTへ挿す。どちらのプラグがどちらかは、本体の表示や説明書で確かめる。逆に挿すと、何も伝わらない。CMEの説明では、WIDI Masterは挿した機材のMIDI OUTから電気をもらって動くとされていて、電池やACアダプターはいらない。ただし古い機材や一部の機材の中には、MIDI OUTから十分な電気が取れないものもあり、そのときは外から電気を足せる別の製品(WIDI Jackなど)を使う必要がある、とCMEは案内している。WIDI Masterのランプが点かないときは、まずこの点を疑おう。MacとのペアリングはmacOSのBluetoothの設定画面ではなく、『Audio MIDI設定』の中のBluetoothの画面から行う、とCMEは案内している(機種やOSのバージョンで画面は変わることがある)。無線のMIDIは便利な反面、ケーブルに比べてわずかな遅れが出ることがあり、周りの電波の状況にも左右される。弾いたタイミングが大事な録音では、DAWの再生でJuno-106を鳴らし、録音したあとにタイミングを確認しよう。Juno-106の音の出口は1つのフォーン端子(モノラル)なので、Scarlettの入力は1つで足りる。シンセの出力はラインのレベルなので、Scarlett側の入力はラインの設定にし、楽器用(Inst)にはしない。",
      },
    },
    {
      id: "din_sync_tr606_tb303",
      order: 169,
      title: "MIDIより前の同期方式、DIN SYNCで2台のヴィンテージ機材のテンポを合わせる(Roland TR-606 + TB-303)",
      category: "配線問題",
      hook: "1980年代はじめのRolandのドラムマシンTR-606と、ベースマシンTB-303。どちらもMIDIが生まれる前の機材で、テンポを合わせるには『DIN SYNC』という別の同期方式を使う。端子の形はMIDIとそっくりなのに、中身はまったく別物。どちらを親(テンポを決める側)にするか、背面のスイッチまで考えて配線しよう。",
      patch: {
        scenario:
          "あなたは中古で手に入れた「Roland TR-606(ドラムマシン)」と「Roland TB-303(ベースマシン)」を同じテンポで走らせ、2台の音をオーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」でパソコンに録音したい。テンポを決める親はTR-606にする。TR-606の背面には、DIN SYNCの端子を入力として使うか出力として使うかを切り替えるスイッチがあり、今回は出力(OUT)側に切り替えてある。TB-303のDIN SYNC端子は入力専用。TR-606のSYNC端子から、TB-303のSYNC IN端子へ、DIN SYNCケーブル(=5ピンのDINプラグが両端に付いたケーブル)でつなぐ。TB-303の OUTPUT から Scarlett 2i2 の INPUT 1(ラインの設定)へ、TR-606の OUTPUT から INPUT 2(ラインの設定)へ、それぞれTSのフォーンケーブルでつなぐ。Scarlett 2i2の USB-C 端子から、MacのUSB端子へ、USBケーブルでつなぐ。TB-303の CV OUT と GATE OUT(=ほかのアナログシンセを鳴らすための出力)は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "tr606",
            label: "Roland TR-606(ドラムマシン・SYNCスイッチはOUT)",
            icon: "TR-606",
            ports: [
              { id: "sync", label: "SYNC (5ピンDIN・OUTに設定)", type: "dinsync", dir: "out" },
              { id: "out", label: "OUTPUT (フォーン・モノラル)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "tb303",
            label: "Roland TB-303(ベースマシン)",
            icon: "TB-303",
            ports: [
              { id: "syncIn", label: "SYNC IN (5ピンDIN)", type: "dinsync", dir: "in" },
              { id: "out", label: "OUTPUT (フォーン・モノラル)", type: "ts", dir: "out" },
              { id: "cvOut", label: "CV OUT", type: "cv", dir: "out" },
              { id: "gateOut", label: "GATE OUT", type: "cv", dir: "out" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["dinsync", "midi", "ts", "cv", "usb"],
        correctConnections: [
          { from: "tr606.sync", to: "tb303.syncIn", cable: "dinsync" },
          { from: "tb303.out", to: "scarlett.in1", cable: "ts" },
          { from: "tr606.out", to: "scarlett.in2", cable: "ts" },
          { from: "scarlett.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "DIN SYNC(=Rolandが1980年前後から使っていた同期の方式。Sync24とも呼ばれる)は、親の機材が『テンポの刻み』と『スタート・ストップの合図』を電気のパルス(=短いオン・オフの信号)で子の機材に送るしくみ。刻みの細かさは4分音符1つあたり24回とされ、子の機材は届いたパルスの数を数えて、親とぴったり同じテンポで進む。だから、子にしたTB-303のテンポのつまみを回しても、テンポは変わらない。テンポを変えたいときは、親のTR-606側で変える。TR-606のスタートボタンを押せば、TB-303も一緒に走り出す。TR-606は1つのDIN端子を入力にも出力にも使える作りで、背面のスイッチで切り替える。ここが入力(IN)側のままだと、TR-606もほかから刻みが来るのを待ってしまい、2台とも動かない。一方TB-303のDIN端子は入力専用なので、TB-303を親にすることはできない。どちらを親にできるかは、端子の数ではなく『その端子が出力になれるか』で決まる。注意したいのは、DIN SYNCとMIDIは、プラグの形が同じ5ピンのDINなのに、中を流れる信号がまったく違うこと。DIN SYNCの端子とMIDIの端子をつないでも、何も伝わらない。また、市販のMIDIケーブルの中には、MIDIで使うピンの線しかつないでいないものがあり、DIN SYNCに使うとテンポやスタートの合図が届かないことがある、とされる。DIN SYNC用、または5本のピンがすべてつながったケーブルを使おう。パソコンのDAWとテンポを合わせたいときは、MIDIのテンポ情報(MIDIクロック)をDIN SYNCに変換する機械を、DAWと親の機材のあいだに入れるのが一般的。TB-303のCV OUTとGATE OUTは、TB-303のシーケンサー(=自動で演奏を進める機能)でほかのアナログシンセを鳴らすための出力で、今回の同期とは関係がない。2台の音はどちらもラインのレベルなので、Scarlettの入力はラインの設定にし、楽器用(Inst)にはしない。",
      },
    },
    {
      id: "minimoog_feedback_loop",
      order: 170,
      title: "シンセの出力を自分の入力に戻して、音を太く歪ませる(ヴィンテージのMoog Minimoog Model D)",
      category: "配線問題",
      hook: "1970年代のMinimoog Model Dには、昔から知られた『裏ワザの配線』がある。使っていない方の音の出口を、ケーブル1本で自分自身の外部入力に戻すと、フィルターに入る音が押し込まれて、太く歪んだ音になる。出口が2つあるシンセの、どちらを録音に使い、どちらを戻すのか。配線しよう。",
      patch: {
        scenario:
          "あなたはスタジオにある1970年代の「Moog Minimoog Model D(ヴィンテージ)」で、太く歪んだベースの音を録りたい。Minimoogの背面には、音の出口が2つある。大きいレベルの「AUDIO OUTPUT HIGH」と、小さいレベルの「AUDIO OUTPUT LOW」だ。HIGHを録音に使い、使っていないLOWを、同じMinimoogの「EXTERNAL SIGNAL INPUT(外部入力)」へ、TSのフォーンケーブルで戻す。AUDIO OUTPUT HIGHからは、オーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」の INPUT 1(ラインの設定)へ、TSのフォーンケーブルでつなぐ。Scarlett 2i2の USB-C 端子から、MacのUSB端子へ、USBケーブルでつなぐ。Minimoogの OSCILLATOR(音程)・FILTER(フィルター)・LOUDNESS(音量)の CONTROL INPUT(=外から電圧で操作するための入力)と S-TRIG(=外から鍵盤を押した合図を送る入力)は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "moog",
            label: "Moog Minimoog Model D(1970年代のヴィンテージ)",
            icon: "Model D",
            ports: [
              { id: "outHigh", label: "AUDIO OUTPUT HIGH", type: "ts", dir: "out" },
              { id: "outLow", label: "AUDIO OUTPUT LOW", type: "ts", dir: "out" },
              { id: "extIn", label: "EXTERNAL SIGNAL INPUT", type: "ts", dir: "in" },
              { id: "oscCv", label: "OSCILLATOR CONTROL INPUT", type: "ts", dir: "in" },
              { id: "filterCv", label: "FILTER CONTROL INPUT", type: "ts", dir: "in" },
              { id: "strig", label: "S-TRIG INPUT", type: "ts", dir: "in" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/フォーン コンボ)", type: "ts", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "cv", "xlr", "usb"],
        correctConnections: [
          { from: "moog.outLow", to: "moog.extIn", cable: "ts" },
          { from: "moog.outHigh", to: "scarlett.in1", cable: "ts" },
          { from: "scarlett.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "Minimoogの音は、オシレーター(=音のもとを作る部分)からミキサー(=音のもとを混ぜる部分)を通り、フィルター(=音の明るさを変える部分)へ進む。ミキサーには3つのオシレーターとノイズのほかに、『外部入力(EXTERNAL INPUT)』のつまみとスイッチがあり、外から来た音もフィルターに混ぜられる。ここに自分自身の出力を戻すと、出てきた音がまたフィルターの手前に入り、ぐるぐる回る輪(=フィードバックの輪)ができる。戻る音が大きいほど、フィルターの手前の回路が押し込まれて音が歪み、低い音がぶ厚くなったり、フィルターのクセが強く出たりする。この裏ワザは昔から多くの奏者が使ってきた、とSound On Soundのレビューでも紹介されている。戻す音の量は、Minimoogの全体の音量(出力の大きさ)と、ミキサーの外部入力のつまみの両方で決まる。ミキサーの外部入力のスイッチを入れ忘れると、配線が正しくても何も変わらない。録音に使う出口と戻す出口は、別々にするのがポイント。1つの出口しか使えないと、録音か輪のどちらかをあきらめることになるが、Minimoogには出口が2つあるので、HIGHを録音に、LOWを輪に、と役割を分けられる。LOWは小さいレベルの出口なので、外部入力に戻したときに量を調整しやすいとされる。始めるときは、外部入力のつまみを0にしてから、少しずつ上げていこう。急に上げると、甲高い発振音(=輪の中で音が勝手に鳴り続ける状態)が大きな音で出ることがあり、耳やスピーカーを傷める。なお、2016年以降に作られた復刻版のModel Dには、外部入力に何も挿していないときに、この輪を本体の中で作る仕組みが入っているので、ケーブルなしで同じ効果が得られる、とされている(そのかわり、外部入力に別の音を入れているときは、この効果は使えない)。ヴィンテージの機材では、つまみの効き方に個体差があるので、耳で確かめながら決めよう。Minimoogの出力はラインのレベルとして扱えるので、Scarlettの入力はラインの設定にする。",
      },
    },
    {
      id: "press_conference_pressbox",
      order: 171,
      title: "記者会見で、テレビ局や新聞社のカメラに音を分ける(Behringer X32 Compact + Whirlwind PB12 プレスボックス)",
      category: "配線問題",
      hook: "記者会見の会場に、テレビ局や新聞社のカメラが何台も並んだ。『うちのカメラにも音をください』と言われるたびに、演台のマイクをいじるわけにはいかない。1本の音を12本に分ける『プレスボックス』を使って、会場のスピーカーとは別の音を、各社のカメラへ配ろう。",
      patch: {
        scenario:
          "あなたは新作アルバムの発表記者会見で、音響を担当している。演台には、アーティスト用とプロデューサー用の「Shure SM58」が2本。デジタルミキサー「Behringer X32 Compact」の CH1・CH2 の MIC IN へ、それぞれXLRケーブルでつなぐ。X32 Compactの背面のXLR出力のうち、OUTPUT 1 は会場のスピーカー用(メインの音)に、OUTPUT 3 は記者向けの音を作るバス(=ミキサーの中で音をまとめる道)に、あらかじめ設定してある。OUTPUT 1 から会場のパワードスピーカー「Yamaha DBR10」へ、OUTPUT 3 から、電源のいらないプレスボックス「Whirlwind PB12」の LINE INPUT へ、それぞれXLRケーブルでつなぐ。PB12の12個のマイクレベルの出力のうち、OUT 1 から「Sony PXW-Z190(テレビ局A)」へ、OUT 2 から「Panasonic AG-CX350(テレビ局B)」へ、OUT 3 から「Canon XF605(新聞社のWeb動画班)」へ、それぞれXLRケーブルでつなぐ(3台のカメラの音声入力はXLR)。X32 Compactの OUTPUT 2 と、PB12の残りの出力は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          { id: "mic1", label: "Shure SM58(アーティスト用)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic2", label: "Shure SM58(プロデューサー用)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "x32",
            label: "Behringer X32 Compact(デジタルミキサー)",
            icon: "X32C",
            ports: [
              { id: "ch1", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR・会場用)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR)", type: "xlr", dir: "out" },
              { id: "out3", label: "OUTPUT 3 (XLR・記者向け)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spk", label: "Yamaha DBR10(会場のパワードスピーカー)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          {
            id: "pb12",
            label: "Whirlwind PB12(プレスボックス・電源不要)",
            icon: "PB12",
            ports: [
              { id: "in", label: "LINE INPUT", type: "xlr", dir: "in" },
              { id: "o1", label: "MIC OUT 1", type: "xlr", dir: "out" },
              { id: "o2", label: "MIC OUT 2", type: "xlr", dir: "out" },
              { id: "o3", label: "MIC OUT 3", type: "xlr", dir: "out" },
              { id: "o4", label: "MIC OUT 4", type: "xlr", dir: "out" },
            ],
          },
          { id: "camA", label: "Sony PXW-Z190(テレビ局A)", icon: "Z190", ports: [{ id: "in", label: "AUDIO IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "camB", label: "Panasonic AG-CX350(テレビ局B)", icon: "CX350", ports: [{ id: "in", label: "AUDIO IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "camC", label: "Canon XF605(新聞社のWeb動画班)", icon: "XF605", ports: [{ id: "in", label: "AUDIO IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "rca", "ethernet"],
        correctConnections: [
          { from: "mic1.out", to: "x32.ch1", cable: "xlr" },
          { from: "mic2.out", to: "x32.ch2", cable: "xlr" },
          { from: "x32.out1", to: "spk.in", cable: "xlr" },
          { from: "x32.out3", to: "pb12.in", cable: "xlr" },
          { from: "pb12.o1", to: "camA.in", cable: "xlr" },
          { from: "pb12.o2", to: "camB.in", cable: "xlr" },
          { from: "pb12.o3", to: "camC.in", cable: "xlr" },
        ],
        explain:
          "プレスボックス(=1本の音を、報道各社のために何本にも分ける箱。日本の現場では『マルチボックス』と呼ばれることもある)を使うと、各社のカメラマンが自分のケーブルを挿すだけで、演台の声をきれいに録れる。マイクの前に各社のマイクを何本も並べる、いわゆる『マイクの林』も減らせる。Whirlwind PB12は電源のいらない受け身(パッシブ)のプレスボックスで、販売店の資料では、ラインのレベルの音を1本受けて、マイクのレベルの出力12本に分けるとされている。電気で音を大きくする回路を持たないので、入力にはマイクを直接挿さず、ミキサーからラインのレベルで送る必要がある。マイクを直接挿すと、音が小さすぎて使いものにならない、と販売店も注意している。出力はマイクのレベルなので、カメラ側の音声入力は『MIC』の設定にする。カメラのファンタム電源(=マイクに電気を送る機能)は、この配線では必要ないので切っておく。PB12の出力は1本ずつトランス(=電気的に切り離しながら音だけを通す部品)で分けられているとされ、ある社のカメラのケーブルが不調でも、ほかの社の音やミキサーに影響しにくく、カメラ同士のアース(=電気の基準)の違いによるブーンというノイズも出にくい。会場のスピーカーの音と記者向けの音を、別の出力に分けたのがこの配線のポイント。会場のスピーカーは、お客さんの反応や会場の響きに合わせて音量を上げ下げしたくなるが、そのたびに各社のカメラに録られる音量まで変わってしまうと、放送で使いにくい。記者向けのバスは、本番が始まったら基本的に触らない。始まる前には、ミキサーの試験用の音(=一定の高さと大きさの音。X32にはこれを出す機能がある)を記者向けのバスに流し、各社に『この大きさで来ます』と伝えて、カメラ側の録音レベルを合わせてもらうと親切。ケーブルを各社のカメラまで延ばすのは、カメラマン側の仕事にすることが多いので、PB12はカメラが並ぶ場所の近くに置くとよい。",
      },
    },
    {
      id: "ab_spaced_pair_choir",
      order: 172,
      title: "2本の無指向性マイクを離して立てる『AB方式』で、教会の合唱を録る(Schoeps CMC 6 + MK 2H ×2 + Sound Devices MixPre-3 II)",
      category: "配線問題",
      hook: "響きの美しい教会で、20人の合唱を録ることになった。使うのは、どの方向の音も同じように拾う『無指向性』のマイク2本だけ。2本を50cmほど離して立てる『AB方式』なら、合唱の広がりと、教会の豊かな響きをまとめて録れる。左右を取り違えず、ポータブルレコーダーに配線しよう。",
      patch: {
        scenario:
          "あなたは教会での合唱のコンサートを、ステレオで録音する。マイクは、無指向性のカプセル「MK 2H」を付けた「Schoeps CMC 6」が2本(ステレオセットとして特性をそろえたもの)。合唱から2〜3mほど離れた場所に、歌い手の頭より高く、2本を約50cm離して並べて立てる。客席から見て左側のマイクを、ポータブルレコーダー「Sound Devices MixPre-3 II」の INPUT 1 へ、右側のマイクを INPUT 2 へ、それぞれXLRケーブルでつなぐ。録音しながら確かめるため、MixPre-3 IIの ヘッドホン端子(3.5mm)へ、モニターヘッドホン「Sony MDR-7506」をつなぐ。MixPre-3 IIの INPUT 3 と USB-C 端子は、この問題では使わない。電源(電池)の配線は省略する。",
        equipment: [
          { id: "micL", label: "Schoeps CMC 6 + MK 2H(左側・無指向性)", icon: "MK 2H", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "micR", label: "Schoeps CMC 6 + MK 2H(右側・無指向性)", icon: "MK 2H", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixpre",
            label: "Sound Devices MixPre-3 II(ポータブルレコーダー)",
            icon: "MixPre-3",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRS コンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRS コンボ)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (XLR/TRS コンボ)", type: "xlr", dir: "in" },
              { id: "phones", label: "HEADPHONE OUT (3.5mm)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "hp", label: "Sony MDR-7506(モニターヘッドホン)", icon: "7506", ports: [{ id: "in", label: "ステレオミニプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "rca"],
        correctConnections: [
          { from: "micL.out", to: "mixpre.in1", cable: "xlr" },
          { from: "micR.out", to: "mixpre.in2", cable: "xlr" },
          { from: "mixpre.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "AB方式(=同じ種類のマイク2本を、間をあけて平行に並べるステレオ録音の方法。スペースドペアとも呼ぶ)では、左から来た音は左のマイクに少し早く、右から来た音は右のマイクに少し早く届く。この『届く時間のわずかな差』が、聞く人に左右の広がりとして感じられる。2本のマイクの向きの違いで左右を作るXY方式やORTF方式とちがって、向きに頼らないので、どの方向の音も同じように拾う無指向性のマイクが使える。無指向性のマイクは、低い音まで自然に拾いやすく、教会のような響きの豊かな場所では、残響(=壁や天井に跳ね返って遅れて届く音)まで含めた、包まれるような音になりやすい。Schoepsの資料でも、MK 2Hは離して置くステレオ録音やデッカツリー(=3本の無指向性マイクを使う録り方)によく選ばれる、とされている。2本の間隔は、広げるほど左右の広がりが大きくなり、狭くすると真ん中に寄る。合唱では数十cmから1m前後の範囲で、録る場所の広さや合唱の並び方に合わせて決めることが多いとされる。まずは50cmほどで試し録りし、ヘッドホンで聞きながら調整しよう。合唱に近すぎると、近くの歌い手の声だけが大きく聞こえ、遠すぎると響きばかりになる。歌い手の頭より高くすると、前列と後列の声の大きさの差を小さくできる。CMC 6はファンタム電源(=マイクケーブルを通してレコーダーから送る電気)で動くコンデンサーマイクなので、MixPre-3 IIの INPUT 1・2 のファンタム電源(48V)を入れる。左右2本の入力は、レコーダーの設定で『ステレオのペア』としてまとめると、録音の大きさを1つのつまみで同時に動かせ、左右のバランスが崩れにくい。左のマイクを INPUT 1(左)、右のマイクを INPUT 2(右)と決めておけば、あとで編集するときに左右を取り違えない。注意したいのは、AB方式の録音を1つのスピーカー(モノラル)で再生すると、2本のマイクに届いた時間の差のせいで、特定の高さの音が打ち消し合い、音が細く聞こえることがある点。スマートフォンのスピーカーなどで聞かれることが多い作品では、モノラルにしたときの音も、ヘッドホンで一度確かめておこう。",
      },
    },
    {
      id: "smartphone_lav_trs_trrs",
      order: 173,
      title: "スマートフォンに有線のピンマイクをつなぐ、TRSとTRRSの違い(RØDE Lavalier GO + SC4 + Sony Xperia 1 VI)",
      category: "配線問題",
      hook: "歌ってみた動画の撮影の合間に、スマートフォンで短いトーク動画も撮りたい。ピンマイクをスマホのイヤホン端子に挿したのに、なぜか声が入らず、スマホ本体のマイクの音で録れてしまった。原因はプラグの『線の数』。同じ3.5mmのミニプラグでも、3極(TRS)と4極(TRRS)は別物。正しい変換アダプターを選んで配線しよう。",
      patch: {
        scenario:
          "あなたはスマートフォン「Sony Xperia 1 VI」(本体に3.5mmのイヤホン端子があり、マイク付きイヤホン用の4極=TRRSに対応)で、トーク動画を撮りたい。マイクは、服に留めるピンマイク「RØDE Lavalier GO」。Lavalier GOのプラグは3極(TRS)の3.5mmミニプラグで、カメラやレコーダーのマイク入力向けに作られている。手元には、RØDEの変換アダプターが2種類ある。「SC4」は、3極(TRS)のマイクを受けて4極(TRRS)のプラグでスマートフォンへつなぐためのもの。「SC3」はその逆で、4極(TRRS)のマイクを受けて3極(TRS)のプラグでカメラへつなぐためのもの。Lavalier GOのプラグを、正しい方のアダプターの受け口へ挿し(TRSとして扱う)、そのアダプターの4極のプラグを、Xperia 1 VIのイヤホン端子へ挿す(TRRSとして扱う)。使わない方のアダプターは、どこにもつながない。",
        equipment: [
          { id: "lav", label: "RØDE Lavalier GO(ピンマイク・3極TRSプラグ)", icon: "Lav GO", ports: [{ id: "out", label: "3.5mm TRSプラグ(3極)", type: "trs", dir: "out" }] },
          {
            id: "sc4",
            label: "RØDE SC4(TRS→TRRS 変換アダプター)",
            icon: "SC4",
            ports: [
              { id: "in", label: "TRS受け口(3極)", type: "trs", dir: "in" },
              { id: "out", label: "TRRSプラグ(4極)", type: "trrs", dir: "out" },
            ],
          },
          {
            id: "sc3",
            label: "RØDE SC3(TRRS→TRS 変換アダプター)",
            icon: "SC3",
            ports: [
              { id: "in", label: "TRRS受け口(4極)", type: "trrs", dir: "in" },
              { id: "out", label: "TRSプラグ(3極)", type: "trs", dir: "out" },
            ],
          },
          { id: "phone", label: "Sony Xperia 1 VI(スマートフォン)", icon: "Xperia", ports: [{ id: "jack", label: "3.5mmイヤホン端子(4極TRRS対応)", type: "trrs", dir: "in" }] },
        ],
        cablePalette: ["trs", "trrs", "ts", "usb"],
        correctConnections: [
          { from: "lav.out", to: "sc4.in", cable: "trs" },
          { from: "sc4.out", to: "phone.jack", cable: "trrs" },
        ],
        explain:
          "3.5mmのミニプラグは、先端から根元に向かって、黒や白の細い帯(=絶縁リング)で区切られた金属の部分がいくつあるかで種類が分かれる。区切られた金属が3つならTRS(3極)、4つならTRRS(4極)。カメラやレコーダーのマイク入力は、ふつう3極(TRS)で作られている。一方、スマートフォンやノートパソコンのイヤホン端子は、マイク付きイヤホンのために4極(TRRS)で作られていて、4つの金属のうち1つが『マイクの音を受け取る』役目を持つ。3極のマイクをそのまま4極の端子に挿すと、マイクの音を受け取る部分にうまく当たらず、スマートフォンが『マイクはつながっていない』と判断して、本体のマイクで録ってしまうことがある。これを正しく変換するのがSC4で、RØDEはSC4を『3.5mmの出力を持つマイクを、TRRSのスマートフォンやタブレットにつなぐためのアダプター』と説明している。SC3は向きが逆で、もともとスマートフォン用に4極で作られたピンマイク(RØDE smartLav+など)を、3極のマイク入力を持つカメラにつなぐためのもの。見た目はよく似ているので、『マイク側のプラグが何極か』『挿す先の端子が何極か』の2つを確かめてから選ぼう。Lavalier GOは、挿した機械からプラグインパワー(=マイク端子から送られる弱い電気)をもらって動くマイクで、スマートフォンのイヤホン端子もこの電気を送るので、電池はいらない。ただし、4極の配線には規格の違い(CTIAとOMTP)があり、古い機種や一部の機種では、変換しても音が入らないことがあるとされる。また、イヤホン端子をマイクに使うと、同じ端子で有線のイヤホンは使えなくなるので、録音しながら自分の声を確かめることはできない。本番の前に短く試し録りをして、再生して確かめよう。なお、イヤホン端子のないスマートフォンでは、USB-CやLightningに直接挿せるデジタルのマイクや変換ケーブルを使うのが確実で、USB-Cの変換アダプターの中には、イヤホン用でマイクの音を受け取れないものもあるので、買う前に対応を確かめよう。",
      },
    },
    {
      id: "katana_usb_recording",
      order: 174,
      title: "オーディオインターフェースなしで、ギターアンプのUSBからアンプの音とドライの音を同時に録る(Boss Katana-50 MkII)",
      category: "配線問題",
      hook: "練習用に買ったギターアンプ、Boss Katana-50 MkII。実は背面のUSB端子をパソコンにつなぐだけで、オーディオインターフェースの代わりになる。しかも『アンプで作った音』と『エフェクトのかかっていない素の音』を、同時に別々のトラックへ録れる。夜の宅録を想定して、配線しよう。",
      patch: {
        scenario:
          "あなたは夜、自宅でギターを録音したい。ギター「Fender Player Stratocaster」の出力から、ギターアンプ「Boss Katana-50 MkII」の INPUT へ、TSのフォーンケーブル(ギター用のシールド)でつなぐ。Katana-50 MkIIの背面の USB 端子(Type-B)から、MacのUSB-C端子へ、USBケーブルでつなぐ(Macには、BossのKatana MkII用のUSBドライバー=機械をパソコンに正しく認識させるためのソフトを入れてある)。夜なのでスピーカーは鳴らさず、Katana-50 MkIIの PHONES/REC OUT 端子へ、モニターヘッドホン「Sony MDR-7506」をつないで、ギターの音とDAWの再生音を聞く。Katana-50 MkIIの FOOT CONTROL 端子(=フットスイッチなどをつなぐ端子)は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          { id: "gtr", label: "Fender Player Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "katana",
            label: "Boss Katana-50 MkII(ギターアンプ)",
            icon: "Katana",
            ports: [
              { id: "input", label: "INPUT (TS)", type: "ts", dir: "in" },
              { id: "phones", label: "PHONES/REC OUT (ステレオ)", type: "trs", dir: "out" },
              { id: "foot", label: "FOOT CONTROL", type: "trs", dir: "in" },
              { id: "usb", label: "USB (Type-B)", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Sony MDR-7506(モニターヘッドホン)", icon: "7506", ports: [{ id: "in", label: "ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "usb", "xlr", "midi"],
        correctConnections: [
          { from: "gtr.out", to: "katana.input", cable: "ts" },
          { from: "katana.usb", to: "mac.usb", cable: "usb" },
          { from: "katana.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "Katana MkIIシリーズはUSBオーディオの機能を持っていて、パソコンからは、ステレオの入力が2組ある機械として見える。Rolandのサポート情報によると、Macでは入力1/2に『アンプのプリアンプ(=音色の土台を作る部分)とエフェクトがかかった音』、入力3/4に『アンプやエフェクトを通る前の、ギターそのままの音(ドライの音)』が届く。DAWで2本のトラックを作り、1本は入力1/2、もう1本は入力3/4を選んで同時に録音すれば、今のアンプの音で録りつつ、素の音も残しておける。あとで『やっぱり別の音色にしたい』と思ったときは、素の音をKatanaに送り返して、音色を変えて録り直せる。これをリアンプ(=録音済みの素の音を、もう一度アンプに通して録り直すこと)と呼び、Rolandもこの使い方を案内している。Katana-50 MkIIのPHONES/REC OUTから出るのは、スピーカーで鳴らすのと同じような音に整えた音(=マイクで録ったキャビネットの響きをまねた音)で、ヘッドホンでもスピーカーに近い感じで聞ける。Rolandの説明では、USBの入力1/2で録る音はスピーカーからは鳴らない作りなので、録音中の音はヘッドホンで聞くことになる。DAWで再生した音も、Katanaのヘッドホン端子から聞ける。オーディオインターフェースを使わないので、DAWの『オーディオの入出力の機械』の設定は、MacのスピーカーではなくKatanaを選ぶこと。ここを忘れると、DAWに音が入ってこない。Rolandは、USBで録る音が小さいときは、BOSS TONE STUDIO(=Katanaの設定をパソコンで変えるソフト)のUSBの設定で、録る音の大きさを上げられると案内している。ギターからアンプまでは、ギターの弱い電気の音をそのまま運ぶTSのシールドを使う。ヘッドホンはステレオなので、端子もプラグもTRS(3極)。プラグが3.5mmのヘッドホンは、6.3mmへの変換プラグを付けて挿そう。",
      },
    },
    {
      id: "adat_smux_96k_two_optical",
      order: 175,
      title: "96kHzで録ると、光ケーブル1本では4ch分しか送れない。2本使って8本のマイクを増設する(Audient ASP800 + RME Fireface UFX III)",
      category: "配線問題(プロ環境)",
      hook: "ドラムを8本のマイクで、96kHzの高い音質で録りたい。外部のマイクプリをADAT(=光ケーブル1本で8ch分のデジタルの音を送る仕組み)でつなげば済むと思ったら、96kHzでは光ケーブル1本で4ch分しか届かない。S/MUXという送り方の決まりを知って、光ケーブル2本と時計の線で配線しよう。",
      patch: {
        scenario:
          "あなたはスタジオで、ドラムを8本のマイクで録る。録音の設定は96kHz(=1秒間に音を9万6,000回記録する細かさ)。マイクは、キック(バスドラム)、スネア、タム1、タム2、フロアタム、ハイハット、オーバーヘッドの左と右の8本で、それぞれXLRケーブルで、8チャンネルのマイクプリ「Audient ASP800」の背面の INPUT 1〜8 へ、この順番でつなぐ。ASP800は、マイクの音をデジタルに変えて、背面の2つの光デジタル出力(ADAT OUT。取扱説明書では、96kHzのときは片方が1〜4ch、もう片方が5〜8chを運ぶとされる)から送り出す。受け取るのは、オーディオインターフェース「RME Fireface UFX III」の背面にある2つの光デジタル入力(ADAT 1 IN / ADAT 2 IN)。1〜4chを運ぶ出力をADAT 1 INへ、5〜8chを運ぶ出力をADAT 2 INへ、光ケーブルでつなぐ。さらに、2台の『時計』を合わせるため、Fireface UFX III の WORD CLOCK OUT(BNC)から、ASP800 の WORD CLOCK IN(BNC)へ、ワードクロックケーブルでつなぐ(UFX IIIが基準の時計=マスター、ASP800がそれに合わせる側)。Fireface UFX III の USB 端子から、Macへ USBケーブルでつなぐ。ASP800の前面の DI 入力と、UFX III の ADAT OUT・AES 端子は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "mics",
            label: "ドラム用マイク8本",
            icon: "Mic ×8",
            ports: [
              { id: "kick", label: "キック XLR OUT", type: "xlr", dir: "out" },
              { id: "snare", label: "スネア XLR OUT", type: "xlr", dir: "out" },
              { id: "tom1", label: "タム1 XLR OUT", type: "xlr", dir: "out" },
              { id: "tom2", label: "タム2 XLR OUT", type: "xlr", dir: "out" },
              { id: "floor", label: "フロアタム XLR OUT", type: "xlr", dir: "out" },
              { id: "hh", label: "ハイハット XLR OUT", type: "xlr", dir: "out" },
              { id: "ohL", label: "オーバーヘッドL XLR OUT", type: "xlr", dir: "out" },
              { id: "ohR", label: "オーバーヘッドR XLR OUT", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "asp",
            label: "Audient ASP800(8チャンネルのマイクプリ)",
            icon: "ASP800",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in4", label: "INPUT 4 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in5", label: "INPUT 5 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in6", label: "INPUT 6 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in7", label: "INPUT 7 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in8", label: "INPUT 8 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "di1", label: "前面 DI 1 (TS)", type: "ts", dir: "in" },
              { id: "adat14", label: "ADAT OUT(96kHz時 ch1〜4)", type: "optical", dir: "out" },
              { id: "adat58", label: "ADAT OUT(96kHz時 ch5〜8)", type: "optical", dir: "out" },
              { id: "wcIn", label: "WORD CLOCK IN (BNC)", type: "wordclock", dir: "in" },
            ],
          },
          {
            id: "ufx",
            label: "RME Fireface UFX III(オーディオインターフェース)",
            icon: "UFX III",
            ports: [
              { id: "adat1In", label: "ADAT 1 IN(光)", type: "optical", dir: "in" },
              { id: "adat2In", label: "ADAT 2 IN(光)", type: "optical", dir: "in" },
              { id: "adat1Out", label: "ADAT 1 OUT(光)", type: "optical", dir: "out" },
              { id: "aesIn", label: "AES IN", type: "aes", dir: "in" },
              { id: "wcOut", label: "WORD CLOCK OUT (BNC)", type: "wordclock", dir: "out" },
              { id: "wcIn", label: "WORD CLOCK IN (BNC)", type: "wordclock", dir: "in" },
              { id: "usb", label: "USB 3", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "optical", "wordclock", "usb", "aes", "ts"],
        correctConnections: [
          { from: "mics.kick", to: "asp.in1", cable: "xlr" },
          { from: "mics.snare", to: "asp.in2", cable: "xlr" },
          { from: "mics.tom1", to: "asp.in3", cable: "xlr" },
          { from: "mics.tom2", to: "asp.in4", cable: "xlr" },
          { from: "mics.floor", to: "asp.in5", cable: "xlr" },
          { from: "mics.hh", to: "asp.in6", cable: "xlr" },
          { from: "mics.ohL", to: "asp.in7", cable: "xlr" },
          { from: "mics.ohR", to: "asp.in8", cable: "xlr" },
          { from: "asp.adat14", to: "ufx.adat1In", cable: "optical" },
          { from: "asp.adat58", to: "ufx.adat2In", cable: "optical" },
          { from: "ufx.wcOut", to: "asp.wcIn", cable: "wordclock" },
          { from: "ufx.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "ADAT(=光ケーブル1本で、デジタルの音を何チャンネルもまとめて送る決まり)は、もともと44.1kHzや48kHzで8チャンネルを送るように作られている。96kHzでは1秒あたりのデータが2倍になるので、1本の光ケーブルで送れるのは半分の4チャンネルになる。この『1本を2チャンネル分の通り道で使って、高いサンプリング周波数の音を送る』やり方をS/MUX(エスマックス)と呼ぶ。だから96kHzで8チャンネルを送るには、光ケーブルが2本必要になる。Audientの資料でも、48kHzを超えるときは光ケーブルを2本使い、1本に4チャンネルずつ載せると案内されている。受け取る側のFireface UFX IIIも光デジタル入力を2つ持ち、96kHzでは1つの入力で4チャンネルずつ、合わせて8チャンネルを受け取れる(192kHzでは1つの入力で2チャンネルに減る)。どちらの出力をどちらの入力に入れたかで、DAWに届くチャンネルの番号が変わるので、1〜4chの出力をADAT 1、5〜8chの出力をADAT 2と決めてつなごう。逆に挿すと、キックのつもりのトラックにフロアタムの音が入る、といった取り違えが起きる。デジタルの音をやり取りする機械どうしは、音を記録するタイミング(=時計)をぴったり合わせる必要がある。時計がずれると、プチッというノイズが出たり、音が途切れたりする。ここではFireface UFX IIIをマスター(=基準の時計)にして、ワードクロック(=時計の合図だけを送る専用の信号。BNCという丸い金属の端子を使う)でASP800に時計を渡す。ASP800の取扱説明書では、外からの時計に合わせるときは、サンプリング周波数のボタンで正しい周波数を選び、表示の色で外部の時計を使っていることを確かめるとされている。ASP800のワードクロック入力には、75Ωの終端(=信号の跳ね返りを防ぐための抵抗)のスイッチがあり、この配線のように1台だけにつなぐときは終端を入れる。なお、UFX IIIをASP800から届くADATの信号に合わせる(ADATをマスターにする)やり方もあるが、どちらか1台だけを基準にすることが大切。録音を始める前に、DAW・UFX III・ASP800の3つとも96kHzにそろっているかを確かめよう。光ケーブルの端子は、使わないときにキャップをして、ほこりや傷から守ること。",
      },
    },
    {
      id: "tentacle_timecode_camera_recorder",
      order: 176,
      title: "カメラとレコーダーに同じ『時刻』を記録して、あとで音と映像を一発で合わせる(Tentacle Sync E ×2 + Sony α7 IV + Zoom F6)",
      category: "配線問題",
      hook: "ミュージックビデオのメイキングで、インタビューを撮る。声はガンマイクで別のレコーダーに録るので、あとで映像と音を合わせる作業が待っている。カチンコを打ち忘れても困らないよう、小さなタイムコード発生器を2台使って、カメラとレコーダーに同じ『時刻』を刻みながら録れるように配線しよう。",
      patch: {
        scenario:
          "あなたはインタビューを、ミラーレスカメラ「Sony α7 IV」で撮り、声は、竿の先に付けたガンマイク「Sennheiser MKH 416」で拾って、フィールドレコーダー「Zoom F6」に録る。MKH 416の出力から、F6の INPUT 1 へXLRケーブルでつなぐ。カメラとレコーダーの時刻をそろえるため、タイムコード発生器(=『何時何分何秒の何コマ目』という時刻の信号を出し続ける小さな箱)「Tentacle Sync E」を2台使う。2台は撮影の前に、スマートフォンのアプリから無線で同じ時刻にそろえておく(ジャムシンク)。1台目のTentacle(A)の 3.5mm端子 から、α7 IVの MIC 端子(3.5mm)へ、3.5mmのケーブルでつなぐ。α7 IVには専用のタイムコード入力がないので、マイク入力に時刻の信号を音として入れる。2台目のTentacle(B)の 3.5mm端子 から、F6の TIMECODE IN/OUT 端子(3.5mm)へ、3.5mmのケーブルでつなぐ。カメラの HDMI 端子と、F6の LINE OUT、ヘッドホン端子は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Sennheiser MKH 416(ガンマイク)", icon: "MKH416", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "tcA", label: "Tentacle Sync E(A・カメラ用)", icon: "Tentacle A", ports: [{ id: "out", label: "3.5mm端子(タイムコード出力)", type: "trs", dir: "out" }] },
          { id: "tcB", label: "Tentacle Sync E(B・レコーダー用)", icon: "Tentacle B", ports: [{ id: "out", label: "3.5mm端子(タイムコード出力)", type: "trs", dir: "out" }] },
          {
            id: "cam",
            label: "Sony α7 IV(ミラーレスカメラ)",
            icon: "α7 IV",
            ports: [
              { id: "mic", label: "MIC 端子(3.5mm)", type: "trs", dir: "in" },
              { id: "hdmi", label: "HDMI OUT", type: "hdmi", dir: "out" },
            ],
          },
          {
            id: "f6",
            label: "Zoom F6(フィールドレコーダー)",
            icon: "F6",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRSコンボ)", type: "xlr", dir: "in" },
              { id: "tc", label: "TIMECODE IN/OUT (3.5mm)", type: "trs", dir: "in" },
              { id: "lineOut", label: "LINE OUT (3.5mm)", type: "trs", dir: "out" },
              { id: "phones", label: "PHONE OUT (3.5mm)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "bnc", "hdmi", "usb"],
        correctConnections: [
          { from: "mic.out", to: "f6.in1", cable: "xlr" },
          { from: "tcA.out", to: "cam.mic", cable: "trs" },
          { from: "tcB.out", to: "f6.tc", cable: "trs" },
        ],
        explain:
          "映像と音を別々の機械で録ると、あとで編集ソフトの上で2つのタイミングを合わせる必要がある。昔ながらのカチンコ(=撮影の始めに板を打ち合わせて、音と映像の目印を作る道具)でも合わせられるが、録画を止めたり始めたりするたびに打つ必要があり、打ち忘れると手作業で合わせることになる。タイムコード(=録った瞬間の時刻を、1コマ単位で記録しておく信号)を、カメラとレコーダーの両方に同じ時刻で記録しておけば、編集ソフトがその時刻を手がかりに、たくさんのファイルをまとめて並べられる。Tentacle Sync Eは、とても正確な時計を内蔵していて、一度時刻をそろえれば、2台を離して持ち歩いても長い時間ずれにくいとされる。2台を同じ時刻にそろえることをジャムシンクと呼び、Tentacle Sync Eではスマートフォンのアプリから無線で行える。Zoom F6には専用のタイムコード端子(3.5mm)があり、Tentacleのサポート情報でも、このTIMECODE IN/OUT端子にTentacleをつなげば同期できると案内されている。F6は受け取ったタイムコードを、録音したファイルの中に情報として書き込む。F6の設定で、タイムコードを外から受け取るモードに切り替えておくこと。一方、α7 IVのように専用のタイムコード入力がないカメラでは、タイムコードの信号を『音』としてマイク入力に入れ、音声のトラックの片方に『ピーガー』という音として記録する。Tentacle Syncのソフトや、多くの編集ソフトは、この音を読み取って時刻に直せる。Tentacleの資料によると、マイク入力にTentacleをつなぐとカメラの内蔵マイクは使えなくなるが、Tentacle Sync Eは自分の内蔵マイクで拾った音を、もう片方のチャンネルに目安の音(スクラッチ)として送れる。タイムコードの音が大きすぎると、もう片方のチャンネルに漏れたり、ひずんで読み取れなくなったりするので、カメラのマイク入力の録音レベルは手動にして、Tentacleのアプリやメーカーの案内に合わせた控えめな大きさにしよう。カメラの『自動で音量を調整する機能』は切ること。なお、Zoom F4やF8など、タイムコード端子がBNC(=丸い金属の差し込み口)の機種もあるので、ケーブルは機種に合わせて選ぶ。撮影の始めに、カメラとレコーダーの両方で数秒だけ試し録りし、編集ソフトで本当にそろうか確かめておくと安心。",
      },
    },
    {
      id: "dante_avio_wireless_receiver",
      order: 177,
      title: "Danteの端子がないワイヤレス受信機を、小さな変換アダプターでネットワークにつなぐ(Dante AVIO Analog Input Adapter + Shure SLXD4D + Yamaha QL1)",
      category: "配線問題(プロ環境)",
      hook: "ホールの音響卓は、LANケーブルで音を送るDanteでつながっている。ところが、今日使うワイヤレスマイクの受信機には、アナログのXLR出力しかない。卓のそばまで長いマイクケーブルを引くかわりに、手のひらサイズの変換アダプターで、受信機の音をそのままネットワークに乗せよう。",
      patch: {
        scenario:
          "あなたは多目的ホールで、司会者2人のワイヤレスマイクの音を、デジタルミキサー「Yamaha QL1」に送る。舞台袖に置いた2チャンネルのワイヤレス受信機「Shure SLXD4D」には、Dante(=LANケーブルで音を何十チャンネルも送る仕組み)の端子がなく、チャンネルごとのアナログのXLR出力(XLR OUT 1 / XLR OUT 2)がある。舞台袖には、ホールのDante用のネットワークスイッチ(=LANケーブルを何本も束ねてつなぐ中継の箱)「Netgear GS110TP」があり、PoE(=LANケーブルで電気も送る機能)に対応している。SLXD4Dの XLR OUT 1 を、2チャンネルのアナログ入力用の変換アダプター「Dante AVIO Analog Input Adapter(2ch)」の INPUT 1 へ、XLR OUT 2 を INPUT 2 へつなぐ(AVIOのXLRは、受信機の端子に直接挿す)。AVIOのLANケーブルを、GS110TPの PORT 1 へ挿す。QL1の Dante PRIMARY 端子から、GS110TPの PORT 2 へ、LANケーブルでつなぐ。SLXD4Dの背面にあるETHERNET端子(受信機の設定や電池の残りをパソコンで見るための端子)と、QL1の Dante SECONDARY 端子は、この問題では使わない。AVIOの電源は、LANケーブルから受け取る。",
        equipment: [
          {
            id: "rx",
            label: "Shure SLXD4D(2チャンネルのワイヤレス受信機)",
            icon: "SLXD4D",
            ports: [
              { id: "out1", label: "XLR OUT 1", type: "xlr", dir: "out" },
              { id: "out2", label: "XLR OUT 2", type: "xlr", dir: "out" },
              { id: "eth", label: "ETHERNET(設定・監視用)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "avio",
            label: "Dante AVIO Analog Input Adapter(2ch・アナログ入力)",
            icon: "AVIO 2in",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR)", type: "xlr", dir: "in" },
              { id: "lan", label: "LAN(Dante + PoE電源)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "sw",
            label: "Netgear GS110TP(PoE対応ネットワークスイッチ)",
            icon: "GS110TP",
            ports: [
              { id: "p1", label: "PORT 1 (PoE)", type: "ethernet", dir: "in" },
              { id: "p2", label: "PORT 2 (PoE)", type: "ethernet", dir: "in" },
              { id: "p3", label: "PORT 3 (PoE)", type: "ethernet", dir: "in" },
            ],
          },
          {
            id: "ql1",
            label: "Yamaha QL1(デジタルミキサー)",
            icon: "QL1",
            ports: [
              { id: "primary", label: "Dante PRIMARY", type: "ethernet", dir: "out" },
              { id: "secondary", label: "Dante SECONDARY", type: "ethernet", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "ethernet", "trs", "power", "usb"],
        correctConnections: [
          { from: "rx.out1", to: "avio.in1", cable: "xlr" },
          { from: "rx.out2", to: "avio.in2", cable: "xlr" },
          { from: "avio.lan", to: "sw.p1", cable: "ethernet" },
          { from: "ql1.primary", to: "sw.p2", cable: "ethernet" },
        ],
        explain:
          "Dante AVIOは、Danteを開発したAudinateが出している、手のひらサイズの変換アダプターのシリーズで、Danteの端子を持たない機材を、Danteのネットワークにつなぐためのもの。アナログ入力用の2チャンネルの機種は、XLRで受けた2つの音をデジタルに変えて、LANケーブルでネットワークに送る。PoE(=LANケーブルを通して電気も送る仕組み)で動くので、PoEに対応したスイッチにつなげば、別に電源を用意しなくてよい。スイッチがPoEに対応していないときは、PoEの電気を足すための機器(PoEインジェクター)が必要になる。ネットワークにつないだら、パソコンのDante Controller(=Danteの音の行き先を決める無料のソフト)で、『AVIOの1ch・2chを、QL1の入力のどこに届けるか』を設定する。LANケーブルを挿しただけでは、音はどこにも届かない点に注意。いちばん注意したいのは音の大きさ。Audinateの資料では、このAVIOの入力はラインのレベル(=+4dBuなどのしっかりした大きさの音)を受ける作りで、受ける大きさはDante Controllerで +4dBu / 0dBu / −10dBV などから選べるとされている。マイクの小さな音を大きくする回路は持たないので、マイクを直接挿しても使えない。そこで、SLXD4Dの出力の大きさを、メニューで『MIC』ではなく『LINE』に設定しておく。Shureの資料によると、SLXD4DのXLR出力は、MICの設定とLINEの設定で、30dBほど大きさが変わる。MICのままだと音が小さすぎて、QL1の側でつまみを大きく上げることになり、雑音が目立つ。逆にAVIOの受ける大きさの設定に対して受信機の音が大きすぎると、音がひずむ。リハーサルで一番大きな声を出してもらい、QL1のメーターで確かめよう。SLXD4DのETHERNET端子は、受信機の設定やマイクの電池の残りなどをパソコンで見るためのもので、音は流れない。見た目が同じLANの端子でも、役目がちがうので取り違えないこと。QL1のDanteの端子はPRIMARYとSECONDARYの2つがあり、SECONDARYは、ケーブルが切れたときに備えて、もう1系統のネットワークを用意する(二重化する)ときに使う。今回はPRIMARYだけで組む。アナログのマイクケーブルを卓まで長く引かなくてよくなり、受信機をアンテナの電波が届きやすい舞台袖に置けるのが、この配線の良いところ。",
      },
    },
    {
      id: "sdi_audio_embed_teranex",
      order: 178,
      title: "ミキサーの音を、カメラの映像の線(SDI)に埋め込んで、1本で中継車へ送る(Blackmagic Teranex Mini Audio to SDI 12G)",
      category: "配線問題(プロ環境)",
      hook: "ライブの中継で、カメラの映像は、SDIという太い1本の同軸ケーブルで中継用の機材まで送っている。音は別に長いケーブルを引くしかない、と思っていないだろうか。SDIのケーブルには、映像と一緒に音も乗せられる。音を映像に『埋め込む』小さな変換器を、カメラとスイッチャーの間に入れて配線しよう。",
      patch: {
        scenario:
          "あなたはライブハウスの公演を、映像つきで中継する。客席後方のカメラ「Blackmagic Studio Camera 4K Pro」の 12G-SDI OUT から、変換器「Blackmagic Teranex Mini Audio to SDI 12G」の SDI IN へ、SDIケーブル(BNC端子の同軸ケーブル)でつなぐ。PA卓「Yamaha MG16XU」の STEREO OUT L(XLR)を、Teranex Miniの AUDIO IN L(XLR)へ、STEREO OUT R(XLR)を AUDIO IN R(XLR)へつなぐ。Teranex Miniの SDI OUT から、楽屋に置いた映像のスイッチャー(=何台かのカメラの映像を切り替える機械)「Blackmagic ATEM Television Studio HD8」の SDI IN 1 へ、SDIケーブルでつなぐ。Teranex Miniの SDI LOOP OUT(入ってきた映像をそのまま出す端子)と、光デジタル・RCAの音声入力、カメラのHDMI端子は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "cam",
            label: "Blackmagic Studio Camera 4K Pro",
            icon: "Studio Cam",
            ports: [
              { id: "sdiOut", label: "12G-SDI OUT", type: "sdi", dir: "out" },
              { id: "hdmi", label: "HDMI OUT", type: "hdmi", dir: "out" },
            ],
          },
          {
            id: "mg",
            label: "Yamaha MG16XU(PA卓)",
            icon: "MG16XU",
            ports: [
              { id: "stL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "tx",
            label: "Blackmagic Teranex Mini Audio to SDI 12G(音声埋め込み)",
            icon: "Teranex",
            ports: [
              { id: "sdiIn", label: "SDI IN", type: "sdi", dir: "in" },
              { id: "audL", label: "AUDIO IN L (XLR)", type: "xlr", dir: "in" },
              { id: "audR", label: "AUDIO IN R (XLR)", type: "xlr", dir: "in" },
              { id: "optical", label: "OPTICAL AUDIO IN", type: "optical", dir: "in" },
              { id: "rca", label: "RCA AUDIO IN", type: "rca", dir: "in" },
              { id: "sdiOut", label: "SDI OUT", type: "sdi", dir: "out" },
              { id: "loop", label: "SDI LOOP OUT", type: "sdi", dir: "out" },
            ],
          },
          {
            id: "atem",
            label: "Blackmagic ATEM Television Studio HD8(スイッチャー)",
            icon: "ATEM HD8",
            ports: [
              { id: "sdi1", label: "SDI IN 1", type: "sdi", dir: "in" },
              { id: "sdi2", label: "SDI IN 2", type: "sdi", dir: "in" },
            ],
          },
        ],
        cablePalette: ["sdi", "xlr", "hdmi", "bnc", "rca", "optical"],
        correctConnections: [
          { from: "cam.sdiOut", to: "tx.sdiIn", cable: "sdi" },
          { from: "mg.stL", to: "tx.audL", cable: "xlr" },
          { from: "mg.stR", to: "tx.audR", cable: "xlr" },
          { from: "tx.sdiOut", to: "atem.sdi1", cable: "sdi" },
        ],
        explain:
          "SDI(=放送や中継の現場で使われる、映像を送るための規格)のケーブルは、BNC(=回して留める丸い金属の端子)の付いた同軸ケーブル1本で、映像と一緒に何チャンネルもの音を運べる。音を映像の信号の中に入れることをエンベデッド(埋め込み)と呼ぶ。Teranex Mini Audio to SDI 12Gは、入ってきたSDIの映像に、XLRなどから受けた音を埋め込んで送り出す変換器。Blackmagicの資料では、XLRの入力はバランスのアナログの音とAES/EBU(=デジタルの音の規格)を切り替えて使えるとされる。今回はPA卓のアナログの音なので、アナログの設定にする。カメラの位置がPA卓に近い場合、この配線にすると、楽屋のスイッチャーまで、映像と音をSDIケーブル1本でまとめて送れる。音のケーブルを別に何十メートルも引かなくてよく、映像と音のタイミングのずれも起きにくい。注意したいのは、カメラ自身のマイクの音や、カメラに付けた音も、もともとSDIに埋め込まれている点。変換器の設定で、PA卓の音をSDIの何番目のチャンネルに入れるかを決め、カメラの音と重ならないようにしよう。スイッチャーの側でも、どのチャンネルの音を配信に使うかを選ぶ。PA卓のSTEREO OUTは、会場のスピーカーに合わせた音なので、そのまま配信に使うと、会場で大きく鳴っているギターなどの音が足りなかったり、ボーカルが大きすぎたりすることがある。余裕があれば、配信用に別のミックス(AUXやグループのバス)を作って送るとよい。ATEM Television Studio HD8にもSDIの入力が何本もあるが、ここではSDI IN 1に入れて、カメラ1の映像と音として扱う。SDIの映像と音は、HDMIとちがって数十メートル以上の長い距離を送れるので、ライブハウスや中継の現場でよく使われる。SDIのケーブルは見た目がワードクロック(=デジタル機器どうしの時計を合わせる線)のBNCケーブルと似ているが、高い画質の映像を通すため、12G-SDIのような規格に対応したケーブルを選ぶ必要がある。",
      },
    },
    {
      id: "genelec_aes_digital_daisychain",
      order: 179,
      title: "デジタルのまま、モニタースピーカー2台へ『つなぎ送り』する(RME Fireface UFX III の AES OUT + Genelec 8340A ×2)",
      category: "配線問題(プロ環境)",
      hook: "モニタースピーカーの多くはアナログの音を受けるが、Genelecの8340Aは、AES/EBU(=デジタルの音を送るプロ用の規格)のまま音を受け取れる。しかも、ケーブル1本に左右2チャンネル分の音が入っていて、1台目のスピーカーから2台目へ、そのまま『つなぎ送り』できる。左右を取り違えないように配線しよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、オーディオインターフェース「RME Fireface UFX III」の AES OUT(XLR)から、モニタースピーカー「Genelec 8340A」2台に、デジタルのまま音を送る。AES OUT から、左のスピーカーの DIGITAL IN(AES/EBU・XLR)へ、AES/EBU用のケーブル(110Ω)でつなぐ。左のスピーカーの DIGITAL OUT(受けたデジタルの音を、そのまま次へ送る端子)から、右のスピーカーの DIGITAL IN へ、もう1本のAES/EBUケーブルでつなぐ。左のスピーカーはAES/EBUの左チャンネル、右のスピーカーは右チャンネルを鳴らすように設定する。スピーカーのアナログ入力(ANALOG IN)と、GLM(=Genelecのスピーカーを調整するソフト)用のネットワーク端子、UFX IIIのアナログ出力は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "ufx",
            label: "RME Fireface UFX III(オーディオインターフェース)",
            icon: "UFX III",
            ports: [
              { id: "aesOut", label: "AES OUT (XLR)", type: "aes", dir: "out" },
              { id: "lineOut1", label: "LINE OUT 1 (TRS)", type: "trs", dir: "out" },
              { id: "lineOut2", label: "LINE OUT 2 (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "spL",
            label: "Genelec 8340A(左)",
            icon: "8340A L",
            ports: [
              { id: "dIn", label: "DIGITAL IN (AES/EBU)", type: "aes", dir: "in" },
              { id: "dOut", label: "DIGITAL OUT (AES/EBU)", type: "aes", dir: "out" },
              { id: "aIn", label: "ANALOG IN (XLR)", type: "xlr", dir: "in" },
              { id: "glm", label: "GLM NETWORK", type: "ethernet", dir: "in" },
            ],
          },
          {
            id: "spR",
            label: "Genelec 8340A(右)",
            icon: "8340A R",
            ports: [
              { id: "dIn", label: "DIGITAL IN (AES/EBU)", type: "aes", dir: "in" },
              { id: "dOut", label: "DIGITAL OUT (AES/EBU)", type: "aes", dir: "out" },
              { id: "aIn", label: "ANALOG IN (XLR)", type: "xlr", dir: "in" },
              { id: "glm", label: "GLM NETWORK", type: "ethernet", dir: "in" },
            ],
          },
        ],
        cablePalette: ["aes", "xlr", "trs", "ethernet", "optical"],
        correctConnections: [
          { from: "ufx.aesOut", to: "spL.dIn", cable: "aes" },
          { from: "spL.dOut", to: "spR.dIn", cable: "aes" },
        ],
        explain:
          "AES/EBUは、プロの機材どうしでデジタルの音をやり取りするための規格で、XLRの端子を使い、ケーブル1本で左右2チャンネル分の音を運べる。Genelecの説明書でも、AES/EBUの入力は1本のケーブルで2チャンネルを受けられるとされ、ふつうは左の音がAチャンネル、右の音がBチャンネルに入る。8340AのDIGITAL OUTからは、DIGITAL INに入ったデジタルの音が、手を加えずにそのまま出てくる。Genelecの資料では、これを使って最大4台までつなぎ送り(デイジーチェーン)できるとされている。2台のスピーカーには同じ左右2チャンネル分の音が届いているので、それぞれのスピーカーが『左右どちらのチャンネルを鳴らすか』を設定で決める必要がある。ここを忘れると、両方のスピーカーから同じ片側の音が鳴り、左右の広がりがなくなる。設定の方法は、スピーカー本体の切り替えか、GLMのソフトのどちらかで、機種や使い方によって異なるとされるので、説明書で確かめよう。デジタルのまま送ると、オーディオインターフェースの中でアナログの音に戻す必要がなく、スピーカーの中で直接アナログに戻されるので、途中のケーブルで雑音が乗りにくい。ただし、デジタルの音には音量のつまみがないので、音量はUFX IIIの側(TotalMix FX=RMEの音の流れと音量を決めるソフト)で下げることになる。うっかり音量を最大にしたまま再生すると、大きな音が出てスピーカーや耳を傷めるので、はじめは必ず小さくしておく。また、AES/EBUの入力に正しい信号が入ると、8340Aは自動的にデジタルの入力を選ぶとされている。AES/EBUのケーブルは、見た目はマイクケーブルと同じXLRだが、デジタルの信号を正しく送るため、110Ωという決まった性質(インピーダンス)を持つ専用のケーブルを使うのが基本。短い距離ならマイクケーブルでも音が出ることはあるが、長くなると音が途切れる原因になる。",
      },
    },
    {
      id: "td07_usb_midi_drum_software",
      order: 180,
      title: "電子ドラムの演奏を、音ではなく『叩いた情報(MIDI)』として録り、あとからドラム音源ソフトで鳴らす(Roland TD-07 + Mac)",
      category: "配線問題",
      hook: "電子ドラムで叩いたフレーズを、DAWで本物そっくりのドラム音源ソフトに鳴らさせたい。音そのものを録るのではなく、『いつ・どのパッドを・どれくらいの強さで叩いたか』をMIDIとして録っておけば、あとから音色もタイミングも直せる。USBケーブル1本でつながる配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅で、電子ドラム「Roland TD-07KV」の演奏をDAWに録りたい。パッドと音源モジュール「TD-07」の間は、専用のケーブルでつないである(この問題では配線済み)。TD-07の USB COMPUTER 端子から、MacのUSB-C端子へUSBケーブルでつなぐ。DAWにはドラム音源ソフトを入れてあり、TD-07から届くMIDIで鳴らす。演奏中は、TD-07の PHONES 端子(ステレオ)へ、モニターヘッドホン「Sony MDR-7506」をつないで、TD-07の音とDAWの再生音を聞く。TD-07の OUTPUT L/MONO・R 端子と、MIX IN 端子(=スマートフォンなどの音を混ぜて聞くための入力)は、この問題では使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "td07",
            label: "Roland TD-07(電子ドラムの音源モジュール)",
            icon: "TD-07",
            ports: [
              { id: "usb", label: "USB COMPUTER", type: "usb", dir: "out" },
              { id: "phones", label: "PHONES (ステレオ)", type: "trs", dir: "out" },
              { id: "outL", label: "OUTPUT L/MONO", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R", type: "ts", dir: "out" },
              { id: "mixIn", label: "MIX IN (ステレオミニ)", type: "trs", dir: "in" },
            ],
          },
          { id: "mac", label: "Mac(DAW + ドラム音源ソフト)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Sony MDR-7506(モニターヘッドホン)", icon: "7506", ports: [{ id: "in", label: "ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["usb", "trs", "ts", "midi", "xlr"],
        correctConnections: [
          { from: "td07.usb", to: "mac.usb", cable: "usb" },
          { from: "td07.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "MIDI(=音そのものではなく、『どの音を・いつ・どれくらいの強さで鳴らしたか』という演奏の情報)で録っておくと、あとからドラム音源ソフトの音色を何度でも取り替えられ、叩くタイミングのずれや強さも1打ずつ直せる。TD-07は、USBケーブル1本でパソコンとMIDIの情報をやり取りでき、Rolandのサポート情報では、MIDIだけならドライバー(=機械をパソコンに正しく認識させるためのソフト)を入れなくても使えるとされている。DAWでMIDIのトラックを作り、入力に『TD-07』を選んで録音する。TD-07はUSBで音そのものも送れるが、Rolandの案内では、そのためにはTD-07の設定でUSBのドライバーのモードを切り替え、電源を入れ直して、専用のドライバーを入れる必要がある。今回のようにMIDIだけで録るなら、その手間はいらない。録音しながら何を聞くかは、2つのやり方がある。1つは、TD-07の内蔵の音をヘッドホンで聞きながら叩くやり方で、遅れがなく叩きやすい。もう1つは、DAWのドラム音源ソフトの音を聞きながら叩くやり方で、仕上がりの音で演奏できるが、パソコンの処理の分だけ音が少し遅れて聞こえることがある。遅れが気になるときは、DAWのバッファーサイズ(=パソコンが音をまとめて処理する量。小さいほど遅れが少ないが、パソコンの負担が増える)を小さくしよう。TD-07の音とソフトの音が両方鳴って二重に聞こえるときは、どちらかの音量を下げる。注意したいのは、パッドごとに送られるMIDIのノート番号(=どの楽器かを表す番号)が、ドラム音源ソフトの並びと合っていないと、スネアを叩いたのにタムが鳴る、といったことが起きる点。多くのドラム音源ソフトには、Rolandの電子ドラム向けの割り当ての設定が用意されているとされるので、まずそれを選ぼう。ハイハットは、ペダルの踏み具合(開き具合)も別の情報として送られるので、割り当てが合っていないと、開いた音と閉じた音がうまく切り替わらない。ヘッドホンはステレオなので、端子もプラグもTRS(3極)。TD-07のOUTPUT端子は、PAやオーディオインターフェースに音を送るためのもので、今回は使わない。",
      },
    },
    {
      id: "echo_chamber_speaker_mics",
      order: 181,
      title: "空き部屋をリバーブ代わりに使う『エコーチャンバー』を配線する(Universal Audio Apollo x8 + Genelec 8030C + Neumann KM 184 ×2)",
      category: "配線問題",
      hook: "昔のスタジオでは、響きのよい部屋にスピーカーとマイクを置き、歌をスピーカーから鳴らして、その部屋の響きごとマイクで録り直して『リバーブ』にしていた。これがエコーチャンバー。自宅スタジオの隣にある、タイル張りの空き部屋で同じことをやってみよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、録り終えたボーカルに、隣のタイル張りの空き部屋の響きを足したい。オーディオインターフェース「Universal Audio Apollo x8」の LINE OUT 3(TRS)から、空き部屋に置いたパワード(アンプ内蔵)スピーカー「Genelec 8030C」の入力(XLR)へつなぐ。DAWでは、ボーカルのトラックからセンド(=音の一部を分けて送る仕組み)で LINE OUT 3 へ音を送る。空き部屋には、コンデンサーマイク「Neumann KM 184」を2本、スピーカーから離して左右に立て、Apollo x8 の MIC IN 1 と MIC IN 2 へつなぐ。2本のマイクには、Apollo x8 からファンタム電源(+48V)を送る。録り直した響きは、DAWでステレオのトラックに録音する。コントロールルームのモニタースピーカーは、Apollo x8 の MONITOR OUT L/R にすでにつないである(この問題では配線済み)。電源の配線は省略する。",
        equipment: [
          {
            id: "apollo",
            label: "Universal Audio Apollo x8(オーディオインターフェース)",
            icon: "Apollo x8",
            ports: [
              { id: "lineOut3", label: "LINE OUT 3 (TRS)", type: "trs", dir: "out" },
              { id: "lineOut4", label: "LINE OUT 4 (TRS)", type: "trs", dir: "out" },
              { id: "micIn1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "micIn2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
            ],
          },
          {
            id: "chamberSpk",
            label: "Genelec 8030C(空き部屋に置くスピーカー)",
            icon: "8030C",
            ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }],
          },
          { id: "micL", label: "Neumann KM 184(空き部屋・左)", icon: "KM184 L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "micR", label: "Neumann KM 184(空き部屋・右)", icon: "KM184 R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker"],
        correctConnections: [
          { from: "apollo.lineOut3", to: "chamberSpk.in", cable: "trs" },
          { from: "micL.out", to: "apollo.micIn1", cable: "xlr" },
          { from: "micR.out", to: "apollo.micIn2", cable: "xlr" },
        ],
        explain:
          "エコーチャンバーは、響きのよい部屋そのものをリバーブの機械として使うやり方。ミキサー(ここではDAW)から送った音を部屋のスピーカーで鳴らし、壁や床で何度も跳ね返った音を、離れた場所のマイクで拾って戻す。アメリカのCapitol Studiosの地下や、ロンドンのAbbey Road Studiosにある部屋がよく知られている。配線の考え方は、外部リバーブ機材をAUX SEND/RETURNでつなぐときと同じで、『送り』がスピーカー、『戻り』がマイクになる。Apollo x8 の LINE OUT は、バランス(=雑音を打ち消す仕組みのある接続)のTRS端子。Genelec 8030C の入力はXLRなので、片方がTRSのオス、もう片方がXLRのオスになった変換ケーブルを使う。パズルではTRSのケーブルとして扱っている。戻りのマイクは、部屋の左右に離して2本立てると、左右に広がったステレオの響きになる。KM 184 はコンデンサーマイクなので、ファンタム電源(=マイクケーブルを通して送る、コンデンサーマイクを動かすための電気)が必要。響きの長さや質は、スピーカーとマイクの距離や向きで変わる。マイクをスピーカーから遠ざけ、スピーカーに背を向けるように置くと、直接届く音が減って響きの割合が増える。注意点は3つ。1つ目は、空き部屋のマイクで拾った音を、もう一度 LINE OUT 3 へ送ってしまうと、音がぐるぐる回ってハウリング(=キーンという発振)が起きること。DAWでは、チャンバーの戻りのトラックからは LINE OUT 3 へのセンドを出さない。2つ目は、DAWから外へ出して戻すまでに少し時間がかかるので、戻ってきた響きが元の歌より遅れること。DAWの遅れを補正する機能(外部の機材を使うときの遅延補正)を使うか、録ったあとに位置をずらして合わせる。3つ目は、空き部屋の外の音(車の音やエアコンの音)も一緒に録れてしまうこと。静かな時間に録るのが基本。スピーカーの音量は、はじめは小さくしておき、少しずつ上げていこう。",
      },
    },
    {
      id: "gate_external_key_rhythm",
      order: 182,
      title: "キックのリズムでシンセのパッドを刻む。ノイズゲートの外部キー入力を使う(Drawmer DS201 + Focusrite Scarlett 18i20)",
      category: "配線問題",
      hook: "伸ばしっぱなしのシンセのパッドを、キックと同じリズムで『ダッ、ダッ、ダッ』と刻みたい。ノイズゲートは、ふつうは自分に入ってきた音の大きさで開いたり閉じたりするが、外部キー入力を使えば、別の音(キック)の合図で開け閉めさせられる。その配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、ハードウェアのノイズゲート「Drawmer DS201」を使い、シンセのパッドをキックのリズムで刻みたい。オーディオインターフェース「Focusrite Scarlett 18i20」の LINE OUT 3(TRS)から、パッドの音を DS201 のチャンネル1の INPUT(XLR)へ送る。LINE OUT 4(TRS)からは、合図にするキックだけの音を、DS201 のチャンネル1の KEY INPUT(TSフォーン)へ送る。DS201 のチャンネル1の OUTPUT(XLR)から、刻まれたパッドを Scarlett 18i20 の INPUT 5(XLRとフォーンの兼用端子)へ戻して、DAWで録音する。DS201 の前面のつまみで、チャンネル1の KEY SOURCE(=合図をどこから取るか)のスイッチを、外部のキー入力に切り替えておく。チャンネル2は使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "scarlett",
            label: "Focusrite Scarlett 18i20(オーディオインターフェース)",
            icon: "18i20",
            ports: [
              { id: "lineOut3", label: "LINE OUT 3 (TRS)", type: "trs", dir: "out" },
              { id: "lineOut4", label: "LINE OUT 4 (TRS)", type: "trs", dir: "out" },
              { id: "in5", label: "INPUT 5 (XLR/フォーン兼用)", type: "xlr", dir: "in" },
              { id: "in6", label: "INPUT 6 (XLR/フォーン兼用)", type: "xlr", dir: "in" },
            ],
          },
          {
            id: "gate",
            label: "Drawmer DS201(2チャンネルのノイズゲート)",
            icon: "DS201",
            ports: [
              { id: "in1", label: "CH1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "key1", label: "CH1 KEY INPUT (TS)", type: "ts", dir: "in" },
              { id: "out1", label: "CH1 OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "in2", label: "CH2 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out2", label: "CH2 OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb"],
        correctConnections: [
          { from: "scarlett.lineOut3", to: "gate.in1", cable: "trs" },
          { from: "scarlett.lineOut4", to: "gate.key1", cable: "ts" },
          { from: "gate.out1", to: "scarlett.in5", cable: "xlr" },
        ],
        explain:
          "ノイズゲート(=音が決めた大きさより小さいときに、音を消してしまう機械)は、ふつうは自分に入ってきた音そのものの大きさを見て、開くか閉じるかを決める。外部キー入力(サイドチェイン入力とも呼ばれる)を使うと、判断の材料だけを別の音に取り替えられる。今回は、パッドの音は INPUT から通し、開け閉めの合図はキックの音から取る。すると、キックが鳴った瞬間だけゲートが開き、パッドがキックと同じリズムで刻まれる。Drawmerの説明でも、外部キー入力で別の音からゲートを開けられるとされ、スネアの音で部屋の響きのマイクを開く『ゲートリバーブ』が使い方の例として挙げられている。配線のポイントは、合図用の音を、本番のミックスに混ぜない独立した出力(LINE OUT 4)から出すこと。DAWでは、キックだけのトラックを作り、その出力を LINE OUT 4 に向ける。合図は音として聞こえなくてよいので、キックの代わりに、16分音符で刻む短い音を合図専用に作れば、細かく刻むこともできる。DS201 のキー入力はアンバランス(=雑音を打ち消す仕組みのない接続)のTSフォーン端子なので、Scarlett の TRS 出力からは TS のケーブルでつなぐ。短い距離なら問題になりにくい。前面の KEY SOURCE を外部のキー入力に切り替え忘れると、パッド自身の音で開け閉めしてしまい、ほとんど開きっぱなしになる。KEY LISTEN(=ゲートが聞いている合図の音を、そのまま出力から聞ける機能)をオンにすると、合図のキックがちゃんと届いているか確かめられる。確認が済んだら必ずオフに戻す。音の切れ方は、ゲートの ATTACK(開く速さ)、HOLD(開いたままにする時間)、DECAY(閉じる速さ)で決まる。DECAY を短くするとパキッと刻まれ、長くすると、ふわっと減っていく。外部の機材を通すと、戻ってきた音が少し遅れるので、DAWの遅延補正の機能を使うか、録ったあとに位置を合わせよう。",
      },
    },
    {
      id: "hotrod_preamp_out_link",
      order: 183,
      title: "1台目のアンプのプリアンプの音を、2台目のアンプのパワーアンプに送って2台で鳴らす(Fender Hot Rod Deluxe IV + Hot Rod DeVille 212 IV)",
      category: "配線問題",
      hook: "広いライブハウスで、ギターアンプ1台だと音が届かない。同じ音色のまま2台目のアンプも鳴らしたいが、2台のつまみを毎回そろえるのは大変だ。1台目のアンプで作った音を、2台目のアンプの『音を大きくする部分』だけに送れば、音作りもチャンネルの切り替えも1台目だけで済む。その配線を組もう。",
      patch: {
        scenario:
          "あなたはギタリストとして、ステージの左右に2台のギターアンプを置く。ギター「Fender Telecaster」の OUTPUT から、1台目のアンプ「Fender Hot Rod Deluxe IV」の INPUT へつなぐ。アンプに付属の2ボタンのフットスイッチ(チャンネルの切り替えと、歪みの段階の切り替え)を、1台目の FOOTSWITCH 端子へつなぐ。1台目の PREAMP OUT(=プリアンプ、つまり音色を作る部分を通った音が出る端子)から、2台目のアンプ「Fender Hot Rod DeVille 212 IV」の POWER AMP IN(=パワーアンプ、つまり音を大きくしてスピーカーを鳴らす部分への入り口)へつなぐ。1台目の POWER AMP IN、2台目の INPUT と FOOTSWITCH 端子には何もつながない。電源の配線は省略する。",
        equipment: [
          { id: "guitar", label: "Fender Telecaster", icon: "Tele", ports: [{ id: "out", label: "OUTPUT (TS)", type: "ts", dir: "out" }] },
          {
            id: "fsw",
            label: "Fender 2ボタン・フットスイッチ(付属品・ケーブル付き)",
            icon: "FSW",
            ports: [{ id: "out", label: "プラグ(本体のケーブルの先)", type: "trs", dir: "out" }],
          },
          {
            id: "amp1",
            label: "Fender Hot Rod Deluxe IV(1台目)",
            icon: "HRD IV",
            ports: [
              { id: "input", label: "INPUT", type: "ts", dir: "in" },
              { id: "fsw", label: "FOOTSWITCH", type: "trs", dir: "in" },
              { id: "preOut", label: "PREAMP OUT", type: "ts", dir: "out" },
              { id: "pwrIn", label: "POWER AMP IN", type: "ts", dir: "in" },
            ],
          },
          {
            id: "amp2",
            label: "Fender Hot Rod DeVille 212 IV(2台目)",
            icon: "DeVille",
            ports: [
              { id: "input", label: "INPUT", type: "ts", dir: "in" },
              { id: "fsw", label: "FOOTSWITCH", type: "trs", dir: "in" },
              { id: "pwrIn", label: "POWER AMP IN", type: "ts", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "speaker", "xlr"],
        correctConnections: [
          { from: "guitar.out", to: "amp1.input", cable: "ts" },
          { from: "fsw.out", to: "amp1.fsw", cable: "trs" },
          { from: "amp1.preOut", to: "amp2.pwrIn", cable: "ts" },
        ],
        explain:
          "ギターアンプの中は、大きく2つの部分に分かれている。音色や歪みを作るプリアンプと、その音をスピーカーを鳴らせる大きさまで持ち上げるパワーアンプだ。Hot Rodシリーズの PREAMP OUT と POWER AMP IN は、その2つの間を外に出した端子で、ふつうはエフェクターを間にはさむ『エフェクトループ』として使う。Fenderの説明書では、もう1つの使い方として、1台目の PREAMP OUT を2台目の POWER AMP IN につなぐと、2台目以降のアンプを1台目でまとめて操作できるとされている。こうすると、2台目は1台目で作った音をそのまま大きくするだけになり、2台目のプリアンプ(INPUT や、音量・音色のつまみ)は使われない。チャンネルや歪みの段階も、1台目につないだフットスイッチだけで、2台同時に切り替わる。説明書によると、2台目でも効き続けるつまみは REVERB と PRESENCE の2つ。つまり、2台目の REVERB と PRESENCE は2台目のつまみで決まるので、1台目とそろえておかないと、左右で響きの量や音の明るさが違ってしまう。1台目の POWER AMP IN には何も挿さないので、1台目のプリアンプの音は1台目のパワーアンプにも流れ、2台とも鳴る。逆に、1台目の POWER AMP IN にケーブルを挿すと、1台目の中の音の流れが切れてしまう。PREAMP OUT と POWER AMP IN はギター用の通常のフォーン端子なので、シールド(ギター用のケーブル)でつなげばよい。フットスイッチは、2つのボタンの情報を1本のケーブルで送るので、先が3極のプラグになっているのが一般的で、ケーブルは本体についている。2台目のアンプの FOOTSWITCH 端子につないでも、2台目のプリアンプは使われていないので意味がない。2台のアンプはどちらもコンセントから電気を取るので、別々のコンセントからつなぐと、まれにブーンというハムノイズ(=電源の電気の違いから生まれる低い雑音)が出ることがある。そのときは、2台を同じ電源タップからつなごう。",
      },
    },
    {
      id: "laptop_usb_di_to_mixer",
      order: 184,
      title: "ノートパソコンの音を、USBで受けるDIボックスからPAのミキサーへ送る(Radial USB-Pro + Allen & Heath ZEDi-10)",
      category: "配線問題",
      hook: "イベントで、司会のパソコンから流す動画の音やBGMを会場のスピーカーで鳴らしたい。パソコンのイヤホン端子からつなぐと、充電器を挿したとたんにジーッという雑音が出ることがある。USBで音を受け取り、ミキサーに合うXLRの音に変えてくれる『USB用のDIボックス』を使う配線を組もう。",
      patch: {
        scenario:
          "あなたはイベントのPA担当。司会者のノートパソコン「MacBook Pro」から、動画の音とBGMをステレオで会場に流す。MacBook Pro の USB-C 端子から、USB用のDIボックス(=楽器やパソコンの音を、ミキサーのマイク入力に合う形に変える箱)「Radial USB-Pro」の USB 端子へ、USBケーブル(USB-C ⇔ USB-B)でつなぐ。USB-Pro の左の出力(XLR)をミキサー「Allen & Heath ZEDi-10」の CH1 へ、右の出力(XLR)を CH2 へつなぐ。ミキサーで CH1 を左、CH2 を右へ振る。USB-Pro の HEADPHONE 端子(3.5mmのステレオミニ)には、音の確認用にイヤホン「Shure SE215」をつなぐ。MacBook Pro のヘッドホン端子は使わない。ミキサーからスピーカーへの配線はすでに済んでいる(この問題では配線済み)。電源の配線は省略する。",
        equipment: [
          {
            id: "mac",
            label: "MacBook Pro(司会者のノートパソコン)",
            icon: "MacBk",
            ports: [
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
              { id: "hp", label: "ヘッドホン端子 (3.5mm)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "usbdi",
            label: "Radial USB-Pro(USB用のステレオDIボックス)",
            icon: "USB-Pro",
            ports: [
              { id: "usb", label: "USB (Type-B)", type: "usb", dir: "in" },
              { id: "outL", label: "OUTPUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "OUTPUT R (XLR)", type: "xlr", dir: "out" },
              { id: "phones", label: "HEADPHONE (3.5mm)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Allen & Heath ZEDi-10(アナログミキサー)",
            icon: "ZEDi-10",
            ports: [
              { id: "ch1", label: "CH1 MIC/LINE IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC/LINE IN (XLR)", type: "xlr", dir: "in" },
              { id: "st", label: "STEREO IN (フォーン)", type: "trs", dir: "in" },
            ],
          },
          { id: "ear", label: "Shure SE215(確認用イヤホン)", icon: "SE215", ports: [{ id: "in", label: "3.5mm ステレオプラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["usb", "xlr", "trs", "ts", "rca"],
        correctConnections: [
          { from: "mac.usb", to: "usbdi.usb", cable: "usb" },
          { from: "usbdi.outL", to: "mixer.ch1", cable: "xlr" },
          { from: "usbdi.outR", to: "mixer.ch2", cable: "xlr" },
          { from: "usbdi.phones", to: "ear.in", cable: "trs" },
        ],
        explain:
          "パソコンのヘッドホン端子は、ヘッドホンを鳴らすための出力で、長いケーブルでミキサーへ送ることは考えられていない。さらに、パソコンに充電器をつないだまま会場のミキサーにつなぐと、電源の電気の通り道が輪のようにつながり(グラウンドループ)、ジーッ、ブーンという雑音が出やすい。USB-Pro は、パソコンからUSBでデジタルのまま音を受け取り、箱の中でアナログの音に戻して、XLRのバランス出力(=雑音を打ち消す仕組みのある出力)で送り出す。Radialの資料では、出力に切り替え式のトランス(=電気的に切り離しながら音だけを通す部品)が入っていて、グラウンドループによるハムやバズの雑音を減らせるとされ、XLRの1番ピン(=アース)を切り離すグラウンドリフトのスイッチもある。電源はUSBから取るので、別の電源はいらない。パソコンの側では、出力先(サウンドの出力)に USB-Pro を選ぶのを忘れないこと。これを忘れると、音はパソコンのスピーカーから鳴ってしまう。USB-Pro にはレベル(音量)のつまみがあり、XLR出力とヘッドホン出力の両方に効くとされる。XLR出力はマイク入力にもライン入力にもつなげる、と案内されているので、ミキサーのゲインは小さめから上げていこう。音を出す前に、確認用のイヤホンで、正しい音が来ているかを聞いておくと、本番中のトラブルを減らせる。ミキサーにモノラルのチャンネルが1つしか空いていないときは、USB-Pro のモノラルにまとめるスイッチを使えば、左右の音を1本のXLRで送れる。パソコンの動画の音は大きさがばらばらなことが多いので、本番前に一番大きい場面の音で、ミキサーのメーターが赤くならないように合わせておく。",
      },
    },
    {
      id: "catapult_analog_over_cat",
      order: 185,
      title: "LANケーブル1本で、ステージのマイクの音をアナログのまま客席後ろのミキサーへ送る(Radial Catapult TX4 + RX4)",
      category: "配線問題",
      hook: "公民館のホールで、ステージから客席の一番後ろのミキサーまで40mある。マイクケーブルを何本も引き回すのは大変だが、壁の中には建物のLANケーブルがすでに通っている。デジタルに変えずに、LANケーブルの中の線を使ってアナログの音を4本分まとめて送る箱がある。その配線を組もう。",
      patch: {
        scenario:
          "あなたは公民館のホールで、トークと演奏のイベントのPAを担当する。ステージ側に「Radial Catapult TX4」(送る側の箱)を置き、ボーカル用の「Shure SM58」を TX4 の INPUT 1 へ、司会用のもう1本の「Shure SM58」を INPUT 2 へ、ピアノ用のコンデンサーマイク「Neumann KM 184」を INPUT 3 へつなぐ。TX4 の Cat 5 端子(RJ45)から、壁の中を通ってステージと客席後ろを結んでいる、シールド付きのLANケーブル(Cat 6)の差し込み口へつなぐ。客席後ろでは、壁の差し込み口から「Radial Catapult RX4」(受ける側の箱)の Cat 5 端子へ、もう1本のシールド付きLANケーブルでつなぐ。パズルでは、壁の中の配線をまとめて、TX4 から RX4 への1本のLANケーブルとして扱う。RX4 の OUTPUT 1〜3(XLR)を、ミキサー「Yamaha MG16XU」の CH1〜3 のマイク入力へつなぐ。KM 184 のために、ミキサーの +48V(ファンタム電源)をオンにする。電源の配線は省略する。",
        equipment: [
          { id: "mic1", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic2", label: "Shure SM58(司会)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic3", label: "Neumann KM 184(ピアノ)", icon: "KM184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "tx",
            label: "Radial Catapult TX4(ステージ側・送る箱)",
            icon: "TX4",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (XLR)", type: "xlr", dir: "in" },
              { id: "in4", label: "INPUT 4 (XLR)", type: "xlr", dir: "in" },
              { id: "cat", label: "Cat 5 (RJ45)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "rx",
            label: "Radial Catapult RX4(客席後ろ・受ける箱)",
            icon: "RX4",
            ports: [
              { id: "cat", label: "Cat 5 (RJ45)", type: "ethernet", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR)", type: "xlr", dir: "out" },
              { id: "out3", label: "OUTPUT 3 (XLR)", type: "xlr", dir: "out" },
              { id: "out4", label: "OUTPUT 4 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG16XU(ミキサー)",
            icon: "MG16XU",
            ports: [
              { id: "ch1", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch3", label: "CH3 MIC IN (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "ethernet", "trs", "snake"],
        correctConnections: [
          { from: "mic1.out", to: "tx.in1", cable: "xlr" },
          { from: "mic2.out", to: "tx.in2", cable: "xlr" },
          { from: "mic3.out", to: "tx.in3", cable: "xlr" },
          { from: "tx.cat", to: "rx.cat", cable: "ethernet" },
          { from: "rx.out1", to: "mixer.ch1", cable: "xlr" },
          { from: "rx.out2", to: "mixer.ch2", cable: "xlr" },
          { from: "rx.out3", to: "mixer.ch3", cable: "xlr" },
        ],
        explain:
          "LANケーブル(Cat 5やCat 6)の中には、2本ずつより合わせた線が4組入っている。バランスのマイクの音(=雑音を打ち消す仕組みのある送り方)は、より合わせた2本の線と、アースの線で送れるので、LANケーブル1本で4本分のマイクの音をアナログのまま運べる。Catapult は、そのための箱で、Radialの資料では、電源のいらない受け身の機械(パッシブ)とされている。Danteのように音をデジタルに変えてネットワークで送るのとは違い、中を流れているのはアナログの音そのものなので、パソコンやネットワークの機械(スイッチやルーター)をつなぐことはできない。LANケーブルを使うのは、建物にすでに通っている配線や、細くて軽いケーブルを利用するためだ。Radialは、100mまでつないで問題なく送れたことを確かめているとしているが、長くなるほど雑音や高い音の減りが増えることがあるとも案内している。注意点は、コンデンサーマイクを使うとき。ファンタム電源(=ミキサーからマイクケーブルを通して送る、コンデンサーマイクを動かすための電気)は、ミキサーから RX4、LANケーブル、TX4 を通ってマイクまで届く。Radialの案内では、ファンタム電源を使うときや、AESのデジタルの音を送るときは、シールド付き(STP)のCat 5かCat 6のケーブルを使わなければならないとされている。建物のLANケーブルがシールドなし(UTP)なら、この使い方はできないので、事前に必ず確かめよう。Radialの資料では、TX4 には4つの XLR 入力に加えて4つの XLR 出力もあるとされ、入力と同じ音を分けて出せるので、ステージ横で別の機材にも同じマイクの音を分けたいときに使える。マイクは送る側(TX4)、ミキサーは受ける側(RX4)につなぐ、という向きを守ろう。",
      },
    },
    {
      id: "auratone_mono_check",
      order: 186,
      title: "小さな1本のスピーカーで、ミックスをモノラルで確かめる(Auratone 5C + Crown XLS 1002 + Apollo Twin X)",
      category: "配線問題",
      hook: "いいスピーカーで聞くと完ぺきなミックスも、スマートフォンのスピーカーや店内放送のような、小さくて1本だけのスピーカーで聞くと、ボーカルが埋もれたりベースが消えたりする。昔から多くのスタジオで、ミックスの確認に使われてきた小さな箱形のスピーカー『Auratone』を、1本だけモノラルで鳴らす配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、ミックスの確認用に、アンプが入っていない(パッシブの)小型スピーカー「Auratone 5C Super Sound Cube」を1本だけ、正面に置く。オーディオインターフェース「Universal Audio Apollo Twin X」の LINE OUT 3(TRS)から、左右の音を1つにまとめたモノラルのミックスを出す(DAWの出力の設定で、LINE OUT 3 に左右をまとめた音を送る)。LINE OUT 3 から、パワーアンプ「Crown XLS 1002」の CH1 INPUT(XLR)へつなぐ。XLS 1002 の CH1 のスピーカー出力(バインディングポスト=ねじで線を留める端子)から、Auratone 5C の入力端子(バインディングポスト)へ、スピーカーケーブルでつなぐ。メインのモニタースピーカーは、Apollo Twin X の MONITOR OUT L/R にすでにつないである(この問題では配線済み)。XLS 1002 の CH2 は使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "apollo",
            label: "Universal Audio Apollo Twin X(オーディオインターフェース)",
            icon: "Twin X",
            ports: [
              { id: "lineOut3", label: "LINE OUT 3 (TRS)", type: "trs", dir: "out" },
              { id: "lineOut4", label: "LINE OUT 4 (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "amp",
            label: "Crown XLS 1002(パワーアンプ)",
            icon: "XLS1002",
            ports: [
              { id: "in1", label: "CH1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "CH2 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "spk1", label: "CH1 OUTPUT (バインディングポスト)", type: "speaker", dir: "out" },
              { id: "spk2", label: "CH2 OUTPUT (バインディングポスト)", type: "speaker", dir: "out" },
            ],
          },
          {
            id: "aura",
            label: "Auratone 5C Super Sound Cube(パッシブの小型スピーカー・1本)",
            icon: "5C",
            ports: [{ id: "in", label: "INPUT (バインディングポスト)", type: "speaker", dir: "in" }],
          },
        ],
        cablePalette: ["trs", "xlr", "speaker", "ts", "rca"],
        correctConnections: [
          { from: "apollo.lineOut3", to: "amp.in1", cable: "trs" },
          { from: "amp.spk1", to: "aura.in", cable: "speaker" },
        ],
        explain:
          "Auratone 5C は、4.5インチの小さなスピーカーが1つだけ入った箱で、販売店の資料では、鳴らせる音の範囲はおよそ80Hz〜15kHzとされている。低い音も高い音も控えめにしか出ない代わりに、人の声やギターなど、真ん中あたりの音のバランスがはっきり聞こえる。大きなスピーカーでは気持ちよく聞こえていたベースやキックが、このスピーカーで聞こえなくなるなら、小さなスピーカーで聞く人にも聞こえていない可能性が高い。1本だけで鳴らすのは、モノラル(=左右の区別のない1つの音)で聞くと、左右に広げた音どうしが打ち消し合って消えてしまう問題(位相の問題)に気づけるから。お店のスピーカーや、スマートフォンのスピーカーの多くは、実質的にモノラルで鳴っている。5C はパッシブ(=アンプが入っていない)スピーカーなので、オーディオインターフェースから直接つないでも鳴らない。いったんパワーアンプ(=スピーカーを鳴らせる大きさまで電気の力を強める機械)を通す必要がある。インターフェースからパワーアンプまでは音の信号なので、TRS と XLR の両方が付いた変換ケーブル(パズルではTRSとして扱う)。パワーアンプからスピーカーまでは、大きな電気が流れるので、マイクケーブルやシールドではなく、太い2本の線のスピーカーケーブルを使う。プラスとマイナスを逆につながないよう、線の色や印をそろえよう。注意点は、パワーアンプの力の大きさ。5C は販売店の資料で、連続して受けられる力が25W(RMS)とされているが、XLS 1002 はそれよりずっと大きな力を出せる。はじめはパワーアンプの音量のつまみを絞り切ってから電源を入れ、少しずつ上げること。電源を入れる順番は、インターフェース → パワーアンプ。切るときは逆で、パワーアンプを先に切る。こうすると、電源を入れたときの『ボツッ』という音でスピーカーを傷めにくい。",
      },
    },
    {
      id: "disklavier_daw_midi_record",
      order: 187,
      title: "DAWのMIDIで自動演奏ピアノを弾かせ、本物のピアノの音をマイクで録る(Yamaha Disklavier ENSPIRE PRO + Apollo Twin X + Neumann KM 184 ×2)",
      category: "配線問題",
      hook: "打ち込みで作ったピアノのフレーズを、ソフトの音ではなく本物のグランドピアノで鳴らしたい。自動演奏ピアノ(Disklavier)は、MIDIを受け取ると鍵盤とハンマーが実際に動いて音が出る。DAWからMIDIを送ってピアノに弾かせ、その生の音をマイクで録る配線を組もう。",
      patch: {
        scenario:
          "あなたは、自動演奏の機能が付いたグランドピアノ「Yamaha Disklavier ENSPIRE PRO」があるスタジオで録音する。DAWの入ったMacの USB 端子から、ピアノのコントロールユニットの USB TO HOST 端子へ、USBケーブルでつなぐ。DAWのMIDIトラックの出力先をDisklavierにして、打ち込んだフレーズをピアノに送る。ピアノの音は、コンデンサーマイク「Neumann KM 184」2本で左右から狙い、オーディオインターフェース「Universal Audio Apollo Twin X」の MIC IN 1 と MIC IN 2 へつなぎ、ファンタム電源(+48V)を送る。Apollo Twin X と Mac は Thunderbolt でつなぐ(パズルではUSBのケーブルとして扱う)。コントロールユニットの MIDI IN / MIDI OUT 端子(5ピン)は、今回は使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "mac",
            label: "Mac(DAW)",
            icon: "Mac",
            ports: [
              { id: "usbMidi", label: "USB (Disklavier用)", type: "usb", dir: "out" },
              { id: "tb", label: "Thunderbolt (Apollo用)", type: "usb", dir: "in" },
            ],
          },
          {
            id: "dkv",
            label: "Yamaha Disklavier ENSPIRE PRO(コントロールユニット)",
            icon: "ENSPIRE",
            ports: [
              { id: "usbHost", label: "USB TO HOST", type: "usb", dir: "in" },
              { id: "midiIn", label: "MIDI IN (5ピン)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピン)", type: "midi", dir: "out" },
            ],
          },
          { id: "micL", label: "Neumann KM 184(ピアノ・左)", icon: "KM184 L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "micR", label: "Neumann KM 184(ピアノ・右)", icon: "KM184 R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "apollo",
            label: "Universal Audio Apollo Twin X(オーディオインターフェース)",
            icon: "Twin X",
            ports: [
              { id: "mic1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
              { id: "tb", label: "Thunderbolt", type: "usb", dir: "out" },
            ],
          },
        ],
        cablePalette: ["usb", "midi", "xlr", "trs"],
        correctConnections: [
          { from: "mac.usbMidi", to: "dkv.usbHost", cable: "usb" },
          { from: "micL.out", to: "apollo.mic1", cable: "xlr" },
          { from: "micR.out", to: "apollo.mic2", cable: "xlr" },
          { from: "apollo.tb", to: "mac.tb", cable: "usb" },
        ],
        explain:
          "Disklavier は、ヤマハのピアノに、鍵盤やペダルを動かす装置と、演奏を読み取るセンサーを組み込んだ自動演奏ピアノ。MIDI(=音そのものではなく、『どの鍵盤を・いつ・どれくらいの強さで』という演奏の情報)を受け取ると、本物の鍵盤とハンマーが動いて弦を打つので、録れる音は生のピアノそのものになる。ヤマハの資料では、コントロールユニットの USB TO HOST 端子でパソコンとつなぐと、USBケーブル1本でMIDIのやり取りができ、5ピンのMIDI IN / OUT 端子と同時に使うこともできるとされている。今回はパソコンから送るだけなので、USBだけで足りる。音そのものはMIDIでは送られないので、ピアノの音を録るには、ふつうのピアノの録音と同じようにマイクが必要になる。ここが、電子ピアノのライン出力を録るのとは大きく違うところ。注意点は3つ。1つ目は、ピアノの設定で、MIDIをどの端子から受け取るか(USBか、5ピンのMIDIか)を選ぶ項目があること。機種や世代によって画面の名前が違うので、説明書で確かめよう。2つ目は、DAWからMIDIを送ってから、鍵盤とハンマーが動いて音が出るまでに、少し時間がかかること。録った音がMIDIの位置より遅れていたら、録音したオーディオの位置を前にずらして合わせる。3つ目は、打ち込みのデータが、人間には弾けない速さや、同じ鍵盤の素早い連打を含んでいると、機械の動きが追いつかず、音が抜けたり強さが変わったりすることがある点。録る前に、一度ピアノに弾かせて確かめよう。また、ペダルの動き(サステインなど)もMIDIで送られて、実際にペダルが動く。打ち込みのときにペダルの情報を入れ忘れると、響きの少ない音になる。KM 184 はコンデンサーマイクなので、Apollo Twin X からファンタム電源(=マイクケーブルを通して送る、コンデンサーマイクを動かすための電気)を送る。",
      },
    },
    {
      id: "mkh800_twin_dual_output",
      order: 188,
      title: "1本のマイクの『前の音』と『後ろの音』を別々のチャンネルで録る(Sennheiser MKH 800 TWIN + AC 20 + RME Babyface Pro FS)",
      category: "配線問題",
      hook: "録ったあとで『やっぱり部屋の響きも欲しかった』と思っても、ふつうのマイクは録り直すしかない。MKH 800 TWIN は、マイクの中にある前向きと後ろ向きの2つの部品の音を、混ぜずに別々に出してくれる。分岐ケーブルで2本に分けて、2チャンネルで録る配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅の録音部屋で、アコースティックギターの弾き語りを録る。マイクは「Sennheiser MKH 800 TWIN」1本。このマイクの出力端子は、ふつうのマイク(3ピン)とは違う5ピンのXLR端子で、その1つの端子から、前向きの音と後ろ向きの音が別々に出てくる。付属の分岐ケーブル「Sennheiser AC 20」で、5ピンを3ピンのXLR 2本(FRONT と REAR)に分け、オーディオインターフェース「RME Babyface Pro FS」の MIC IN 1 に FRONT、MIC IN 2 に REAR をつなぐ。2つの入力の両方からファンタム電源(+48V)を送る。Babyface Pro FS と Mac は USB でつなぎ、ヘッドホン「Sony MDR-7506」で聞きながら録る。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Sennheiser MKH 800 TWIN(マイク)", icon: "MKH800T", ports: [{ id: "out", label: "XLR-5 OUT (5ピン)", type: "xlr", dir: "out" }] },
          {
            id: "ac20",
            label: "Sennheiser AC 20(5ピン→3ピン×2の分岐ケーブル)",
            icon: "AC 20",
            ports: [
              { id: "in", label: "XLR-5 IN (5ピン)", type: "xlr", dir: "in" },
              { id: "front", label: "FRONT OUT (XLR-3)", type: "xlr", dir: "out" },
              { id: "rear", label: "REAR OUT (XLR-3)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "bf",
            label: "RME Babyface Pro FS(オーディオインターフェース)",
            icon: "Babyface",
            ports: [
              { id: "mic1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
              { id: "phones", label: "PHONES OUT (φ6.3)", type: "trs", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB", type: "usb", dir: "in" }] },
          { id: "hp", label: "Sony MDR-7506(ヘッドホン)", icon: "7506", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "ts", "rca"],
        correctConnections: [
          { from: "mic.out", to: "ac20.in", cable: "xlr" },
          { from: "ac20.front", to: "bf.mic1", cable: "xlr" },
          { from: "ac20.rear", to: "bf.mic2", cable: "xlr" },
          { from: "bf.usb", to: "mac.usb", cable: "usb" },
          { from: "bf.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "ふつうのマイクは、正面の音をよく拾う『単一指向性』や、まわり全部を拾う『無指向性』など、音の拾い方(指向性)が1つに決まっているか、本体のスイッチで切り替える。どちらにしても、録ったあとで変えることはできない。MKH 800 TWIN は、マイクの中に前向きと後ろ向きの2つの部品(カプセル=音を電気に変える部分)が背中合わせに入っていて、ゼンハイザーの資料では、その2つの音を中で混ぜずに、2つのチャンネルとして別々に出すとされている。だから、出力端子は1つでも、中には2本分の音の線が入った5ピンのXLR端子になっている。これを付属の AC 20 で、ふつうの3ピンのXLR 2本に分けて、2チャンネルで録る。録ったあとで、DAWで2つのチャンネルの混ぜ方を変えると、音の拾い方をあとから選べる。前の音だけなら、正面をよく拾う単一指向性。前と後ろを同じ量で足すと、まわり全部を拾う無指向性に近づき、部屋の響きが増える。後ろの音の極性(=波の上下)を反転させてから足すと、前と後ろだけを拾って横の音を拾わない双指向性(8の字)に近づく。注意点は3つ。1つ目は、ゼンハイザーの資料で、このマイクは48Vのファンタム電源(=マイクケーブルを通して送る、コンデンサーマイクを動かすための電気)で動くとされていること。FRONT と REAR の両方の入力で +48V を入れよう。2つ目は、2つの入力のゲイン(=入力の音量のつまみ)を、必ず同じ値にそろえること。ずれていると、あとで混ぜたときに、狙った音の拾い方にならない。Babyface Pro FS は、ゲインを数字で設定できるので、そろえやすい。3つ目は、DAWで、2つのトラックの位置を絶対にずらさないこと。片方だけ編集で動かすと、混ぜたときに音が打ち消し合ってしまう。2本はステレオのペアではなく、1本のマイクの2つの部分なので、録るときは2本ともパンを真ん中にして聞こう。",
      },
    },
    {
      id: "djm_a9_two_laptops_b2b",
      order: 189,
      title: "DJの交代で音を止めないために、2台のノートパソコンを1台のDJミキサーに同時につなぐ(Pioneer DJ DJM-A9 + rekordbox)",
      category: "配線問題",
      hook: "前のDJから次のDJへ交代するとき、パソコンのケーブルを抜き差しすると、その瞬間に音が止まってしまう。DJM-A9 には、パソコン用のUSB端子が2つある。2人のパソコンを同時につないでおき、曲をつなぎながら交代できる配線を組もう。",
      patch: {
        scenario:
          "クラブイベントで、前半のDJ(Aさん)と後半のDJ(Bさん)が、どちらもノートパソコンの DJソフト「rekordbox」を使ってプレイする。DJミキサーは「Pioneer DJ DJM-A9」。Aさんのパソコンを、ミキサー背面の1つ目のパソコン用USB端子(Type-B)に、Bさんのパソコンを2つ目のパソコン用USB端子(Type-B)に、それぞれUSBケーブルでつなぐ。ミキサーの MASTER OUT 1(XLR)の L と R を、会場のPA用デジタルミキサー「Yamaha DM3」の入力 9 と 10 へつなぐ。DJM-A9 の USB Type-C 端子は今回は使わない。電源の配線は省略する。",
        equipment: [
          { id: "pcA", label: "MacBook Pro(Aさん・rekordbox)", icon: "PC A", ports: [{ id: "usb", label: "USB", type: "usb", dir: "out" }] },
          { id: "pcB", label: "MacBook Air(Bさん・rekordbox)", icon: "PC B", ports: [{ id: "usb", label: "USB", type: "usb", dir: "out" }] },
          {
            id: "djm",
            label: "Pioneer DJ DJM-A9(DJミキサー)",
            icon: "DJM-A9",
            ports: [
              { id: "usb1", label: "USB 1台目のパソコン用 (Type-B)", type: "usb", dir: "in" },
              { id: "usb2", label: "USB 2台目のパソコン用 (Type-B)", type: "usb", dir: "in" },
              { id: "masterL", label: "MASTER OUT 1 L (XLR)", type: "xlr", dir: "out" },
              { id: "masterR", label: "MASTER OUT 1 R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "dm3",
            label: "Yamaha DM3(会場のPA用デジタルミキサー)",
            icon: "DM3",
            ports: [
              { id: "in9", label: "INPUT 9 (XLR)", type: "xlr", dir: "in" },
              { id: "in10", label: "INPUT 10 (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["usb", "xlr", "rca", "trs", "ethernet"],
        correctConnections: [
          { from: "pcA.usb", to: "djm.usb1", cable: "usb" },
          { from: "pcB.usb", to: "djm.usb2", cable: "usb" },
          { from: "djm.masterL", to: "dm3.in9", cable: "xlr" },
          { from: "djm.masterR", to: "dm3.in10", cable: "xlr" },
        ],
        explain:
          "パソコンでDJをするとき、DJミキサーは、パソコンとUSBでつながると、パソコンの音を受け取るオーディオインターフェース(=パソコンと音をやり取りする機械)の役目もする。パソコン用のUSB端子が1つしかないミキサーだと、DJが交代するたびにケーブルを差し替える必要があり、その間は音が止まってしまう。パイオニアDJの資料では、DJM-A9 は Type-B と Type-C のUSB端子を2つずつ持ち、2台のパソコンを同時につなげるので、DJの交代や、2人で交互にかける『B2B(バック・トゥ・バック)』がスムーズにできるとされている。交代の流れはこうなる。Aさんが、ミキサーのCH1・CH2でプレイしている間に、Bさんがパソコンを2つ目のUSB端子につなぐ。Bさんは、ミキサーのCH3・CH4の入力の切り替えを、自分のパソコンのUSBに合わせる。Aさんの最後の曲に、Bさんの1曲目をつないで、フェーダーを入れ替えたら交代完了。Aさんは、そのあとでケーブルを抜けばよい。注意点は3つ。1つ目は、USB Type-C 端子の2つが同じ役目とは限らないこと。販売店の資料では、片方はパソコンとの接続と電源の両方に使え、もう片方は電源の供給だけとされている。どの端子がパソコン用かは、背面の表記と説明書で確かめよう。2つ目は、ミキサーの各チャンネルで、どの入力(USBの1台目か2台目か、CDJなどのデジタル入力か)を聞くかを、入力の切り替えのつまみで選ぶこと。ここがずれていると、つないでいるのに音が出ない。3つ目は、交代するDJが、ケーブルを差したとたんに音を出さないこと。まずはヘッドホンで音を確かめてから、フェーダーを上げる。MASTER OUT から会場のPAまでは距離があることが多いので、ノイズに強いXLRのバランス接続(=雑音を打ち消せる3本線の接続)で送る。",
      },
    },
    {
      id: "mackie_subgroup_drum_bus",
      order: 190,
      title: "アナログミキサーのサブグループで、ドラムの4本のマイクを2本の線にまとめてレコーダーへ送る(Mackie 1642VLZ4 + Tascam DR-40X)",
      category: "配線問題",
      hook: "ドラムのマイクが4本あるのに、レコーダーの入力は2つしかない。そんなときは、ミキサーの『サブグループ』で4本をまとめ、ステレオの2本の線にしてから送ればいい。ドラムだけの音量を1組のフェーダーで動かせる配線を組もう。",
      patch: {
        scenario:
          "リハーサルスタジオで、バンドのドラムだけを手軽に録っておきたい。マイクは、バスドラムに「Shure Beta 52A」、スネアに「Shure SM57」、シンバルの上に左右1本ずつ「Rode M5」を立てる。4本を、アナログミキサー「Mackie 1642VLZ4」の CH1〜CH4 のマイク入力(XLR)へつなぐ。4つのチャンネルは、サブグループ1-2に送る(ASSIGN の 1-2 ボタンを押す)。サブグループの出力 SUB OUT 1(左)と SUB OUT 2(右)を、ハンディレコーダー「Tascam DR-40X」の入力 1 と 2(XLRとフォーンの兼用端子)へ、TRSのケーブルでつなぐ。Rode M5 のためにファンタム電源を入れる。電源の配線は省略する。",
        equipment: [
          { id: "kick", label: "Shure Beta 52A(バスドラム)", icon: "Beta52A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "snare", label: "Shure SM57(スネア)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ohL", label: "Rode M5(シンバル・左)", icon: "M5 L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "ohR", label: "Rode M5(シンバル・右)", icon: "M5 R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mackie",
            label: "Mackie 1642VLZ4(アナログミキサー)",
            icon: "1642VLZ4",
            ports: [
              { id: "ch1", label: "CH1 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch3", label: "CH3 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "ch4", label: "CH4 MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "sub1", label: "SUB OUT 1 (φ6.3)", type: "trs", dir: "out" },
              { id: "sub2", label: "SUB OUT 2 (φ6.3)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "dr40x",
            label: "Tascam DR-40X(ハンディレコーダー)",
            icon: "DR-40X",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/TRS兼用)", type: "trs", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/TRS兼用)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "rca", "usb"],
        correctConnections: [
          { from: "kick.out", to: "mackie.ch1", cable: "xlr" },
          { from: "snare.out", to: "mackie.ch2", cable: "xlr" },
          { from: "ohL.out", to: "mackie.ch3", cable: "xlr" },
          { from: "ohR.out", to: "mackie.ch4", cable: "xlr" },
          { from: "mackie.sub1", to: "dr40x.in1", cable: "trs" },
          { from: "mackie.sub2", to: "dr40x.in2", cable: "trs" },
        ],
        explain:
          "サブグループは、いくつかのチャンネルを、メインの出力とは別の『途中のまとめ役』に集める仕組み。1642VLZ4 は『4バス』のミキサーで、資料ではサブグループの出力(SUB OUT)が4つあり、マルチトラックレコーダーの入力などにつなぐ使い方が案内されている。サブグループに送るには、各チャンネルの ASSIGN(=どこへ送るかを選ぶボタン)で 1-2 を押す。このとき、チャンネルのパン(=左右の位置のつまみ)を左に回すと奇数のサブグループ(1)へ、右に回すと偶数のサブグループ(2)へ送られる。だから、シンバルの左のマイクはパンを左、右のマイクは右に回し、バスドラムとスネアは真ん中にしておけば、SUB OUT 1 と 2 から、左右に広がったドラムのステレオの音が出てくる。4本のマイクの音量のバランスは、各チャンネルのフェーダーで決め、ドラム全体の大きさは、サブグループ1と2のフェーダーで動かす。2本のフェーダーを一緒に動かせば、バランスを崩さずに、ドラム全体だけを上げ下げできる。これが、サブグループを使ういちばんの利点。注意点は3つ。1つ目は、ASSIGN の L-R ボタン(メインの出力へ直接送るボタン)も押したままにすると、同じ音が、サブグループを通った道と通らない道の2つでメインに届いてしまうこと。今回はレコーダーへ送るのが目的なので、サブグループ1-2だけを押す。2つ目は、Rode M5 はコンデンサーマイクなので、ファンタム電源(=マイクケーブルを通して送る、コンデンサーマイクを動かすための電気)が必要なこと。1642VLZ4 のファンタム電源は、全部のマイク入力にまとめて入る1つのスイッチとされているので、ダイナミックマイクの Beta 52A と SM57 にも電気がかかるが、ふつうのダイナミックマイクなら問題はない。3つ目は、レコーダーの入力をライン(=ミキサーの出力のような、もともと大きめの音の信号)に合わせること。マイク用のつもりで音量を上げすぎると、音が割れてしまう。ミキサーとレコーダーの間は、どちらもフォーンの端子なので、TRS のケーブルでつなぐ。",
      },
    },
    {
      id: "mainstage_keyboard_live_rig",
      order: 191,
      title: "パソコンのソフト音源をライブで弾くキーボードのリグを組む(Apple MainStage + Arturia KeyLab 88 MkII + Scarlett 4i4 + Radial ProD2)",
      category: "配線問題",
      hook: "レコーディングで使ったソフト音源の音を、そのままライブでも鳴らしたい。鍵盤はMIDIを送るだけ、音はパソコンで作って、オーディオインターフェースから出す。会場のPAに送る線と、自分の耳で聞く線を分けた、ライブ用のキーボードのリグを組もう。",
      patch: {
        scenario:
          "あなたはバンドのキーボーディスト。ライブでは、Mac で動くライブ演奏用のソフト「Apple MainStage」で、ピアノやストリングスのソフト音源を鳴らす。鍵盤は、MIDIキーボード「Arturia KeyLab 88 MkII」。USBで Mac につなぎ、サステインペダル「Yamaha FC4A」を本体の SUSTAIN 端子に挿す。音は、オーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」から出す。会場のPAには、背面の LINE OUTPUT 3・4 から、ステレオのDIボックス「Radial ProD2」の入力 L・R へ送り、ProD2 の XLR 出力 L・R を、ステージボックス「Behringer S16」の INPUT 9・10 へつなぐ。自分の耳では、Scarlett 4i4 のヘッドホン端子に挿したヘッドホン「Audio-Technica ATH-M50x」で聞く。Scarlett 4i4 と Mac も USB でつなぐ。電源の配線は省略する。",
        equipment: [
          { id: "pedal", label: "Yamaha FC4A(サステインペダル)", icon: "FC4A", ports: [{ id: "out", label: "PLUG (φ6.3)", type: "ts", dir: "out" }] },
          {
            id: "keylab",
            label: "Arturia KeyLab 88 MkII(MIDIキーボード)",
            icon: "KeyLab88",
            ports: [
              { id: "sus", label: "SUSTAIN (φ6.3)", type: "ts", dir: "in" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          {
            id: "mac",
            label: "Mac(Apple MainStage)",
            icon: "MainStage",
            ports: [
              { id: "usbKey", label: "USB (キーボード用)", type: "usb", dir: "in" },
              { id: "usbIf", label: "USB (オーディオインターフェース用)", type: "usb", dir: "out" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 4i4 第4世代(オーディオインターフェース)",
            icon: "4i4",
            ports: [
              { id: "usb", label: "USB", type: "usb", dir: "in" },
              { id: "out1", label: "LINE OUTPUT 1 (φ6.3)", type: "trs", dir: "out" },
              { id: "out2", label: "LINE OUTPUT 2 (φ6.3)", type: "trs", dir: "out" },
              { id: "out3", label: "LINE OUTPUT 3 (φ6.3)", type: "trs", dir: "out" },
              { id: "out4", label: "LINE OUTPUT 4 (φ6.3)", type: "trs", dir: "out" },
              { id: "phones", label: "PHONES (φ6.3)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "di",
            label: "Radial ProD2(ステレオのDIボックス)",
            icon: "ProD2",
            ports: [
              { id: "inL", label: "INPUT L (φ6.3)", type: "trs", dir: "in" },
              { id: "inR", label: "INPUT R (φ6.3)", type: "trs", dir: "in" },
              { id: "outL", label: "OUTPUT L (XLR)", type: "xlr", dir: "out" },
              { id: "outR", label: "OUTPUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "s16",
            label: "Behringer S16(ステージボックス)",
            icon: "S16",
            ports: [
              { id: "in9", label: "INPUT 9 (XLR)", type: "xlr", dir: "in" },
              { id: "in10", label: "INPUT 10 (XLR)", type: "xlr", dir: "in" },
            ],
          },
          { id: "hp", label: "Audio-Technica ATH-M50x(ヘッドホン)", icon: "M50x", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["usb", "trs", "ts", "xlr", "midi"],
        correctConnections: [
          { from: "pedal.out", to: "keylab.sus", cable: "ts" },
          { from: "keylab.usb", to: "mac.usbKey", cable: "usb" },
          { from: "mac.usbIf", to: "scarlett.usb", cable: "usb" },
          { from: "scarlett.out3", to: "di.inL", cable: "trs" },
          { from: "scarlett.out4", to: "di.inR", cable: "trs" },
          { from: "di.outL", to: "s16.in9", cable: "xlr" },
          { from: "di.outR", to: "s16.in10", cable: "xlr" },
          { from: "scarlett.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "MainStage は、アップルのライブ演奏用のソフトで、ソフト音源やエフェクトの組み合わせを曲ごとに用意しておき、ライブ中にボタン1つで切り替えられる。この組み方では、キーボードは音を出さず、『どの鍵盤を、どれくらいの強さで弾いたか』というMIDIの情報をUSBでパソコンへ送るだけ。サステインペダルの踏んだ・離したも、キーボードがMIDIに変えて一緒に送る。だからペダルは、パソコンではなくキーボードの SUSTAIN 端子に挿す。音を作るのはパソコンで、その音をオーディオインターフェースから出す。いちばんのポイントは、会場のPAへ送る出力に、LINE OUTPUT 3・4 を選ぶこと。フォーカスライトの資料では、Scarlett 4i4 の前面の MONITOR のつまみで音量が変わるのは、背面の出力 1・2 だけとされている。1・2 をPAに使うと、本番中に手元のつまみに触れただけで、会場の音量が変わってしまう。3・4 なら、つまみに関係なく一定の大きさで送れるので、自分の耳の音量は、ヘッドホンのつまみで自由に変えられる。インターフェースの出力からPAまでの間に DI ボックス(=楽器やパソコンの音を、PAに送りやすいマイクと同じ形の信号に変える箱)をはさむのは、ステージからPAまでの長いケーブルでも雑音を拾いにくいXLRのバランス接続にするためと、パソコンの電源から入る『ブーン』という雑音(グラウンドループ)を断ちやすくするため。DIには、グラウンドリフト(=アースのつながりを切って、この雑音を止めるスイッチ)を持つものが多く、雑音が出たら最初に試そう。注意点は、ライブの前に、MainStage のバッファサイズ(=パソコンが音をまとめて処理する量。小さいほど弾いてから音が出るまでが短いが、パソコンの負担が増える)を、音が途切れない範囲で小さく設定しておくこと。また、本番中に通知の音やソフトの更新が鳴らないよう、ほかのアプリを閉じ、通知を切っておく。",
      },
    },
    {
      id: "prophet6_poly_chain",
      order: 192,
      title: "同じシンセ2台を『ポリチェーン』でつなぎ、同時に鳴らせる音の数を6から12に増やす(Sequential Prophet-6 キーボード + Prophet-6 デスクトップ + Scarlett 2i2)",
      category: "配線問題",
      hook: "Prophet-6 が同時に出せる音は6つまで。両手で和音を弾き、サステインペダルを踏むと、先に弾いた音が途中で消えてしまう。もう1台をMIDIでつないで『ポリチェーン』にすると、2台で1台のシンセのように12音まで鳴らせる。MIDIと音の両方の配線を組もう。",
      patch: {
        scenario:
          "あなたは、鍵盤付きの「Sequential Prophet-6」(キーボード版)と、鍵盤のない「Sequential Prophet-6」(デスクトップ版)を1台ずつ持っている。キーボード版を親機、デスクトップ版を子機にして、ポリチェーンで12音まで弾けるようにする。キーボード版の MIDI OUT から、デスクトップ版の MIDI IN へ、MIDIケーブルをつなぐ。音は、それぞれの AUDIO OUT LEFT/MONO から、オーディオインターフェース「Focusrite Scarlett 2i2」の INPUT 1 と INPUT 2(XLRとフォーンの兼用端子)へ、楽器用のケーブル(TS)でつなぐ。Scarlett 2i2 と Mac は USB でつなぐ。電源の配線は省略する。",
        equipment: [
          {
            id: "p6key",
            label: "Sequential Prophet-6 キーボード版(親機)",
            icon: "P6 KEY",
            ports: [
              { id: "midiOut", label: "MIDI OUT (5ピン)", type: "midi", dir: "out" },
              { id: "midiIn", label: "MIDI IN (5ピン)", type: "midi", dir: "in" },
              { id: "audioL", label: "AUDIO OUT LEFT/MONO (φ6.3)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "p6desk",
            label: "Sequential Prophet-6 デスクトップ版(子機)",
            icon: "P6 DESK",
            ports: [
              { id: "midiIn", label: "MIDI IN (5ピン)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピン)", type: "midi", dir: "out" },
              { id: "audioL", label: "AUDIO OUT LEFT/MONO (φ6.3)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(オーディオインターフェース)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーン兼用)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR/フォーン兼用)", type: "ts", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["midi", "ts", "usb", "xlr", "trs"],
        correctConnections: [
          { from: "p6key.midiOut", to: "p6desk.midiIn", cable: "midi" },
          { from: "p6key.audioL", to: "scarlett.in1", cable: "ts" },
          { from: "p6desk.audioL", to: "scarlett.in2", cable: "ts" },
          { from: "scarlett.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "アナログのシンセは、音を作る回路(ボイス)を、同時に鳴らしたい音の数だけ中に持っている。Prophet-6 は6ボイスなので、同時に鳴るのは6音まで。7つ目の音を弾くと、先に弾いた音のどれかが止められてしまう。ポリチェーンは、同じシンセをMIDIでつなぎ、親機で弾ききれない音を、子機に回して鳴らしてもらう仕組み。シーケンシャルの資料では、親機の MIDI OUT を子機の MIDI IN につなぎ、親機の設定(グローバルの設定)でポリチェーンを有効にすると、2台で12ボイスとして使えるとされている。キーボード版とデスクトップ版の組み合わせなら、鍵盤のあるキーボード版を親機にする。資料では、デスクトップ版は、受け取ったMIDIをすべて自分で鳴らす設定(重ねて鳴らす使い方)と、ポリチェーンの子機として足りない音だけを鳴らす設定を選べると紹介されているので、子機側の設定も確かめよう。この配線のいちばんの落とし穴は、MIDIだけつないで、子機の音の出力をつなぎ忘れること。そうすると、6音までは鳴るのに、7音目から先が聞こえない、という分かりにくい症状になる。2台の音は、両方を録音するか、ミキサーで1つにまとめる必要がある。注意点は3つ。1つ目は、2台を同じ音色(プログラム)にそろえること。片方だけ違う音色だと、弾くたびに音が変わってしまう。2つ目は、2台の音量とパンをそろえること。今回は2台ともモノラルの出力を使い、DAWで2つのトラックを同じ音量・パンを真ん中にしておく。3つ目は、アナログのシンセは1台ごとに少しずつ音が違うので、同じ音色でも、親機と子機の音がわずかに違って聞こえることがある点。気になるときは、チューニングを合わせ直そう。シンセの出力は、ラインレベル(=ギターより大きめの、機材どうしでやり取りする音の大きさ)の信号。楽器用のケーブル(TS)でつなぎ、インターフェースの入力の切り替えは、楽器用(INST)ではなくラインのままにしておく。",
      },
    },
    {
      id: "variax_vdi_helix",
      order: 193,
      title: "モデリングギターを専用のデジタルケーブル1本でマルチエフェクターにつなぐ(Line 6 James Tyler Variax JTV-69 + Helix Floor + VDIケーブル)",
      category: "配線問題",
      hook: "1本のギターで、いろいろなギターの音や、弦を張り替えないままの変則チューニングを鳴らせる『モデリングギター』。Line 6 の Variax は、ふつうのギターケーブルのほかに、LANケーブルに似た専用の端子を持っている。この1本で、音も電源も設定の切り替えも送れる配線を組もう。",
      patch: {
        scenario:
          "あなたはライブで、モデリングギター「Line 6 James Tyler Variax JTV-69」を使う。曲ごとに、ギターの種類のモデルや変則チューニングを、足元のマルチエフェクター「Line 6 Helix Floor」から切り替えたい。そこで、ギター本体の VDI 端子と、Helix Floor の背面の VARIAX 端子を、専用の「Line 6 VDIケーブル」でつなぐ(パズルではLANのケーブルとして扱う)。ギターのふつうの出力(φ6.3)と Helix Floor の GUITAR IN は、今回は使わない。Helix Floor の XLR OUT の LEFT と RIGHT を、ステージボックス「Yamaha Rio1608-D2」の INPUT 5 と 6 へつなぐ。電源の配線は省略する。",
        equipment: [
          {
            id: "jtv",
            label: "Line 6 James Tyler Variax JTV-69(モデリングギター)",
            icon: "JTV-69",
            ports: [
              { id: "vdi", label: "VDI (専用端子)", type: "ethernet", dir: "out" },
              { id: "out", label: "OUTPUT (φ6.3)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "helix",
            label: "Line 6 Helix Floor(マルチエフェクター)",
            icon: "Helix",
            ports: [
              { id: "variax", label: "VARIAX (VDI)", type: "ethernet", dir: "in" },
              { id: "guitarIn", label: "GUITAR IN (φ6.3)", type: "ts", dir: "in" },
              { id: "xlrL", label: "XLR OUT LEFT", type: "xlr", dir: "out" },
              { id: "xlrR", label: "XLR OUT RIGHT", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "rio",
            label: "Yamaha Rio1608-D2(ステージボックス)",
            icon: "Rio1608",
            ports: [
              { id: "in5", label: "INPUT 5 (XLR)", type: "xlr", dir: "in" },
              { id: "in6", label: "INPUT 6 (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ethernet", "ts", "xlr", "trs", "midi"],
        correctConnections: [
          { from: "jtv.vdi", to: "helix.variax", cable: "ethernet" },
          { from: "helix.xlrL", to: "rio.in5", cable: "xlr" },
          { from: "helix.xlrR", to: "rio.in6", cable: "xlr" },
        ],
        explain:
          "Variax は、弦の振動をピックアップで拾ったあと、ギターの中のコンピューターで計算し直して、別のギターや楽器の音色、別のチューニングの音として出す『モデリングギター』。ふつうのギターケーブルでつなぐこともできるが、Line 6 の資料では、VDI(Variax Digital Interface)ケーブルを使うと、1本で、ギターへの電源の供給と、デジタルのままの音の伝送ができるとされている。デジタルのまま送るので、ギターの中でいったんアナログに戻して、Helix でまたデジタルに変える、という余計な変換が要らない。さらに、Line 6 のサポートの案内では、Helix のプリセット(=曲ごとに保存した音の設定)の中で、Variax のモデルやチューニングを一緒に切り替えたいなら、VDI ケーブルでつなぐ必要があるとされている。足元のスイッチ1つで、アンプやエフェクトと一緒に、ギターの種類やチューニングまで変わる。注意点は3つ。1つ目は、VDI ケーブルは、見た目がLANケーブルに似ていても、ふつうのLANケーブルで代わりにしないこと。サポートの案内では、両端に保護のための作りがある専用のケーブルだと説明されている。ステージで踏まれたり引っ張られたりしても抜けにくいよう、専用のものを使う。2つ目は、VDI と、ギターのふつうの出力の両方を同時に Helix につながないこと。同じ音が2つの道で入り、音が二重になったり、設定が分かりにくくなったりする。どちらで使うかを決めて、Helix の入力の設定もそれに合わせる。3つ目は、VDI ケーブルを抜いて使うときは、ギターの中の電池で動くこと。リハーサルで電池が切れかけていないか確かめておこう。Helix からPAへは、ノイズに強いXLRのバランス接続(=雑音を打ち消せる3本線の接続)で、左右のステレオで送る。",
      },
    },
    {
      id: "bose_l1pro8_cafe_solo",
      order: 194,
      title: "カフェの弾き語りライブを、ミキサー内蔵の縦長スピーカー1台で組み、全体の音も録っておく(Bose L1 Pro8 + Shure Beta 87A + Tascam DR-40X)",
      category: "配線問題",
      hook: "歌とアコースティックギター、休憩中のBGM。小さなカフェのライブなら、ミキサーが中に入った縦長のスピーカー1台で全部まかなえる。ただし、入力のどこに何を挿すかで、マイクが鳴らなかったり、ギターの音がやせたりする。正しい入力を選び、会場の音を録る線もつなごう。",
      patch: {
        scenario:
          "あなたはカフェで弾き語りのライブをする。スピーカーは、3チャンネルのミキサーが中に入った縦長のスピーカー「Bose L1 Pro8」1台。歌は、コンデンサーのハンドマイク「Shure Beta 87A」を CH1(XLRとフォーンの兼用端子)へ、XLRケーブルでつなぎ、ファンタム電源を入れる。アコースティックギター「Taylor 314ce」は、本体のピックアップの出力から CH2(兼用端子)へ、楽器用のケーブル(TS)でつなぐ。休憩中のBGMは、音楽プレーヤー「Sony NW-A306」のヘッドホン端子から、CH3 の 3.5mm の AUX 入力へ、3.5mmのステレオミニケーブル(パズルではTRSとして扱う)でつなぐ。さらに、L1 Pro8 の背面の LINE OUT(XLR)から、ハンディレコーダー「Tascam DR-40X」の INPUT 1(XLRとフォーンの兼用端子)へつなぎ、ライブ全体の音を録る。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Shure Beta 87A(コンデンサーのハンドマイク)", icon: "Beta87A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "gtr", label: "Taylor 314ce(エレアコ)", icon: "314ce", ports: [{ id: "out", label: "OUTPUT (φ6.3)", type: "ts", dir: "out" }] },
          { id: "player", label: "Sony NW-A306(音楽プレーヤー)", icon: "NW-A306", ports: [{ id: "hp", label: "ヘッドホン端子 (φ3.5)", type: "trs", dir: "out" }] },
          {
            id: "l1",
            label: "Bose L1 Pro8(ミキサー内蔵のスピーカー)",
            icon: "L1 Pro8",
            ports: [
              { id: "ch1xlr", label: "CH1 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "ch1phone", label: "CH1 INPUT (φ6.3)", type: "ts", dir: "in" },
              { id: "ch2xlr", label: "CH2 INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "ch2phone", label: "CH2 INPUT (φ6.3)", type: "ts", dir: "in" },
              { id: "ch3aux", label: "CH3 AUX IN (φ3.5)", type: "trs", dir: "in" },
              { id: "lineOut", label: "LINE OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "rec",
            label: "Tascam DR-40X(ハンディレコーダー)",
            icon: "DR-40X",
            ports: [{ id: "in1", label: "INPUT 1 (XLR/フォーン兼用)", type: "xlr", dir: "in" }],
          },
        ],
        cablePalette: ["xlr", "ts", "trs", "rca", "usb"],
        correctConnections: [
          { from: "mic.out", to: "l1.ch1xlr", cable: "xlr" },
          { from: "gtr.out", to: "l1.ch2phone", cable: "ts" },
          { from: "player.hp", to: "l1.ch3aux", cable: "trs" },
          { from: "l1.lineOut", to: "rec.in1", cable: "xlr" },
        ],
        explain:
          "L1 Pro8 は、縦に並んだたくさんの小さなスピーカーと、低い音用のスピーカー、3チャンネルのミキサーを1台にまとめたPAシステム。ボーズの資料では、CH1 と CH2 はXLRとフォーンの兼用端子で、ファンタム電源(=マイクケーブルを通して送る、コンデンサーマイクを動かすための電気)を送れるのは CH1 と CH2 だけとされている。CH3 は、6.3mm と 3.5mm の AUX 入力と、Bluetooth で音を受け取るためのチャンネル。だから、ファンタム電源が必要なコンデンサーマイクの Beta 87A は、必ず CH1 か CH2 に挿す。CH3 につなぐと、電気が来ないので音が出ない。ギターは、ピックアップの出力を、兼用端子のフォーンの穴へ挿す。ピックアップの音を、楽器に合ったインピーダンス(=入力が信号を受け取るときの性質。合わないと音がこもったり細くなったりする)で受けられる入力にすると、ギター本来の音で鳴らせる。L1 Pro8 には、ToneMatch(=ボーズが用意した、マイクや楽器ごとの音の調整のプリセット)があり、CH1 をボーカル用、CH2 をアコースティックギター用に選ぶと、手早く音を整えられる。BGM は、スマートフォンの Bluetooth でも流せるが、有線でつなぐと、途中で途切れたり、近くのスマートフォンにつながってしまったりする心配がない。LINE OUT は、ボーズの資料で、別の L1 や、ミキサー、録音用のインターフェースなどへ送るための XLR のバランス出力とされている。ここからレコーダーにつなぐと、会場で鳴っているのとほぼ同じバランスの音を録れる。注意点は2つ。1つ目は、ファンタム電源のスイッチは、マイクをつないでから入れ、抜く前に切ること。入れたまま抜き差しすると、『ボツッ』という大きな音が出ることがある。2つ目は、レコーダーの入力は、LINE OUT から来る大きめの信号(ライン)に合わせ、録音の音量を上げすぎないこと。ライブの一番盛り上がる曲で、音が割れないか、リハーサルで確かめておこう。",
      },
    },
    {
      id: "vep_two_computers_lan",
      order: 195,
      title: "オーケストラの音源が重すぎる。2台目のパソコンにソフト音源を任せ、LANケーブルでつなぐ(Vienna Ensemble Pro + Mac Studio + Windows PC + RME Babyface Pro FS)",
      category: "配線問題",
      hook: "弦も管も打楽器も、全部ソフト音源で鳴らす劇伴の仕事。1台のパソコンでは、音源の読み込みが重くて、再生がプチプチ途切れるようになってきた。重い音源だけを2台目のパソコンで鳴らし、その音をLANケーブル1本で戻してくる配線を組もう。",
      patch: {
        scenario:
          "あなたは映像の劇伴を作っている。曲を作るパソコン(メイン機)は「Apple Mac Studio」で、DAW(=曲を録音・編集するソフト)を動かす。重いオーケストラの音源は、2台目のパソコン(サブ機)「Windows PC」で動かす。2台には、ソフト音源を別のパソコンで鳴らすためのソフト「Vienna Ensemble Pro」(=VEP)を入れてある。メイン機とサブ機は、LANケーブルで直接つなぐ。鍵盤「Native Instruments Kontrol S88 MK3」はUSBケーブルでメイン機へ、オーディオインターフェース「RME Babyface Pro FS」もUSBケーブルでメイン機へつなぐ。Babyface Pro FS のアナログ出力1/2(XLR)から、左右のモニタースピーカー「Genelec 8030C」の入力(XLR)へつなぐ。サブ機には、オーディオインターフェースも鍵盤もつながない。電源の配線は省略する。",
        equipment: [
          { id: "kbd", label: "Native Instruments Kontrol S88 MK3(鍵盤)", icon: "S88 MK3", ports: [{ id: "usb", label: "USB", type: "usb", dir: "out" }] },
          {
            id: "mac",
            label: "Apple Mac Studio(メイン機・DAW)",
            icon: "Mac Studio",
            ports: [
              { id: "usbKbd", label: "USB(鍵盤用)", type: "usb", dir: "in" },
              { id: "usbIf", label: "USB(オーディオI/F用)", type: "usb", dir: "out" },
              { id: "lan", label: "Ethernet(LAN)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "pc",
            label: "Windows PC(サブ機・VEPサーバー)",
            icon: "Win PC",
            ports: [
              { id: "lan", label: "Ethernet(LAN)", type: "ethernet", dir: "in" },
              { id: "usb", label: "USB(何もつながない)", type: "usb", dir: "in" },
            ],
          },
          {
            id: "bf",
            label: "RME Babyface Pro FS(オーディオインターフェース)",
            icon: "Babyface",
            ports: [
              { id: "usb", label: "USB", type: "usb", dir: "in" },
              { id: "out1", label: "ANALOG OUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "ANALOG OUT 2 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "spkL", label: "Genelec 8030C(L)", icon: "8030C", ports: [{ id: "in", label: "ANALOG IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Genelec 8030C(R)", icon: "8030C", ports: [{ id: "in", label: "ANALOG IN (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["usb", "ethernet", "xlr", "midi", "trs"],
        correctConnections: [
          { from: "kbd.usb", to: "mac.usbKbd", cable: "usb" },
          { from: "mac.usbIf", to: "bf.usb", cable: "usb" },
          { from: "mac.lan", to: "pc.lan", cable: "ethernet" },
          { from: "bf.out1", to: "spkL.in", cable: "xlr" },
          { from: "bf.out2", to: "spkR.in", cable: "xlr" },
        ],
        explain:
          "Vienna Ensemble Pro は、ソフト音源を別のパソコンで動かし、その音をネットワーク(=LANケーブルでつながったパソコン同士の通信)でDAWに戻してくるソフト。メイン機のDAWには、VEP のプラグイン(=DAWの中に読み込む小さな部品)を挿す。鍵盤で弾いた演奏の情報(MIDI)は、メイン機からLANケーブルを通ってサブ機へ届き、サブ機で鳴らした音が、同じLANケーブルを通ってメイン機のDAWへ戻ってくる。だから、鍵盤とオーディオインターフェースは、メイン機だけにつなげばいい。Vienna Symphonic Library の説明書では、ネットワークでつないだ側のパソコンには、オーディオインターフェースもMIDIインターフェースも要らないとされている。サブ機のUSBに鍵盤やインターフェースを挿しても、この使い方では音は出ない。大事なのはLANケーブルの速さ。説明書では、ギガビット(=1秒間に約1ギガビットのデータを送れる速さ)の有線の接続が必要とされている。Wi-Fi(無線)で代わりにしたり、途中に古い100Mbps(ギガビットの10分の1の速さ)のルーターやハブを挟んだりすると、音がプチプチ途切れる原因になると、利用者の報告でもよく言われている。2台を直接つなぐか、ギガビット対応のスイッチ(=LANケーブルを分ける箱)を通してつなぐ。注意点は3つ。1つ目は、曲の再生中にプチプチ鳴るときは、VEP のバッファ(=音を少しためてから送る量)の設定を増やしてみること。増やすほど途切れにくくなるが、鍵盤を弾いてから音が出るまでの遅れは少し大きくなる。2つ目は、サブ機に画面やマウスをつながずに操作したいときは、別のパソコンを遠くから操作するソフトを使うこと(どのソフトがよいかは、VSL の最新の案内を確かめよう)。3つ目は、VEP には iLok(=ソフトの使用許可を入れておく仕組み)のライセンスが必要なこと。何台分のライセンスが要るかは、買う前に確かめておこう。",
      },
    },
    {
      id: "emx5_powered_mixer_main_monitor",
      order: 196,
      title: "リハーサルスタジオのパワードミキサーで、客席側のスピーカーと足元の返しスピーカーを鳴らし分ける(Yamaha EMX5 + CBR15 + CBR12)",
      category: "配線問題",
      hook: "練習スタジオやライブバーでよく見る、つまみがたくさん並んだ箱。これは、ミキサーとパワーアンプが1台になった『パワードミキサー』。スピーカーへ線を出す端子にギター用のケーブルが挿さる形をしていても、それを使ってはいけない。正しいケーブルで、客席向けと自分向けのスピーカーを鳴らし分けよう。",
      patch: {
        scenario:
          "あなたは、2人組のユニットで小さなライブバーに出演する。会場の機材は、パワードミキサー(=ミキサーとパワーアンプが1台になったもの)「Yamaha EMX5」と、アンプの入っていない(パッシブの)スピーカー2台。客席に向ける「Yamaha CBR15」と、床に置いて演奏者に向ける返しのスピーカー(=演奏者が自分の音を聴くためのスピーカー)「Yamaha CBR12」。歌のマイク「Shure SM58」2本は、XLRケーブルで EMX5 の CH1 と CH2 へ。キーボード「Yamaha MX61」の左右の出力は、TSフォーンで EMX5 のステレオチャンネルの L と R へ。EMX5 の背面の AMPLIFIER MODE スイッチは『L+R/AUX1』にして、SPEAKERS A から客席の CBR15 へ、SPEAKERS B から返しの CBR12 へ、スピーカーケーブルでつなぐ。電源の配線は省略する。",
        equipment: [
          { id: "mic1", label: "Shure SM58(ボーカル1)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic2", label: "Shure SM58(ボーカル2)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "kbd",
            label: "Yamaha MX61(キーボード)",
            icon: "MX61",
            ports: [
              { id: "outL", label: "OUTPUT L/MONO (φ6.3)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (φ6.3)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "emx",
            label: "Yamaha EMX5(パワードミキサー)",
            icon: "EMX5",
            ports: [
              { id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "stL", label: "ステレオCH LINE L (φ6.3)", type: "ts", dir: "in" },
              { id: "stR", label: "ステレオCH LINE R (φ6.3)", type: "ts", dir: "in" },
              { id: "spkA", label: "SPEAKERS A(L+R)", type: "speaker", dir: "out" },
              { id: "spkB", label: "SPEAKERS B(AUX1)", type: "speaker", dir: "out" },
            ],
          },
          { id: "main", label: "Yamaha CBR15(客席向け・パッシブ)", icon: "CBR15", ports: [{ id: "in", label: "INPUT (speakON / φ6.3)", type: "speaker", dir: "in" }] },
          { id: "wedge", label: "Yamaha CBR12(返し・パッシブ)", icon: "CBR12", ports: [{ id: "in", label: "INPUT (speakON / φ6.3)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "speaker", "trs", "rca"],
        correctConnections: [
          { from: "mic1.out", to: "emx.ch1", cable: "xlr" },
          { from: "mic2.out", to: "emx.ch2", cable: "xlr" },
          { from: "kbd.outL", to: "emx.stL", cable: "ts" },
          { from: "kbd.outR", to: "emx.stR", cable: "ts" },
          { from: "emx.spkA", to: "main.in", cable: "speaker" },
          { from: "emx.spkB", to: "wedge.in", cable: "speaker" },
        ],
        explain:
          "パワードミキサーは、ミキサーで混ぜた小さな音の信号を、中のパワーアンプでスピーカーを動かせる大きな電気に変えて、そのまま出す機械。だから、つなぐスピーカーは、アンプの入っていないパッシブのスピーカーになる。ヤマハの取扱説明書では、EMX5 の背面の AMPLIFIER MODE スイッチで、SPEAKERS A/B から何を出すかを選ぶとされている。『STEREO』にすると A が左、B が右のステレオ。『L+R/AUX1』にすると、A から左右を混ぜた音、B から AUX1(=各チャンネルのつまみで量を決めて、別に作れる音のまとまり)が出る。小さな会場で、客席向け1台と返し1台を鳴らすなら『L+R/AUX1』にして、B を返しのスピーカーにつなぐ。返しのスピーカーの音量は、各チャンネルの AUX1 のつまみで、歌を多め、キーボードを少なめ、のように演奏者が聴きやすいバランスにできる。いちばん大事な注意点は、スピーカーへの線に、ギターやキーボード用のケーブル(TS)を使わないこと。EMX5 のスピーカー端子には、スピコン(=抜けにくいスピーカー専用の端子)のほかに、フォーンのプラグが挿さる穴もある。形は同じでも、楽器用のケーブルは中の線が細く、パワーアンプの大きな電気を流すと、音が小さくなったり、熱を持ったりして危ない。必ず、太い線のスピーカーケーブルを使う。ほかの注意点は2つ。1つ目は、スピーカーをつなぎかえるときは、EMX5 の電源を切ってから。2つ目は、1つの出力にスピーカーを何台までつないでよいかは、スピーカーのインピーダンス(=スピーカーの電気の通りにくさを表す数字。Ω=オームで表す)で決まること。取扱説明書で、つないでよい合計のインピーダンスの下限を確かめてから増やそう。マイクを返しのスピーカーに向けすぎると、ハウリング(=『キーン』という音)が起きやすいので、返しはマイクの後ろ側に置くのが基本。",
      },
    },
    {
      id: "palmer_pdi09_speaker_thru",
      order: 197,
      title: "ギターアンプのスピーカー出力から、キャビネットを鳴らしたままPAへ送る(Palmer PDI-09 + Marshall JCM800 2203 + 1960A)",
      category: "配線問題",
      hook: "ステージでは、ギターアンプのキャビネットを鳴らしながら、同じ音をPAにも送りたい。マイクを立てるのが基本だが、マイクの位置がずれると音が変わる。アンプのスピーカー出力の電気を、そのままキャビネットへ通しつつ、PA用の小さな信号も取り出す箱がある。正しい順番で配線しよう。",
      patch: {
        scenario:
          "あなたはロックバンドのギタリスト。ギター「Gibson Les Paul Standard」から、真空管のギターアンプのヘッド「Marshall JCM800 2203」の INPUT へ、楽器用のケーブル(TS)でつなぐ。ヘッドのスピーカー出力(LOUDSPEAKER OUTPUT)は、いったん「Palmer PDI-09」(=スピーカーの音の特徴をまねる回路の入った、ギターアンプ用のDIボックス)の INPUT へスピーカーケーブルで入れ、PDI-09 の THRU から、キャビネット「Marshall 1960A」の入力へ、もう1本のスピーカーケーブルでつなぐ。PDI-09 の XLR 出力は、ステージボックス(=ステージ上の音をまとめてミキサーへ送る箱)「Behringer S16」の IN 6 へ。キャビネットの前に立てたマイク「Shure SM57」は、IN 5 へ XLRケーブルでつなぐ。電源の配線は省略する。",
        equipment: [
          { id: "gtr", label: "Gibson Les Paul Standard(ギター)", icon: "Les Paul", ports: [{ id: "out", label: "OUTPUT (φ6.3)", type: "ts", dir: "out" }] },
          {
            id: "head",
            label: "Marshall JCM800 2203(真空管ヘッド)",
            icon: "JCM800",
            ports: [
              { id: "in", label: "INPUT (φ6.3)", type: "ts", dir: "in" },
              { id: "spk", label: "LOUDSPEAKER OUTPUT", type: "speaker", dir: "out" },
            ],
          },
          {
            id: "pdi",
            label: "Palmer PDI-09(ギターアンプ用DI)",
            icon: "PDI-09",
            ports: [
              { id: "in", label: "INPUT(スピーカー出力から)", type: "speaker", dir: "in" },
              { id: "thru", label: "THRU(キャビネットへ)", type: "speaker", dir: "out" },
              { id: "xlr", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "cab", label: "Marshall 1960A(4×12キャビネット)", icon: "1960A", ports: [{ id: "in", label: "INPUT", type: "speaker", dir: "in" }] },
          { id: "mic", label: "Shure SM57(キャビネット用マイク)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "s16",
            label: "Behringer S16(ステージボックス)",
            icon: "S16",
            ports: [
              { id: "in5", label: "IN 5 (XLR)", type: "xlr", dir: "in" },
              { id: "in6", label: "IN 6 (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "speaker", "xlr", "trs", "ethernet"],
        correctConnections: [
          { from: "gtr.out", to: "head.in", cable: "ts" },
          { from: "head.spk", to: "pdi.in", cable: "speaker" },
          { from: "pdi.thru", to: "cab.in", cable: "speaker" },
          { from: "pdi.xlr", to: "s16.in6", cable: "xlr" },
          { from: "mic.out", to: "s16.in5", cable: "xlr" },
        ],
        explain:
          "ふつうのDIボックスは、ギターやキーボードから出る小さな信号を受けるためのもの。アンプのスピーカー出力の大きな電気をそのまま入れると、壊れるおそれがある。PDI-09 は、そのスピーカー出力を受けられるように作られた、ギターアンプ専用のDI。中には、ギター用スピーカーの音の特徴をまねる回路が入っていて、XLR 出力から、マイクで録ったような音に近づけた信号をPAへ送れる。いちばん大事なのは、THRU にキャビネットを必ずつなぐこと。Palmer の取扱説明書では、PDI-09 はスピーカーの代わりになる負荷(=アンプから見た『電気を受け止める相手』)を持っていないので、スピーカーの代わりに使ってはいけないとされている。特に真空管アンプは、スピーカー(または、代わりになるロードボックス)をつながずに音を出すと、アンプが壊れることがある。だから配線の順番は、ヘッド → PDI-09 の INPUT → THRU → キャビネット。電気の通り道の途中に PDI-09 を挟む形になる。XLR 出力は、入力と出力の電気の通り道が分けられた作りで、ハムノイズ(=『ブーン』という雑音)が出にくいとされている。マイクの SM57 と PDI-09 の両方をPAに送っておくと、PAの担当者が、2つを混ぜて音を作ったり、マイクにほかの楽器の音がかぶったときに PDI-09 の音を多めにしたりできる。注意点は3つ。1つ目は、ヘッドのインピーダンス(=スピーカーの電気の通りにくさ。Ω=オームで表す)の切り替えを、キャビネットに合わせること。PDI-09 を挟んでも、アンプから見た相手はキャビネットのままになる。2つ目は、スピーカー出力に楽器用のケーブルを使わないこと。形が同じフォーンのプラグでも、線が細く危ない。3つ目は、マイクと PDI-09 の音を混ぜると、音が届くまでの時間の差で、低い音が打ち消し合うことがある。PAの側で、混ぜたときに音がやせないかを確かめてもらおう。PDI-09 は、販売店によっては取り扱いが終わっているので、中古で探すことも多い。",
      },
    },
    {
      id: "tx6_field_mixer_jam",
      order: 198,
      title: "手のひらサイズのミキサーで、小さなシンセたちをまとめて鳴らし、パソコンにはトラックごとに録る(Teenage Engineering TX-6 + OP-1 field + volca keys + PO-33)",
      category: "配線問題",
      hook: "カフェのテーブルや公園のベンチでも、小さな電子楽器を並べてセッションしたい。でも、どれも端子は小さな3.5mmのミニジャック。大きなミキサーを持ち歩かずに、手のひらサイズのミキサー1台にまとめて、スピーカーで鳴らしながら、パソコンには楽器ごとに分けて録る配線を組もう。",
      patch: {
        scenario:
          "あなたは、小さな電子楽器でセッションをする。まとめ役は、6つのステレオ入力を持つ手のひらサイズのミキサー「Teenage Engineering TX-6」。入力はすべて3.5mmのミニジャック。シンセ「OP-1 field」の出力を IN 1 へ、シンセ「Korg volca keys」のヘッドホン出力を IN 2 へ、ポケットサイズのサンプラー「Teenage Engineering PO-33 K.O!」の出力を IN 3 へ、それぞれ3.5mmのステレオミニケーブル(パズルではTRSとして扱う)でつなぐ。TX-6 の MAIN OUT(3.5mm)からは、持ち運べるスピーカー「Teenage Engineering OB-4」の LINE IN(3.5mm)へ、同じくステレオミニケーブルでつなぐ。さらに、TX-6 の USB-C を、MacBook Air の USB-C へつなぎ、DAWで楽器ごとに分けて録音する。電源(充電)の配線は省略する。",
        equipment: [
          { id: "op1", label: "Teenage Engineering OP-1 field(シンセ)", icon: "OP-1 field", ports: [{ id: "out", label: "OUTPUT (φ3.5)", type: "trs", dir: "out" }] },
          { id: "volca", label: "Korg volca keys(シンセ)", icon: "volca keys", ports: [{ id: "out", label: "PHONES (φ3.5)", type: "trs", dir: "out" }] },
          { id: "po", label: "Teenage Engineering PO-33 K.O!(サンプラー)", icon: "PO-33", ports: [{ id: "out", label: "OUT (φ3.5)", type: "trs", dir: "out" }] },
          {
            id: "tx6",
            label: "Teenage Engineering TX-6(フィールドミキサー)",
            icon: "TX-6",
            ports: [
              { id: "in1", label: "IN 1 (φ3.5 ステレオ)", type: "trs", dir: "in" },
              { id: "in2", label: "IN 2 (φ3.5 ステレオ)", type: "trs", dir: "in" },
              { id: "in3", label: "IN 3 (φ3.5 ステレオ)", type: "trs", dir: "in" },
              { id: "main", label: "MAIN OUT (φ3.5)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "ob4", label: "Teenage Engineering OB-4(ポータブルスピーカー)", icon: "OB-4", ports: [{ id: "in", label: "LINE IN (φ3.5)", type: "trs", dir: "in" }] },
          { id: "mac", label: "Apple MacBook Air(DAW)", icon: "MacBook", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "trrs", "usb", "midi"],
        correctConnections: [
          { from: "op1.out", to: "tx6.in1", cable: "trs" },
          { from: "volca.out", to: "tx6.in2", cable: "trs" },
          { from: "po.out", to: "tx6.in3", cable: "trs" },
          { from: "tx6.main", to: "ob4.in", cable: "trs" },
          { from: "tx6.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "TX-6 は、6つのステレオ入力を持つ、手のひらに乗るほどのミキサー。teenage engineering の資料では、入力はすべて3.5mmのミニジャックで、チャンネルごとにステレオかモノラルかを選べるので、モノラルなら最大12系統の音をまとめられるとされている。小さな電子楽器は出力も3.5mmのミニジャックのものが多いので、変換アダプターなしで、3.5mmのステレオミニケーブル(=先に黒い線が2本あるプラグ。左右の2つの音を1本で送れる)でそのままつなげる。ここで、先に黒い線が1本だけのモノラルのミニケーブルを使うと、片側の音しか届かないことがある。また、スマートフォンのイヤホンに使う、黒い線が3本のTRRS(=マイクの線も入った4極のプラグ)のケーブルも、楽器どうしをつなぐ線としては使わない。TX-6 を USB-C でパソコンにつなぐと、オーディオインターフェース(=パソコンに音を出し入れする機械)としても働き、DAWで入力ごとに分けて録音できる。ただし、販売店の案内では、トラックを分けて録れるのは macOS で、Windows では2チャンネルまでとされている時期があった。使う前に、最新の対応状況を確かめよう。注意点は3つ。1つ目は、volca keys のように、出力がヘッドホン端子の楽器は、本体の音量のつまみで出る量が変わること。本体の音量を上げすぎると音が割れ、下げすぎるとミキサー側で持ち上げることになり、雑音が増える。2つ目は、TX-6 の入力のつまみで、どの楽器も同じくらいの大きさになるように合わせてから、全体の音量を決めること。3つ目は、PO-33 の出力の端子は、テンポを合わせるための信号(=同期の信号)と兼用になっていること。teenage engineering の資料でも、3.5mmの端子で音の出力と同期の出力を扱うとされている。同期の設定によっては、左右のうち片側から音の代わりに『ピッ、ピッ』という同期の信号が出るので、ミキサーで聴いて変な音が混ざったら、PO-33 の同期の設定を、説明書で確かめよう。",
      },
    },
    {
      id: "x32_soundgrid_plugin_server",
      order: 199,
      title: "ライブのミキサーで、パソコン用のプラグインを使う。処理専用のコンピューターをLANでつなぐ(Behringer X32 + Klark Teknik DN32-WSG + Waves SoundGrid サーバー)",
      category: "配線問題",
      hook: "スタジオでいつも使っているボーカル用のプラグインを、ライブの本番でもかけたい。でも、ミキサーの中には入っていない。プラグインの計算だけを引き受ける専用のコンピューターを、LANケーブルでミキサーとつなぎ、音を行って戻ってこさせる配線を組もう。",
      patch: {
        scenario:
          "あなたはライブハウスのPA担当。デジタルミキサー「Behringer X32」の拡張スロット(=差し替えられるカードの差し込み口)に、Waves のプラグインを使うためのカード「Klark Teknik DN32-WSG」を入れてある。ボーカルのマイク「Shure SM58」は、XLRケーブルで X32 の入力1へ。DN32-WSG の Ethernet 端子、プラグインの計算をする専用コンピューター「Waves SoundGrid Extreme Server-C」(=サーバー)の Ethernet 端子、プラグインを操作するノートパソコン「MacBook Pro」(SuperRack というソフトを入れてある)の Ethernet 端子を、それぞれLANケーブルで、ギガビット対応のネットワークスイッチ(=LANケーブルを分ける箱)の空いている口へつなぐ。X32 のメイン出力は、すでに会場のスピーカーにつながっているものとする。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "x32",
            label: "Behringer X32 + DN32-WSG カード",
            icon: "X32",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "wsg", label: "DN32-WSG Ethernet(SoundGrid)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "sw",
            label: "ギガビット ネットワークスイッチ",
            icon: "Switch",
            ports: [
              { id: "p1", label: "PORT 1", type: "ethernet", dir: "in" },
              { id: "p2", label: "PORT 2", type: "ethernet", dir: "in" },
              { id: "p3", label: "PORT 3", type: "ethernet", dir: "in" },
            ],
          },
          { id: "server", label: "Waves SoundGrid Extreme Server-C(プラグイン処理用)", icon: "Server-C", ports: [{ id: "lan", label: "Ethernet", type: "ethernet", dir: "out" }] },
          { id: "mac", label: "Apple MacBook Pro(SuperRack で操作)", icon: "MacBook", ports: [{ id: "lan", label: "Ethernet(アダプター経由)", type: "ethernet", dir: "out" }] },
        ],
        cablePalette: ["xlr", "ethernet", "usb", "aes", "madi"],
        correctConnections: [
          { from: "mic.out", to: "x32.in1", cable: "xlr" },
          { from: "x32.wsg", to: "sw.p1", cable: "ethernet" },
          { from: "server.lan", to: "sw.p2", cable: "ethernet" },
          { from: "mac.lan", to: "sw.p3", cable: "ethernet" },
        ],
        explain:
          "SoundGrid は、Waves のプラグインの計算を、パソコンではなく専用のサーバーにさせ、音をLANケーブルで行き来させる仕組み。販売店の案内では、DN32-WSG は X32 や Midas M32 に入れる32チャンネル分のカードで、ギガビットの Ethernet で SoundGrid のネットワークにつながり、ふつうのLANのスイッチで、サーバーやパソコンを増やせるとされている。音の流れは、マイク → X32 → DN32-WSG → スイッチ → サーバー(ここでプラグインをかける)→ スイッチ → DN32-WSG → X32 に戻る、という往復になる。ノートパソコンは、どのプラグインをどのチャンネルにかけるかを決めて、つまみを動かすための『操作用の画面』。音そのものの計算はサーバーがしているので、パソコンが重くなっても音が止まりにくい。どのチャンネルの音をカードへ送り、どこへ戻すかは、X32 の画面での振り分け(ルーティング)の設定で決める。ケーブルを挿しただけでは、プラグインはかからない。注意点は3つ。1つ目は、スイッチもケーブルもギガビット対応のものを使うこと。Waves は、動作を確かめたスイッチの一覧を出しているので、それに載っているものを選ぶと安心。家庭用のWi-Fiルーターの空いている口などに挿すと、ほかの通信が混ざって音が途切れる原因になる。2つ目は、デジタルの機材どうしの時計(=クロック。音の粒を刻むタイミング)を1つに決めること。Waves の案内では、DN32-WSG を使うときは、X32 の時計を元にし、X32 の設定を内部のクロックなどにするとされている。時計がずれると『プチッ』という雑音が出る。3つ目は、プラグインを通すと、音が戻ってくるまでにわずかな遅れが出ること。遅れの少ない設定を選び、同じ音をプラグインを通る道と通らない道の両方で混ぜないようにしよう。カードの最新のファームウェア(=機械の中の制御ソフト)も、本番の前に確かめておく。",
      },
    },
    {
      id: "xdj_rx3_booth_mic_party",
      order: 200,
      title: "一体型のDJ機材で、フロアのスピーカー・DJの手元のブースモニター・司会のマイクを配線する(Pioneer DJ XDJ-RX3 + Yamaha DXR10mkII + HS7)",
      category: "配線問題",
      hook: "結婚式の二次会で、DJと司会を頼まれた。パソコンなしで、USBメモリの曲をかけられる一体型のDJ機材が1台ある。フロアに向けたスピーカーと、DJが自分の手元で聴くスピーカーは、別の出力から出す。司会のマイクもつないで、しゃべると音楽が自動で小さくなるようにしよう。",
      patch: {
        scenario:
          "会場は、50人ほどが入るレストラン。DJ機材は、プレーヤー2台分とミキサーが1台になった「Pioneer DJ XDJ-RX3」で、曲はUSBメモリから再生する(USBメモリは本体に挿してあるものとする)。フロアに向けるのは、アンプの入ったスピーカー「Yamaha DXR10mkII」2台。XDJ-RX3 の MASTER OUT 1(XLR、バランス)の L と R から、それぞれのスピーカーの入力へ XLRケーブルでつなぐ。DJの手元で聴くブースモニター(=DJ用の確認用スピーカー)には「Yamaha HS7」2台を使い、BOOTH OUT(TRSフォーン、バランス)の L と R から、それぞれの入力へTRSケーブルでつなぐ。司会のマイク「Shure SM58」は、MIC 1(XLRとフォーンの兼用端子)へ XLRケーブルでつなぐ。MASTER OUT 2(RCA)は今回は使わない。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Shure SM58(司会用マイク)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "xdj",
            label: "Pioneer DJ XDJ-RX3(一体型DJシステム)",
            icon: "XDJ-RX3",
            ports: [
              { id: "mic1", label: "MIC 1 (XLR/フォーン兼用)", type: "xlr", dir: "in" },
              { id: "m1L", label: "MASTER OUT 1 L (XLR)", type: "xlr", dir: "out" },
              { id: "m1R", label: "MASTER OUT 1 R (XLR)", type: "xlr", dir: "out" },
              { id: "m2", label: "MASTER OUT 2 (RCA)", type: "rca", dir: "out" },
              { id: "boothL", label: "BOOTH OUT L (TRS)", type: "trs", dir: "out" },
              { id: "boothR", label: "BOOTH OUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "floorL", label: "Yamaha DXR10mkII(フロア L)", icon: "DXR10", ports: [{ id: "in", label: "INPUT (XLR/TRS兼用)", type: "xlr", dir: "in" }] },
          { id: "floorR", label: "Yamaha DXR10mkII(フロア R)", icon: "DXR10", ports: [{ id: "in", label: "INPUT (XLR/TRS兼用)", type: "xlr", dir: "in" }] },
          { id: "boothSpkL", label: "Yamaha HS7(ブース L)", icon: "HS7", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
          { id: "boothSpkR", label: "Yamaha HS7(ブース R)", icon: "HS7", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "rca", "speaker", "usb"],
        correctConnections: [
          { from: "mic.out", to: "xdj.mic1", cable: "xlr" },
          { from: "xdj.m1L", to: "floorL.in", cable: "xlr" },
          { from: "xdj.m1R", to: "floorR.in", cable: "xlr" },
          { from: "xdj.boothL", to: "boothSpkL.in", cable: "trs" },
          { from: "xdj.boothR", to: "boothSpkR.in", cable: "trs" },
        ],
        explain:
          "XDJ-RX3 は、USBメモリの曲をかけるプレーヤー2台分と、DJミキサーを1台にまとめた機材。出力は役割ごとに分かれている。MASTER OUT 1 は、フロアに向けたメインのスピーカー用で、XLRのバランス出力(=雑音を打ち消せる3本線の接続)。会場のスピーカーまでケーブルが長くなりがちなので、バランス接続のこの端子を使う。MASTER OUT 2 は RCA のアンバランス出力で、家庭用の機器や、近くに置いた録音機につなぐのに向いている。長い距離を RCA で引き回すと、雑音を拾いやすい。BOOTH OUT は、DJブースの中で自分が聴くためのスピーカー用で、TRSフォーンのバランス出力。フロアの音量とは別のつまみで、ブースの音量だけを決められる。フロアのスピーカーは客席に向いているので、DJの位置では音が遅れて聞こえたり、反射でぼやけたりする。ブースモニターで、曲のつなぎ目のタイミングを正しく聴き取るために、別の出力が用意されている。マイクの入力には、トークオーバー(=マイクに声が入ると、自動で音楽の音量を下げる機能)の設定がある。司会がしゃべり始めると曲が小さくなり、話し終わると元に戻るので、DJが毎回つまみを動かさなくてよい。注意点は3つ。1つ目は、スピーカーの電源は、DJ機材のあとに入れ、先に切ること。逆にすると、『ボツッ』という大きな音がスピーカーから出る。2つ目は、マイクの音量を上げたまま、マイクをフロアのスピーカーに向けないこと。ハウリング(=『キーン』という音)の原因になる。3つ目は、ブースモニターの音量を上げすぎないこと。ブースの音がマイクに入ったり、フロアの音と混ざって聴き取りにくくなったりする。会場の大きさに合わせて、本番前にフロアとブースの両方の音量を確かめておこう。",
      },
    },
    {
      id: "dmx_lighting_daisychain_obey40",
      order: 201,
      title: "ライブハウスの照明をDMXで数珠つなぎにする(Chauvet DJ Obey 40 + SlimPAR Pro H USB ×3 + ターミネーター)",
      category: "配線問題",
      hook: "自主企画ライブで、照明も自分たちで用意することになった。照明の卓からLEDライト3台へ、DMXという信号を数珠つなぎで送る。見た目はマイクケーブルと同じ3ピンの端子だが、選ぶケーブルを間違えると照明がチカチカする。最後の1台の先に挿す『ターミネーター』も忘れずに配線しよう。",
      patch: {
        scenario:
          "会場は、照明設備のない小さなイベントスペース。照明の卓(=ライトの色や明るさを操作する機材)は「Chauvet DJ Obey 40」で、DMX OUT(3ピンXLR形状)を1つ持っている。ライトは、LEDのパーライト(=筒形の舞台用ライト)「Chauvet DJ SlimPAR Pro H USB」を3台使う。各ライトには DMX IN と DMX OUT(どちらも3ピンXLR形状)があり、受け取った信号を DMX OUT からそのまま次のライトへ送り出せる。Obey 40 の DMX OUT から1台目の DMX IN へ、1台目の DMX OUT から2台目の DMX IN へ、2台目の DMX OUT から3台目の DMX IN へ、DMXケーブルで数珠つなぎにする。3台目の DMX OUT には、DMXターミネーター(=信号の終わりに挿す、抵抗の入った小さなプラグ)を挿す。マイクケーブル(XLRケーブル)も手元にあるが、今回は使わない。各ライトの DMX アドレスは、1台目=1、2台目=17、3台目=33 に設定ずみ。電源の配線は省略する。",
        equipment: [
          {
            id: "console",
            label: "Chauvet DJ Obey 40(DMX照明コントローラー)",
            icon: "OBEY40",
            ports: [{ id: "dmxout", label: "DMX OUT (3ピン)", type: "dmx", dir: "out" }],
          },
          {
            id: "par1",
            label: "SlimPAR Pro H USB(1台目・アドレス1)",
            icon: "PAR1",
            ports: [
              { id: "in", label: "DMX IN (3ピン)", type: "dmx", dir: "in" },
              { id: "out", label: "DMX OUT (3ピン)", type: "dmx", dir: "out" },
            ],
          },
          {
            id: "par2",
            label: "SlimPAR Pro H USB(2台目・アドレス17)",
            icon: "PAR2",
            ports: [
              { id: "in", label: "DMX IN (3ピン)", type: "dmx", dir: "in" },
              { id: "out", label: "DMX OUT (3ピン)", type: "dmx", dir: "out" },
            ],
          },
          {
            id: "par3",
            label: "SlimPAR Pro H USB(3台目・アドレス33)",
            icon: "PAR3",
            ports: [
              { id: "in", label: "DMX IN (3ピン)", type: "dmx", dir: "in" },
              { id: "out", label: "DMX OUT (3ピン)", type: "dmx", dir: "out" },
            ],
          },
          {
            id: "term",
            label: "DMXターミネーター(120Ω)",
            icon: "TERM",
            ports: [{ id: "in", label: "3ピン オス", type: "dmx", dir: "in" }],
          },
        ],
        cablePalette: ["dmx", "xlr", "trs", "ethernet", "power"],
        correctConnections: [
          { from: "console.dmxout", to: "par1.in", cable: "dmx" },
          { from: "par1.out", to: "par2.in", cable: "dmx" },
          { from: "par2.out", to: "par3.in", cable: "dmx" },
          { from: "par3.out", to: "term.in", cable: "dmx" },
        ],
        explain:
          "DMX(正式にはDMX512)は、照明の卓からライトへ『何番のつまみを、どのくらいの値にするか』を送るためのデジタル信号。1本の線に512個分(=512チャンネル)の値を流し、それぞれのライトは、自分に割り当てられた番号(DMXアドレス)から必要な数だけ値を読み取る。今回の Obey 40 は、16チャンネルずつ区切られた12台分のライトを操作できる卓で、1台目のライトを1番から、2台目を17番から、3台目を33番からと、16ずつずらして設定するのが基本になる。配線は、卓から全部のライトへ1本ずつ引くのではなく、ライトの DMX OUT から次のライトの DMX IN へ、数珠つなぎ(デイジーチェーン)にする。ここで大事なのが2点。1つ目はケーブル選び。DMXケーブルとマイクケーブルは、端子の形が同じ3ピンXLRでも、中の電線の性質(インピーダンス=信号の通りやすさを表す値)が違う。DMXケーブルは高速なデジタル信号を通すために110Ωで作られていて、マイクケーブルで代用すると、短い距離では動いても、本数が増えたり距離が長くなったりしたときに信号が乱れ、ライトがチカチカしたり、勝手に色が変わったりする原因になる。2つ目はターミネーター。数珠つなぎの最後のライトの DMX OUT に、120Ωの抵抗が入ったターミネーターを挿しておくと、線の終わりで信号が跳ね返って次の信号とぶつかるのを防げる。DMXの1本の系統につなげるのは、一般に32台までが目安とされる。もう1つ注意したいのは、DMXの線と音響の線を混同しないこと。照明のケーブルを誤ってミキサーやスピーカーにつなぐと、雑音が出たり、機材を傷めたりするおそれがある。現場では、DMXケーブルに色テープを巻くなどして、音響用のマイクケーブルとはっきり区別しておこう。",
      },
    },
    {
      id: "syncroom_online_session_wired_lan",
      order: 202,
      title: "SYNCROOMでオンラインセッションをする(Steinberg UR22C + 有線LAN + 密閉型ヘッドホン)",
      category: "配線問題",
      hook: "遠くに住むバンド仲間と、ヤマハのSYNCROOMでリアルタイムにセッションしたい。歌とギターをインターフェースに入れ、パソコンはWi-Fiではなく有線LANでルーターにつなぐ。スピーカーで鳴らすと相手に自分の音がはね返ってしまうので、聴くのはヘッドホンだ。遅れの少ない配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅から、ヤマハのオンライン合奏サービス「SYNCROOM」(=インターネット越しに、離れた場所の仲間と同時に演奏できる無料のソフト)で、ギターを弾きながら歌う。機材は、ボーカル用マイク「Shure SM58」、エレキギター「Fender Player Stratocaster」、オーディオインターフェース「Steinberg UR22C」、Windowsのノートパソコン、家のルーター(=家の中のネットワークをまとめる機器)、光回線のONU(=光ファイバーの信号を家庭用のネットワーク信号に変える装置)、密閉型ヘッドホン「Audio-Technica ATH-M50x」。SM58 は UR22C の INPUT 1(XLRとフォーンの兼用)へ XLRケーブルで、ギターは INPUT 2 を Hi-Z(=ギター用の高いインピーダンス)に切り替えたうえで TSケーブル(=ギター用のシールドケーブル)でつなぐ。UR22C の USB-C はパソコンの USB-C へ。ヘッドホンは UR22C の PHONES へ。パソコンの LAN ポートからルーターの LAN ポートへ、ルーターの WAN(INTERNET)ポートから ONU の LAN ポートへ、それぞれ LANケーブルでつなぐ(Wi-Fi は使わない)。UR22C の MAIN OUTPUT(スピーカー用)は今回は使わない。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "gtr", label: "Fender Player Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (φ6.3)", type: "ts", dir: "out" }] },
          {
            id: "ur",
            label: "Steinberg UR22C(オーディオインターフェース)",
            icon: "UR22C",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR/フォーン兼用)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (Hi-Z ON)", type: "ts", dir: "in" },
              { id: "phones", label: "PHONES (φ6.3)", type: "trs", dir: "out" },
              { id: "mainL", label: "MAIN OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "mainR", label: "MAIN OUTPUT R (TRS)", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          {
            id: "pc",
            label: "Windowsノートパソコン(SYNCROOM)",
            icon: "PC",
            ports: [
              { id: "usbin", label: "USB-C", type: "usb", dir: "in" },
              { id: "lan", label: "LAN (有線)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "router",
            label: "家のルーター",
            icon: "Router",
            ports: [
              { id: "lan", label: "LAN ポート", type: "ethernet", dir: "in" },
              { id: "wan", label: "WAN (INTERNET) ポート", type: "ethernet", dir: "out" },
            ],
          },
          { id: "onu", label: "光回線のONU", icon: "ONU", ports: [{ id: "lan", label: "LAN ポート", type: "ethernet", dir: "in" }] },
          { id: "hp", label: "Audio-Technica ATH-M50x(密閉型)", icon: "M50x", ports: [{ id: "in", label: "φ6.3 プラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "usb", "ethernet", "optical"],
        correctConnections: [
          { from: "mic.out", to: "ur.in1", cable: "xlr" },
          { from: "gtr.out", to: "ur.in2", cable: "ts" },
          { from: "ur.usb", to: "pc.usbin", cable: "usb" },
          { from: "ur.phones", to: "hp.in", cable: "trs" },
          { from: "pc.lan", to: "router.lan", cable: "ethernet" },
          { from: "router.wan", to: "onu.lan", cable: "ethernet" },
        ],
        explain:
          "オンラインで合奏するときにいちばんの敵になるのは、音の遅れ(レイテンシー)。自分の音が相手に届くまでに、インターフェースでデジタルに変える時間、パソコンの処理の時間、ネットワークを通る時間が積み重なる。この中で、自分で減らしやすいのがネットワークの部分で、SYNCROOMの公式マニュアルでも、Wi-Fi(無線)は通信が不安定になりやすく遅れも増えるため、有線で接続するよう案内されている。無線は、電子レンジや近所の電波とぶつかって、一瞬だけ通信が途切れることがあり、合奏ではそれが音切れやリズムのずれとして聞こえてしまう。マンションの共用Wi-Fiやモバイルルーターでは動かないことがあるともされているので、自宅の光回線にLANケーブルでつなぐのが基本になる。LANケーブルは古い規格だと速度が出ないことがあるので、CAT5e以上のものを選ぶと安心。次に、聴くのはスピーカーではなくヘッドホンにすること。スピーカーから相手の音を出すと、その音を自分のマイクが拾って相手に送り返してしまい、相手には自分の音が遅れて聞こえる『エコー』になる。音もれの少ない密閉型のヘッドホンが向いている。ギターはエフェクトをかけたい場合も、まずは Hi-Z の入力にまっすぐつなぎ、パソコン側のエフェクトは遅れの原因になるので、使いすぎないようにする。Windows では、ASIO(=音の遅れを小さくするためのドライバーの仕組み)に対応したインターフェースを使うことが推奨されている。UR22C は対応しているので、SYNCROOM の設定でドライバーを ASIO に切り替え、バッファサイズ(=音をまとめて処理する量。小さいほど遅れが減るが、パソコンへの負担が増える)を音が途切れない範囲で小さくしよう。対応する環境は更新されることがあるので、始める前に公式サイトの最新の案内を確認しておくこと。",
      },
    },
    {
      id: "avid_s1_eucon_ethernet",
      order: 203,
      title: "フェーダーコントローラーをEthernetでPro Toolsにつなぐ(Avid S1 + ネットワークスイッチ + iPad)",
      category: "配線問題",
      hook: "マウスでフェーダーを1本ずつ動かすのに疲れて、Avid S1を導入した。この機材は、USBでもMIDIでもなく、LANケーブル(Ethernet)でパソコンとつながる。iPadは横に置いて、S1から充電だけする。どこに何を挿すのか、配線しよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオで、Mac Studio の Pro Tools を使ってミックスをしている。今回、8本の電動フェーダーが付いたコントローラー「Avid S1」を買った。S1 は、Avid の EUCON(ユーコン)という仕組みを使い、Ethernet(=LANケーブルでつなぐ有線ネットワーク)でパソコンとやりとりする。Mac の Ethernet ポートはインターネット用にも使いたいので、8ポートのネットワークスイッチ(=LANケーブルの分岐器)「Netgear GS108」を間に入れ、S1 の Ethernet と Mac の Ethernet を、それぞれスイッチにつなぐ。S1 の背面にある USB(Type-A)は、横に置く iPad の充電専用なので、iPad の USB-C へ USBケーブルでつなぐ(iPad の画面にはメーターなどを Wi-Fi 経由で表示する)。S1 の FOOTSWITCH 端子には、足で踏むスイッチ「Boss FS-5U」を TSケーブルでつなぐ。オーディオインターフェースとの配線は、すでに済んでいるものとして省略する。S1 の電源(付属のACアダプター)の配線も省略する。",
        equipment: [
          {
            id: "s1",
            label: "Avid S1(EUCONコントローラー)",
            icon: "S1",
            ports: [
              { id: "eth", label: "ETHERNET (RJ45)", type: "ethernet", dir: "out" },
              { id: "usb", label: "USB Type-A (タブレット充電用)", type: "usb", dir: "out" },
              { id: "fs", label: "FOOTSWITCH (φ6.3)", type: "ts", dir: "in" },
            ],
          },
          {
            id: "sw",
            label: "Netgear GS108(ネットワークスイッチ)",
            icon: "GS108",
            ports: [
              { id: "p1", label: "PORT 1", type: "ethernet", dir: "in" },
              { id: "p2", label: "PORT 2", type: "ethernet", dir: "in" },
            ],
          },
          { id: "mac", label: "Mac Studio(Pro Tools + EUCON Workstation)", icon: "Mac", ports: [{ id: "eth", label: "Ethernet", type: "ethernet", dir: "out" }] },
          { id: "ipad", label: "iPad(Avid Control)", icon: "iPad", ports: [{ id: "usbc", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "fsw", label: "Boss FS-5U(フットスイッチ)", icon: "FS-5U", ports: [{ id: "out", label: "OUTPUT (φ6.3)", type: "ts", dir: "out" }] },
        ],
        cablePalette: ["ethernet", "usb", "midi", "ts", "trs", "power"],
        correctConnections: [
          { from: "s1.eth", to: "sw.p1", cable: "ethernet" },
          { from: "mac.eth", to: "sw.p2", cable: "ethernet" },
          { from: "s1.usb", to: "ipad.usbc", cable: "usb" },
          { from: "fsw.out", to: "s1.fs", cable: "ts" },
        ],
        explain:
          "DAWを手で操作するコントローラーには、大きく2つの流れがある。1つは、以前の単元で扱った Behringer X-Touch のように、Mackie Control(MCU)や HUI という仕組みで、MIDI(=楽器どうしが演奏情報をやりとりする規格)の信号を使ってDAWを動かすもの。もう1つが、今回の Avid S1 が使う EUCON で、こちらは Ethernet、つまりLANケーブルでつなぐ。MIDI よりも多くの情報を速くやりとりできるので、トラック名を細かく表示したり、プラグインのつまみを細かく動かしたりするのが得意とされる。S1 には音声の入出力も MIDI 端子もないので、オーディオケーブルや MIDIケーブルを探しても挿す場所はない。パソコン側には『EUCON Workstation』というソフトを入れ、同じネットワークにいる S1 を見つけて接続する。Mac に直接 LANケーブルでつなぐこともできるが、Mac の LAN ポートが1つしかないときは、今回のようにネットワークスイッチを間に入れると、インターネットの接続と S1 を両方とも有線で使える。S1 自体は Wi-Fi ではつながらず、有線のEthernetが必要。いっぽう iPad の Avid Control アプリは Wi-Fi でつながるので、背面の USB 端子は iPad の充電にだけ使う(この USB はデータのやりとりには使われない)。FOOTSWITCH 端子には、足で踏むスイッチをつなぎ、録音の開始・停止などの操作を割り当てられるとされる。演奏しながら両手がふさがっているときに便利。S1 は最大4台まで横に並べて連結でき、フェーダーの数を増やせる。動作に必要なソフトのバージョンや対応する DAW は更新されることがあるので、導入前に Avid の最新の案内を確認しておこう。",
      },
    },
    {
      id: "tascam_model12_rehearsal_multitrack",
      order: 204,
      title: "バンドリハーサルを丸ごとマルチトラック録音する(TASCAM Model 12 + Yamaha DBR)",
      category: "配線問題",
      hook: "リハーサルスタジオに、ミキサーとSDカード録音機とオーディオインターフェースが1台になったTASCAM Model 12を持ち込んだ。PAの音を出しながら、各パートを別々のトラックにそのまま録っておけば、あとでパソコンでミックスし直せる。ボーカル、ギター、ベース、キック、キーボード、そしてモニターとドラマーのヘッドホンまで配線しよう。",
      patch: {
        scenario:
          "あなたのバンドは、スタジオのPAを使わず、自前の機材でリハーサルと録音を同時にすることにした。中心になるのは「TASCAM Model 12」。ボーカルの「Shure SM58」は CH1 へ、ギターアンプの前に立てた「Shure SM57」は CH2 へ、キックドラムに向けた「Shure Beta 52A」は CH4 へ、それぞれ XLRケーブルでつなぐ。ベース「Fender Precision Bass」は、CH3 の INST IN(=ギターやベースを直接挿せる高インピーダンスの入力)へ TSケーブル(=楽器用のシールドケーブル)で直接つなぐ。キーボード「Roland JUNO-DS」のステレオ出力(OUTPUT L/MONO と R、アンバランスのフォーン端子)は、ステレオチャンネルの CH9 LINE IN と CH10 LINE IN へ TSケーブルで。MAIN OUTPUT の L と R(XLR)から、アンプ内蔵のスピーカー「Yamaha DBR12」2台へ XLRケーブルで。AUX OUT(TRSフォーン、バランス)から、床に置くボーカル用のモニタースピーカー「Yamaha DBR10」へ TRSケーブルで。ドラマーのヘッドホン「Sony MDR-7506」は PHONES 1 へ。録音は本体に挿した SDカードに、各チャンネルを別々のトラックとして記録する(SDカードの配線はない)。電源の配線は省略する。",
        equipment: [
          { id: "vo", label: "Shure SM58(ボーカル)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "gtmic", label: "Shure SM57(ギターアンプ)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "bass", label: "Fender Precision Bass", icon: "P-Bass", ports: [{ id: "out", label: "OUTPUT (φ6.3)", type: "ts", dir: "out" }] },
          { id: "kick", label: "Shure Beta 52A(キック)", icon: "B52A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "keys",
            label: "Roland JUNO-DS(キーボード)",
            icon: "JUNO",
            ports: [
              { id: "outL", label: "OUTPUT L/MONO (φ6.3)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (φ6.3)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "m12",
            label: "TASCAM Model 12(ミキサー/録音機/インターフェース)",
            icon: "M12",
            ports: [
              { id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch3inst", label: "CH3 INST IN (φ6.3)", type: "ts", dir: "in" },
              { id: "ch4", label: "CH4 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch9", label: "CH9 LINE IN (φ6.3)", type: "ts", dir: "in" },
              { id: "ch10", label: "CH10 LINE IN (φ6.3)", type: "ts", dir: "in" },
              { id: "mainL", label: "MAIN OUTPUT L (XLR)", type: "xlr", dir: "out" },
              { id: "mainR", label: "MAIN OUTPUT R (XLR)", type: "xlr", dir: "out" },
              { id: "aux", label: "AUX OUT (TRS)", type: "trs", dir: "out" },
              { id: "ph1", label: "PHONES 1", type: "trs", dir: "out" },
            ],
          },
          { id: "pal", label: "Yamaha DBR12(メイン L)", icon: "DBR12", ports: [{ id: "in", label: "INPUT (XLR/TRS兼用)", type: "xlr", dir: "in" }] },
          { id: "par", label: "Yamaha DBR12(メイン R)", icon: "DBR12", ports: [{ id: "in", label: "INPUT (XLR/TRS兼用)", type: "xlr", dir: "in" }] },
          { id: "wedge", label: "Yamaha DBR10(ボーカル用モニター)", icon: "DBR10", ports: [{ id: "in", label: "INPUT (XLR/TRS兼用)", type: "trs", dir: "in" }] },
          { id: "hp", label: "Sony MDR-7506(ドラマー用)", icon: "7506", ports: [{ id: "in", label: "φ6.3 プラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "speaker", "usb", "rca"],
        correctConnections: [
          { from: "vo.out", to: "m12.ch1", cable: "xlr" },
          { from: "gtmic.out", to: "m12.ch2", cable: "xlr" },
          { from: "bass.out", to: "m12.ch3inst", cable: "ts" },
          { from: "kick.out", to: "m12.ch4", cable: "xlr" },
          { from: "keys.outL", to: "m12.ch9", cable: "ts" },
          { from: "keys.outR", to: "m12.ch10", cable: "ts" },
          { from: "m12.mainL", to: "pal.in", cable: "xlr" },
          { from: "m12.mainR", to: "par.in", cable: "xlr" },
          { from: "m12.aux", to: "wedge.in", cable: "trs" },
          { from: "m12.ph1", to: "hp.in", cable: "trs" },
        ],
        explain:
          "TASCAM Model 12 は、アナログのミキサー、SDカードに録音できるマルチトラックレコーダー(=パートごとに別々のトラックで録れる録音機)、パソコン用のオーディオインターフェースの3役を1台でこなす機材。メーカーの仕様では、SDカードに最大12トラック(10チャンネル分+全体のステレオミックス)を同時に録音できる。ポイントは、各チャンネルの音が、ミキサーのつまみで作ったPAのバランスとは別に、1本ずつのトラックとして残ること。リハーサル中にPAのバランスが多少おかしくても、あとでパソコンに取り込めば、ボーカルだけ大きくする、キックだけEQを変える、といったミックスのやり直しができる。入力の選び方にも注意しよう。ベースのようなパッシブの楽器は、INST IN(=高いインピーダンスで受ける楽器用入力)に挿すと、音がやせずにそのまま録れる。Model 12 の仕様表では、INST IN があるのは CH1〜7 と CH9 とされているので、どのチャンネルに楽器を直接挿せるのかは事前に確認しておく。キーボードは左右2本の出力を持つステレオの音源なので、ステレオ用の CH9 と CH10 にまとめて入れると、1本のフェーダーで左右をいっしょに扱える。多くのキーボードの出力はアンバランスのフォーン端子なので、ここでは TSケーブルを使っている。出力は役割で分ける。MAIN OUTPUT は客席(ここではスタジオ全体)に向けたメインのスピーカー用。AUX OUT は、各チャンネルのつまみで『モニターにどれだけ送るか』を別に決められる出力で、ボーカリストが自分の声を聴きやすいバランスを、メインとは別に作れる。ドラマーはドラムの生音が大きく、スピーカーのモニターでは聴き取りにくいので、ヘッドホンで返すのが現実的。録音したデータは、SDカードからパソコンへ移すほか、USB でパソコンにつないでインターフェースとして直接録ることもできる。",
      },
    },
    {
      id: "v_accordion_fr8x_di_midi",
      order: 205,
      title: "電子アコーディオンを2系統でPAへ送り、MIDIで外部音源も鳴らす(Roland FR-8x + Radial ProD2 + INTEGRA-7)",
      category: "配線問題",
      hook: "バンドに電子アコーディオンのRoland FR-8xが加わった。右手の鍵盤(トレブル)と左手のボタン(ベース)の音を別々の出力から出せるので、ミキサーでも別のチャンネルに分けたい。さらにMIDIで外部の音源モジュールを鳴らし、ストリングスを重ねる。DIボックスを使って、ステージの配線を組もう。",
      patch: {
        scenario:
          "会場は、小さなライブバー。ミキサー「Yamaha MG12XU」はステージ横に置いてある。アコーディオン奏者は「Roland FR-8x」(=本物のアコーディオンのように蛇腹を動かして弾く、音源を内蔵した電子アコーディオン)を使う。FR-8x の OUTPUT L/MONO(Treble)と R/MONO(Bass)は、アンバランスのフォーン端子。設定で、右手の鍵盤の音を L に、左手のベース・ボタンの音を R に分けて出す。2本の出力は、ステレオDI「Radial ProD2」の CH1 INPUT と CH2 INPUT へ TSケーブルでつなぎ、ProD2 の CH1 OUTPUT と CH2 OUTPUT(XLR)から、ミキサーの CH1 と CH2 のマイク入力へ XLRケーブルでつなぐ。さらに FR-8x の MIDI OUT から、音源モジュール「Roland INTEGRA-7」の MIDI IN へ MIDIケーブルでつなぎ、INTEGRA-7 の OUTPUT L と R(TRS、バランス)を、ミキサーのステレオチャンネル CH9/10 の LINE IN L と R へ TRSケーブルでつなぐ。FR-8x の本体スピーカーは、メニューでオフにしておく。電源の配線は省略する。",
        equipment: [
          {
            id: "fr8x",
            label: "Roland FR-8x(V-Accordion)",
            icon: "FR-8x",
            ports: [
              { id: "outL", label: "OUTPUT L/MONO (Treble)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R/MONO (Bass)", type: "ts", dir: "out" },
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
            ],
          },
          {
            id: "di",
            label: "Radial ProD2(ステレオDI)",
            icon: "ProD2",
            ports: [
              { id: "in1", label: "CH1 INPUT (1/4\")", type: "ts", dir: "in" },
              { id: "in2", label: "CH2 INPUT (1/4\")", type: "ts", dir: "in" },
              { id: "xlr1", label: "CH1 OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "xlr2", label: "CH2 OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "module",
            label: "Roland INTEGRA-7(音源モジュール)",
            icon: "INTGR7",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU(ミキサー)",
            icon: "MG12XU",
            ports: [
              { id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch9L", label: "CH9/10 LINE IN L", type: "trs", dir: "in" },
              { id: "ch9R", label: "CH9/10 LINE IN R", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "trs", "xlr", "midi", "usb", "speaker"],
        correctConnections: [
          { from: "fr8x.outL", to: "di.in1", cable: "ts" },
          { from: "fr8x.outR", to: "di.in2", cable: "ts" },
          { from: "di.xlr1", to: "mixer.ch1", cable: "xlr" },
          { from: "di.xlr2", to: "mixer.ch2", cable: "xlr" },
          { from: "fr8x.midiOut", to: "module.midiIn", cable: "midi" },
          { from: "module.outL", to: "mixer.ch9L", cable: "trs" },
          { from: "module.outR", to: "mixer.ch9R", cable: "trs" },
        ],
        explain:
          "アコーディオンは、右手で弾く鍵盤側(トレブル=高い音域のメロディー)と、左手で押すボタン側(ベース=低音と伴奏の和音)で、役割がはっきり分かれた楽器。Roland FR-8x の仕様では、2つの出力が『L/Mono(Treble)』『R/Mono(Bass)』と表記されていて、右手と左手の音を別々に取り出せる。これをミキサーの別のチャンネルに分けて受けると、右手のメロディーだけ少し大きくする、左手の低音だけEQで整理してバンドのベースとぶつからないようにする、といった調整がPA側でできる。1本だけ挿した場合は、まとめたモノラルの音が出る(L/MONO という表記はその意味)。出力はアンバランスのフォーン端子なので、ステージからミキサーまでの距離が長いと雑音を拾いやすい。そこでステレオDI(=アンバランスの楽器の信号を、雑音に強いバランスのマイクレベル信号に変える箱)の Radial ProD2 を間に入れ、XLRケーブルでミキサーのマイク入力に送る。今回はミキサーがすぐ横にあるが、大きな会場でステージボックスを通す場合も、同じ配線のまま対応できる。MIDI OUT からは、弾いた鍵盤やボタンの情報(=音そのものではなく、どの音をどの強さで弾いたかというデータ)が出るので、INTEGRA-7 のような外部の音源モジュールを鳴らして、ストリングスやブラスを重ねられる。音源モジュールからの音声は別のケーブルでミキサーへ戻す必要があり、MIDIケーブルだけでは音は出ない点に注意。INTEGRA-7 の出力はバランスのTRSなので、そのままTRSケーブルでミキサーのライン入力へつなげる。最後に、本体のスピーカーはメニューでオフにできる。PAから音を出すときにオンのままだと、本体の音がボーカルマイクなどに回り込み、音がにごったり、ハウリングの原因になったりするので、本番前に確認しておこう。",
      },
    },
    {
      id: "silent_brass_stx2_night_recording",
      order: 206,
      title: "トランペットを夜中に練習しながら録音する(Yamaha サイレントブラス PM7X + STX-2 + Scarlett 2i2)",
      category: "配線問題",
      hook: "集合住宅で、夜にトランペットを練習して、そのままデモの録音もしたい。ヤマハのサイレントブラスは、ラッパの先に挿す消音のミュートと、音を整えて耳に返す小さな機械(パーソナルスタジオ)のセット。ミュートの差し込み口には、ほかの機材を絶対に挿してはいけない。カラオケ音源はパソコンから流しつつ、吹いた音をインターフェースに録る配線を組もう。",
      patch: {
        scenario:
          "あなたはトランペット奏者。夜の練習用に、ヤマハの「サイレントブラス」(=消音ミュートと、音を処理して聴かせる機械のセット)を使っている。ベルに挿す消音ミュート「Yamaha PM7X」にはマイク(ピックアップ)が入っていて、そのケーブルを、パーソナルスタジオ(=ミュートの音に響きを付けてヘッドホンに返す手のひらサイズの機械)「Yamaha STX-2」の MUTE IN(ステレオミニ)へ挿す。STX-2 の PHONES(ステレオミニ)は、ヘッドホン用の端子だが、録音のための出力としても使える。今回は PHONES から、ステレオミニ→フォーンの変換ケーブル(TS)で、オーディオインターフェース「Focusrite Scarlett 2i2(4th Gen)」の INPUT 1(LINE に設定)へつなぐ。Scarlett の USB-C は MacBook Air へ。ヘッドホン「Yamaha HPH-MT8」は Scarlett の PHONES へつなぎ、パソコンで流すカラオケ音源と、自分のトランペットの音を、いっしょに聴く。STX-2 の AUX IN(=音楽プレーヤーをつなぐ入力)は、今回は使わない。電池で動かすので、電源の配線はない。",
        equipment: [
          { id: "mute", label: "Yamaha PM7X(ピックアップミュート)", icon: "PM7X", ports: [{ id: "out", label: "ミュートのケーブル (ステレオミニ)", type: "trs", dir: "out" }] },
          {
            id: "stx",
            label: "Yamaha STX-2(パーソナルスタジオ)",
            icon: "STX-2",
            ports: [
              { id: "mutein", label: "MUTE IN (ステレオミニ)", type: "trs", dir: "in" },
              { id: "auxin", label: "AUX IN (ステレオミニ)", type: "trs", dir: "in" },
              { id: "phones", label: "PHONES (ステレオミニ)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(4th Gen)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (LINE)", type: "ts", dir: "in" },
              { id: "hp", label: "PHONES OUT", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Air(DAW + カラオケ音源)", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "headphones", label: "Yamaha HPH-MT8", icon: "MT8", ports: [{ id: "in", label: "φ6.3 プラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "xlr", "usb", "rca", "trrs"],
        correctConnections: [
          { from: "mute.out", to: "stx.mutein", cable: "trs" },
          { from: "stx.phones", to: "scarlett.in1", cable: "ts" },
          { from: "scarlett.usb", to: "mac.usbin", cable: "usb" },
          { from: "scarlett.hp", to: "headphones.in", cable: "trs" },
        ],
        explain:
          "サイレントブラスは、ベルに挿したミュートで外に出る音を大幅に小さくしつつ、ミュートの中のピックアップ(=楽器に付ける小さなマイク)で拾った音を、パーソナルスタジオで聴きやすい響きに整えてヘッドホンに返す仕組み。ミュートだけだと、こもった音しか自分に聞こえず吹きにくいが、パーソナルスタジオを通すことで、広いホールで吹いているような響きを感じながら練習できる。配線でいちばん大事なのは、MUTE IN の扱い。ヤマハの説明書では、この端子はミュートのピックアップに電気を送る役割もあるため、ヤマハのピックアップミュート以外の機器をつないではいけないとされている。同じステレオミニの形でも、ヘッドホンや音楽プレーヤーを挿さないこと。次に、録音のしかた。STX-2 の PHONES 端子は、ヘッドホン用であると同時に、録音機やインターフェースへ音を送る出力としても使える。ここをインターフェースのライン入力につなげば、響きの付いたトランペットの音を、そのままパソコンに録音できる。ただし説明書では、PHONES を出力として使っているときは AUX IN を使わないよう注意されている。そこで今回は、カラオケ音源は STX-2 ではなくパソコンから流し、インターフェースのヘッドホン端子で、カラオケと自分の音をまとめて聴く形にしている。インターフェースの入力は、マイク用ではなく LINE に設定すること。マイク用の設定のままだと、音が大きすぎて割れることがある。最後に、消音ミュートは音を完全に消すものではなく、音量を大きく下げるもの。集合住宅では、時間帯や壁の厚さにも気を配ろう。パーソナルスタジオは国や地域によって生産を終えているモデルもあるとされるので、購入時は最新の製品情報を確認しておこう。",
      },
    },
    {
      id: "rickenbacker_rick_o_sound_two_amps",
      order: 207,
      title: "ベースの2つのピックアップを、ステレオ出力でベースアンプとギターアンプに分けて鳴らす(Rickenbacker 4003 の Rick-O-Sound)",
      category: "配線問題",
      hook: "リッケンバッカーのベースには、出力端子が2つある。ふつうのモノラル出力と、2つのピックアップの音を別々に取り出せるステレオ出力(Rick-O-Sound)だ。太い低音はベースアンプで、ジャリッとした高音はギターアンプで鳴らしたい。分岐ボックスを使って、2台のアンプへ配線しよう。",
      patch: {
        scenario:
          "あなたはロックバンドのベーシスト。ベースは「Rickenbacker 4003」で、ボディには出力端子が2つある。1つはふつうのモノラル出力(=2つのピックアップの音を混ぜて1本で出す)、もう1つは Rick-O-Sound と呼ばれるステレオ出力(=ネック側とブリッジ側のピックアップの音を、1本のステレオプラグの TIP と RING に分けて出す)。今回はステレオ出力から TRSケーブルで、汎用のステレオ分岐ボックス(=TRS の入力を、TIP と RING の2本のモノラル出力に分ける箱)の INPUT へつなぐ。試し弾きで、この個体では TIP 側からネック側、RING 側からブリッジ側のピックアップの音が出ることを確かめた。分岐ボックスの TIP 出力はベースアンプ「Fender Rumble 100」の INPUT へ、RING 出力はギターアンプ「Fender Blues Junior IV」の INPUT へ、それぞれ TSケーブルでつなぐ。モノラル出力は今回は使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "bass",
            label: "Rickenbacker 4003(エレキベース)",
            icon: "4003",
            ports: [
              { id: "mono", label: "MONO OUTPUT (2つのピックアップを混ぜた音)", type: "ts", dir: "out" },
              { id: "stereo", label: "STEREO OUTPUT (Rick-O-Sound)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "splitter",
            label: "ステレオ分岐ボックス(TRS→TS×2)",
            icon: "SPLIT",
            ports: [
              { id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "tip", label: "TIP OUT (ネック側)", type: "ts", dir: "out" },
              { id: "ring", label: "RING OUT (ブリッジ側)", type: "ts", dir: "out" },
            ],
          },
          { id: "bassamp", label: "Fender Rumble 100(ベースアンプ)", icon: "Rumble", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }] },
          { id: "gtramp", label: "Fender Blues Junior IV(ギターアンプ)", icon: "BluesJr", ports: [{ id: "in", label: "INPUT", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker", "usb"],
        correctConnections: [
          { from: "bass.stereo", to: "splitter.in", cable: "trs" },
          { from: "splitter.tip", to: "bassamp.in", cable: "ts" },
          { from: "splitter.ring", to: "gtramp.in", cable: "ts" },
        ],
        explain:
          "Rickenbacker 4003 のステレオ出力(Rick-O-Sound)は、ステレオといっても『左右に広がる音』を出すためのものではない。1本のステレオプラグの TIP(=先端)と RING(=真ん中の輪)を、2本の別々の線として使い、ネック側とブリッジ側のピックアップの音を分けて取り出す仕組み。ここにふつうのモノラルのケーブル(TS)を挿すと、片方のピックアップの音しか出なかったり、音が出なかったりするので、必ず TRSケーブルでつなぎ、分岐ボックスや分岐ケーブルで2本のモノラル信号に分ける。どちらの端子からどちらのピックアップの音が出るかは、年式や配線の改造で違うことがあるので、今回のように本番前に1つずつ音を出して確かめておくと安心。音の分け方の考え方は、ネック側の太くて丸い低音をベースアンプで、ブリッジ側の硬くて歯切れのよい音をギターアンプで鳴らす、というもの。ギターアンプは低音を大きく出す作りではないので、ブリッジ側の高めの成分を歪ませたり、アンプらしいざらつきを加えたりする役に向いている。ただしギターアンプのスピーカーは、ベースの大きな低音で無理をさせると傷むことがあるので、音量は控えめに。2台のアンプを1本の楽器でつなぐと、アンプ同士のアース(=電気の逃げ道)の違いでハム(=ブーンという雑音)が出ることもある。そのときは、2台を同じ電源タップからとる、アイソレーション(=電気的に切り離す)機能付きの分岐ボックスを使う、といった対策を試そう。2台のアンプを鳴らさない日は、ふつうのモノラル出力から1本でつなげば、2つのピックアップを混ぜた音になる。",
      },
    },
    {
      id: "hotshot_abo_vocal_talk_to_monitor",
      order: 208,
      title: "ボーカルマイクを足元のスイッチで『客席用』と『モニター卓へのトーク用』に切り替える(Radial HotShot ABo)",
      category: "配線問題",
      hook: "本番中、バンドのリーダーが『イヤモニのクリックを少し上げて』とモニターエンジニアに伝えたい。でも、ボーカルマイクでしゃべると、その声が客席にも流れてしまう。足元のスイッチで、マイクの行き先を客席用とモニター卓だけに切り替えられる箱を挟んで、配線しよう。",
      patch: {
        scenario:
          "会場は、客席側にPAのミキサー、ステージ袖にモニター卓(=演奏者の返しやイヤモニの音を専門に作るミキサー)がある中規模のライブハウス。バンドリーダーのボーカルマイクは「Shure SM58」。マイクから XLRケーブルで、足元に置くマイク切り替えスイッチ「Radial HotShot ABo」の INPUT(XLR)へつなぐ。HotShot ABo の OUTPUT A(XLR)は、客席のミキサーへ送るステージボックス(=ステージ上の差し込み口をまとめた箱)「Whirlwind M-24/4」の CH1 へ。OUTPUT B(XLR)は、ステージ袖のモニター卓「Allen & Heath SQ-5」の LOCAL IN 16(=モニターエンジニアのヘッドホンにだけ返す、トーク専用のチャンネル)へつなぐ。ステージボックスに届いたボーカルの音は、モニター卓にも分けて届くよう、すでに配線されている。HotShot ABo は電源のいらない機材なので、電源の配線はない。",
        equipment: [
          { id: "mic", label: "Shure SM58(ボーカルマイク)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "hotshot",
            label: "Radial HotShot ABo(マイク切り替えスイッチ)",
            icon: "HotShot",
            ports: [
              { id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "outA", label: "OUTPUT A (XLR) 客席用", type: "xlr", dir: "out" },
              { id: "outB", label: "OUTPUT B (XLR) トーク用", type: "xlr", dir: "out" },
            ],
          },
          { id: "stagebox", label: "Whirlwind M-24/4(ステージボックス・客席のミキサー行き)", icon: "M-24/4", ports: [{ id: "ch1", label: "CH1 IN (XLR)", type: "xlr", dir: "in" }] },
          { id: "monitor", label: "Allen & Heath SQ-5(モニター卓)", icon: "SQ-5", ports: [{ id: "local16", label: "LOCAL IN 16 (XLR) トーク専用", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "ethernet"],
        correctConnections: [
          { from: "mic.out", to: "hotshot.in", cable: "xlr" },
          { from: "hotshot.outA", to: "stagebox.ch1", cable: "xlr" },
          { from: "hotshot.outB", to: "monitor.local16", cable: "xlr" },
        ],
        explain:
          "Radial HotShot ABo は、1本のマイクの信号を、足元のスイッチで OUTPUT A か OUTPUT B のどちらか片方へ送る箱。電源のいらない(パッシブの)機材で、スイッチを踏むたびに行き先が切り替わり、手を離してもその状態が保たれる(ラッチ式)。ふだんは A にしておけば、歌は客席のミキサーへ届き、モニター卓にも分けて届く。曲間にリーダーがスイッチを踏んで B に切り替えると、声はモニター卓のトーク専用チャンネルだけに届き、客席のスピーカーからは流れない。モニターエンジニアは、そのチャンネルを自分のヘッドホンだけに返しておけば、ステージからの指示をこっそり受け取れる。大事なのは、B に切り替えている間は A に声が出ないということ。しゃべり終わったら A に戻し忘れると、次の曲の歌が客席に出ない事故になるので、リハーサルで切り替えの動作と、戻し忘れたときの合図をバンドとPAで決めておこう。メーカーの資料では、出力のレベルを下げるパッド(=信号を一定量小さくするスイッチ)や、OUTPUT B 側のアース(=電気の逃げ道)を切り離すグラウンドリフトのスイッチも付いているとされる。客席側とステージ袖側で電源の系統が違い、ブーンというハムノイズが出るときは、グラウンドリフトを試すとよい。同じ考え方で、エンジニア自身が使うトークバックマイクを、ステージのスピーカー用とインカム用に切り替える使い方もある。なお、コンデンサーマイクに切り替えスイッチを挟む場合は、ファンタム電源(=ミキサーからマイクに送る電気)がどちらの出力側から届くかによって、切り替えたときに電源が途切れることがあるので、ダイナミックマイクの SM58 のほうが扱いやすい。",
      },
    },
    {
      id: "iridium_amp_ir_stereo_direct",
      order: 209,
      title: "ペダル型のアンプ・シミュレーターで、アンプもマイクも使わずにギターをステレオで録る(Strymon Iridium + Scarlett 2i2)",
      category: "配線問題",
      hook: "マンションなので、ギターアンプを大きな音で鳴らしてマイクで録ることはできない。足元に置く小さな箱が、アンプとスピーカーの響きまで作ってくれるなら、そのままインターフェースへ線でつなげばいい。ステレオの出力と、響きのデータを読み込むためのUSBもつないで、配線を組もう。",
      patch: {
        scenario:
          "あなたは自宅で作曲するギタリスト。エレキギター「Fender Player II Stratocaster」の出力を、TSケーブルで、ペダル型のアンプ・シミュレーター(=アンプとスピーカーの音をデジタルで再現する機材)「Strymon Iridium」の IN へつなぐ。Iridium の裏にある入力切り替えスイッチは MONO にしておく。Iridium の OUT L と OUT R(フォーン)は、オーディオインターフェース「Focusrite Scarlett 2i2(4th Gen)」の INPUT 1 と INPUT 2(どちらも LINE に設定)へ、TSケーブルでつなぐ。Iridium の USB 端子は、スピーカーの響きのデータ(IR)をパソコンから読み込むために、Mac の USB 端子へつなぐ。Scarlett の USB-C も Mac へ。モニターは、Scarlett の PHONES に挿したヘッドホン「Audio-Technica ATH-M50x」で聴く。Iridium と Scarlett の電源の配線は省略する。",
        equipment: [
          { id: "guitar", label: "Fender Player II Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT JACK", type: "ts", dir: "out" }] },
          {
            id: "iridium",
            label: "Strymon Iridium(アンプ・シミュレーター)",
            icon: "Iridium",
            ports: [
              { id: "in", label: "IN (MONOに設定)", type: "ts", dir: "in" },
              { id: "outL", label: "OUT L", type: "ts", dir: "out" },
              { id: "outR", label: "OUT R", type: "ts", dir: "out" },
              { id: "usb", label: "USB (IRの読み込み用)", type: "usb", dir: "out" },
            ],
          },
          {
            id: "scarlett",
            label: "Focusrite Scarlett 2i2(4th Gen)",
            icon: "2i2",
            ports: [
              { id: "in1", label: "INPUT 1 (LINE)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (LINE)", type: "ts", dir: "in" },
              { id: "hp", label: "PHONES OUT", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          {
            id: "mac",
            label: "Mac mini(DAW + Strymon Impulse Manager)",
            icon: "Mac",
            ports: [
              { id: "usb1", label: "USB 1", type: "usb", dir: "in" },
              { id: "usb2", label: "USB 2", type: "usb", dir: "in" },
            ],
          },
          { id: "headphones", label: "Audio-Technica ATH-M50x", icon: "M50x", ports: [{ id: "in", label: "φ6.3 プラグ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "usb", "midi", "speaker"],
        correctConnections: [
          { from: "guitar.out", to: "iridium.in", cable: "ts" },
          { from: "iridium.outL", to: "scarlett.in1", cable: "ts" },
          { from: "iridium.outR", to: "scarlett.in2", cable: "ts" },
          { from: "iridium.usb", to: "mac.usb1", cable: "usb" },
          { from: "scarlett.usb", to: "mac.usb2", cable: "usb" },
          { from: "scarlett.hp", to: "headphones.in", cable: "trs" },
        ],
        explain:
          "ふつうのギターの録音は、アンプを鳴らし、スピーカーの前にマイクを立てて録る。Strymon Iridium は、そのアンプの音色と、スピーカーとマイクで録ったときの響きの両方を、ペダルの中で作ってしまう機材。スピーカーの響きは IR(インパルス・レスポンス=実際のスピーカーとマイクで測った『響き方の記録データ』)という仕組みで再現している。そのため出力は、マイクで録ったあとのような音になっていて、インターフェースのライン入力に直接つなげば、大きな音を出さずに完成形に近いギターの音が録れる。ここで注意したいのは、インターフェースの入力を INST(=ギターを直接挿すための楽器用の設定)ではなく LINE にすること。Iridium の出力は、ギター本体の弱い信号ではなく、機材を通って大きくなったライン信号なので、楽器用の設定のままだと音が大きすぎて割れることがある。逆に、ギター本体は Iridium の IN へ挿す。Iridium の入力切り替えは、ギターのようにモノラルの楽器なら MONO に。STEREO は、ステレオで出てくる機材(ステレオのエフェクターなど)を前に置くときの設定。出力の OUT L と OUT R を2本とも使うと、Iridium の中の部屋の響き(ルームリバーブ)が左右に広がって録れる。1本だけ使う場合は OUT L からモノラルで録れる。USB は、パソコンのアプリ(Strymon Impulse Manager)から、自分で選んだスピーカーの響きのデータを Iridium に読み込んだり、本体のソフトを更新したりするための線。メーカーの説明では、録音はアナログの出力からインターフェースへつなぐ形が案内されているので、USB をインターフェースの代わりにするものだと思い込まないようにしよう。",
      },
    },
    {
      id: "ua6176_split_mode_pre_and_comp",
      order: 210,
      title: "チャンネルストリップのマイクプリとコンプを切り離し、別々の仕事をさせる(Universal Audio 6176 の SPLIT + Apollo x8)",
      category: "配線問題",
      hook: "Universal Audio 6176 は、真空管のマイクプリ(610)と、名機1176のコンプを1台にまとめた機材。ふだんは中でつながっているが、正面のスイッチを SPLIT にすると、2台の別々の機材として使える。歌はマイクプリだけで素直に録り、同時にコンプは、DAWの中のベースにかける外部エフェクトとして働かせよう。",
      patch: {
        scenario:
          "あなたは自宅スタジオでボーカルを録りながら、すでに録ってあるベースのトラックにも、本物の1176をかけたいと考えている。チャンネルストリップ(=マイクプリ・コンプなどを1台にまとめた機材)「Universal Audio 6176」の正面の JOIN/SPLIT スイッチを SPLIT にして、マイクプリ(610)の部分と、コンプ(1176)の部分を切り離す。ボーカルマイク「Neumann TLM 103」は XLRケーブルで 6176 背面の MIC INPUT へ。610 の LINE OUTPUT(XLR)から、オーディオインターフェース「Universal Audio Apollo x8」背面の LINE IN 5 へつなぐ。Apollo x8 の LINE OUT 3 からは、DAW のベースの音を 6176 の 1176 LINE INPUT(XLR)へ送り、1176 の OUTPUT(XLR)を Apollo x8 の LINE IN 6 へ戻す。6176 と Apollo の間は、片側が XLR、もう片側がフォーン(TRS)のバランスケーブルを使う(パレットでは『TRSフォーン(バランス)』を選ぶ)。Apollo x8 は Thunderbolt で Mac Studio へつなぐ(この配線は済んでいる)。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Neumann TLM 103(ボーカルマイク)", icon: "TLM103", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "ua6176",
            label: "Universal Audio 6176(SPLITに設定)",
            icon: "6176",
            ports: [
              { id: "micIn", label: "610 MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "preOut", label: "610 LINE OUTPUT (XLR)", type: "xlr", dir: "out" },
              { id: "compIn", label: "1176 LINE INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "compOut", label: "1176 OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "apollo",
            label: "Universal Audio Apollo x8(オーディオインターフェース)",
            icon: "x8",
            ports: [
              { id: "lineIn5", label: "LINE IN 5 (TRS)", type: "trs", dir: "in" },
              { id: "lineIn6", label: "LINE IN 6 (TRS)", type: "trs", dir: "in" },
              { id: "lineOut3", label: "LINE OUT 3 (TRS)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "speaker"],
        correctConnections: [
          { from: "mic.out", to: "ua6176.micIn", cable: "xlr" },
          { from: "ua6176.preOut", to: "apollo.lineIn5", cable: "trs" },
          { from: "apollo.lineOut3", to: "ua6176.compIn", cable: "trs" },
          { from: "ua6176.compOut", to: "apollo.lineIn6", cable: "trs" },
        ],
        explain:
          "6176 は、真空管マイクプリの 610 と、FET(=トランジスタの一種)のコンプ 1176LN を2Uのケースにまとめた機材。JOIN にすると、マイクプリの出力が中でコンプの入力につながり、『マイク→プリ→コンプ』の1本のチェーンになる。SPLIT にすると中のつながりが切れ、背面にある、それぞれの入力と出力を使って、2台の独立した機材として扱える。今回のように、歌は後からコンプのかけ方を変えられるよう、マイクプリだけで録っておき(=かけ録りしない)、コンプは別の仕事に回す、という使い分けができるのが SPLIT の利点。ここでの最大の注意点は、Apollo x8 の入力の選び方。610 の出力はすでにマイクプリで大きくしたライン信号なので、Apollo のマイクプリが入る CH1〜4 のマイク入力に挿すと、2回増幅して音が割れたり、雑音が増えたりする。メーカーの説明書では、x8 の背面の LINE IN 5〜8 はバランスのフォーン端子で、マイクプリを通らないライン入力とされているので、こちらを使う。1176 は、DAW から見ると外部エフェクト(ハードウェア・インサート)になる。DAW の『I/O』のような外部機材用のプラグインで、ベースのトラックの音を LINE OUT 3 から送り、LINE IN 6 で受け取るよう設定する。外に出て戻ってくるまでには、ごくわずかな時間の遅れ(レイテンシー)が生じるので、そのプラグインの遅れの測定機能で補正しておくと、ほかのトラックとタイミングがずれない。最後に、6176 の端子は XLR、Apollo の端子はフォーンと、形が違う。どちらもバランス接続なので、片側が XLR、もう片側が TRS のケーブルを使えば、雑音に強いまま形の違いを橋渡しできる。TS(モノラル・アンバランス)の変換を使うと、バランスの利点が失われるので注意しよう。",
      },
    },
    {
      id: "earthworks_pm40_live_grand_piano",
      order: 211,
      title: "ライブでグランドピアノを、ふたの中に付ける専用マイクでPAへ送る(Earthworks PM40 PianoMic + Yamaha DM3)",
      category: "配線問題",
      hook: "ジャズクラブのグランドピアノを、ドラムやベースと同じステージでPAに乗せたい。スタンドでマイクを立てると、ほかの楽器の音もたくさん拾い、ふたも大きく開けなければならない。ピアノの中に渡すバーに2本のマイクが付いたシステムで、ふたを低くしたまま配線しよう。",
      patch: {
        scenario:
          "会場は、ピアノトリオが出演するジャズクラブ。グランドピアノ「Yamaha C3X」の中に、ピアノ専用のマイクシステム「Earthworks PM40 PianoMic System」を取り付ける。PM40 は、弦の上に渡すバーに、2本の無指向性のコンデンサーマイク(=全方向の音を均等に拾う、電源が必要なマイク)が付いたもの。バーから出ている専用ケーブル(付属の5ピンのXLR形状)を、ピアノの外に置く電子回路の箱(PM40 のエレクトロニクス・ボックス)の INPUT へつなぐ。箱の OUTPUT 1 と OUTPUT 2(XLR)から、ステージ上のステージボックスを通らず直接、デジタルミキサー「Yamaha DM3 Standard」の INPUT 5 と INPUT 6 へ、XLRケーブルでつなぐ。DM3 側で、CH5 と CH6 のファンタム電源(+48V)をオンにする。ピアノのふたは、短い支え棒で低めに開ける。電源の配線は省略する。",
        equipment: [
          {
            id: "pm40bar",
            label: "Earthworks PM40(ピアノの中のマイクバー)",
            icon: "PM40",
            ports: [{ id: "out", label: "専用ケーブル (5ピン)", type: "xlr", dir: "out" }],
          },
          {
            id: "pm40box",
            label: "Earthworks PM40 エレクトロニクス・ボックス",
            icon: "PM40box",
            ports: [
              { id: "in", label: "INPUT (5ピン)", type: "xlr", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "dm3",
            label: "Yamaha DM3 Standard(デジタルミキサー)",
            icon: "DM3",
            ports: [
              { id: "in5", label: "INPUT 5 (XLR) +48V オン", type: "xlr", dir: "in" },
              { id: "in6", label: "INPUT 6 (XLR) +48V オン", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "trs", "ts", "speaker", "usb"],
        correctConnections: [
          { from: "pm40bar.out", to: "pm40box.in", cable: "xlr" },
          { from: "pm40box.out1", to: "dm3.in5", cable: "xlr" },
          { from: "pm40box.out2", to: "dm3.in6", cable: "xlr" },
        ],
        explain:
          "グランドピアノは、ふたを大きく開けてスタンドのマイクを外から向けるのがスタジオ録音の定番。ただライブでは、ドラムやベース、スピーカーの音もそのマイクに入り込み(=かぶり)、ピアノの音量を上げるとハウリング(=スピーカーの音をマイクが拾って起きるキーンという音)も起きやすい。Earthworks PM40 は、弦の真上、ピアノの中にマイクを置くことで、ピアノの音を近くの大きな音として拾い、まわりの楽器の音を相対的に小さくする仕組み。メーカーや販売店の説明では、スタンドやブームが要らず、ふたを閉じ気味にしても使えるとされている。ふたを低くすれば、ピアノの中の音が外へ漏れにくく、外の音も入りにくくなるので、ライブでは大きな助けになる。配線の考え方は、『マイクバー→専用ケーブル→箱→XLR 2本→ミキサー』。バーから出るケーブルはふつうの3ピンのマイクケーブルではなく、2本分の信号と電源をまとめた5ピンの専用のものなので、付属品をなくさないよう管理しよう。PM40 のマイクはコンデンサーマイクなので、ミキサーのファンタム電源(=マイクケーブルを通してマイクに電気を送る仕組み)が必要。販売店の仕様表では 24〜48V のファンタム電源で動くとされている。どちらの出力から電源を受けるかは取扱説明書で確認できるが、DM3 の CH5 と CH6 の両方で +48V をオンにしておけば確実。2本のマイクは、低音側と高音側の弦の上に1本ずつ置くので、ミキサーで左右に振るとピアノの左右の広がりが出る。ただ、客席の場所によって片方のスピーカーしか聞こえない会場では、低い音か高い音のどちらかしか届かなくなるので、左右に振りすぎず、中央寄りにまとめる判断もある。マイクの位置は、ハンマーに近いほど音が硬く明るく、離れるほど丸くなるので、本番前に演奏してもらいながら調整しよう。",
      },
    },
    {
      id: "sax_wireless_clip_blx14_b98",
      order: 212,
      title: "サックスにクリップ式のマイクを付け、ワイヤレスで客席の中まで歩いて吹けるようにする(Shure BLX14/B98)",
      category: "配線問題",
      hook: "サックス奏者が、ソロの間だけステージを降りて、客席の中を歩きながら吹きたいという。スタンドに立てたマイクでは追いかけられない。楽器のベルにはさむ小さなマイクと、腰に付ける送信機、ミキサーの横に置く受信機。どこを線でつなぎ、どこが電波になるのかを整理して配線しよう。",
      patch: {
        scenario:
          "会場は、ファンクバンドが出演するライブバー。サックス奏者のテナーサックスのベルに、クリップ式のコンデンサーマイク「Shure WB98H/C」(=楽器に直接はさむ小型マイク。ケーブルの先は TA4F と呼ばれる小さな4ピンのコネクター)を取り付ける。マイクのケーブルを、腰に付けるボディパック型の送信機「Shure BLX1」の入力へ挿す(TA4F は XLR を小さくした仲間の端子なので、パレットでは XLRケーブルを選ぶ)。BLX1 から受信機までは電波で届く。ミキサーの横に置く受信機「Shure BLX4」の XLR 出力から、XLRケーブルでミキサー「Yamaha MG12XU」の CH3 のマイク入力へつなぐ。BLX4 には 1/4インチ(フォーン)の出力もあるが、今回は使わない。BLX1 は電池で動く。BLX4 の電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Shure WB98H/C(クリップ式マイク)", icon: "B98", ports: [{ id: "out", label: "TA4F (4ピン)", type: "xlr", dir: "out" }] },
          { id: "tx", label: "Shure BLX1(ボディパック型送信機)", icon: "BLX1", ports: [{ id: "in", label: "INPUT (TA4M)", type: "xlr", dir: "in" }] },
          {
            id: "rx",
            label: "Shure BLX4(受信機)",
            icon: "BLX4",
            ports: [
              { id: "xlrOut", label: "XLR OUTPUT", type: "xlr", dir: "out" },
              { id: "phoneOut", label: "1/4\" OUTPUT", type: "ts", dir: "out" },
            ],
          },
          { id: "mixer", label: "Yamaha MG12XU(ミキサー)", icon: "MG12XU", ports: [{ id: "ch3", label: "CH3 MIC (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "rf", "speaker"],
        correctConnections: [
          { from: "mic.out", to: "tx.in", cable: "xlr" },
          { from: "rx.xlrOut", to: "mixer.ch3", cable: "xlr" },
        ],
        explain:
          "ワイヤレスのマイクは、『マイク→送信機』『送信機→受信機(電波)』『受信機→ミキサー』の3区間に分けて考えると整理しやすい。線でつなぐのは最初と最後だけで、真ん中は電波なので、受信機と送信機の間をケーブルでつなぐ必要はない。WB98H/C は、サックスやトランペットのベルの縁にはさんで使うクリップ式のマイク。販売店の説明では、管楽器のベルの近くの大きな音にも耐えられるよう作られているとされる。楽器に付いたまま動くので、奏者が体を揺らしたり歩いたりしても、マイクと楽器の距離が変わらず、音量や音色が安定するのが大きな利点。コンデンサーマイクは電源が必要だが、このマイクはミキサーのファンタム電源ではなく、送信機の BLX1 から電気をもらって動く。そのため、ミキサーの CH3 のファンタム電源は、受信機をつなぐだけなら必要ない。端子の TA4F は、XLR を小さくしたような4ピンのコネクター(ミニXLR とも呼ばれる)で、ボディパック型の送信機でよく使われる。抜け防止の留め具が付いているので、カチッと奥まで挿しておくと、演奏中に抜ける心配が減る。受信機の BLX4 には XLR とフォーンの2つの出力があるが、ミキサーのマイク入力には、雑音に強いバランスの XLR 出力からつなぐのが基本。電波は、国や地域ごとに使える周波数が決められているので、日本で使うときは国内向けのモデルを選び、会場にほかのワイヤレスがある場合は、周波数がぶつからないよう本番前に確認しよう。最後に、客席に降りたサックスの音が、客席のスピーカーの近くで鳴ると、ハウリングが起きやすい。リハーサルで、実際に歩くルートを一度たどっておくと安心。",
      },
    },
    {
      id: "dbx286s_voice_processor_line_in",
      order: 213,
      title: "ボイスプロセッサーで声を整えてから、オーディオインターフェースのライン入力へ録る(dbx 286s + Electro-Voice RE20)",
      category: "配線問題",
      hook: "ラジオ番組風のナレーションを録りたい。マイクプリ・コンプ・ディエッサーが1台に入った定番のボイスプロセッサーを通すと、声が最初から整った状態で録れる。ただし、その先をインターフェースの『マイク入力』に挿すと失敗する。どこへつなぐのが正解か、配線しよう。",
      patch: {
        scenario:
          "あなたは自宅で、ポッドキャストとナレーションの収録をする。ラジオ局でよく使われるダイナミックマイク「Electro-Voice RE20」の音を、ボイスプロセッサー「dbx 286s」(=マイクプリアンプ・コンプレッサー・ディエッサー・エンハンサー・エキスパンダーを1Uにまとめた機材)に通してから、オーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」に録音する。RE20 は XLRケーブルで 286s の背面の MIC INPUT へ。286s の OUTPUT(バランスのフォーン端子)から、4i4 の背面にあるライン入力 LINE IN 3 へ、TRSケーブルでつなぐ。4i4 と MacBook Pro は USB-Cケーブルで、自分の声の確認用に、ヘッドホン「Audio-Technica ATH-M50x」を 4i4 の PHONES 端子へつなぐ。286s の INSERT 端子と LINE INPUT 端子は今回は使わない。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Electro-Voice RE20(ダイナミックマイク)", icon: "RE20", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "dbx",
            label: "dbx 286s(ボイスプロセッサー)",
            icon: "286s",
            ports: [
              { id: "micIn", label: "MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "lineIn", label: "LINE INPUT (TRS)", type: "trs", dir: "in" },
              { id: "insert", label: "INSERT (TRS・センド/リターン)", type: "trs", dir: "out" },
              { id: "out", label: "OUTPUT (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "iface",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "in1", label: "INPUT 1 (マイク/ライン/楽器 コンボ)", type: "xlr", dir: "in" },
              { id: "lineIn3", label: "LINE IN 3 (TRS・背面)", type: "trs", dir: "in" },
              { id: "phones", label: "PHONES OUT", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Audio-Technica ATH-M50x", icon: "M50x", ports: [{ id: "in", label: "φ6.3 TRS IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "rca"],
        correctConnections: [
          { from: "mic.out", to: "dbx.micIn", cable: "xlr" },
          { from: "dbx.out", to: "iface.lineIn3", cable: "trs" },
          { from: "iface.usb", to: "pc.usbin", cable: "usb" },
          { from: "iface.phones", to: "hp.in", cable: "trs" },
        ],
        explain:
          "ボイスプロセッサーは、マイクの小さな信号を大きくするマイクプリアンプと、声を整える処理(コンプで音量の差を縮める、ディエッサーで『サ行』の耳に痛い音を抑える、エキスパンダーで声のない間のノイズを下げる、など)を1台にまとめた機材。dbx 286s は、放送や配信の現場で長く使われてきた定番機の1つで、メーカーの資料では、背面に XLR のマイク入力、TRS のライン入力、TRS のインサート、TRS の出力があり、+48V のファンタム電源も備えているとされる。この配線のいちばん大事なポイントは、286s の出力先。286s の中でマイクプリがすでに声をライン・レベル(=機材どうしでやりとりする大きさの信号)まで大きくしているので、4i4 のマイクプリが入るコンボ入力(INPUT 1)の XLR 側に挿すと、2回増幅されて音が割れたり、雑音が増えたりする。4i4 の背面にある LINE IN 3 は、マイクプリを通らないライン入力なので、ここにつなぐのが正解。もしライン入力のないインターフェースしか持っていない場合は、コンボ端子のフォーン側にTRSで挿し、ライン入力として扱われる設定(INST をオフにするなど)にして、ゲインを最小近くから上げていく。ケーブルは、286s の出力も 4i4 の LINE IN もバランスのフォーン端子なので、TRSケーブルを使えば雑音に強いまま送れる。TS(モノラル・アンバランス)ケーブルでもつながるが、バランスの利点がなくなる。RE20 はダイナミックマイクなので、ファンタム電源は必要ない。286s の +48V はオフのままにしておこう(ダイナミックマイクなら通常は壊れないが、不要な電源は切っておくのが基本)。LINE INPUT は、マイクではなく、すでにライン・レベルの機材(シンセなど)を 286s の処理に通したいときに使う端子で、説明書でも、フォーンプラグのマイクをここに挿してもうまく動かないとされている。最後に、プロセッサーの処理は録音した音に焼き込まれ(=かけ録り)、あとから外せない。コンプやディエッサーは、最初は控えめにかけ、物足りなければ DAW のプラグインで足す、という順番にすると失敗しにくい。",
      },
    },
    {
      id: "td17_mix_in_smartphone_practice",
      order: 214,
      title: "スマートフォンの曲を電子ドラムのMIX INに入れて、ヘッドホンで合わせて練習する(Roland TD-17 + MacBookへのUSB録音)",
      category: "配線問題",
      hook: "好きな曲に合わせて電子ドラムを叩きたい。スマホの音をスピーカーで流すと、夜はうるさいし、ドラムの音と別々に聞こえてしまう。曲とドラムを1つのヘッドホンにまとめ、ついでに練習の様子をパソコンに録っておけるよう配線しよう。",
      patch: {
        scenario:
          "あなたは自宅のマンションで、電子ドラム「Roland TD-17KV」(音源モジュールは TD-17)を使って練習している。パッドとモジュールの間は、付属の専用ケーブルですでにつながっている(この配線は省略する)。スマートフォン(イヤホン端子のある Android 機)で再生した曲を、TD-17 の背面にある MIX IN(ステレオミニ)へ、ステレオミニのケーブルでつなぐ。ドラムと曲が混ざった音を、ヘッドホン「Sony MDR-7506」で聞く(TD-17 の PHONES 端子はステレオミニ)。さらに、TD-17 の USB COMPUTER 端子と MacBook Air を USBケーブルでつなぎ、練習の音を DAW に録音する。TD-17 の MASTER OUTPUT(L/MONO・R)は、今回は使わない。電源の配線は省略する。",
        equipment: [
          { id: "phone", label: "スマートフォン(Android)", icon: "Phone", ports: [{ id: "out", label: "イヤホン端子 (ステレオミニ)", type: "trs", dir: "out" }] },
          {
            id: "td17",
            label: "Roland TD-17(電子ドラムの音源モジュール)",
            icon: "TD-17",
            ports: [
              { id: "mixIn", label: "MIX IN (ステレオミニ)", type: "trs", dir: "in" },
              { id: "phones", label: "PHONES (ステレオミニ)", type: "trs", dir: "out" },
              { id: "outL", label: "MASTER OUTPUT L/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "outR", label: "MASTER OUTPUT R (フォーン)", type: "ts", dir: "out" },
              { id: "usb", label: "USB COMPUTER", type: "usb", dir: "out" },
            ],
          },
          { id: "hp", label: "Sony MDR-7506(ヘッドホン)", icon: "7506", ports: [{ id: "in", label: "ステレオミニ IN", type: "trs", dir: "in" }] },
          { id: "pc", label: "MacBook Air", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "trrs", "usb", "midi", "rca"],
        correctConnections: [
          { from: "phone.out", to: "td17.mixIn", cable: "trs" },
          { from: "td17.phones", to: "hp.in", cable: "trs" },
          { from: "td17.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "電子ドラムの音源モジュールの多くには、外の音を取り込んで、ドラムの音と混ぜてヘッドホンや出力へ送る入力が付いている。Roland の仕様表では、TD-17 の MIX IN はステレオミニの端子で、ヘッドホンの PHONES もステレオミニ、MASTER OUTPUT は L/MONO と R の2つのフォーン端子とされている。スマホの音を MIX IN に入れれば、ドラムと曲が1つのヘッドホンにまとまり、スピーカーを鳴らさずに、夜でも曲に合わせて練習できる。ケーブルは、両端がステレオミニ(3極・TRS)のものを使う。スマホのイヤホン端子は、イヤホンマイク用に4極(TRRS)になっているが、マイクを使わずに音を出すだけなら、3極のステレオミニのプラグを挿しても左右の音は出る。4極どうしのケーブルを挿すと、機種によっては左右の音が正しく出ないことがあるので、ここでは3極を選ぶのが確実。イヤホン端子のない iPhone などは、USB-C(または Lightning)からイヤホン端子への変換アダプターを使う。仕様表では TD-17 は Bluetooth のオーディオ受信にも対応している(廉価版の TD-17-L は非対応)とされ、ケーブルなしで曲を流すこともできる。曲の音量はスマホ側で調整し、ドラムとのバランスを取ろう。スマホの音量を最大にすると音が歪むことがあるので、8割くらいにして、足りなければモジュール側で調整する。USB COMPUTER 端子は、パソコンとつなぐと MIDI と音声の両方をやりとりできる端子。仕様表の注記では、音声をやりとりするには専用のドライバーを入れ、モジュールの設定を切り替える必要があるとされているので、録音の前に説明書の手順で準備しておこう。MASTER OUTPUT は、アンプやミキサーにつないで外のスピーカーで鳴らすときの出口。ヘッドホンで練習するだけなら使わない。最後に、電子ドラムでいちばん近所に響くのは、音ではなく、キックペダルを踏む振動。防振マットや、テニスボールを使った台などで、床に伝わる振動を減らす対策もあわせて考えよう。",
      },
    },
    {
      id: "gomixer_prox_smartphone_hikigatari",
      order: 215,
      title: "スマートフォンで弾き語り動画を撮る。歌とギターをスマホ用の小さなミキサーでまとめる(Roland GO:MIXER PRO-X)",
      category: "配線問題",
      hook: "SNSに弾き語り動画を上げたい。スマホの内蔵マイクで撮ると、部屋の響きばかりが入り、歌とギターのバランスも取れない。マイクとギターの音を手のひらサイズのミキサーでまとめ、デジタルのままスマホのカメラアプリへ送るよう配線しよう。",
      patch: {
        scenario:
          "あなたは自宅で、エレアコ(=ピックアップとプリアンプを内蔵したアコースティックギター)「Yamaha APX600」を弾きながら歌う動画を、スマートフォン「iPhone 15」(USB-C端子)で撮る。歌はダイナミックマイク「Shure SM58」で拾い、XLRケーブルでスマホ用オーディオミキサー「Roland GO:MIXER PRO-X」の MIC 端子(XLR/フォーンのコンボ)へ。ギターはTSのシールドで GUITAR/BASS 端子へ。GO:MIXER PRO-X の USB 端子(micro-B)と iPhone 15 を、付属の USB-C ↔ micro-B ケーブルでつなぎ、デジタルのまま音を送る。自分の歌とギターの聞こえ方を確かめるため、ヘッドホン「Audio-Technica ATH-M20x」を HEADPHONE 端子(ステレオミニ)へつなぐ。LINE IN 1・2 と、アナログ接続用の SMARTPHONE IN/OUT 端子は今回は使わない。",
        equipment: [
          { id: "mic", label: "Shure SM58(ダイナミックマイク)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "gtr", label: "Yamaha APX600(エレアコ)", icon: "APX", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "gomixer",
            label: "Roland GO:MIXER PRO-X",
            icon: "GO:MIX",
            ports: [
              { id: "micIn", label: "MIC (XLR/フォーン コンボ)", type: "xlr", dir: "in" },
              { id: "gtrIn", label: "GUITAR/BASS (フォーン・Hi-Z)", type: "ts", dir: "in" },
              { id: "lineIn1", label: "LINE IN 1 (ステレオミニ)", type: "trs", dir: "in" },
              { id: "phoneAnalog", label: "SMARTPHONE IN/OUT (4極ミニ)", type: "trrs", dir: "out" },
              { id: "usb", label: "USB (micro-B・スマホ接続)", type: "usb", dir: "out" },
              { id: "hpOut", label: "HEADPHONE (ステレオミニ)", type: "trs", dir: "out" },
            ],
          },
          { id: "phone", label: "iPhone 15", icon: "iPhone", ports: [{ id: "usbc", label: "USB-C", type: "usb", dir: "in" }] },
          { id: "hp", label: "Audio-Technica ATH-M20x", icon: "M20x", ports: [{ id: "in", label: "ステレオミニ IN", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "trrs", "usb", "rca"],
        correctConnections: [
          { from: "mic.out", to: "gomixer.micIn", cable: "xlr" },
          { from: "gtr.out", to: "gomixer.gtrIn", cable: "ts" },
          { from: "gomixer.usb", to: "phone.usbc", cable: "usb" },
          { from: "gomixer.hpOut", to: "hp.in", cable: "trs" },
        ],
        explain:
          "GO:MIXER PRO-X は、スマートフォンにつないで使う、手のひらサイズのオーディオミキサー。Roland の仕様表では、マイク用の XLR/フォーンのコンボ端子(48V のファンタム電源付き)、ギターやベースを直接挿せるハイ・インピーダンス(Hi-Z)対応の GUITAR/BASS 端子、ステレオミニの LINE IN が2つ、ヘッドホン端子などを備えている。それぞれの音量をつまみで調整して1つのステレオの音にまとめ、スマホのカメラアプリや配信アプリへ送る、という使い方をする。スマホとのつなぎ方は2通りある。1つは USB 端子を使うデジタル接続で、メーカーの説明では、USB-C または Lightning の端子を持つ機種とつなげるとされる。もう1つは、SMARTPHONE IN/OUT 端子と4極(TRRS)のケーブルを使うアナログ接続で、イヤホン端子のある古いスマホでも使える。iPhone 15 は USB-C 端子なので、付属の USB-C ↔ micro-B ケーブルを使うデジタル接続が素直。アナログ接続より雑音が入りにくく、音量の扱いも安定しやすい。ギターは、ピックアップの信号を受けるのに向いた GUITAR/BASS 端子へ。APX600 はプリアンプを内蔵したアクティブのギターなので、音が大きすぎて歪むときは、本体の PAD スイッチ(=入力の大きさを下げるスイッチ)をオンにする。SM58 はダイナミックマイクなので、ファンタム電源のスイッチはオフでよい。コンデンサーマイクに替えるときだけオンにしよう。ヘッドホン端子は、仕様表ではマイク付きヘッドセットも挿せる4極(CTIA 規格)のステレオミニとされているが、ふつうの3極のヘッドホンもそのまま使える。撮影の前に、ヘッドホンで歌とギターのバランスを確認し、実際に短く撮って再生してみると、音が小さすぎる・割れているといった失敗に気づける。最後に、動画を撮影するアプリによっては、外部の音声入力ではなく内蔵マイクを使ってしまうものがある。撮った映像の音が部屋の響きばかりなら、アプリの設定や、外部入力に対応したアプリを選んでいるかを確認しよう。",
      },
    },
    {
      id: "electric_violin_pzdi_link_amp",
      order: 216,
      title: "エレクトリック・バイオリンを、ピエゾ用のDIでPAへ送り、足元のアンプにも分ける(Yamaha YEV104 + Radial PZ-DI)",
      category: "配線問題",
      hook: "エレクトリック・バイオリンを、そのままミキサーに挿したら、キンキンした細い音になってしまった。原因は、楽器の中のピエゾ・ピックアップと、受ける側の相性。ピエゾ専用の設定を持つDIを使い、PAと足元のアンプの両方へ配線しよう。",
      patch: {
        scenario:
          "あなたはライブハウスで、バンドのバイオリン奏者の音作りを担当する。楽器はエレクトリック・バイオリン「Yamaha YEV104」で、駒(ブリッジ)にピエゾ・ピックアップ(=弦の振動を、圧力を電気に変える素子で拾うピックアップ)が内蔵されていて、電池を使わないパッシブの出力(6.3mmのフォーン端子)を持つ。YEV104 の出力から、TSのシールドで、アクティブDI「Radial PZ-DI」の INPUT へ。PZ-DI の入力インピーダンスは、ピエゾ用の 10MΩ に設定する。PZ-DI の XLR 出力から、XLRケーブルでミキサー「Yamaha MG10XU」の CH1 のマイク入力へつなぎ、MG10XU の +48V(ファンタム電源)をオンにする。さらに、PZ-DI の THRU(フォーン)端子から、TSのシールドで、奏者の足元に置くアコースティック楽器用アンプ「Fishman Loudbox Mini」の INSTRUMENT 入力へつなぎ、自分の音の確認に使う。",
        equipment: [
          { id: "violin", label: "Yamaha YEV104(エレクトリック・バイオリン)", icon: "YEV", ports: [{ id: "out", label: "OUTPUT (φ6.3 フォーン・パッシブ)", type: "ts", dir: "out" }] },
          {
            id: "pzdi",
            label: "Radial PZ-DI(ピエゾ対応アクティブDI)",
            icon: "PZ-DI",
            ports: [
              { id: "in", label: "INPUT (フォーン・10MΩに設定)", type: "ts", dir: "in" },
              { id: "thru", label: "THRU (フォーン)", type: "ts", dir: "out" },
              { id: "xlrOut", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG10XU(ミキサー)",
            icon: "MG10XU",
            ports: [
              { id: "ch1", label: "CH1 MIC IN (XLR) +48V オン", type: "xlr", dir: "in" },
              { id: "ch5", label: "CH5/6 LINE IN (フォーン)", type: "ts", dir: "in" },
            ],
          },
          { id: "amp", label: "Fishman Loudbox Mini(アコースティック楽器用アンプ)", icon: "Loudbox", ports: [{ id: "in", label: "INSTRUMENT IN (フォーン)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "speaker", "usb"],
        correctConnections: [
          { from: "violin.out", to: "pzdi.in", cable: "ts" },
          { from: "pzdi.xlrOut", to: "mixer.ch1", cable: "xlr" },
          { from: "pzdi.thru", to: "amp.in", cable: "ts" },
        ],
        explain:
          "ピエゾ・ピックアップは、とても高いインピーダンス(=信号の出口の『抵抗』のようなもの)で信号を出す。これを、受ける側のインピーダンスが低い入力(ミキサーのライン入力など)につなぐと、低い音がやせて、高い音ばかりが目立つ、キンキンした細い音になりやすい。Yamaha の仕様表では、YEV104 の出力はパッシブで、プリアンプや DI、楽器用アンプなど、ハイ・インピーダンスの入力を持つ機器につなぐよう案内されている。そこで使うのが、ピエゾ向けの設定を持つ DI。Radial PZ-DI は、入力インピーダンスを 10MΩ・1MΩ・220kΩ の3段階から選べ、メーカーや専門誌のレビューでは、10MΩ がピエゾ向けの設定で、多くのピエゾ・ピックアップに合うとされている。DI(ダイレクト・ボックス)は、楽器のアンバランスの信号を、長いケーブルでも雑音に強いバランスの信号(XLR)に変えて、ミキサーのマイク入力へ送る箱。PZ-DI は電池や AC アダプターでは動かず、ミキサーから送られる 48V のファンタム電源だけで動くとされているので、MG10XU の +48V をオンにし忘れると音が出ない。PZ-DI の本体の 48V のランプが点いているかで確認できる。THRU 端子は、入力の信号をそのまま(PZ-DI の入力回路を通したあとで)取り出せるフォーン端子で、ステージ上のアンプへ送るのに使う。PA へは XLR、足元のアンプへは THRU、と1本の楽器の音を2つに分けられる。ステージでバイオリンの音が特定の高さでブーンと鳴り続ける(=ハウリングが起きかける)ときは、PZ-DI の位相を反転するスイッチ(180°)を切り替えると、収まることがある。アンプの音がうるさいほどハウリングも起きやすいので、足元のアンプは、奏者が聞こえる最小限の音量にとどめよう。なお、YEV104 とよく似た名前の『サイレントバイオリン』YSV104 は、電池で動くプリアンプやヘッドホン端子を持つ別の楽器なので、配線を考えるときは型番を確認しよう。",
      },
    },
    {
      id: "cassette_mtr_424_tape_outs_digitize",
      order: 217,
      title: "昔のカセットMTRのデモを、4トラック別々にパソコンへ取り込む(TASCAM 424MKIII + Scarlett 4i4)",
      category: "配線問題",
      hook: "押し入れから、学生時代にカセットの4トラック・レコーダーで録ったデモテープが出てきた。今のDAWでミックスし直したい。2本にまとまったステレオの出力ではなく、トラックごとの出力から4本別々に取り込むよう配線しよう。",
      patch: {
        scenario:
          "手元にあるのは、カセットテープに4トラックを録音できるマルチトラック・レコーダー「TASCAM Portastudio 424MKIII」と、そのテープ。テープには、トラック1に歌、トラック2にギター、トラック3にベース、トラック4にリズムマシンが録音されている。424MKIII の背面にある TAPE OUTPUTS 1〜4(RCA・トラックごとの出力)から、片側が RCA、もう片側がフォーンの変換ケーブルで、オーディオインターフェース「Focusrite Scarlett 4i4(第4世代)」の4つの入力へつなぐ。トラック1は INPUT 1、トラック2は INPUT 2(どちらも前面のコンボ端子のフォーン側に挿し、INST はオフ)、トラック3は背面の LINE IN 3、トラック4は LINE IN 4。4i4 と MacBook Pro は USB-Cケーブルでつなぐ。424MKIII の LINE OUT(ステレオのミックス出力)は今回は使わない。電源の配線は省略する。",
        equipment: [
          {
            id: "mtr",
            label: "TASCAM Portastudio 424MKIII(カセットMTR)",
            icon: "424",
            ports: [
              { id: "tape1", label: "TAPE OUT 1 (RCA)", type: "rca", dir: "out" },
              { id: "tape2", label: "TAPE OUT 2 (RCA)", type: "rca", dir: "out" },
              { id: "tape3", label: "TAPE OUT 3 (RCA)", type: "rca", dir: "out" },
              { id: "tape4", label: "TAPE OUT 4 (RCA)", type: "rca", dir: "out" },
              { id: "lineOutL", label: "LINE OUT L (RCA)", type: "rca", dir: "out" },
              { id: "lineOutR", label: "LINE OUT R (RCA)", type: "rca", dir: "out" },
            ],
          },
          {
            id: "iface",
            label: "Focusrite Scarlett 4i4(第4世代)",
            icon: "4i4",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボのフォーン側・INSTオフ)", type: "trs", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボのフォーン側・INSTオフ)", type: "trs", dir: "in" },
              { id: "in3", label: "LINE IN 3 (TRS・背面)", type: "trs", dir: "in" },
              { id: "in4", label: "LINE IN 4 (TRS・背面)", type: "trs", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "pc", label: "MacBook Pro", icon: "MacBk", ports: [{ id: "usbin", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["rca", "xlr", "trs", "optical", "usb"],
        correctConnections: [
          { from: "mtr.tape1", to: "iface.in1", cable: "rca" },
          { from: "mtr.tape2", to: "iface.in2", cable: "rca" },
          { from: "mtr.tape3", to: "iface.in3", cable: "rca" },
          { from: "mtr.tape4", to: "iface.in4", cable: "rca" },
          { from: "iface.usb", to: "pc.usbin", cable: "usb" },
        ],
        explain:
          "カセットの4トラックMTR(マルチトラック・レコーダー)は、1本のカセットテープに4つのトラックを別々に録れる機材で、1980〜90年代の宅録の定番だった。取扱説明書では、424MKIII の背面の TAPE OUTPUTS は、テープの各トラックの音を、ミキサー部を通さずにそのまま取り出す端子で、1番の端子からトラック1、2番からトラック2、という対応になっているとされる。ここから4本別々に取り込めば、DAW の上で、歌だけ音量を上げる、ギターだけ EQ をかける、といったミックスのやり直しができる。逆に LINE OUT は、4つのトラックを MTR の中で混ぜた2本(ステレオ)の出力なので、ここから取り込むと、当時のミックスのバランスのまま固定されてしまう。端子は RCA(ピン)で、資料では -10dBV の民生機の音の大きさとされる。インターフェースの入力はフォーンなので、片側が RCA、もう片側がフォーンの変換ケーブルを使う。どの入力も、マイクではなくライン・レベルの信号として受けるのがポイント。4i4 の前面のコンボ端子は、フォーン側に挿せばラインの信号を受けられるが、INST(楽器用)をオンにするとギター向けの受け方になるので、オフにしておく。テープの音量はプロ機材の基準(+4dBu)より小さめなので、インターフェースのゲイン(背面の LINE IN は機種により固定)や DAW 側で、足りない分を補おう。取り込みでは、配線以外の注意点も大きい。まず、テープを録ったときと同じ速さで再生すること。424MKIII にはテープの速さの切り替えがあるので、録音時の設定と違うと、音程もテンポも変わってしまう。次に、録音時に使っていたノイズリダクション(=テープの『サー』という雑音を抑える仕組み)の設定も、録音時と同じにして再生する。設定が合っていないと、音がこもったり、逆にシャリシャリしたりする。最後に、古いテープは伸びたり切れたりしやすいので、何度も再生せず、最初の1回で4本をまとめて取り込むのが安全。4トラックを同時に録れる配線にしておく意味は、ここにもある。",
      },
    },
    {
      id: "ableton_link_two_laptops_lan",
      order: 218,
      title: "2台のノートパソコンのテンポを、MIDIケーブルではなくLANでそろえる(Ableton Link + Ableton Live 12 ×2 + Netgear GS305)",
      category: "配線問題",
      hook: "友だちと2人で、それぞれのノートパソコンのAbleton Liveを持ち寄ってライブをする。片方がテンポを変えても、もう片方がぴったりついてくるようにしたい。MIDIクロックのケーブルは使わず、LANケーブルとスイッチングハブでつなぐAbleton Linkの配線をしよう。",
      patch: {
        scenario:
          "演奏者Aは MacBook Pro、演奏者Bは Windows のノートパソコンで、どちらも Ableton Live 12 を使う。2台のパソコンは、5ポートのスイッチングハブ「Netgear GS305」に LANケーブルでつなぎ、同じネットワークに入れる(MacBook Pro には LAN 端子がないので、USB-C の LAN アダプターを付けた状態とする)。音は、それぞれのパソコンにつないだオーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」の LINE OUTPUTS L/R から、ステージのミキサー「Yamaha MG10XU」へ送る。Aの2i2は MG10XU の CH5/6、Bの2i2は CH7/8(どちらもステレオのライン入力)に入れる。電源の配線は省略する。",
        equipment: [
          {
            id: "pcA",
            label: "演奏者AのMacBook Pro(Ableton Live 12)",
            icon: "MacBk",
            ports: [
              { id: "lan", label: "LAN (USB-C LANアダプター)", type: "ethernet", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          {
            id: "pcB",
            label: "演奏者BのWindowsノートパソコン(Ableton Live 12)",
            icon: "PC",
            ports: [
              { id: "lan", label: "LAN", type: "ethernet", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          {
            id: "hub",
            label: "Netgear GS305(5ポート スイッチングハブ)",
            icon: "GS305",
            ports: [
              { id: "p1", label: "PORT 1 (LAN)", type: "ethernet", dir: "in" },
              { id: "p2", label: "PORT 2 (LAN)", type: "ethernet", dir: "in" },
            ],
          },
          {
            id: "ifA",
            label: "Aの Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "usb", label: "USB-C", type: "usb", dir: "in" },
              { id: "outL", label: "LINE OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "LINE OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "ifB",
            label: "Bの Focusrite Scarlett 2i2(第4世代)",
            icon: "2i2",
            ports: [
              { id: "usb", label: "USB-C", type: "usb", dir: "in" },
              { id: "outL", label: "LINE OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "LINE OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG10XU(ミキサー)",
            icon: "MG10XU",
            ports: [
              { id: "ch5", label: "CH5/6 LINE IN L (フォーン)", type: "trs", dir: "in" },
              { id: "ch6", label: "CH5/6 LINE IN R (フォーン)", type: "trs", dir: "in" },
              { id: "ch7", label: "CH7/8 LINE IN L (フォーン)", type: "trs", dir: "in" },
              { id: "ch8", label: "CH7/8 LINE IN R (フォーン)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ethernet", "midi", "usb", "trs", "xlr"],
        correctConnections: [
          { from: "pcA.lan", to: "hub.p1", cable: "ethernet" },
          { from: "pcB.lan", to: "hub.p2", cable: "ethernet" },
          { from: "pcA.usb", to: "ifA.usb", cable: "usb" },
          { from: "pcB.usb", to: "ifB.usb", cable: "usb" },
          { from: "ifA.outL", to: "mixer.ch5", cable: "trs" },
          { from: "ifA.outR", to: "mixer.ch6", cable: "trs" },
          { from: "ifB.outL", to: "mixer.ch7", cable: "trs" },
          { from: "ifB.outR", to: "mixer.ch8", cable: "trs" },
        ],
        explain:
          "Ableton Link は、同じネットワークにつながった機器どうしで、テンポ(=曲の速さ)と拍の位置(フェーズ)を自動でそろえる仕組み。Ableton のマニュアルでは、パソコンが同期したい機器と同じネットワークにつながっていればよく、安定した Wi-Fi でも有線の LAN でもよいとされている。だから、2台のパソコンの間に MIDI ケーブルを渡す必要はなく、LAN ケーブルをスイッチングハブ(=LAN ケーブルを何本もつないで、1つのネットワークにまとめる箱)に挿すだけでよい。パレットの MIDI ケーブルはわざと置いた『はずれ』。MIDI クロックでの同期は、片方が親(マスター)、もう片方が子(スレーブ)という上下関係になるが、Link には親がいない。どちらかがテンポを変えると、全員のテンポが一緒に変わる。あとから参加した人も、今の拍の位置に合わせて入ってくる。設定は、両方の Live で、画面上部の『Link』ボタンをオンにするだけ。つながると、ボタンの横に、つながっている相手の数が表示される。再生と停止まで合わせたいときは、Live の設定にある『Start Stop Sync』もオンにする(オフのままだと、テンポと拍は合っても、再生ボタンはそれぞれで押すことになる)。ライブでは、会場の Wi-Fi は、お客さんのスマートフォンなどで混み合って不安定になりやすい。自分たちで持ち込んだスイッチングハブと LAN ケーブルでつなぐ方が確実なので、ここでは有線にした。なお、Ableton のヘルプでは、Link は VPN(=インターネット越しに別の場所とつなぐための仕組み)の上では動かないとされている。また、Link がそろえるのはテンポと拍だけで、音そのものは送らない。音は、これまでどおり、それぞれのオーディオインターフェースからミキサーへケーブルで送る。2i2 のライン出力は TRS(バランス)なので、ミキサーのステレオ・ライン入力へ、左右を取り違えないように挿そう。Link は Live のほかにも、対応するアプリや機材が多くあるので、iPad のアプリや対応するハードウェアを同じネットワークに入れて、一緒にテンポをそろえることもできる。",
      },
    },
    {
      id: "external_phantom_ac33_busking",
      order: 219,
      title: "ファンタム電源を出せないアンプに、外付けのファンタム電源でコンデンサーマイクをつなぐ(ART Phantom II Pro + Roland AC-33 + Audio-Technica AT2020)",
      category: "配線問題",
      hook: "電池で動くアコースティック用アンプで、公園の路上ライブをする。相方のバイオリンにはピックアップがないので、コンデンサーマイクで拾いたい。でもこのアンプはファンタム電源を出せない。電池で動く外付けのファンタム電源を間に挟んで配線しよう。",
      patch: {
        scenario:
          "ギターの人は、ピックアップ付きのエレアコ「Yamaha APX600」を弾く。バイオリンの人の楽器にはピックアップがないので、コンデンサーマイク「Audio-Technica AT2020」をスタンドに立てて音を拾う。アンプは、電池でも動くアコースティック楽器用アンプ「Roland AC-33」。AC-33 には GUITAR チャンネル(フォーン入力)と MIC/LINE チャンネル(XLR 入力)があるが、ファンタム電源は出せない。そこで、電池で動く2チャンネルの外付けファンタム電源「ART Phantom II Pro」を、マイクとアンプの間に入れる。Phantom II Pro の入力は XLR のメス、出力は XLR のオスで、今回はチャンネル1だけを使う。電源の配線は省略する(AC-33 も Phantom II Pro も電池で動かす)。",
        equipment: [
          { id: "mic", label: "Audio-Technica AT2020(コンデンサーマイク)", icon: "AT2020", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "phantom",
            label: "ART Phantom II Pro(外付けファンタム電源・9V電池駆動)",
            icon: "PhII",
            ports: [
              { id: "in1", label: "CH1 INPUT (XLRメス・マイク側)", type: "xlr", dir: "in" },
              { id: "out1", label: "CH1 OUTPUT (XLRオス・アンプ側)", type: "xlr", dir: "out" },
            ],
          },
          { id: "guitar", label: "Yamaha APX600(エレアコ)", icon: "APX", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "amp",
            label: "Roland AC-33(アコースティック楽器用アンプ・ファンタム電源なし)",
            icon: "AC-33",
            ports: [
              { id: "gtIn", label: "GUITAR INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "micIn", label: "MIC/LINE INPUT (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["xlr", "ts", "trs", "rca", "usb"],
        correctConnections: [
          { from: "mic.out", to: "phantom.in1", cable: "xlr" },
          { from: "phantom.out1", to: "amp.micIn", cable: "xlr" },
          { from: "guitar.out", to: "amp.gtIn", cable: "ts" },
        ],
        explain:
          "コンデンサーマイクは、マイクの中の回路を動かすための電気が要る。ふつうはミキサーやオーディオインターフェースが、マイクケーブルを通して 48V の電気を送る。これがファンタム電源。ところが、ギターアンプやアコースティック用アンプのマイク入力には、ファンタム電源を出せないものがある。Roland のサポート情報では、AC-33 はダイナミックマイク向けで、ファンタム電源が必要なコンデンサーマイクはつなげないとされている(電池で動くタイプのコンデンサーマイクは例外)。何も知らずに AT2020 を直接挿すと、音がまったく出ないか、出てもとても小さい。そこで使うのが、外付けのファンタム電源。ART Phantom II Pro は、2チャンネル分の 48V のファンタム電源を作る小さな箱で、9V の電池か AC アダプターで動くとされる。メーカーの資料では、アルカリ電池で 10 時間以上もつとされているので、電源のない屋外でも使える。つなぎ方は『マイク → Phantom II Pro の INPUT → Phantom II Pro の OUTPUT → アンプの MIC 入力』の順。INPUT 側は、マイクケーブルのオス(マイクから出てくる側)を受けるメス、OUTPUT 側は、アンプへ向かうケーブルのメスを受けるオス。向きを逆にすると、そもそもケーブルが挿さらない。Phantom II Pro は電気を足すだけで、音を大きくする機能(マイクプリアンプ)はないので、音量はアンプの MIC/LINE チャンネルのつまみで調整する。ファンタム電源は、つなぎ終わってから、アンプの音量を下げた状態でオンにしよう。オンにするときの『ボン』という音で、スピーカーをいためないため。ギターはピックアップが付いているので、フォーンのケーブルで GUITAR チャンネルへ直接入れればよい。路上では、コンデンサーマイクはまわりの音まで拾いやすく、アンプの音を拾ってハウリング(=『キーン』『ボーッ』と鳴り続ける現象)も起きやすい。マイクはバイオリンに近づけ、アンプはマイクの後ろ側(音を拾いにくい向き)に置こう。また、外付けのファンタム電源は、つないだ機材に 48V を送る。ダイナミックマイク(SM58 など、バランスでつないだもの)なら壊れることはないとされるが、古いリボンマイクなど、ファンタム電源で傷むおそれがあるマイクを同じチャンネルにつなぐのは避けよう。",
      },
    },
    {
      id: "passive_ns10m_power_amp_studio",
      order: 220,
      title: "パッシブのスタジオモニターNS-10Mを、パワーアンプで鳴らす(Yamaha NS-10M Studio + Bryston 4B³ + Apollo Twin X)",
      category: "配線問題",
      hook: "中古で、昔から多くのスタジオに置かれてきた Yamaha NS-10M Studio を手に入れた。でも、背面には電源ケーブルの差し込み口も、XLR の入力もない。アンプを内蔵していないパッシブ・スピーカーなので、パワーアンプを間に入れて、スピーカーケーブルで配線しよう。",
      patch: {
        scenario:
          "オーディオインターフェース「Universal Audio Apollo Twin X」の MONITOR OUT L/R(TRS・バランス)から、ステレオのパワーアンプ「Bryston 4B³」の左右の入力へ送る。4B³ のバランス入力は XLR と TRS のどちらも挿せる端子なので、今回は TRS のケーブルを使う。4B³ の左右のスピーカー出力(+/−の端子)から、スピーカーケーブルで NS-10M Studio の左右それぞれのスピーカー端子へつなぐ。Apollo Twin X と Mac は Thunderbolt でつながっているものとし、その配線と電源の配線は省略する。",
        equipment: [
          {
            id: "apollo",
            label: "Universal Audio Apollo Twin X",
            icon: "Twin X",
            ports: [
              { id: "monL", label: "MONITOR OUT L (TRS)", type: "trs", dir: "out" },
              { id: "monR", label: "MONITOR OUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "amp",
            label: "Bryston 4B³(ステレオ・パワーアンプ)",
            icon: "4B3",
            ports: [
              { id: "inL", label: "LEFT BALANCED IN (XLR/TRS)", type: "trs", dir: "in" },
              { id: "inR", label: "RIGHT BALANCED IN (XLR/TRS)", type: "trs", dir: "in" },
              { id: "spkL", label: "LEFT SPEAKER OUT (+/−)", type: "speaker", dir: "out" },
              { id: "spkR", label: "RIGHT SPEAKER OUT (+/−)", type: "speaker", dir: "out" },
            ],
          },
          { id: "nsL", label: "Yamaha NS-10M Studio(L・パッシブ)", icon: "NS10M", ports: [{ id: "in", label: "スピーカー端子 (+/−)", type: "speaker", dir: "in" }] },
          { id: "nsR", label: "Yamaha NS-10M Studio(R・パッシブ)", icon: "NS10M", ports: [{ id: "in", label: "スピーカー端子 (+/−)", type: "speaker", dir: "in" }] },
        ],
        cablePalette: ["trs", "ts", "speaker", "xlr", "rca"],
        correctConnections: [
          { from: "apollo.monL", to: "amp.inL", cable: "trs" },
          { from: "apollo.monR", to: "amp.inR", cable: "trs" },
          { from: "amp.spkL", to: "nsL.in", cable: "speaker" },
          { from: "amp.spkR", to: "nsR.in", cable: "speaker" },
        ],
        explain:
          "モニタースピーカーには、アンプを内蔵して電源ケーブルをつなぐ『パワード(アクティブ)』と、アンプを内蔵しない『パッシブ』がある。Yamaha HS5 や Genelec 8040 はパワードなので、オーディオインターフェースから直接ライン信号を送れば鳴る。NS-10M Studio はパッシブで、インターフェースの小さなライン信号では鳴らせない。間にパワーアンプを入れて、スピーカーを動かすだけの大きな電力に増やしてから送る。NS-10M Studio のインピーダンス(=スピーカーの電気の通しにくさ)は 8Ω、許容入力は通常 60W・最大 120W とされる。いっぽう、Bryston 4B³ は 8Ω で 1チャンネルあたり 300W を出せるとされる、余裕の大きなアンプ。アンプに余裕があると、音が大きくなった瞬間でも歪みにくいが、その気になればスピーカーを壊せる力も持っている、ということ。Bryston のマニュアルでは、入力の感度(ゲイン)を 23dB と 29dB から切り替えられるとされているので、ニアフィールド(=手が届くくらいの距離で聴く)で使うなら、低い方の 23dB にしておくと、Apollo 側のつまみで細かく音量を調整しやすい。配線は2段階。前半は、Apollo の MONITOR OUT からアンプの入力まで。ここはまだライン信号なので、TRS(バランス)のケーブルで、雑音に強く送る。後半は、アンプのスピーカー出力から NS-10M Studio まで。ここは大きな電流が流れるので、楽器用のシールドケーブル(TS)ではなく、太い2本の線でできたスピーカーケーブルを使う。シールドケーブルは細い芯線で、大きな電流を流す作りになっておらず、熱を持ったり音がやせたりするので代わりにならない。スピーカーケーブルは、アンプの + とスピーカーの +、アンプの − とスピーカーの − を必ずそろえる。片方のスピーカーだけ + と − を逆につなぐと、左右のスピーカーの動きが逆向きになり、真ん中にあるはずのボーカルやキックの音がぼやけ、低音が薄くなる。多くのスピーカーケーブルは、片方の線に色や印が付いているので、それを + 側と決めてそろえよう。電源を入れる順番も大切で、Apollo などの機材を先に入れ、パワーアンプを最後に入れる。切るときは逆に、パワーアンプを最初に切る。こうすると、機材の電源が入るときの『ボン』という音がスピーカーに届かない。なお、アンプのスピーカー出力を、インターフェースや他の機材の入力に絶対につながないこと。大きな電力が流れ込み、機材を壊すおそれがある。",
      },
    },
    {
      id: "radial_sgi_long_guitar_run",
      order: 221,
      title: "コントロールルームで弾くギターの音を、離れたブースのアンプまで劣化させずに送る(Radial SGI + Fender '65 Deluxe Reverb + Shure SM57)",
      category: "配線問題",
      hook: "ギターアンプは大きな音が出るので、ガラスの向こうのブースに置いて、マイクで録りたい。でもギタリスト本人は、エンジニアの横のコントロールルームで、スピーカーの音を聴きながら弾きたい。ブースまではおよそ15メートル。ギター用の長いシールドケーブルの代わりに、送信機と受信機をマイクケーブルでつなぐ Radial SGI で配線しよう。",
      patch: {
        scenario:
          "コントロールルームで、ギタリストが「Fender American Professional II Stratocaster」を弾く。ギターは、短いシールドケーブルで送信機「Radial SGI-TX」の INPUT へ。SGI-TX の XLR 出力から、15メートルのマイクケーブルでブースに置いた受信機「Radial SGI-RX」の XLR 入力へ送る。SGI-RX の OUTPUT(フォーン)から、短いシールドケーブルでギターアンプ「Fender '65 Deluxe Reverb」の INPUT 1 へ。アンプのスピーカーの前に「Shure SM57」を立て、その音をマイクケーブルでオーディオインターフェース「Universal Audio Apollo x8」の MIC IN 1 へ戻す。SGI-TX の電源(付属の 15V の AC アダプター)と、その他の電源の配線は省略する。",
        equipment: [
          { id: "guitar", label: "Fender American Professional II Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "tx",
            label: "Radial SGI-TX(送信機・コントロールルーム側)",
            icon: "SGI-TX",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT (XLR・バランス)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "rx",
            label: "Radial SGI-RX(受信機・ブース側)",
            icon: "SGI-RX",
            ports: [
              { id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
            ],
          },
          { id: "amp", label: "Fender '65 Deluxe Reverb(ギターアンプ)", icon: "DlxRvb", ports: [{ id: "in", label: "VIBRATO CH INPUT 1 (フォーン)", type: "ts", dir: "in" }] },
          { id: "mic", label: "Shure SM57(アンプ用マイク)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "apollo", label: "Universal Audio Apollo x8", icon: "x8", ports: [{ id: "mic1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["ts", "xlr", "trs", "speaker", "usb"],
        correctConnections: [
          { from: "guitar.out", to: "tx.in", cable: "ts" },
          { from: "tx.out", to: "rx.in", cable: "xlr" },
          { from: "rx.out", to: "amp.in", cable: "ts" },
          { from: "mic.out", to: "apollo.mic1", cable: "xlr" },
        ],
        explain:
          "エレキギターのピックアップは、とても高いインピーダンス(=信号の出口の『抵抗』のようなもの)で、弱い信号を出す。この信号を、ふつうのシールドケーブルで長く引き回すと、ケーブルが長くなるほど高い音が削られて、こもった音になる。さらに、アンバランス(=芯線1本と、まわりの網線でできた)のケーブルは雑音を拾いやすい。15メートルのシールドケーブルを床に這わせると、『ジー』という雑音も増える。Radial SGI は、この問題を解決するための2つ1組の箱。送信機の SGI-TX が、ギターの弱い信号を受け取って、長い距離に強いバランスの信号に変え、ふつうのマイクケーブル(XLR)で送り出す。メーカーや販売店の資料では、最大で約 100 メートル(300 フィート)まで送れるとされる。受信機の SGI-RX が、それを再びギターアンプ向けの信号に戻して、アンプに渡す。メーカーの資料では、電気を使うのは送信機の TX だけで、受信機の RX は電源の要らないパッシブの回路とされる。TX には付属の 15V の AC アダプターをつなぐ(新しい版では、エフェクターボード用の 9〜15V の電源でも動くとされる)。TX には『DRAG』というつまみもある。ギターをアンプに直接つないだときの、少しまろやかな音の感じを再現するため、ピックアップに負荷をかける回路で、つまみを回して、直接つないだときに近い音に合わせる。また、SGI にはグラウンドリフト(=アース線の経路を切り離す)スイッチがあり、コントロールルームとブースの電源の違いで『ブーン』というハムノイズが出たときに使う。配線の順番は『ギター → TX → マイクケーブル → RX → アンプ』。TX の出力はマイクケーブルと同じ XLR なので、スタジオの壁の差し込み口(タイライン)を通して送ることもできる。ここで1つ注意。RX の出力や SGI の XLR を、オーディオインターフェースやミキサーのマイク入力と取り違えないこと。SGI はアンプへギターの信号を届けるための道具で、録音のための DI ではない。録音には、アンプの前に立てた SM57 の音を、別のマイクケーブルでインターフェースに戻して使う。ワウやファズなど、ギターに近いところでつなぎたいエフェクターがあれば、ギターと TX の間(コントロールルーム側)に入れると、ギタリストが自分の足元で操作できる。",
      },
    },
    {
      id: "self_powered_usb_hub_midi_controllers",
      order: 222,
      title: "MIDIコントローラー3台が、ときどき認識されなくなる。ACアダプター付きのUSBハブで電気を足す(Anker A7505 + Launchpad X + nanoKONTROL2 + MiniLab 3)",
      category: "配線問題",
      hook: "MacBook Air に USB 端子が足りないので、安い USB ハブにMIDIコントローラーを3台つないだら、パッドが暗くなったり、急に認識されなくなったりする。原因は電気の不足。ACアダプターから電気をもらうセルフパワーのハブに替えて、オーディオインターフェースはパソコンに直接つなぐ配線にしよう。",
      patch: {
        scenario:
          "MacBook Air(USB-C 端子が2つ)で Ableton Live を使う。つなぎたいのは、パッドのコントローラー「Novation Launchpad X」、フェーダーとつまみのコントローラー「Korg nanoKONTROL2」、25鍵のキーボード「Arturia MiniLab 3」の3台(どれも USB の電気だけで動くバスパワー)と、オーディオインターフェース「Focusrite Scarlett 2i2(第4世代)」。3台のコントローラーは、ACアダプター付きの7ポート USB ハブ「Anker A7505」にまとめ、ハブの親機側のケーブルを Mac の USB-C 端子1へ(USB-C 変換アダプター経由)。Scarlett 2i2 は、ハブを通さず Mac の USB-C 端子2へ直接つなぐ。ハブの AC アダプターは電源タップへ挿す。",
        equipment: [
          {
            id: "mac",
            label: "MacBook Air",
            icon: "MacBk",
            ports: [
              { id: "usbc1", label: "USB-C 1", type: "usb", dir: "in" },
              { id: "usbc2", label: "USB-C 2", type: "usb", dir: "in" },
            ],
          },
          {
            id: "hub",
            label: "Anker A7505(7ポート USB ハブ・12V ACアダプター付き)",
            icon: "Hub",
            ports: [
              { id: "up", label: "親機側 USB (パソコンへ)", type: "usb", dir: "out" },
              { id: "p1", label: "USB PORT 1", type: "usb", dir: "in" },
              { id: "p2", label: "USB PORT 2", type: "usb", dir: "in" },
              { id: "p3", label: "USB PORT 3", type: "usb", dir: "in" },
              { id: "dc", label: "DC IN (12V)", type: "power", dir: "in" },
            ],
          },
          { id: "tap", label: "電源タップ(ACアダプターを挿す)", icon: "Tap", ports: [{ id: "out", label: "AC OUT (ACアダプター)", type: "power", dir: "out" }] },
          { id: "lp", label: "Novation Launchpad X", icon: "LPX", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          { id: "nano", label: "Korg nanoKONTROL2", icon: "nanoK2", ports: [{ id: "usb", label: "USB (Mini-B)", type: "usb", dir: "out" }] },
          { id: "mini", label: "Arturia MiniLab 3", icon: "MiniLab3", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          { id: "iface", label: "Focusrite Scarlett 2i2(第4世代)", icon: "2i2", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
        ],
        cablePalette: ["usb", "midi", "power", "trs", "ethernet"],
        correctConnections: [
          { from: "lp.usb", to: "hub.p1", cable: "usb" },
          { from: "nano.usb", to: "hub.p2", cable: "usb" },
          { from: "mini.usb", to: "hub.p3", cable: "usb" },
          { from: "hub.up", to: "mac.usbc1", cable: "usb" },
          { from: "tap.out", to: "hub.dc", cable: "power" },
          { from: "iface.usb", to: "mac.usbc2", cable: "usb" },
        ],
        explain:
          "多くの MIDI コントローラーは、USB ケーブル1本で、データのやりとりと電気の両方をまかなう『バスパワー』で動く。USB の決まりでは、1つの端子から取り出せる電気の量に上限があり(USB 2.0 の端子で 500mA、USB 3.0 で 900mA が基本とされる)、電源を持たない『バスパワーのハブ』は、パソコンの端子1つ分の電気を、つないだ全部の機材で分け合うことになる。光るパッドがたくさんある Launchpad のようなコントローラーは、電気を多めに使う機材の代表で、Novation のマニュアルにも、明るさを低くしないと電源が入らない機器がある、という注意が書かれている。電気が足りないと、パッドが暗くなる、ときどき認識が切れる、パソコンを起動し直さないと戻らない、といった症状が出る。ライブ中にこれが起きると致命的。そこで、AC アダプターから電気をもらう『セルフパワー』のハブを使う。Anker A7505 は、12V・3A の AC アダプターが付属する7ポートのハブで、つないだ機材には、パソコンではなくアダプターから電気が届く。Native Instruments や Nektar などのメーカーも、USB ハブを使うなら電源付きのものを、と案内している。もう1つの大切なポイントは、オーディオインターフェースはハブを通さず、パソコンに直接つなぐこと。オーディオは、データが一瞬でも遅れると『プチッ』という音切れになる。ハブの中で他の機材とデータの道を分け合うより、専用の端子を1つ使う方が安定する。MIDI コントローラーのデータはとても小さいので、ハブにまとめても困ることは少ない。パレットの MIDI ケーブル(5ピン)は使わない。この3台は、USB ケーブルの中で MIDI のデータを送る『USB-MIDI』の機材なので、5ピンの MIDI ケーブルは要らない。うまく動かないときは、1台ずつパソコンに直接つないで、機材の故障なのかハブの問題なのかを切り分けよう。Mac の『システム情報』の USB の項目でも、どの機材が認識されているかを確認できる。",
      },
    },
    {
      id: "boss_dd8_fs7_tap_tempo",
      order: 223,
      title: "ディレイの繰り返しの間隔を、曲のテンポに合わせて足で叩いて決める(Boss DD-8 + FS-7 + TRSケーブル)",
      category: "配線問題",
      hook: "ライブで曲ごとにテンポが違うので、ディレイの『やまびこ』の間隔を、そのつどつまみで合わせるのが大変。Boss DD-8 は本体のスイッチではテンポを入力できないが、外付けのフットスイッチをつなげば、足で拍を叩いて間隔を決められる(タップテンポ)。2つのスイッチを持つ FS-7 を、TRS ケーブル1本でつなぐ配線をしよう。",
      patch: {
        scenario:
          "ギター「Gibson Les Paul Standard '60s」から、ディレイ「Boss DD-8」の INPUT A/MONO へ。DD-8 の OUTPUT A/MONO から、ギターアンプ「Fender Blues Junior IV」の INPUT へ(今回はアンプが1台なので、モノラルで使う)。2つのスイッチ(A と B)を持つフットスイッチ「Boss FS-7」を、両端がステレオ(TRS)のフォーンのケーブルで、DD-8 の TEMPO/EXP 端子へつなぐ。電源の配線は省略する。",
        equipment: [
          { id: "guitar", label: "Gibson Les Paul Standard '60s", icon: "LP", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "dd8",
            label: "Boss DD-8(デジタル・ディレイ)",
            icon: "DD-8",
            ports: [
              { id: "inA", label: "INPUT A/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "tempo", label: "TEMPO/EXP (ステレオ・フォーン)", type: "trs", dir: "in" },
            ],
          },
          { id: "fs7", label: "Boss FS-7(2スイッチのフットスイッチ)", icon: "FS-7", ports: [{ id: "out", label: "OUTPUT (ステレオ・フォーン)", type: "trs", dir: "out" }] },
          { id: "amp", label: "Fender Blues Junior IV(ギターアンプ)", icon: "BluesJr", ports: [{ id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "trs", "xlr", "midi", "speaker"],
        correctConnections: [
          { from: "guitar.out", to: "dd8.inA", cable: "ts" },
          { from: "dd8.outA", to: "amp.in", cable: "ts" },
          { from: "fs7.out", to: "dd8.tempo", cable: "trs" },
        ],
        explain:
          "ディレイは、弾いた音を少し遅らせて繰り返し、やまびこのような効果を作るエフェクター。繰り返しの間隔(ディレイ・タイム)を曲のテンポに合わせると、音がリズムに溶け込んで気持ちよく響く。例えばテンポ120の曲なら、4分音符1つ分は 60 ÷ 120 = 0.5 秒(500ms)。曲が変わるたびにこれをつまみで合わせるのは大変なので、拍に合わせて足でスイッチを何回か叩き、その間隔をディレイ・タイムにする『タップテンポ』を使う。Boss のマニュアルでは、DD-8 は本体のペダルスイッチではテンポを入力できず、TEMPO/EXP 端子に外付けのフットスイッチ(FS-5U、FS-6、FS-7)をつないで入力するとされている。FS-7 のように2つのスイッチを持つものは、1本のケーブルで2つのスイッチの信号を送るため、先端(チップ)とその根元の輪(リング)が別々の線になったステレオ(TRS)のケーブルを使う。ふつうのモノラル(TS)のギター用ケーブルでは、片方のスイッチの信号しか届かない。マニュアルでは、FS-6 や FS-7 を使う場合、テンポの入力は B のスイッチで行うとされ、もう片方のスイッチは、ルーパー(=弾いたフレーズを録音して繰り返す機能)の操作などに使える。また、FS-7 側のモードや極性(=踏んだときに電気がつながるか切れるか)のスイッチを、マニュアルどおりに合わせる必要がある。合っていないと、踏んでいないのに踏んだと判断されたり、反応しなかったりする。なお、日本語版のマニュアルでは、抵抗入りのケーブル(音量を下げるためのもの)は使わないよう注意されている。ギターから DD-8 へ、DD-8 からアンプへは、ふつうのギター用ケーブルでつなぐ。DD-8 はステレオの入出力を持つが、アンプが1台なら『A/MONO』の端子だけを使えばよい。タップテンポは、曲の頭の1小節で、4分音符に合わせて2〜4回踏むのが基本。踏む回数が少なすぎると間隔が安定しないので、バンドのドラマーのカウントに合わせて踏む練習をしておこう。",
      },
    },
    {
      id: "voco_loco_vocal_guitar_pedals",
      order: 224,
      title: "歌に、ギター用のペダルで歪みとディレイをかける(Radial Voco-Loco + Boss DS-1 + DD-8)",
      category: "配線問題",
      hook: "サビだけ、歌をラジオのように歪ませて、やまびこも付けたい。手元にはギター用のペダルがある。でも、マイクのケーブルはペダルの端子に挿さらないし、変換プラグで無理につないでも、音が小さすぎたり雑音が増えたりする。マイクとペダルの間を取り持つ専用機『Radial Voco-Loco』を使って、足元で歌のエフェクトを切り替える配線をしよう。",
      patch: {
        scenario:
          "ボーカルマイク「Shure Beta 58A」を、「Radial Voco-Loco」の MIC INPUT へ XLR でつなぐ。Voco-Loco の SEND から、歪みのペダル「Boss DS-1」、ディレイ(=やまびこのように音を繰り返すエフェクター)「Boss DD-8」の順に通し、DD-8 の OUTPUT A/MONO から Voco-Loco の RECEIVE へ戻す。Voco-Loco の LINE OUTPUT から、会場のミキサー「Yamaha MG10XU」のチャンネル1の MIC 入力へ XLR で送る。電源の配線は省略する。",
        equipment: [
          { id: "mic", label: "Shure Beta 58A(ボーカルマイク)", icon: "β58A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "voco",
            label: "Radial Voco-Loco(マイク用エフェクト・スイッチャー)",
            icon: "Voco",
            ports: [
              { id: "mic", label: "MIC INPUT (XLR)", type: "xlr", dir: "in" },
              { id: "send", label: "SEND (フォーン)", type: "ts", dir: "out" },
              { id: "recv", label: "RECEIVE (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "LINE OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "ds1",
            label: "Boss DS-1(ディストーション)",
            icon: "DS-1",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "dd8",
            label: "Boss DD-8(デジタル・ディレイ)",
            icon: "DD-8",
            ports: [
              { id: "inA", label: "INPUT A/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "outA", label: "OUTPUT A/MONO (フォーン)", type: "ts", dir: "out" },
            ],
          },
          { id: "mixer", label: "Yamaha MG10XU(会場のミキサー)", icon: "MG10XU", ports: [{ id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "trs", "midi", "speaker"],
        correctConnections: [
          { from: "mic.out", to: "voco.mic", cable: "xlr" },
          { from: "voco.send", to: "ds1.in", cable: "ts" },
          { from: "ds1.out", to: "dd8.inA", cable: "ts" },
          { from: "dd8.outA", to: "voco.recv", cable: "ts" },
          { from: "voco.out", to: "mixer.ch1", cable: "xlr" },
        ],
        explain:
          "マイクの信号はとても小さく、ギター用のペダルが想定している信号とは大きさが違う。端子の形も、マイクは XLR、ペダルはフォーンで合わない。Voco-Loco は、内蔵のマイクプリアンプ(=マイクの小さな音を大きくする回路)で声を持ち上げ、ペダルに合う信号にして SEND から送り出す。ペダルを通った音は RECEIVE に戻り、元の声と混ぜて LINE OUTPUT からミキサーへ送られる。SEND は『行き』、RECEIVE は『帰り』で、逆につなぐと音が出ない。SEND と RECEIVE は、ふつうのギター用ケーブル(TS)でつなぐアンバランスの端子なので、長く引き回さず、ペダルは Voco-Loco のすぐ近くに置こう。音量は、まずマイクの入力、次に SEND、最後に RECEIVE の順に合わせる。SEND が大きすぎると、ペダルの入り口で意図しない歪みになる。MIX のつまみで元の声を残しておくと、強く歪ませても歌詞が聞き取りやすい。足元のスイッチを踏むと、サビだけエフェクトをかけ、曲の間のMCでは素の声に戻せる。歪みは小さな音まで持ち上げるので、足元の返しスピーカーの音を拾ってハウリング(=『キーン』と鳴り続ける現象)を起こしやすい。リハーサルで、エフェクトを入れた状態の音量を必ず確かめ、曲間は切っておくのが安全。Beta 58A はダイナミックマイクなので、48V の電源スイッチは切ったままでよい。コンデンサーマイクを使うときだけ入れる。なお、付属の電源は 15V なので、ふつうの 9V のペダル用電源とつなぎ間違えないこと。ペダル用の電源を使う場合は、必要な電流がマニュアルに書かれているので確認しよう。",
      },
    },
    {
      id: "podtrak_p4_phone_guest",
      order: 225,
      title: "スマートフォンの通話で、遠くのゲストをポッドキャストに呼ぶ(Zoom PodTrak P4 + Shure SM58 ×2 + Sony Xperia 1 VI)",
      category: "配線問題",
      hook: "2人で話すポッドキャストに、遠くに住むミュージシャンを電話で呼びたい。スマホのスピーカーの音をマイクで拾うと、声はこもるし、相手には自分の声が遅れて返ってしまう。Zoom PodTrak P4 には、スマホをつなぐ専用の端子がある。4極のミニプラグのケーブル1本で、相手の声を受け取り、こちらの声を相手に返す配線をしよう。",
      patch: {
        scenario:
          "司会用と相方用のマイク「Shure SM58」2本を、「Zoom PodTrak P4」の INPUT 1 と 2 へ XLR でつなぐ。ゲストと通話するスマートフォン「Sony Xperia 1 VI」のイヤホン端子と、P4 のスマートフォン接続端子を、4極(TRRS)のミニケーブルでつなぐ。司会と相方のヘッドホンは、P4 の PHONES 1 と 2 へ、それぞれつなぐ。P4 は電池で動かし、録音は本体の SD カードに行う。",
        equipment: [
          { id: "mic1", label: "Shure SM58(司会)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mic2", label: "Shure SM58(相方)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "phone", label: "Sony Xperia 1 VI(ゲストと通話中)", icon: "Phone", ports: [{ id: "jack", label: "3.5mmイヤホン端子(4極TRRS)", type: "trrs", dir: "out" }] },
          {
            id: "p4",
            label: "Zoom PodTrak P4(ポッドキャスト用レコーダー)",
            icon: "P4",
            ports: [
              { id: "in1", label: "INPUT 1 (XLR)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (XLR)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (XLR)", type: "xlr", dir: "in" },
              { id: "tel", label: "スマートフォン接続端子 (4極ミニ)", type: "trrs", dir: "in" },
              { id: "hp1", label: "PHONES 1 (ステレオミニ)", type: "trs", dir: "out" },
              { id: "hp2", label: "PHONES 2 (ステレオミニ)", type: "trs", dir: "out" },
            ],
          },
          { id: "head1", label: "ヘッドホン(司会)", icon: "HP", ports: [{ id: "in", label: "ステレオミニ", type: "trs", dir: "in" }] },
          { id: "head2", label: "ヘッドホン(相方)", icon: "HP", ports: [{ id: "in", label: "ステレオミニ", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trrs", "trs", "ts", "usb"],
        correctConnections: [
          { from: "mic1.out", to: "p4.in1", cable: "xlr" },
          { from: "mic2.out", to: "p4.in2", cable: "xlr" },
          { from: "phone.jack", to: "p4.tel", cable: "trrs" },
          { from: "p4.hp1", to: "head1.in", cable: "trs" },
          { from: "p4.hp2", to: "head2.in", cable: "trs" },
        ],
        explain:
          "通話のゲストを番組に入れるときの難しさは、音を『もらう』だけでなく『返す』必要があること。しかも、ゲスト自身の声まで返すと、相手は自分の声が遅れて聞こえて、とても話しにくくなる。そこで、ゲスト本人の声だけを抜いたミックスを返す。これを『ミックスマイナス』と呼ぶ。PodTrak P4 のスマートフォン接続端子は、この処理を自動でしてくれる。マニュアルによると、スマホから来た音はチャンネル3に入り、チャンネル3を除いた音がモノラルでスマホへ返される。1本のケーブルで行きと帰りの両方を送るので、プラグが4つの部分に分かれた4極(TRRS)のミニケーブルを使う。ふつうの3極(TRS)のケーブルでは、こちらの声を送るマイク用の線がなく、相手にこちらの声が届かない。チャンネル3は、XLR のマイクとスマホのどちらかを選んで使うので、スマホをつないだら、本体のスイッチをスマホ側に切り替えること。このとき INPUT 3 のマイクは使えない。スマホは機内モードにはできないので、通知音を切り、充電を十分にしておこう。イヤホン端子のないスマホでは、マイクにも対応した変換アダプターが必要になる。音楽用の安い変換アダプターには、マイクの信号を通さないものもあるので注意。ヘッドホンを全員が着けるのは、ゲストの声をスピーカーで鳴らすと、それをマイクが拾ってしまうため。P4 はヘッドホンの端子が4つあり、それぞれ音量を変えられる。SM58 はダイナミックマイクなので、ファンタム電源(=ケーブルを通してマイクに送る48Vの電気)は要らない。通話の音質は回線に左右されるので、大事な回は、ゲストにも手元で声を録音してもらい、あとで差し替えると音がよくなる。収録の前に、録音してよいかをゲストに確認することも忘れずに。",
      },
    },
    {
      id: "sq1_ms20mini_volca_beats",
      order: 226,
      title: "小さなシーケンサー1台で、アナログシンセとドラムマシンを同時に走らせる(Korg SQ-1 + MS-20 mini + volca beats)",
      category: "配線問題",
      hook: "パソコンを使わず、つまみを回しながらフレーズを作りたい。Korg SQ-1 は、16個のつまみで音の並びを作る小さなステップシーケンサー(=音を順番に自動で鳴らす機械)。音程の電圧、音を出す合図、テンポの合図の3種類を別々の線で送って、MS-20 mini にベースを、volca beats にリズムを演奏させよう。",
      patch: {
        scenario:
          "シーケンサー「Korg SQ-1」の CV-A OUT(音程の電圧)を「Korg MS-20 mini」の VCO 1+2 CV IN へ、GATE-A OUT(音を出す合図)を TRIG IN へ、それぞれミニプラグのパッチケーブルでつなぐ。SQ-1 の SYNC OUT(テンポの合図)は「Korg volca beats」の SYNC IN へつなぐ。音は、MS-20 mini の SIGNAL OUT をオーディオインターフェース「Focusrite Scarlett 4i4」の LINE INPUT 3 へ、volca beats の PHONES を LINE INPUT 4 へ、どちらもモノラルで送る(片側ミニプラグ、片側フォーンのケーブルを使う)。",
        equipment: [
          {
            id: "sq1",
            label: "Korg SQ-1(ステップシーケンサー)",
            icon: "SQ-1",
            ports: [
              { id: "cvA", label: "CV-A OUT (ミニ)", type: "cv", dir: "out" },
              { id: "gateA", label: "GATE-A OUT (ミニ)", type: "cv", dir: "out" },
              { id: "sync", label: "SYNC OUT (ミニ)", type: "cv", dir: "out" },
              { id: "lb", label: "littleBits OUT (ミニ)", type: "cv", dir: "out" },
            ],
          },
          {
            id: "ms20",
            label: "Korg MS-20 mini(アナログシンセ)",
            icon: "MS-20",
            ports: [
              { id: "cv", label: "VCO 1+2 CV IN (ミニ)", type: "cv", dir: "in" },
              { id: "trig", label: "TRIG IN (ミニ)", type: "cv", dir: "in" },
              { id: "out", label: "SIGNAL OUT (モノラルミニ)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "volca",
            label: "Korg volca beats(ドラムマシン)",
            icon: "volca",
            ports: [
              { id: "syncIn", label: "SYNC IN (ミニ)", type: "cv", dir: "in" },
              { id: "phones", label: "PHONES (ミニ・ライン出力兼用)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "iface",
            label: "Focusrite Scarlett 4i4(オーディオインターフェース)",
            icon: "4i4",
            ports: [
              { id: "line3", label: "LINE INPUT 3 (フォーン)", type: "ts", dir: "in" },
              { id: "line4", label: "LINE INPUT 4 (フォーン)", type: "ts", dir: "in" },
            ],
          },
        ],
        cablePalette: ["cv", "ts", "midi", "usb", "xlr"],
        correctConnections: [
          { from: "sq1.cvA", to: "ms20.cv", cable: "cv" },
          { from: "sq1.gateA", to: "ms20.trig", cable: "cv" },
          { from: "sq1.sync", to: "volca.syncIn", cable: "cv" },
          { from: "ms20.out", to: "iface.line3", cable: "ts" },
          { from: "volca.phones", to: "iface.line4", cable: "ts" },
        ],
        explain:
          "アナログの機材どうしは、電圧で会話をする。ここでは役割の違う3種類の信号が出てくる。CV は『どの高さの音か』、GATE は『いつ鳴らし、いつ止めるか』、SYNC は『いま何拍目か』を伝える。見た目は同じミニプラグなので、挿す場所を間違えやすい。MS-20 mini とつなぐときは、SQ-1 の設定を2つ変える必要がある。1つ目は音程の規格。工場出荷時の SQ-1 は、1オクターブを1ボルトで表す『V/Oct』だが、MS-20 mini は、1オクターブ上がるごとに電圧が2倍になる『Hz/V』という規格。Korg の案内では、CV A RANGE を 8V に設定すると Hz/V になる。合っていないと、つまみを回しても、でたらめな音程になる。2つ目は GATE の極性(=電圧の向き)。MS-20 mini は『マイナス(負論理)』で、SQ-1 の工場出荷時は『プラス(正論理)』。このままでは、オンとオフが逆になり、音が止まらなくなる。SQ-1 の設定で GATE をマイナスに変えよう。『音が鳴りっぱなし』は、この組み合わせで最も多いつまずきで、Korg の公式の質問集にも載っている。volca beats へは、SYNC の線だけでよい。リズムの並びは volca の中に入っていて、SQ-1 からは進むタイミングだけを受け取る。テンポが半分や倍になってしまうときは、SQ-1 のステップの細かさ(分解能)の設定が volca と合っているかを確かめる。littleBits OUT は、別の電子工作キット専用の端子なので、今回は使わない。音の出力は CV とは別物で、オーディオインターフェースのライン入力へつなぐ。CV や GATE の線をスピーカーにつながるオーディオの入力に挿すと、大きなノイズが出ることがあるので、挿し間違いに気をつけよう。",
      },
    },
    {
      id: "big_knob_passive_two_speakers",
      order: 227,
      title: "電源のいらないモニターコントローラーで、2組のスピーカーを切り替えて聴き比べる(Mackie Big Knob Passive + Yamaha HS5 + JBL 305P MkII)",
      category: "配線問題",
      hook: "ミックスを2組のスピーカーで聴き比べたい。でもオーディオインターフェースのスピーカー用の出力は1組しかなく、毎回ケーブルを挿し直すのは面倒だし、大きな音が出そうで怖い。電源のいらない『Mackie Big Knob Passive』を間に入れて、ボタン1つでスピーカーを切り替え、大きなつまみで音量を決められる机を作ろう。",
      patch: {
        scenario:
          "オーディオインターフェース「Focusrite Scarlett 2i2」の LINE OUTPUT L と R を、「Mackie Big Knob Passive」の SOURCE INPUT A の L と R へつなぐ。Big Knob Passive の MONITOR OUT A の L と R を、いつも使うスピーカー「Yamaha HS5」の左右へ、MONITOR OUT B の L と R を、聴き比べ用の「JBL 305P MkII」の左右へつなぐ。すべて両端がフォーンのバランスケーブル(TRS)を使う。スピーカーの電源の配線は省略する。",
        equipment: [
          {
            id: "iface",
            label: "Focusrite Scarlett 2i2(オーディオインターフェース)",
            icon: "2i2",
            ports: [
              { id: "outL", label: "LINE OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "LINE OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "knob",
            label: "Mackie Big Knob Passive(モニターコントローラー)",
            icon: "BigKnob",
            ports: [
              { id: "aL", label: "SOURCE INPUT A L (TRS)", type: "trs", dir: "in" },
              { id: "aR", label: "SOURCE INPUT A R (TRS)", type: "trs", dir: "in" },
              { id: "bL", label: "SOURCE INPUT B L (TRS)", type: "trs", dir: "in" },
              { id: "bR", label: "SOURCE INPUT B R (TRS)", type: "trs", dir: "in" },
              { id: "monAL", label: "MONITOR OUT A L (TRS)", type: "trs", dir: "out" },
              { id: "monAR", label: "MONITOR OUT A R (TRS)", type: "trs", dir: "out" },
              { id: "monBL", label: "MONITOR OUT B L (TRS)", type: "trs", dir: "out" },
              { id: "monBR", label: "MONITOR OUT B R (TRS)", type: "trs", dir: "out" },
            ],
          },
          { id: "hsL", label: "Yamaha HS5(左)", icon: "HS5", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
          { id: "hsR", label: "Yamaha HS5(右)", icon: "HS5", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
          { id: "jblL", label: "JBL 305P MkII(左)", icon: "305P", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
          { id: "jblR", label: "JBL 305P MkII(右)", icon: "305P", ports: [{ id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["trs", "speaker", "xlr", "rca", "usb"],
        correctConnections: [
          { from: "iface.outL", to: "knob.aL", cable: "trs" },
          { from: "iface.outR", to: "knob.aR", cable: "trs" },
          { from: "knob.monAL", to: "hsL.in", cable: "trs" },
          { from: "knob.monAR", to: "hsR.in", cable: "trs" },
          { from: "knob.monBL", to: "jblL.in", cable: "trs" },
          { from: "knob.monBR", to: "jblR.in", cable: "trs" },
        ],
        explain:
          "モニターコントローラーは、オーディオインターフェースとスピーカーの間に入り、音量の調整と、スピーカーの切り替えを手元でできるようにする機械。Big Knob Passive の『パッシブ』は、電源を使わず、音を大きくする回路を持たないという意味。つまみは音を小さくする働きだけをし、右いっぱいに回したときが『入ってきた音のまま』になる。増幅しない分、余計なノイズを足しにくいのが長所。一方、音量が足りないときに、この機械で持ち上げることはできない。入力は2組(A と B)、出力も2組(A と B)ある。今回は、入力 A と、出力の A・B を使う。入力 B は空けておき、あとからスマホやCDプレーヤーをつなげば、ボタンで参考曲に切り替えられる。HS5 と 305P MkII は、どちらもアンプを内蔵したスピーカーなので、つなぐのはライン信号用の TRS ケーブル。パレットの『スピーカーケーブル』は、パワーアンプからアンプ非内蔵のスピーカーへつなぐための線なので、ここでは使わない。聴き比べで大切なのは、2組の音量をそろえること。人の耳は、少し大きいだけの音を『良い音』と感じやすい。それぞれのスピーカーの背面のつまみで、切り替えても同じ大きさに聞こえるように合わせておこう。安全のための順番もある。電源は、オーディオインターフェースを先に、スピーカーを最後に入れ、切るときはその逆。スピーカーを切り替えるときは、マニュアルでも、つまみをいったん下げてからゆっくり上げるよう案内されている。電源のない機械では信号の力を補えないので、出力側のケーブルは必要以上に長くしない方がよい。使わない側のスピーカーは、ボタンが切れていれば鳴らないので、つないだままで構わない。",
      },
    },
    {
      id: "pulse16_adat_16ch_line_io",
      order: 228,
      title: "光ケーブル4本で、ライン入出力を16チャンネル増やす。シンセの常設と、外部コンプの往復を1台で(Ferrofish Pulse 16 + RME Fireface UFX III)",
      category: "配線問題",
      hook: "シンセが増えて、オーディオインターフェースのライン入力が足りない。使うたびに挿し替えるのはもう嫌だ。入力と出力を16本ずつ持つ変換機『Ferrofish Pulse 16』を足せば、シンセも外部のコンプも、つなぎっぱなしにできる。光ケーブル4本の『行き』と『帰り』を、正しい番号どうしでつなごう。",
      patch: {
        scenario:
          "DAW の録音は 48kHz。変換機「Ferrofish Pulse 16」と、オーディオインターフェース「RME Fireface UFX III」を、光ケーブル(ADAT)でつなぐ。録音側は、Pulse 16 の ADAT OUT 1 を UFX III の ADAT 1 IN へ、ADAT OUT 2 を ADAT 2 IN へ。再生側は、UFX III の ADAT 1 OUT を Pulse 16 の ADAT IN 1 へ、ADAT 2 OUT を ADAT IN 2 へ。シンセ「Sequential Prophet-6」の左右の出力は、Pulse 16 の LINE IN 1 と 2 へ常設する。外部コンプ「dbx 160A」は、Pulse 16 の LINE OUT 1 から INPUT へ送り、OUTPUT から LINE IN 3 へ戻す。",
        equipment: [
          {
            id: "p6",
            label: "Sequential Prophet-6(シンセ)",
            icon: "P-6",
            ports: [
              { id: "outL", label: "OUTPUT L/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "pulse",
            label: "Ferrofish Pulse 16(16入出力の変換機)",
            icon: "Pulse16",
            ports: [
              { id: "line1", label: "LINE IN 1 (TRS)", type: "trs", dir: "in" },
              { id: "line2", label: "LINE IN 2 (TRS)", type: "trs", dir: "in" },
              { id: "line3", label: "LINE IN 3 (TRS)", type: "trs", dir: "in" },
              { id: "lout1", label: "LINE OUT 1 (TRS)", type: "trs", dir: "out" },
              { id: "adatOut1", label: "ADAT OUT 1 (ch1〜8)", type: "optical", dir: "out" },
              { id: "adatOut2", label: "ADAT OUT 2 (ch9〜16)", type: "optical", dir: "out" },
              { id: "adatIn1", label: "ADAT IN 1 (ch1〜8)", type: "optical", dir: "in" },
              { id: "adatIn2", label: "ADAT IN 2 (ch9〜16)", type: "optical", dir: "in" },
            ],
          },
          {
            id: "comp",
            label: "dbx 160A(コンプレッサー)",
            icon: "160A",
            ports: [
              { id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "OUTPUT (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "ufx",
            label: "RME Fireface UFX III(オーディオインターフェース)",
            icon: "UFX III",
            ports: [
              { id: "adat1In", label: "ADAT 1 IN(光)", type: "optical", dir: "in" },
              { id: "adat2In", label: "ADAT 2 IN(光)", type: "optical", dir: "in" },
              { id: "adat1Out", label: "ADAT 1 OUT(光)", type: "optical", dir: "out" },
              { id: "adat2Out", label: "ADAT 2 OUT(光)", type: "optical", dir: "out" },
            ],
          },
        ],
        cablePalette: ["optical", "ts", "trs", "xlr", "aes", "usb"],
        correctConnections: [
          { from: "p6.outL", to: "pulse.line1", cable: "ts" },
          { from: "p6.outR", to: "pulse.line2", cable: "ts" },
          { from: "pulse.adatOut1", to: "ufx.adat1In", cable: "optical" },
          { from: "pulse.adatOut2", to: "ufx.adat2In", cable: "optical" },
          { from: "ufx.adat1Out", to: "pulse.adatIn1", cable: "optical" },
          { from: "ufx.adat2Out", to: "pulse.adatIn2", cable: "optical" },
          { from: "pulse.lout1", to: "comp.in", cable: "trs" },
          { from: "comp.out", to: "pulse.line3", cable: "trs" },
        ],
        explain:
          "ADAT(=光ケーブル1本で複数の音を送るデジタルの方式)は、48kHz までなら1本で8チャンネルを送れる。Pulse 16 の16チャンネルを全部使うには、録音の『行き』に2本、再生の『帰り』に2本、合わせて4本の光ケーブルが要る。光ケーブルは一方通行なので、入力だけ、出力だけをつないでも片道しか使えない。必ず『片方の OUT から、相手の IN へ』とつなぎ、1番は1番、2番は2番とそろえる。入れ違えると、1〜8番のつもりの音が9〜16番に出てきて、探し回ることになる。Pulse 16 には光の端子が4組あり、96kHz の録音では1本で送れる数が4チャンネルに減る代わりに、4組全部を使って16チャンネルを保てる作りになっている。ただし、受ける側の光の端子が2組なら、96kHz では8チャンネルまでになる。もう1つの要は、デジタルの時計(クロック)を1台に決めること。UFX III を親(マスター)にするなら、Pulse 16 のクロックの設定を ADAT の入力に合わせる。両方が親になると、『プチプチ』というノイズの原因になる。DAW では、外部コンプの往復に、Pulse 16 の LINE OUT 1 と LINE IN 3 に当たる番号を指定する。Pro Tools ならハードウェア・インサート、Logic Pro なら I/O プラグインが、そのための機能。往復の途中で変換が入り、音がわずかに遅れるので、DAW の遅延補正や、遅れを測る機能で合わせよう。Pulse 16 の端子は音量の大きいライン信号用で、マイクプリアンプは付いていない。マイクをつなぎたいなら、別のマイクプリを通してから入れる。Prophet-6 の出力はアンバランスなので TS ケーブルで、バランスの入出力を持つ dbx 160A は TRS ケーブルでつなぐ。ADAT のケーブルの長さは、Ferrofish のマニュアルでは最長10mとされている。",
      },
    },
    {
      id: "sm7db_vs_sm7b_cloudlifter",
      order: 229,
      title: "声の小さい人のために音を持ち上げる。プリアンプ内蔵のSM7dBと、外付けのCloudlifterを使うSM7B(Shure SM7dB + SM7B + Cloudlifter CL-1 + Scarlett 2i2)",
      category: "配線問題",
      hook: "対談の収録で、2人とも声が静か。放送局のような太い音で録れる Shure SM7B は、出てくる信号がとても小さく、インターフェースのつまみをほとんど全開にしないと足りない。そこで、1本は増幅の回路が中に入った『SM7dB』、もう1本は手持ちの SM7B に外付けの『Cloudlifter』を足して使う。どこに何を挟むのかを考えて配線しよう。",
      patch: {
        scenario:
          "話し手Aは「Shure SM7dB」で、オーディオインターフェース「Focusrite Scarlett 2i2」の MIC 入力1へ、XLR で直接つなぐ。話し手Bは「Shure SM7B」で、「Cloudlifter CL-1」の入力へ XLR でつなぎ、CL-1 の出力から Scarlett 2i2 の MIC 入力2へ、もう1本の XLR でつなぐ。Scarlett 2i2 は USB で「MacBook Air」へ。Scarlett 2i2 の 48V のスイッチは入れておく。",
        equipment: [
          { id: "sm7db", label: "Shure SM7dB(話し手A・プリアンプ内蔵)", icon: "SM7dB", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "sm7b", label: "Shure SM7B(話し手B)", icon: "SM7B", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "cl1",
            label: "Cloudlifter CL-1(外付けのブースター)",
            icon: "CL-1",
            ports: [
              { id: "in", label: "MIC IN (XLR)", type: "xlr", dir: "in" },
              { id: "out", label: "MIC OUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "iface",
            label: "Focusrite Scarlett 2i2(48V ON)",
            icon: "2i2",
            ports: [
              { id: "mic1", label: "MIC 入力 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC 入力 2 (XLR)", type: "xlr", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Air(録音用)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "ts", "usb", "power"],
        correctConnections: [
          { from: "sm7db.out", to: "iface.mic1", cable: "xlr" },
          { from: "sm7b.out", to: "cl1.in", cable: "xlr" },
          { from: "cl1.out", to: "iface.mic2", cable: "xlr" },
          { from: "iface.usb", to: "mac.usb", cable: "usb" },
        ],
        explain:
          "SM7B は、息の音や部屋の響きを拾いにくく、話し声が落ち着いて聞こえるので、放送やポッドキャストで人気がある。弱点は、出力がとても小さいこと。静かな声では、インターフェースのつまみを最大近くまで上げることになり、機種によっては『サー』というノイズが目立つ。解決策は、マイクに近い場所で、先に信号を持ち上げること。SM7dB は、SM7B と同じ音の性格のまま、小さな増幅の回路を中に入れたマイクで、背面のスイッチで +18dB と +28dB を選べる。Shure の案内では、静かな声やポッドキャストには +28dB、声の大きい人には +18dB が目安とされる。回路を使わない『バイパス』にすれば、ふつうの SM7B と同じように使える。Cloudlifter CL-1 は、同じ役割を外付けの箱でするもので、マイクとインターフェースの間に挟むと、最大で約25dB 持ち上がるとされる。どちらも、電気はインターフェースの 48V(ファンタム電源=XLR ケーブルを通して送る電気)からもらう。だから、専用の電源アダプターは要らない。パレットの電源ケーブルは使わない。48V を入れ忘れると、SM7dB は自動でバイパスになり、音は出るが小さいまま。CL-1 は、電気がないと働かない。『マイクが壊れた』と思ったら、まず 48V のランプを確かめよう。SM7B の側では、48V は CL-1 が受け取って止め、マイクまでは送らない作りになっている。だから、つなぐ順番は必ず『マイク → CL-1 → インターフェース』。音量は、先にマイク側の増幅を決め、最後にインターフェースのつまみを合わせる。Shure の説明書も、この順番をすすめている。すでに SM7B を持っているなら CL-1 を足す、これから買うなら SM7dB を選ぶ、と考えると、荷物とケーブルの数で比べやすい。最近の低ノイズのインターフェースなら、どちらもなしで足りる場合もあるので、まずは手持ちの機材で録って確かめてみよう。",
      },
    },
    {
      id: "jc120_line_out_stereo_chorus_pa",
      order: 230,
      title: "JC-120のステレオコーラスを、マイクを立てずに左右のままPAへ送る(Roland JC-120 + Radial ProD2 + Yamaha MG12XU)",
      category: "配線問題",
      hook: "練習スタジオでおなじみの Roland JC-120。左右のスピーカーから広がるコーラスが魅力なのに、客席のスピーカーからは、なぜか平らな音にしか聞こえない。マイク1本では、片方のスピーカーの音しか拾えていないからだ。背面のステレオの LINE OUT から、左右の音をそのまま PA(=客席に音を届ける音響設備)へ送る配線をしよう。",
      patch: {
        scenario:
          "ギター「Fender Telecaster」を、ギターアンプ「Roland JC-120」のチャンネル2の HIGH 入力へつなぐ。JC-120 の背面の LINE OUT L/MONO と R を、ステレオの DI(=楽器の信号を、長いケーブルで送れるマイク用の信号に変える箱)「Radial ProD2」の INPUT 1 と 2 へ、ギター用ケーブル2本でつなぐ。ProD2 の OUTPUT 1 と 2 から、会場のミキサー「Yamaha MG12XU」のチャンネル1と2の MIC 入力へ、XLR でつなぐ。ミキサーでは、チャンネル1を左、チャンネル2を右に振る。",
        equipment: [
          { id: "guitar", label: "Fender Telecaster", icon: "Tele", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "jc",
            label: "Roland JC-120(ギターアンプ)",
            icon: "JC-120",
            ports: [
              { id: "in", label: "CH-2 INPUT HIGH (フォーン)", type: "ts", dir: "in" },
              { id: "send", label: "EFFECTS LOOP SEND (フォーン)", type: "ts", dir: "out" },
              { id: "lineL", label: "LINE OUT L/MONO (フォーン)", type: "ts", dir: "out" },
              { id: "lineR", label: "LINE OUT R (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "di",
            label: "Radial ProD2(ステレオDI)",
            icon: "ProD2",
            ports: [
              { id: "in1", label: "INPUT 1 (フォーン)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (フォーン)", type: "ts", dir: "in" },
              { id: "out1", label: "OUTPUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "OUTPUT 2 (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG12XU(会場のミキサー)",
            icon: "MG12XU",
            ports: [
              { id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "xlr", "speaker", "trs", "midi"],
        correctConnections: [
          { from: "guitar.out", to: "jc.in", cable: "ts" },
          { from: "jc.lineL", to: "di.in1", cable: "ts" },
          { from: "jc.lineR", to: "di.in2", cable: "ts" },
          { from: "di.out1", to: "mixer.ch1", cable: "xlr" },
          { from: "di.out2", to: "mixer.ch2", cable: "xlr" },
        ],
        explain:
          "JC-120 は、パワーアンプとスピーカーを2組持つステレオのギターアンプ。コーラス(=音程をわずかに揺らした音を重ねて、広がりを出す効果)は、片方のスピーカーから元の音、もう片方から揺らした音を出し、空気の中で混ざることで生まれるとされる。だから、片方のスピーカーの前にマイクを1本立てただけでは、あの広がりは PA に届かない。背面の LINE OUT は L/MONO と R の2つの端子を持ち、ミキサーや録音機に、モノラルでもステレオでも送れる。ステレオで送るときは、2本ともつなぎ、ミキサーで左右に振り分ける。両方を真ん中のままにすると、せっかくの広がりがなくなってしまう。LINE OUT は、プラグがモノラルの『アンバランス』の端子。ステージから客席後ろのミキサーまで長く引くと、ノイズを拾いやすい。そこで、アンプのすぐ近くに DI を置き、そこから先をノイズに強い XLR のケーブルで送る。ProD2 は2チャンネル分が1台に入った、電源のいらない DI なので、1台で左右をまかなえる。背面の EFFECTS LOOP SEND は、外部のエフェクターへ送るための端子で、PA へ送る出力ではない。ギターを挿すのは、コーラスやエフェクトが使えるチャンネル2の側。LINE OUT の音は、スピーカーやマイクを通っていないので、耳で聴くアンプの音より、高い音が硬く感じられることがある。その場合は、ミキサーのイコライザーで高音を少し下げるか、マイクも1本足して混ぜる。電源を入れる順番も大切で、Roland の説明書では、LINE OUT につないだ機器以外の電源を入れ、次に JC-120、最後に LINE OUT の先の機器を入れるよう案内されている。会場のミキサーの電源が先に入っているときは、そのチャンネルをミュートしておき、PA の担当者にひと声かけてから、アンプの電源を入れよう。",
      },
    },
    {
      id: "quad_cortex_neural_capture_amp",
      order: 231,
      title: "自分のアンプの音を丸ごと写し取って、小さな機械で持ち運ぶ(Neural DSP Quad Cortex + Marshall JCM800 2203 + Shure SM57)",
      category: "配線問題",
      hook: "スタジオに置いてある Marshall の音が最高なのに、重くてライブには持っていけない。Neural DSP の Quad Cortex には、本物のアンプに試験用の音を流し、その反応を学習してそっくりな音を作る『キャプチャ』という機能がある。音の出口と戻り口を間違えずに、アンプを写し取るための配線をしよう。",
      patch: {
        scenario: "ギター「Gibson Les Paul」を、マルチエフェクター「Neural DSP Quad Cortex」の INPUT 1 へつなぐ。Quad Cortex の CAPTURE OUT から、真空管アンプ「Marshall JCM800 2203」の INPUT へ、ギター用ケーブルでつなぐ。アンプの SPEAKER OUT から、キャビネット(=スピーカーだけが入った箱)「Marshall 1960A」の 16Ω の入力へ、スピーカーケーブルでつなぐ。キャビネットの前に立てたマイク「Shure SM57」を、Quad Cortex の INPUT 2 へ XLR でつなぐ。アンプの背面のインピーダンス(=スピーカーの電気的な重さ)の切り替えも 16Ω に合わせておく。",
        equipment: [
          { id: "guitar", label: "Gibson Les Paul", icon: "LP", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "qc",
            label: "Neural DSP Quad Cortex",
            icon: "QC",
            ports: [
              { id: "in1", label: "INPUT 1 (楽器)", type: "ts", dir: "in" },
              { id: "in2", label: "INPUT 2 (マイクに設定・XLR)", type: "xlr", dir: "in" },
              { id: "cap", label: "CAPTURE OUT (フォーン)", type: "ts", dir: "out" },
              { id: "send1", label: "SEND 1 (フォーン)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "amp",
            label: "Marshall JCM800 2203(真空管ヘッド・16Ωに設定)",
            icon: "2203",
            ports: [
              { id: "in", label: "INPUT HIGH (フォーン)", type: "ts", dir: "in" },
              { id: "spk", label: "SPEAKER OUT", type: "speaker", dir: "out" },
            ],
          },
          { id: "cab", label: "Marshall 1960A(キャビネット)", icon: "1960A", ports: [{ id: "in", label: "MONO INPUT (16Ω)", type: "speaker", dir: "in" }] },
          { id: "mic", label: "Shure SM57(キャビネットの前)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
        ],
        cablePalette: ["ts", "speaker", "xlr", "trs", "midi"],
        correctConnections: [
          { from: "guitar.out", to: "qc.in1", cable: "ts" },
          { from: "qc.cap", to: "amp.in", cable: "ts" },
          { from: "amp.spk", to: "cab.in", cable: "speaker" },
          { from: "mic.out", to: "qc.in2", cable: "xlr" },
        ],
        explain: "キャプチャは、アンプに決まった試験用の音を流し、出てきた音と比べて『この音を入れると、こう変わる』という関係を機械に学ばせる仕組み。だから配線は、Quad Cortex から出て、アンプ、キャビネット、マイクを通り、Quad Cortex に戻ってくる輪になる。送り出しは、専用の CAPTURE OUT を使う。隣の SEND は、ふだんの演奏で外部のエフェクターへ送るための端子で、ここでは使わない。INPUT 1 のギターは、写し取った音と本物のアンプを弾き比べるためにつないでおく。マイクは INPUT 2 へ入れ、本体の設定で入力の種類をマイクにする。以前のソフトの説明書では、マイクを INPUT 1 につなぐよう案内していたので、古い解説と食い違うことがある。迷ったら、本体の画面に出る接続図に従おう。SM57 はダイナミックマイクなので、ファンタム電源(=マイクに送る48Vの電気)は要らない。アンプとキャビネットの間は、必ずスピーカーケーブルを使う。見た目が似たギター用ケーブルは芯が細く、大きな電流を流すと熱を持ったり、アンプを傷めたりするおそれがある。真空管アンプは、スピーカーをつながないまま音を出すと故障の原因になるので、録る前に必ず確かめること。試験用の音は大きく、しばらく続く。耳を守り、近所に響かない時間を選ぼう。マイクで録ったキャプチャには、キャビネットとマイクの音まで含まれている。ライブで使うときに、さらにキャビネットの効果を重ねると、こもった音になりやすい。うまく写し取るコツは、先にアンプのつまみとマイクの位置で『これが好き』という音を作り切ること。写し取れるのは、その瞬間のつまみの位置の音なので、クリーン用、歪み用と、何種類か録っておくと便利だ。",
      },
    },
    {
      id: "powerstage170_hx_stomp_cab_foh",
      order: 232,
      title: "足元に置ける小さなパワーアンプで、アンプシミュレーターを本物のキャビネットから鳴らす(Line 6 HX Stomp + Seymour Duncan PowerStage 170 + Marshall 1960A)",
      category: "配線問題",
      hook: "音作りはマルチエフェクターで済ませたい。でも、背中にキャビネットの音圧を感じながら弾きたい。そんなときは、ペダルボードに載る大きさのパワーアンプが役に立つ。ステージのキャビネットと、客席の PA(=客席に音を届ける音響設備)へ、それぞれに合った音を分けて送る配線をしよう。",
      patch: {
        scenario: "ギター「Fender Stratocaster」を、マルチエフェクター「Line 6 HX Stomp」の INPUT L/MONO へつなぐ。HX Stomp の中で信号を2つに分け、OUTPUT L/MONO からはキャビネットの効果をかけない音、OUTPUT R からはかけた音が出るように設定してある。L/MONO は、パワーアンプ「Seymour Duncan PowerStage 170」の INPUT へ。PowerStage 170 の SPEAKER OUT は、キャビネット「Marshall 1960A」の 4Ω の入力へつなぐ。R は、DI(=楽器の信号を、長いケーブルで送れるマイク用の信号に変える箱)「Radial ProDI」の INPUT へ入れ、XLR で会場のミキサー「Yamaha MG12XU」のチャンネル1へ送る。",
        equipment: [
          { id: "guitar", label: "Fender Stratocaster", icon: "Strat", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "hx",
            label: "Line 6 HX Stomp(マルチエフェクター)",
            icon: "HX",
            ports: [
              { id: "in", label: "INPUT L/MONO (フォーン)", type: "ts", dir: "in" },
              { id: "outL", label: "OUTPUT L/MONO(キャビなしの音)", type: "ts", dir: "out" },
              { id: "outR", label: "OUTPUT R(キャビありの音)", type: "ts", dir: "out" },
            ],
          },
          {
            id: "ps",
            label: "Seymour Duncan PowerStage 170(パワーアンプ)",
            icon: "PS170",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "spk", label: "SPEAKER OUT", type: "speaker", dir: "out" },
            ],
          },
          { id: "cab", label: "Marshall 1960A(キャビネット)", icon: "1960A", ports: [{ id: "in", label: "MONO INPUT (4Ω)", type: "speaker", dir: "in" }] },
          {
            id: "di",
            label: "Radial ProDI(DI)",
            icon: "ProDI",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "mixer", label: "Yamaha MG12XU(会場のミキサー)", icon: "MG12XU", ports: [{ id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["ts", "speaker", "xlr", "rca", "usb"],
        correctConnections: [
          { from: "guitar.out", to: "hx.in", cable: "ts" },
          { from: "hx.outL", to: "ps.in", cable: "ts" },
          { from: "ps.spk", to: "cab.in", cable: "speaker" },
          { from: "hx.outR", to: "di.in", cable: "ts" },
          { from: "di.out", to: "mixer.ch1", cable: "xlr" },
        ],
        explain: "HX Stomp の出力は、ミキサーや次の機材へ渡すための小さな信号で、キャビネットを直接鳴らす力はない。その間に入って、スピーカーを動かせる大きさまで信号を持ち上げるのがパワーアンプの役目。PowerStage 170 は、ペダルや、アンプの音をまねる機械と組み合わせることを想定した小型のパワーアンプだ。大事なのは、2つの出口で音を変えること。本物のキャビネットは、それ自体が高い音を丸める働きを持つ。そこへキャビネットの効果をかけた音を送ると、同じ働きが二重になり、こもって聞こえやすい。反対に、PA のスピーカーは音をそのまま出すので、キャビネットの効果がない音を送ると、ジリジリと耳に痛い音になる。だから、ステージ側は『効果なし』、PA 側は『効果あり』にする。HX Stomp では、信号の道を2つに分け、片方を左いっぱい、もう片方を右いっぱいに振り、キャビネットの効果を右の道にだけ置くと、この形が作れる。スピーカーの抵抗の大きさ(Ω)によって、出せる力も変わる。メーカーの案内では、PowerStage 170 は 4Ω で170W、8Ω で85W、16Ω で43W が目安。つなげるのは合計 4Ω 以上のキャビネットなので、4Ω の 1960A をつないだら、もう1台を並列で足してはいけない。1960A は 4Ω と 16Ω の両方の入り口を持つので、挿す前に背面の表示と切り替えを確かめよう。パワーアンプからキャビネットまでは、太い芯のスピーカーケーブルを使う。電源を入れるときは、PowerStage の音量をゼロにしてから入れ、少しずつ上げる。ステージの音量をつまみ1つで変えても、PA へ送る音量には影響しないのも、この配線の便利なところだ。",
      },
    },
    {
      id: "sde3000evh_wet_dry_wet_three_amps",
      order: 233,
      title: "真ん中は原音、左右はディレイだけ。3台のアンプで鳴らす『ウェット/ドライ/ウェット』を組む(BOSS SDE-3000EVH + Fender '65 Deluxe Reverb + Roland JC-40 ×2)",
      category: "配線問題",
      hook: "ディレイ(=やまびこのように音を繰り返す効果)を深くかけると、広がりは出るのに、弾いた音の輪郭がぼやけてしまう。そこで、原音を鳴らすアンプと、ディレイの音だけを鳴らすアンプを分けてしまうのが『ウェット/ドライ/ウェット』。エディ・ヴァン・ヘイレンが先駆者の1人として知られる、3台のアンプの配線を組んでみよう。",
      patch: {
        scenario: "ギター「EVH Wolfgang」を、ディレイ「BOSS SDE-3000EVH」の INPUT へつなぐ。SDE-3000EVH の OUTPUT DIRECT を、真ん中に置いたアンプ「Fender '65 Deluxe Reverb」の入力へつなぐ。OUTPUT EFX L を左のアンプ「Roland JC-40」へ、OUTPUT EFX R を右のアンプ「Roland JC-40」へつなぐ。すべてギター用ケーブルを使う。SDE-3000EVH の出力の設定は『Direct Mute』にして、左右からはディレイの音だけが出るようにしてある。",
        equipment: [
          { id: "guitar", label: "EVH Wolfgang(ギター)", icon: "EVH", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "sde",
            label: "BOSS SDE-3000EVH(ディレイ)",
            icon: "SDE",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "send", label: "SEND (フォーン)", type: "ts", dir: "out" },
              { id: "direct", label: "OUTPUT DIRECT(原音)", type: "ts", dir: "out" },
              { id: "efxL", label: "OUTPUT EFX L(左のディレイ音)", type: "ts", dir: "out" },
              { id: "efxR", label: "OUTPUT EFX R(右のディレイ音)", type: "ts", dir: "out" },
            ],
          },
          { id: "ampL", label: "Roland JC-40(左のアンプ)", icon: "JC-40 L", ports: [{ id: "in", label: "INPUT L/MONO (フォーン)", type: "ts", dir: "in" }] },
          { id: "ampC", label: "Fender '65 Deluxe Reverb(真ん中のアンプ)", icon: "DR", ports: [{ id: "in", label: "INPUT 1 (フォーン)", type: "ts", dir: "in" }] },
          { id: "ampR", label: "Roland JC-40(右のアンプ)", icon: "JC-40 R", ports: [{ id: "in", label: "INPUT L/MONO (フォーン)", type: "ts", dir: "in" }] },
        ],
        cablePalette: ["ts", "speaker", "xlr", "trs", "midi"],
        correctConnections: [
          { from: "guitar.out", to: "sde.in", cable: "ts" },
          { from: "sde.direct", to: "ampC.in", cable: "ts" },
          { from: "sde.efxL", to: "ampL.in", cable: "ts" },
          { from: "sde.efxR", to: "ampR.in", cable: "ts" },
        ],
        explain: "『ドライ』は加工していない原音、『ウェット』は効果をかけた音のこと。1台のアンプで両方を鳴らすと、原音とディレイが同じスピーカーの中で混ざり、深くかけるほど、弾いた瞬間の芯が埋もれやすい。原音のアンプを独立させると、真ん中の音はいつもはっきりしたまま、左右のディレイの量だけを自由に増やせる。SDE-3000EVH は、この鳴らし方のために3つの出力を持ち、3本のケーブルを挿すと、信号が自動で3つに分かれる。ただし、左右から何が出るかは設定しだい。説明書によると、出力の設定が『STEREO』のときは、左右に『原音+ディレイ』が出る。『Direct Mute』にすると、左右はディレイの音だけになる。『3本つないだのに、左右からも原音が聞こえる』ときは、まずここを確かめよう。SEND は、アンプのプリアンプ部分などをつなぐための端子で、左右のアンプへの出力ではない。役割の違う端子が並んでいるので、名前を読んでから挿すこと。左右のアンプには、JC-40 のような、歪みにくいアンプが向いている。ディレイの音をアンプで歪ませると、繰り返しがつぶれて濁りやすいからだ。歪みがほしいときは、歪みのペダルを SDE-3000EVH の手前に置くと、原音もディレイも同じ歪みになる。アンプを3台つなぐと、それぞれの電源のアースを通る輪ができ、『ブーン』というハムノイズが出ることがある。そんなときも、アンプの電源のアースを外すのは、感電の危険があるので絶対にしない。SDE-3000EVH には、信号側でアースを切るための専用ケーブルが付いているので、説明書の注意を読んで使おう。音量は、真ん中のアンプを先に決め、左右を下げた状態から少しずつ足すと、原音を邪魔しないバランスを見つけやすい。",
      },
    },
    {
      id: "linnstrument_hydrasynth_mpe",
      order: 234,
      title: "和音の中の1音だけを、指で揺らして曲げる。MPE対応のコントローラーでシンセを弾く(LinnStrument + ASM Hydrasynth Explorer + Scarlett 2i2)",
      category: "配線問題",
      hook: "ふつうの鍵盤でピッチベンド(=音の高さをなめらかに変える操作)を使うと、押さえている和音が全部いっしょに曲がってしまう。指1本ごとに別々の表情を付けられるようにしたのが、MPE という MIDI の使い方。パソコンにつながなくても弾けるように、コントローラーとシンセを直接つなごう。",
      patch: {
        scenario: "指の動きを読み取るコントローラー「Roger Linn Design LinnStrument」の USB 端子に、USB の電源アダプターから電気を送る。LinnStrument の MIDI OUT を、シンセサイザー「ASM Hydrasynth Explorer」の MIDI IN へ、MIDI ケーブルでつなぐ。Hydrasynth Explorer の OUTPUT L/MONO と R を、オーディオインターフェース「Focusrite Scarlett 2i2」の LINE 入力1と2へ、TRS ケーブル2本でつなぐ。Scarlett 2i2 は USB で「MacBook Air」へつなぎ、演奏を録音する。",
        equipment: [
          { id: "adapter", label: "USB の電源アダプター", icon: "5V", ports: [{ id: "usb", label: "USB(電源)", type: "usb", dir: "out" }] },
          {
            id: "linn",
            label: "Roger Linn Design LinnStrument(コントローラー)",
            icon: "Linn",
            ports: [
              { id: "usb", label: "USB(電源を受ける)", type: "usb", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
            ],
          },
          {
            id: "hydra",
            label: "ASM Hydrasynth Explorer(シンセ)",
            icon: "Hydra",
            ports: [
              { id: "midiIn", label: "MIDI IN (5ピンDIN)", type: "midi", dir: "in" },
              { id: "midiOut", label: "MIDI OUT (5ピンDIN)", type: "midi", dir: "out" },
              { id: "outL", label: "OUTPUT L/MONO (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "iface",
            label: "Focusrite Scarlett 2i2",
            icon: "2i2",
            ports: [
              { id: "in1", label: "LINE 入力 1 (TRS)", type: "trs", dir: "in" },
              { id: "in2", label: "LINE 入力 2 (TRS)", type: "trs", dir: "in" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "mac", label: "MacBook Air(録音用)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["midi", "usb", "trs", "xlr", "cv"],
        correctConnections: [
          { from: "adapter.usb", to: "linn.usb", cable: "usb" },
          { from: "linn.midiOut", to: "hydra.midiIn", cable: "midi" },
          { from: "hydra.outL", to: "iface.in1", cable: "trs" },
          { from: "hydra.outR", to: "iface.in2", cable: "trs" },
          { from: "iface.usb", to: "mac.usb", cable: "usb" },
        ],
        explain: "MIDI では、音の高さを曲げる情報は、1音ずつではなく『チャンネル』という単位で伝わる。ふつうの鍵盤は、全部の音を1つのチャンネルで送るので、ベンドをかけると和音が丸ごと動く。MPE(=MIDI Polyphonic Expression)は、押さえた音ごとに別々のチャンネルを割り当て、1音ずつ独立して、揺らす、曲げる、押し込むという表情を送れるようにした決まりだ。ケーブルは、昔ながらの MIDI ケーブル1本でよい。大事なのは設定の方。LinnStrument の MIDI の出口は、はじめは USB になっているので、本体の設定で『MIDI JACKS』に切り替える。ここを忘れると、配線が正しくても音が出ない。次に、LinnStrument を音ごとに別のチャンネルを使う『ChPerNote』の MPE 用の状態にし、Hydrasynth の側でも MPE を有効にする。最後に、両方のベンドの幅をそろえる。MPE では上下48半音がよく使われる。幅が違うと、隣の音まで指を滑らせたつもりが、まるで違う高さになってしまう。『音は出るのに音程がおかしい』ときは、ここを疑おう。LinnStrument はそれ自体では音を出さないので、音は Hydrasynth の出力から録る。電源は、MIDI 端子を使う場合、USB の電源アダプターからもらえるので、パソコンにつながなくても演奏できる。Hydrasynth Explorer が同時に出せるのは8音まで。余韻の長い音色で和音を次々に弾くと、前の音が途中で切れることがある。演奏を MIDI でも録りたいときは、録音ソフトの側も MPE に対応している必要がある。指の表情は、音が鳴ったあとからの直しが難しいので、まずは音として録り、必要なら MIDI も残す、という順番で考えるとよい。",
      },
    },
    {
      id: "loopback_latency_hw_insert_160a",
      order: 235,
      title: "外部のコンプに通すと、録った音が少し遅れる。ケーブル1本の『折り返し』で遅れを測る(Scarlett 4i4 + dbx 160A)",
      category: "配線問題",
      hook: "DAW(=パソコンの録音・編集ソフト)のドラムを、外に置いたコンプレッサーに通して録り直したら、元の音とわずかにずれて、重ねると薄い音になった。機械が壊れたわけではなく、音がパソコンの外へ出て戻るまでの『往復の時間』のせいだ。何サンプル遅れるのかを、実際に測るための配線をしよう。",
      patch: {
        scenario: "「Mac」と、オーディオインターフェース「Focusrite Scarlett 4i4」を USB でつなぐ。4i4 の LINE OUTPUT 3 から、コンプレッサー「dbx 160A」の INPUT へ TRS ケーブルで送り、160A の OUTPUT を LINE INPUT 3 へ戻す。比べるための基準として、LINE OUTPUT 4 と LINE INPUT 4 を、TRS ケーブル1本で直接つなぐ。DAW から出力3と4へ同じ『カチッ』という短い音を同時に送り、入力3と4に戻った音を録音する。",
        equipment: [
          { id: "mac", label: "Mac(DAW)", icon: "Mac", ports: [{ id: "usb", label: "USB-C", type: "usb", dir: "out" }] },
          {
            id: "iface",
            label: "Focusrite Scarlett 4i4",
            icon: "4i4",
            ports: [
              { id: "usb", label: "USB-C", type: "usb", dir: "in" },
              { id: "out3", label: "LINE OUTPUT 3 (TRS)", type: "trs", dir: "out" },
              { id: "out4", label: "LINE OUTPUT 4 (TRS)", type: "trs", dir: "out" },
              { id: "in3", label: "LINE INPUT 3 (TRS)", type: "trs", dir: "in" },
              { id: "in4", label: "LINE INPUT 4 (TRS)", type: "trs", dir: "in" },
              { id: "phones", label: "PHONES", type: "trs", dir: "out" },
            ],
          },
          {
            id: "comp",
            label: "dbx 160A(コンプレッサー)",
            icon: "160A",
            ports: [
              { id: "in", label: "INPUT (TRS)", type: "trs", dir: "in" },
              { id: "out", label: "OUTPUT (TRS)", type: "trs", dir: "out" },
            ],
          },
        ],
        cablePalette: ["trs", "usb", "xlr", "optical", "speaker"],
        correctConnections: [
          { from: "mac.usb", to: "iface.usb", cable: "usb" },
          { from: "iface.out3", to: "comp.in", cable: "trs" },
          { from: "comp.out", to: "iface.in3", cable: "trs" },
          { from: "iface.out4", to: "iface.in4", cable: "trs" },
        ],
        explain: "DAW の音が外の機材を通って戻るまでには、データをためる『バッファ』、デジタルから電気の音への変換、電気の音からデジタルへの変換、という段階がある。それぞれで少しずつ時間がかかり、合計が『往復のレイテンシー(遅れ)』になる。出力を入力へ直接つなぐ配線を『ループバック(折り返し)』と呼び、送った音と戻った音の位置を波形で比べれば、その遅れを自分の環境で測れる。たとえば 44.1kHz で録って441サンプル遅れていたら、441 ÷ 44,100 = 0.01秒、つまり10ミリ秒の遅れ。今回のように、コンプを通る道と、ケーブルだけの道を並べると、原因も分かる。dbx 160A はアナログの機械なので、2つの結果はほとんど同じになるはずだ。遅れの正体はコンプではなく、変換とバッファだと確かめられる。デジタルの機材をつないだ場合は、その中でも変換が行われるので、ケーブルだけの道より遅くなる。測った数字は、DAW の設定に入れて使う。外部の機材を通す機能に、遅れを補正する欄があるソフトなら、そこに入力する。ないときは、録った音をその分だけ前へ動かす。遅れは、バッファの大きさやサンプルレート(=1秒間に音を記録する回数)を変えると変わるので、作業の設定を決めてから測ろう。DAW がインターフェースから受け取った数字を使って自動で補正することもあるが、実際の値と少し違う場合があり、測る意味はそこにある。注意したいのは、入力4の音を出力4へ送り返す設定にしないこと。音が輪の中を回り続け、急に大きな音になる。録音中のトラックのモニターを切り、出力3と4がスピーカーに出ていないことを確かめ、小さな音量から始めよう。",
      },
    },
    {
      id: "cajon_beta91a_sm57_live",
      order: 236,
      title: "カホンの『ドン』と『パシッ』を、2本のマイクで別々に拾う(Shure Beta 91A + SM57 + Yamaha MG10XU)",
      category: "配線問題",
      hook: "アコースティックライブの定番の打楽器、カホン。マイク1本を後ろの穴に向けると、低い『ドン』は迫力が出るのに、叩いた瞬間の『パシッ』が客席に届かない。箱の中と打面の前、2か所にマイクを置いて、ミキサーで混ぜられるように配線しよう。",
      patch: {
        scenario: "カホンの中に、たたんだタオルを敷き、平たい形のコンデンサーマイク「Shure Beta 91A」を置く。打面の前には、ダイナミックマイク「Shure SM57」を立てる。Beta 91A をミキサー「Yamaha MG10XU」のチャンネル1の MIC 入力へ、SM57 をチャンネル2の MIC 入力へ、それぞれ XLR でつなぐ。MG10XU の STEREO OUT L と R を、左右のパワードスピーカー(=アンプ内蔵のスピーカー)「Yamaha DBR10」へ XLR でつなぐ。Beta 91A のために、ミキサーの +48V を入れる。",
        equipment: [
          { id: "inside", label: "Shure Beta 91A(カホンの中・コンデンサー)", icon: "B91A", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "front", label: "Shure SM57(打面の前・ダイナミック)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Yamaha MG10XU(+48V オン)",
            icon: "MG10XU",
            ports: [
              { id: "ch1", label: "CH1 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "ch2", label: "CH2 MIC (XLR)", type: "xlr", dir: "in" },
              { id: "stL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
              { id: "phones", label: "PHONES", type: "trs", dir: "out" },
            ],
          },
          { id: "spkL", label: "Yamaha DBR10(左)", icon: "DBR10 L", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Yamaha DBR10(右)", icon: "DBR10 R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "ts", "speaker", "trs", "rca"],
        correctConnections: [
          { from: "inside.out", to: "mixer.ch1", cable: "xlr" },
          { from: "front.out", to: "mixer.ch2", cable: "xlr" },
          { from: "mixer.stL", to: "spkL.in", cable: "xlr" },
          { from: "mixer.stR", to: "spkR.in", cable: "xlr" },
        ],
        explain: "カホンは、1つの箱でバスドラムとスネアの両方の役目をする楽器。真ん中を叩くと箱の空気が大きく動いて低い音が、上の端を叩くと、打面の裏の響き線(=細かく震える金属の線)がジャッと鳴る。低い音は箱の中や後ろの穴から、叩いた瞬間の硬い音は打面の側から強く出るので、マイクを2か所に分けると、別々に音量を決められる。Beta 91A は、面に置いて使うバウンダリー型という平たいマイクで、もともとバスドラムの中に置く使い方で知られる。スタンドがいらないので、カホンの穴から入れやすい。底の板に直接置くと、振動やガタつく音を拾いやすいため、タオルを敷いて落ち着かせる。コンデンサーマイクなので、+48V のファンタム電源(=ミキサーからマイクに送る電気)が必要。MG10XU の +48V は、マイク入力にまとめてかかるスイッチだが、SM57 のような普通のダイナミックマイクは、正しい XLR ケーブルでつないでいれば、かかっていても問題なく使える。ケーブルを抜き差しするときは、先にチャンネルの音量を下げよう。2本を混ぜたときに、低い音が急にやせたら、2つのマイクに届く音の波が打ち消し合っている合図。極性(=波の上下の向き)を反転するボタンがあれば試し、ないミキサーでは、SM57 の位置を数センチずつ動かして、低い音がいちばん太くなる場所を探す。打面の前のマイクは、低い音を HPF(=低い音を削るスイッチ)で削ると、役割がはっきり分かれて混ぜやすい。演奏者は箱の上に座り、手と足が前に来るので、SM57 は手が当たらない高さに置き、短いスタンドを使う。本番前には『真ん中だけ』『端だけ』『曲の中で』の順に叩いてもらい、低い音を先に決めてから、硬い音を足していこう。",
      },
    },
    {
      id: "denon_avr_apple_tv_atmos_home_check",
      order: 237,
      title: "自分の曲のDolby Atmos版を、リスナーと同じ家庭用の機材で確かめる(Apple TV 4K + Denon AVR-X1800H + 5.1.2chスピーカー)",
      category: "配線問題",
      hook: "スタジオで仕上げた Dolby Atmos(=前後左右に加えて、上からも音が聞こえる立体音響)の曲が、配信された。では、家のリビングではどう聞こえるのだろう。映画好きの家にあるような AV アンプ(=映像と音をまとめて受け、たくさんのスピーカーを鳴らすアンプ)で、配信版を確かめる配線をしよう。",
      patch: {
        scenario: "「Apple TV 4K」の HDMI 出力を、AV アンプ「Denon AVR-X1800H」の HDMI 入力へつなぎ、AV アンプの HDMI 出力をテレビの HDMI 入力へつなぐ。スピーカーは、AV アンプの端子からスピーカーケーブルで、フロントの左右、センター、サラウンドの左右、天井近くに付けたフロントハイトの左右へ、合わせて7本つなぐ。低い音だけを受け持つアンプ内蔵のサブウーファー「Yamaha NS-SW050」は、AV アンプの SUBWOOFER 出力から RCA ケーブルでつなぐ。",
        equipment: [
          { id: "atv", label: "Apple TV 4K", icon: "ATV", ports: [{ id: "hdmi", label: "HDMI OUT", type: "hdmi", dir: "out" }] },
          {
            id: "avr",
            label: "Denon AVR-X1800H(AVアンプ)",
            icon: "AVR",
            ports: [
              { id: "hdmiIn", label: "HDMI IN", type: "hdmi", dir: "in" },
              { id: "hdmiOut", label: "HDMI OUT (eARC)", type: "hdmi", dir: "out" },
              { id: "fl", label: "FRONT L", type: "speaker", dir: "out" },
              { id: "fr", label: "FRONT R", type: "speaker", dir: "out" },
              { id: "c", label: "CENTER", type: "speaker", dir: "out" },
              { id: "sl", label: "SURROUND L", type: "speaker", dir: "out" },
              { id: "sr", label: "SURROUND R", type: "speaker", dir: "out" },
              { id: "hl", label: "HEIGHT L", type: "speaker", dir: "out" },
              { id: "hr", label: "HEIGHT R", type: "speaker", dir: "out" },
              { id: "sub", label: "SUBWOOFER OUT (RCA)", type: "rca", dir: "out" },
            ],
          },
          {
            id: "tv",
            label: "テレビ",
            icon: "TV",
            ports: [
              { id: "hdmi", label: "HDMI IN", type: "hdmi", dir: "in" },
              { id: "opt", label: "光デジタル音声出力", type: "optical", dir: "out" },
            ],
          },
          {
            id: "front",
            label: "フロントスピーカー(前・左右)",
            icon: "Front",
            ports: [
              { id: "l", label: "L 入力", type: "speaker", dir: "in" },
              { id: "r", label: "R 入力", type: "speaker", dir: "in" },
            ],
          },
          { id: "center", label: "センタースピーカー(前・真ん中)", icon: "C", ports: [{ id: "in", label: "入力", type: "speaker", dir: "in" }] },
          {
            id: "surround",
            label: "サラウンドスピーカー(横〜斜め後ろ・左右)",
            icon: "Surr",
            ports: [
              { id: "l", label: "L 入力", type: "speaker", dir: "in" },
              { id: "r", label: "R 入力", type: "speaker", dir: "in" },
            ],
          },
          {
            id: "height",
            label: "フロントハイトスピーカー(前の高い位置・左右)",
            icon: "Height",
            ports: [
              { id: "l", label: "L 入力", type: "speaker", dir: "in" },
              { id: "r", label: "R 入力", type: "speaker", dir: "in" },
            ],
          },
          { id: "sw", label: "Yamaha NS-SW050(サブウーファー)", icon: "SW", ports: [{ id: "in", label: "INPUT (RCA)", type: "rca", dir: "in" }] },
        ],
        cablePalette: ["hdmi", "speaker", "rca", "optical", "xlr"],
        correctConnections: [
          { from: "atv.hdmi", to: "avr.hdmiIn", cable: "hdmi" },
          { from: "avr.hdmiOut", to: "tv.hdmi", cable: "hdmi" },
          { from: "avr.fl", to: "front.l", cable: "speaker" },
          { from: "avr.fr", to: "front.r", cable: "speaker" },
          { from: "avr.c", to: "center.in", cable: "speaker" },
          { from: "avr.sl", to: "surround.l", cable: "speaker" },
          { from: "avr.sr", to: "surround.r", cable: "speaker" },
          { from: "avr.hl", to: "height.l", cable: "speaker" },
          { from: "avr.hr", to: "height.r", cable: "speaker" },
          { from: "avr.sub", to: "sw.in", cable: "rca" },
        ],
        explain: "『5.1.2ch』は、耳の高さのスピーカーが5本、低音用のサブウーファーが1台、高い位置のスピーカーが2本、という意味。AVR-X1800H は、この並びに対応している。スタジオの Atmos では、12本ほどのスピーカーで作ることが多いが、家庭ではもっと少ない。Atmos は、音の位置の情報をいっしょに送り、再生する側の機械が、手元のスピーカーの数に合わせて鳴らし方を計算する仕組みなので、本数が違っても再生できる。ただし、聞こえ方は変わる。だから、実際の環境で確かめる意味がある。つなぎ方でいちばん大事なのは、Apple TV 4K をテレビではなく、AV アンプに直接つなぐこと。Apple も、サウンドバーや AV アンプの HDMI 入力へ直接つなぐようにすすめている。テレビを経由すると、テレビの機種によっては Atmos の音がアンプまで届かないからだ。テレビの光デジタル出力も、Atmos の音を送る用途には向かないので、ここでは使わない。つないだら、Apple TV の音声の設定と、ミュージックアプリの Dolby Atmos の設定を確かめ、曲を再生したときに、AV アンプの画面に Dolby Atmos と出ているかを見る。ただの『ステレオ』や別の表示なら、立体の音にはなっていない。スピーカーケーブルは、赤と黒(+と−)を、アンプ側とスピーカー側で必ずそろえる。1本だけ逆にすると、音の位置がぼやけ、低い音がやせる。芯線がはみ出して隣の端子に触れると故障の原因になるので、配線はアンプの電源コードを抜いてから行う。サブウーファーはアンプを内蔵しているので、スピーカーケーブルではなく、RCA ケーブルで信号だけを送る。最後に、付属の測定用マイクで音量と距離を自動で合わせておこう。確かめたいのは、歌が真ん中で埋もれていないか、後ろや上の音だけが目立たないか、そしてステレオ版と続けて聴いて、音量や印象が離れすぎていないか。気になった点をメモして、次のミックスに生かそう。",
      },
    },
    {
      id: "kenton_lndr_long_midi_run",
      order: 238,
      title: "ステージの鍵盤から、40メートル離れた部屋の音源を鳴らす。MIDIを遠くまで送る2つ1組の箱(Kenton LNDR + Roland A-88MKII + INTEGRA-7)",
      category: "配線問題",
      hook: "劇場の公演で、鍵盤はステージ、音源は客席後ろの操作室に置くことになった。その距離は約40メートル。ふつうのMIDIケーブルでつなげる長さは、15メートルまでが目安とされている。信号を強くして送る箱と、それを元に戻す箱を使って配線しよう。",
      patch: {
        scenario: "ステージのMIDIキーボード「Roland A-88MKII」の MIDI OUT を、短いMIDIケーブルで「Kenton LNDR」の親機の MIDI IN へつなぐ。親機と子機の間は、40メートルの CAT5e のLANケーブル(=パソコンのネットワークに使うものと同じ形のケーブル)1本で直結する。操作室では、子機の MIDI OUT から音源「Roland INTEGRA-7」の MIDI IN へ、MIDIケーブルでつなぐ。INTEGRA-7 の OUTPUT L と R は、ミキサー「Yamaha MG16XU」のライン入力 9 と 10 へ TRS ケーブルで送る。電源の配線は省略する。",
        equipment: [
          {
            id: "kbd",
            label: "Roland A-88MKII(MIDIキーボード・ステージ)",
            icon: "A-88",
            ports: [
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
              { id: "usb", label: "USB", type: "usb", dir: "out" },
            ],
          },
          {
            id: "main",
            label: "Kenton LNDR 親機(ステージ側)",
            icon: "LNDR 親",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "link", label: "CAT5e 端子 (RJ45)", type: "ethernet", dir: "out" },
            ],
          },
          {
            id: "sub",
            label: "Kenton LNDR 子機(操作室側)",
            icon: "LNDR 子",
            ports: [
              { id: "link", label: "CAT5e 端子 (RJ45)", type: "ethernet", dir: "in" },
              { id: "midiOut", label: "MIDI OUT", type: "midi", dir: "out" },
            ],
          },
          {
            id: "module",
            label: "Roland INTEGRA-7(音源モジュール・操作室)",
            icon: "INTEGRA",
            ports: [
              { id: "midiIn", label: "MIDI IN", type: "midi", dir: "in" },
              { id: "outL", label: "OUTPUT L (TRS)", type: "trs", dir: "out" },
              { id: "outR", label: "OUTPUT R (TRS)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "mixer",
            label: "Yamaha MG16XU(ミキサー・操作室)",
            icon: "MG16XU",
            ports: [
              { id: "in9", label: "LINE IN 9 (L)", type: "trs", dir: "in" },
              { id: "in10", label: "LINE IN 10 (R)", type: "trs", dir: "in" },
            ],
          },
        ],
        cablePalette: ["midi", "ethernet", "trs", "usb", "xlr"],
        correctConnections: [
          { from: "kbd.midiOut", to: "main.midiIn", cable: "midi" },
          { from: "main.link", to: "sub.link", cable: "ethernet" },
          { from: "sub.midiOut", to: "module.midiIn", cable: "midi" },
          { from: "module.outL", to: "mixer.in9", cable: "trs" },
          { from: "module.outR", to: "mixer.in10", cable: "trs" },
        ],
        explain: "MIDIケーブルを流れるのは音ではなく、『どの鍵盤を、どの強さで弾いたか』という演奏の情報。ケーブルが長くなると信号の形が崩れ、音が鳴らない、鳴りっぱなしになる、といった間違いが起きやすくなるため、15メートルが上限の目安とされている。Kenton LNDR は、MIDIの信号を、雑音に強いバランス(=2本の線で逆向きの信号を送り、途中で乗った雑音を打ち消す方式)に変えて送り、反対側で元のMIDIに戻す。メーカーは、CAT5e のケーブルで最大1000メートルまで送れるとしている。いちばん大事な注意は、LANケーブルを使っていても、ネットワークの信号ではないこと。親機と子機は必ず1本のケーブルで直結し、途中に Wi-Fi ルーターやスイッチングハブを入れない。メーカーも、形が同じ端子でも、ほかの機器には絶対につながないように注意している。舞台袖に Dante や照明用のLANケーブルもあるときは、両端に『MIDI専用』と書いたテープを貼っておこう。電源は、付属のアダプターを親機につなぐ。子機は、説明書によると、同じケーブルを通して親機から電気を受け取る。LNDR は両方向に送れるので、操作室からステージへMIDIを返すこともできる。もう1つの考え方は、音源をステージに置き、音の方を XLR で長く送る方法。音源を操作室で触る必要がないなら、その方が簡単なことも多い。どちらを長く伸ばすかは、本番中に誰がどの機材を触るかで決めよう。",
      },
    },
    {
      id: "clarity_m_optical_loudness_meter",
      order: 239,
      title: "配信用の音量を、画面ではなく専用の機械で見張る。ラウドネスメーターを光デジタルでつなぐ(TC Electronic Clarity M Stereo + RME Babyface Pro FS + Genelec 8030C)",
      category: "配線問題",
      hook: "ミックスの画面は、いつもプラグインの窓でいっぱい。音量のメーターが後ろに隠れて、書き出してから『大きすぎた』と気づくことが続いている。机の上に置いて、いつでも目に入る専用のメーターへ、スピーカーと同じ音を送ろう。",
      patch: {
        scenario: "ノートパソコンと「RME Babyface Pro FS」を USB でつなぐ。Babyface のアナログ出力 1 と 2(XLR)から、左右のモニタースピーカー「Genelec 8030C」へ XLR ケーブルでつなぐ。同じ2ミックス(=左右2chにまとめた完成形の音)を、Babyface の光デジタル出力から、ラウドネスメーター「TC Electronic Clarity M Stereo」の光デジタル入力へ、光ケーブルで送る。Babyface の光出力は S/PDIF に設定しておく。メーターの USB 端子は今回は使わない。電源の配線は省略する。",
        equipment: [
          { id: "pc", label: "ノートパソコン(DAW)", icon: "PC", ports: [{ id: "usb", label: "USB", type: "usb", dir: "out" }] },
          {
            id: "bface",
            label: "RME Babyface Pro FS(光出力はS/PDIFに設定)",
            icon: "Babyface",
            ports: [
              { id: "usb", label: "USB", type: "usb", dir: "in" },
              { id: "out1", label: "ANALOG OUT 1 (XLR)", type: "xlr", dir: "out" },
              { id: "out2", label: "ANALOG OUT 2 (XLR)", type: "xlr", dir: "out" },
              { id: "opt", label: "OPTICAL OUT (光)", type: "optical", dir: "out" },
              { id: "phones", label: "PHONES", type: "trs", dir: "out" },
            ],
          },
          { id: "spkL", label: "Genelec 8030C(左)", icon: "8030C L", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          { id: "spkR", label: "Genelec 8030C(右)", icon: "8030C R", ports: [{ id: "in", label: "INPUT (XLR)", type: "xlr", dir: "in" }] },
          {
            id: "meter",
            label: "TC Electronic Clarity M Stereo(ラウドネスメーター)",
            icon: "Clarity M",
            ports: [
              { id: "opt", label: "OPTICAL IN (光)", type: "optical", dir: "in" },
              { id: "usb", label: "USB(プラグイン用)", type: "usb", dir: "in" },
            ],
          },
        ],
        cablePalette: ["usb", "xlr", "optical", "trs", "rca"],
        correctConnections: [
          { from: "pc.usb", to: "bface.usb", cable: "usb" },
          { from: "bface.out1", to: "spkL.in", cable: "xlr" },
          { from: "bface.out2", to: "spkR.in", cable: "xlr" },
          { from: "bface.opt", to: "meter.opt", cable: "optical" },
        ],
        explain: "ラウドネスは、人の耳が感じる大きさに近づけて測った音量のこと。単位は LUFS(=数字が0に近いほど大きい)で、曲全体の平均、直前の数秒、瞬間の3つを見分けて使う。Clarity M Stereo は、これを机の上の画面に出し続ける専用機。光デジタルでつなぐと、パソコンのどのアプリで鳴らした音でも、Babyface を通る限り同じ条件で測れる。つまずきやすいのは、光端子の形式。同じ形の端子でも、8chを送る ADAT と、2chを送る S/PDIF の2種類の信号がある。Babyface Pro FS は、この出力をどちらかに切り替えられるので、S/PDIF に合わせる。ADAT のままだと、メーターは正しく読み取れない。次に、TotalMix FX(=Babyface の音の行き先を決めるソフト)で、アナログ出力 1/2 と同じ音を、光出力にも送る。このとき、スピーカーの音量つまみを動かしても、光出力の音量は変わらないようにしておくのが大切。いっしょに動くと、聴く音量を下げただけで、測った数字まで下がってしまう。別の方法として、メーターの USB をパソコンにつなぎ、DAW に専用のプラグインを挿して測ることもできる。その場合は、マスターのいちばん最後に挿す。数字の目安として、Spotify は通常の再生で約 -14 LUFS にそろえると案内しているが、これは再生側が音量を合わせる基準で、必ずその値で仕上げるという決まりではない。曲の途中の数字に一喜一憂せず、頭から終わりまで通して再生し、最後に全体の平均と、トゥルーピーク(=波形の間も計算した本当の最大値)を確かめよう。",
      },
    },
    {
      id: "qsc_ks118_cardioid_sub_pair",
      order: 240,
      title: "ステージの上だけ低音がこもる。サブウーファー2台を前と後ろに向けて、後ろへ回る低音を減らす(QSC KS118 ×2 + K12.2 ×2 + Yamaha MG16XU)",
      category: "配線問題",
      hook: "客席ではちょうどいい低音が、ステージの上では『ボーン』と回り込み、ボーカルのマイクもハウリングしやすい。サブウーファーを1台増やし、わざと後ろ向きに置くと、ステージ側の低音だけを減らせる。音の線を、サブからサブへ、最後に上のスピーカーへとつないでいこう。",
      patch: {
        scenario: "ミキサー「Yamaha MG16XU」の STEREO OUT L と R を、客席に向けたサブウーファー「QSC KS118」(前向き)の INPUT A と B へつなぐ。前向きの THRU A と B(=入ってきた音をそのまま次へ渡す出口)から、背中合わせに置いた2台目の KS118(後ろ向き)の INPUT A と B へ。後ろ向きの THRU A から左の「QSC K12.2」、THRU B から右の K12.2 の入力へつなぐ。使うケーブルは、すべて XLR。サブの設定は、前向きを FORWARD、後ろ向きを REAR にする。電源の配線は省略する。",
        equipment: [
          {
            id: "mixer",
            label: "Yamaha MG16XU(ミキサー)",
            icon: "MG16XU",
            ports: [
              { id: "stL", label: "STEREO OUT L (XLR)", type: "xlr", dir: "out" },
              { id: "stR", label: "STEREO OUT R (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "subF",
            label: "QSC KS118(前向き・設定は FORWARD)",
            icon: "KS118 前",
            ports: [
              { id: "inA", label: "INPUT A", type: "xlr", dir: "in" },
              { id: "inB", label: "INPUT B", type: "xlr", dir: "in" },
              { id: "thruA", label: "THRU A (XLR)", type: "xlr", dir: "out" },
              { id: "thruB", label: "THRU B (XLR)", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "subR",
            label: "QSC KS118(後ろ向き・設定は REAR)",
            icon: "KS118 後",
            ports: [
              { id: "inA", label: "INPUT A", type: "xlr", dir: "in" },
              { id: "inB", label: "INPUT B", type: "xlr", dir: "in" },
              { id: "thruA", label: "THRU A (XLR)", type: "xlr", dir: "out" },
              { id: "thruB", label: "THRU B (XLR)", type: "xlr", dir: "out" },
            ],
          },
          { id: "topL", label: "QSC K12.2(左)", icon: "K12.2 L", ports: [{ id: "in", label: "INPUT A", type: "xlr", dir: "in" }] },
          { id: "topR", label: "QSC K12.2(右)", icon: "K12.2 R", ports: [{ id: "in", label: "INPUT A", type: "xlr", dir: "in" }] },
        ],
        cablePalette: ["xlr", "speaker", "trs", "rca"],
        correctConnections: [
          { from: "mixer.stL", to: "subF.inA", cable: "xlr" },
          { from: "mixer.stR", to: "subF.inB", cable: "xlr" },
          { from: "subF.thruA", to: "subR.inA", cable: "xlr" },
          { from: "subF.thruB", to: "subR.inB", cable: "xlr" },
          { from: "subR.thruA", to: "topL.in", cable: "xlr" },
          { from: "subR.thruB", to: "topR.in", cable: "xlr" },
        ],
        explain: "低い音は波が長く、スピーカーの箱を回り込むので、サブウーファーの音は前だけでなく、後ろや横にもほぼ同じ強さで広がる。そこで、2台目を後ろ向きに置き、音を出すタイミングと波の向きを機械の中で調整すると、後ろでは2台の音が打ち消し合い、前では足し合わさる。この広がり方が、マイクのカーディオイド(=前の音をよく拾い、後ろの音を拾いにくい性質)と似ているので、カーディオイド配置と呼ばれる。KS118 は必要な計算を内蔵していて、メニューで FORWARD と REAR を選ぶだけで使える。QSC の説明書では、背中合わせがいちばん効果が高く、後ろへの音を最大で約15dB減らせるとされる。縦積みや横並びでもできるが、横並びは効き方が少し甘くなる。守ることは2つ。2台に同じ音を送ること、そして、2台のゲイン(=入力の音量)をそろえること。片方だけ大きいと、うまく打ち消し合わない。INPUT A と B の音は、サブの中で1つに混ぜて鳴らされるが、THRU A と B には左右が別々のまま出てくる。だから、サブを2台通ったあとでも、上の K12.2 はステレオで鳴らせる。K12.2 の側では、低い音を削る設定を選び、サブと役割を分ける。注意したいのは、2台使っても、客席の低音がふつうの2台分にはならないこと。後ろ向きの1台は、ステージを静かにするために働いている。電源は、ミキサー、サブ、上のスピーカーの順に入れ、切るときは逆にする。最後に、低音の多い曲をかけて、客席とステージの両方を歩き、違いを耳で確かめよう。",
      },
    },
    {
      id: "rcf_hdl6a_line_array_power_link",
      order: 241,
      title: "縦に4台並べたスピーカーを、音の線と電源の線の2種類で数珠つなぎにする(RCF HDL 6-A ×4 + Behringer X32 Compact)",
      category: "配線問題",
      hook: "野外ステージの左側に、小型のスピーカーを縦に4台つなげて吊るす。音の線は4台を順番につなげばよいが、電源まで同じように4台つなぐと、危険な電流が流れるおそれがある。音は1列、電源は2台ずつの2組に分けて配線しよう。",
      patch: {
        scenario: "ステージ左側の「RCF HDL 6-A」4台(上から1〜4)を配線する。HDL 6-A はアンプ内蔵のスピーカー。「Behringer X32 Compact」の OUTPUT 1 から、1台目の XLR 入力へ。音は、各台の LINK 出力から次の台の入力へ、XLR で1→2→3→4と順につなぐ。電源は、電源車からの分電盤(=電気を回路ごとに分ける箱)の回路Aを1台目へ、回路Bを3台目へ。1台目の電源 LINK から2台目へ、3台目の電源 LINK から4台目へ、電源ケーブルで渡す。右側の4台と、ミキサーの電源は省略する。",
        equipment: [
          { id: "mixer", label: "Behringer X32 Compact(デジタルミキサー)", icon: "X32C", ports: [{ id: "out1", label: "OUTPUT 1 (XLR・メインL)", type: "xlr", dir: "out" }] },
          {
            id: "dist",
            label: "分電盤(回路A・回路B)",
            icon: "電源",
            ports: [
              { id: "a", label: "回路A", type: "power", dir: "out" },
              { id: "b", label: "回路B", type: "power", dir: "out" },
            ],
          },
          {
            id: "s1",
            label: "RCF HDL 6-A(1台目・いちばん上)",
            icon: "HDL 1",
            ports: [
              { id: "in", label: "XLR INPUT", type: "xlr", dir: "in" },
              { id: "link", label: "XLR LINK", type: "xlr", dir: "out" },
              { id: "pIn", label: "POWER IN", type: "power", dir: "in" },
              { id: "pLink", label: "POWER LINK", type: "power", dir: "out" },
            ],
          },
          {
            id: "s2",
            label: "RCF HDL 6-A(2台目)",
            icon: "HDL 2",
            ports: [
              { id: "in", label: "XLR INPUT", type: "xlr", dir: "in" },
              { id: "link", label: "XLR LINK", type: "xlr", dir: "out" },
              { id: "pIn", label: "POWER IN", type: "power", dir: "in" },
              { id: "pLink", label: "POWER LINK", type: "power", dir: "out" },
            ],
          },
          {
            id: "s3",
            label: "RCF HDL 6-A(3台目)",
            icon: "HDL 3",
            ports: [
              { id: "in", label: "XLR INPUT", type: "xlr", dir: "in" },
              { id: "link", label: "XLR LINK", type: "xlr", dir: "out" },
              { id: "pIn", label: "POWER IN", type: "power", dir: "in" },
              { id: "pLink", label: "POWER LINK", type: "power", dir: "out" },
            ],
          },
          {
            id: "s4",
            label: "RCF HDL 6-A(4台目・いちばん下)",
            icon: "HDL 4",
            ports: [
              { id: "in", label: "XLR INPUT", type: "xlr", dir: "in" },
              { id: "link", label: "XLR LINK", type: "xlr", dir: "out" },
              { id: "pIn", label: "POWER IN", type: "power", dir: "in" },
              { id: "pLink", label: "POWER LINK", type: "power", dir: "out" },
            ],
          },
        ],
        cablePalette: ["xlr", "power", "speaker", "trs", "ethernet"],
        correctConnections: [
          { from: "mixer.out1", to: "s1.in", cable: "xlr" },
          { from: "s1.link", to: "s2.in", cable: "xlr" },
          { from: "s2.link", to: "s3.in", cable: "xlr" },
          { from: "s3.link", to: "s4.in", cable: "xlr" },
          { from: "dist.a", to: "s1.pIn", cable: "power" },
          { from: "s1.pLink", to: "s2.pIn", cable: "power" },
          { from: "dist.b", to: "s3.pIn", cable: "power" },
          { from: "s3.pLink", to: "s4.pIn", cable: "power" },
        ],
        explain: "縦に並べて、全体を1本の長いスピーカーのように働かせる方式を、ラインアレイと呼ぶ。上下に音が広がりにくいので、天井や足元へ逃げる音が減り、遠くの席まで届きやすい。HDL 6-A はアンプ内蔵なので、太いスピーカーケーブルは使わず、ミキサーからの音の信号と、電源の2種類を配る。音の信号はごく小さな電気なので、LINK で4台を1列につないでも負担は小さい。電源は話が違う。1台目の電源端子には、その先につないだ全部の台の電流が流れる。RCF の説明書では、電源を数珠つなぎにできるのは、230V の地域で合計6台、115V の地域では合計3台までとされ、超えると火災の危険があると警告している。同じ電力を使うなら、電圧が低いほど電流は大きくなる。日本の 100V は 115V よりさらに低いので、4台を1列につなぐのは避け、2台ずつに分けた。実際の現場では、使う機材が日本の電源に対応しているか、何台までつなげるか、回路の容量が足りるかを、輸入元の資料と電源の担当者に必ず確かめること。もう1つ大事なのが、吊る作業。スピーカーを頭の上に吊るすには、専用の金具、重さと角度の計算、資格や経験のある人が必要になる。RCF も、専用のソフトで角度と安全率を計算してから吊るように求めている。音のために必要なのは、台と台の角度の調整。上の台は遠くの席へ、下の台は近くの席へ向け、客席の形に合わせて少しずつ曲げる。電源を入れるのはミキサーが先、スピーカーが最後。本番前に、1台ずつ音が出ているかを確かめてから吊り上げれば、上げたあとの手直しを防げる。",
      },
    },
    {
      id: "recital_tape_out_sscdr250n",
      order: 242,
      title: "ピアノ発表会で、会場に司会の声を流しながら、演奏をその場で録音する(Mackie 1202VLZ4 + TASCAM SS-CDR250N + Neumann KM 184 ×2)",
      category: "配線問題",
      hook: "教室のピアノ発表会で、『録音を家族に配りたい』と頼まれた。会場のスピーカーから出すのは司会の声だけでよいが、録音には、ピアノと司会の両方を入れたい。小さなミキサーの出口を2種類使い分けて、会場用と録音用を分けて配線しよう。",
      patch: {
        scenario: "ピアノの前に立てた「Neumann KM 184」2本を、ミキサー「Mackie 1202VLZ4」の MIC 1 と 2 へ。司会用の「Shure SM58」を MIC 3 へつなぐ。録音には、2つのマイクと司会の声をまとめたメインミックスを使い、TAPE OUT の L と R(RCA)から、録音機「TASCAM SS-CDR250N」のアンバランス入力 L と R(RCA)へつなぐ。会場には、AUX SEND 1(=チャンネルごとに送る量を決められる、別の出口)から、パワードスピーカー「Yamaha DXR12mkII」へ TRS ケーブルで送る。AUX 1 のつまみは、司会のチャンネルだけを上げておく。電源の配線は省略する。",
        equipment: [
          { id: "pnoL", label: "Neumann KM 184(ピアノ・左)", icon: "KM184 L", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "pnoR", label: "Neumann KM 184(ピアノ・右)", icon: "KM184 R", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "mc", label: "Shure SM58(司会)", icon: "SM58", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "mixer",
            label: "Mackie 1202VLZ4(+48V オン)",
            icon: "1202VLZ4",
            ports: [
              { id: "mic1", label: "MIC 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC 2 (XLR)", type: "xlr", dir: "in" },
              { id: "mic3", label: "MIC 3 (XLR)", type: "xlr", dir: "in" },
              { id: "tapeL", label: "TAPE OUT L (RCA)", type: "rca", dir: "out" },
              { id: "tapeR", label: "TAPE OUT R (RCA)", type: "rca", dir: "out" },
              { id: "aux1", label: "AUX SEND 1 (フォーン)", type: "trs", dir: "out" },
            ],
          },
          {
            id: "rec",
            label: "TASCAM SS-CDR250N(録音機)",
            icon: "CDR250N",
            ports: [
              { id: "inL", label: "UNBALANCED IN L (RCA)", type: "rca", dir: "in" },
              { id: "inR", label: "UNBALANCED IN R (RCA)", type: "rca", dir: "in" },
            ],
          },
          { id: "spk", label: "Yamaha DXR12mkII(会場用)", icon: "DXR12", ports: [{ id: "in", label: "INPUT (フォーン)", type: "trs", dir: "in" }] },
        ],
        cablePalette: ["xlr", "rca", "trs", "speaker", "usb"],
        correctConnections: [
          { from: "pnoL.out", to: "mixer.mic1", cable: "xlr" },
          { from: "pnoR.out", to: "mixer.mic2", cable: "xlr" },
          { from: "mc.out", to: "mixer.mic3", cable: "xlr" },
          { from: "mixer.tapeL", to: "rec.inL", cable: "rca" },
          { from: "mixer.tapeR", to: "rec.inR", cable: "rca" },
          { from: "mixer.aux1", to: "spk.in", cable: "trs" },
        ],
        explain: "ポイントは、『録音に入れたい音』と『会場に流したい音』が違うこと。グランドピアノは、小さな会場ならスピーカーなしで十分に聞こえる。ピアノのマイクの音まで会場のスピーカーに出すと、不自然に大きくなるうえ、その音がまたマイクに入って、ハウリング(=『キーン』という音)の原因になる。そこで、メインミックスは録音専用と考え、会場には AUX SEND から司会の声だけを送る。1202VLZ4 の TAPE OUT には、メインミックスと同じ音が出ている。説明書によると、メインの音量つまみを動かすと TAPE OUT の音量も変わるので、録音が始まったら、このつまみには触らない。ピアノの2本は、パン(=左右の位置を決めるつまみ)を左と右に振り、司会は真ん中に置く。KM 184 はコンデンサーマイクなので、+48V のファンタム電源を入れる。SM58 には、正しい XLR ケーブルなら、かかっていても問題ない。録音機は、まず SD カードに録ることをすすめる。SS-CDR250N は CD-R にも記録できるが、CD-R は書き込みに失敗すると、やり直しがきかない。カードに録っておけば、あとで曲ごとに区切り、よい状態の CD やデータを何度でも作れる。カードを2枚入れて、同じ内容を両方に録る機能もあるので、やり直しのできない本番では使っておこう。録音の音量は、リハーサルでいちばん大きく弾いてもらい、最大でも -12dB くらいに収めて余裕を残す。録音機の出力を TAPE IN につないで、録音中に TAPE をメインミックスへ送ると、音がぐるぐる回って大きな雑音になる。説明書にも注意があるので、録音中はその操作をしないこと。最後に、録音を配ってよいかを、出演者と保護者に確かめ、曲の著作権の手続きも忘れずに。",
      },
    },
    {
      id: "conga_bongo_md421_km184_recording",
      order: 243,
      title: "コンガの『トン』と『パン』を太く録る。コンガ2本とボンゴを、3本のマイクで分けて録音する(Sennheiser MD 421-II ×2 + Neumann KM 184 + Focusrite Clarett+ 8Pre)",
      category: "配線問題",
      hook: "ラテン風の曲に、本物のコンガとボンゴを重ねたい。マイク1本で録ったら、高い『パン』ばかり目立ち、低い太鼓の『トン』が遠くに聞こえた。低い太鼓と高い太鼓にそれぞれマイクを向け、ボンゴ用にもう1本立てて、あとから音量を決められるように配線しよう。",
      patch: {
        scenario: "高い音のコンガと、低い音のトゥンバ(=ひとまわり大きなコンガ)に、ダイナミックマイク「Sennheiser MD 421-II」を1本ずつ向ける。演奏者の前のボンゴには、コンデンサーマイク「Neumann KM 184」を上から向ける。「Focusrite Clarett+ 8Pre」の INPUT 1 にコンガ、INPUT 2 にトゥンバ、INPUT 3 にボンゴのマイクを、それぞれ XLR でつなぐ。Clarett+ 8Pre とパソコンは USB-C でつなぐ。演奏者は、ヘッドホン「Audio-Technica ATH-M50x」を PHONES 1 につないで、伴奏を聴きながら叩く。電源の配線は省略する。",
        equipment: [
          { id: "conga", label: "Sennheiser MD 421-II(コンガ・高い音)", icon: "421 高", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "tumba", label: "Sennheiser MD 421-II(トゥンバ・低い音)", icon: "421 低", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          { id: "bongo", label: "Neumann KM 184(ボンゴ・コンデンサー)", icon: "KM184", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "ifc",
            label: "Focusrite Clarett+ 8Pre",
            icon: "Clarett+",
            ports: [
              { id: "in1", label: "INPUT 1 (コンボ)", type: "xlr", dir: "in" },
              { id: "in2", label: "INPUT 2 (コンボ)", type: "xlr", dir: "in" },
              { id: "in3", label: "INPUT 3 (コンボ)", type: "xlr", dir: "in" },
              { id: "phones", label: "PHONES 1", type: "trs", dir: "out" },
              { id: "usb", label: "USB-C", type: "usb", dir: "out" },
            ],
          },
          { id: "hp", label: "Audio-Technica ATH-M50x(演奏者用ヘッドホン)", icon: "M50x", ports: [{ id: "in", label: "プラグ (標準フォーン)", type: "trs", dir: "in" }] },
          { id: "pc", label: "パソコン(DAW)", icon: "PC", ports: [{ id: "usb", label: "USB", type: "usb", dir: "in" }] },
        ],
        cablePalette: ["xlr", "trs", "usb", "ts", "midi"],
        correctConnections: [
          { from: "conga.out", to: "ifc.in1", cable: "xlr" },
          { from: "tumba.out", to: "ifc.in2", cable: "xlr" },
          { from: "bongo.out", to: "ifc.in3", cable: "xlr" },
          { from: "ifc.phones", to: "hp.in", cable: "trs" },
          { from: "ifc.usb", to: "pc.usb", cable: "usb" },
        ],
        explain: "コンガは、手のひらや指の当て方だけで、低く響く音、丸い『トン』、鋭い『パン』を叩き分ける楽器。マイクが皮に近すぎると、手が当たる音ばかりが目立ち、胴の響きが入らない。皮から30センチほど離し、少し上から、斜め45度くらいで皮の端と真ん中の間を狙うところから始めよう。録音の本では、15センチから60センチくらいまで幅広くすすめられているので、耳で決めてよい。MD 421-II は、大きな音に強いダイナミックマイクで、叩いた瞬間の音と胴の太さの両方をとらえやすく、コンガの録音でよく名前が挙がる。本体には、低い音を段階的に削る切り替えリングが付いている。M の側が低い音を残す位置、S の側が削る位置なので、トゥンバでは M の側にしておく。ボンゴは小さくて音が高く、立ち上がりも速いので、細かい音まで拾える KM 184 を選んだ。コンデンサーマイクなので、+48V のファンタム電源を入れる。Clarett+ 8Pre の +48V は、入力1〜4にまとめてかかるが、MD 421-II のようなダイナミックマイクは、正しい XLR ケーブルでつないでいれば問題ない。3本のマイクには、隣の太鼓の音も必ず入る。目安は、マイクどうしの間隔を、マイクから皮までの距離の3倍以上あけること。それでも、混ぜたときに低い音がやせたら、1本の極性(=波の上下の向き)を反転して聴き比べる。床が硬いと、反射した音で響きが濁るので、演奏者の足元にじゅうたんを敷く。ただし、低い音は胴の下から抜けるので、底を床にぴったり付けず、少し傾けるか、スタンドに載せて叩いてもらおう。ミックスでは、2本のコンガを左右に少しだけ開き、ボンゴをその反対側に置くと、手の動きが見えるような広がりになる。",
      },
    },
    {
      id: "clavinet_d6_wah_twin_reverb",
      order: 244,
      title: "ファンクの『チャカポコ』を鍵盤で鳴らす。クラビネットをワウに通して、ギターアンプから録る(Hohner Clavinet D6 + Dunlop Cry Baby GCB95 + Fender '65 Twin Reverb)",
      category: "配線問題",
      hook: "70年代のファンクで聞こえる、ギターのようにはじける鍵盤の音。その正体は、中に本物の弦が張られた電気鍵盤、クラビネットだ。足でワウを踏みながら弾き、アンプの音をマイクで録る。同時に、加工前の音も残しておけるように配線しよう。",
      patch: {
        scenario: "「Hohner Clavinet D6」の出力を、DIボックス(=楽器の信号を、マイクケーブルで送れる形に変える箱)「Radial J48」の INPUT へつなぐ。J48 の THRU(=入った音をそのまま出す端子)から、ワウペダル「Dunlop Cry Baby GCB95」の INPUT へ。ワウの OUTPUT から、ギターアンプ「Fender '65 Twin Reverb」へつなぐ。ここまでは TS のシールドケーブルを使う。アンプの前に「Shure SM57」を立て、「Focusrite Scarlett 18i20」の MIC IN 1 へ。J48 の XLR 出力は、加工前の音として MIC IN 2 へ送る。アンプの電源などの配線は省略する。",
        equipment: [
          { id: "clav", label: "Hohner Clavinet D6(9V電池で動作)", icon: "D6", ports: [{ id: "out", label: "OUTPUT (フォーン)", type: "ts", dir: "out" }] },
          {
            id: "di",
            label: "Radial J48(アクティブDI)",
            icon: "J48",
            ports: [
              { id: "in", label: "INPUT (フォーン)", type: "ts", dir: "in" },
              { id: "thru", label: "THRU (フォーン)", type: "ts", dir: "out" },
              { id: "xlr", label: "XLR OUT", type: "xlr", dir: "out" },
            ],
          },
          {
            id: "wah",
            label: "Dunlop Cry Baby GCB95(ワウ)",
            icon: "GCB95",
            ports: [
              { id: "in", label: "INPUT", type: "ts", dir: "in" },
              { id: "out", label: "OUTPUT", type: "ts", dir: "out" },
            ],
          },
          { id: "amp", label: "Fender '65 Twin Reverb", icon: "Twin", ports: [{ id: "in", label: "VIBRATO INPUT 1 (フォーン)", type: "ts", dir: "in" }] },
          { id: "mic", label: "Shure SM57(アンプ用マイク)", icon: "SM57", ports: [{ id: "out", label: "XLR OUT", type: "xlr", dir: "out" }] },
          {
            id: "ifc",
            label: "Focusrite Scarlett 18i20",
            icon: "18i20",
            ports: [
              { id: "mic1", label: "MIC IN 1 (XLR)", type: "xlr", dir: "in" },
              { id: "mic2", label: "MIC IN 2 (XLR)", type: "xlr", dir: "in" },
            ],
          },
        ],
        cablePalette: ["ts", "xlr", "speaker", "midi", "trs"],
        correctConnections: [
          { from: "clav.out", to: "di.in", cable: "ts" },
          { from: "di.thru", to: "wah.in", cable: "ts" },
          { from: "wah.out", to: "amp.in", cable: "ts" },
          { from: "mic.out", to: "ifc.mic1", cable: "xlr" },
          { from: "di.xlr", to: "ifc.mic2", cable: "xlr" },
        ],
        explain: "クラビネットは、鍵盤を押すと、鍵盤の裏のゴムが弦を叩いて押さえつけ、その振動をピックアップ(=弦の動きを電気に変える部品)で拾う楽器。しくみがエレキギターに近いので、ギター用のワウやアンプとの相性がよい。D6 の出力はエレキギターのように弱いアンバランスの信号なので、TS のシールドケーブルを使い、なるべく短くつなぐ。本体の音の回路は 9V の電池で動くため、音が小さい、歪む、というときは、まず電池を疑おう。ワウは、足の角度に合わせて、強調する音の高さが動くペダル。踏み込むと明るく、戻すと暗くなり、『ワウワウ』と声のように聞こえる。クラビネットでは、拍に合わせて踏むほか、途中の位置で止めて、独特の鼻にかかった音色として使う方法もある。DI を入れたのは、加工前の音を残すため。J48 に入った信号は2つに分かれ、THRU からはそのままワウとアンプへ、XLR からは録音用にインターフェースへ送られる。あとでワウの動きが気に入らなくても、残した音をもう一度アンプに送り直せる。DI を必ずワウの前に置くのがこつで、後ろに置くと、加工後の音しか残らない。J48 は +48V のファンタム電源で動くので、MIC IN 2 の側で入れる。マイクと DI の音を混ぜると、届く時間のわずかな差で音がやせることがあるので、波形を拡大してそろえるか、極性を反転して聴き比べよう。豆知識として、クラビネットの代表曲『Superstition』(スティーヴィー・ワンダー)で使われたのは、D6 より前の機種の Clavinet C とされる。古い楽器なので、弦やゴムの状態で音が大きく変わる。借りるときは、全部の鍵盤が鳴るかを先に確かめよう。",
      },
    },
  ],
};
