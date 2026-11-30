/** Japanese Travel Phrase Cards content: polite phrases a tourist can show a local, grouped by situation. */
import { PhraseCard, PhraseCardGroup } from '../models/PhraseCard';

type CardInput = Omit<PhraseCard, 'no'>;
interface GroupInput extends Omit<PhraseCardGroup, 'phrases'> {
  phrases: CardInput[];
}

const GROUPS: GroupInput[] = [
  {
    id: 'basics',
    title: 'Basics',
    phrases: [
      {
        ja: 'すみません',
        romaji: 'sumimasen',
        en: 'Excuse me / Sorry',
        note: 'The most useful word in Japan: get attention, apologize, or thank someone for trouble.',
      },
      {
        ja: 'ありがとうございます',
        romaji: 'arigatou gozaimasu',
        en: 'Thank you very much',
      },
      { ja: 'こんにちは', romaji: 'konnichiwa', en: 'Hello' },
      { ja: 'おはようございます', romaji: 'ohayou gozaimasu', en: 'Good morning' },
      { ja: 'こんばんは', romaji: 'konbanwa', en: 'Good evening' },
      { ja: 'はい / いいえ', romaji: 'hai / iie', en: 'Yes / No' },
      {
        ja: '{大丈夫|だいじょうぶ}です',
        romaji: 'daijoubu desu',
        en: "I'm fine / No thank you",
        note: 'A soft way to decline an offer, like a bag or a receipt.',
      },
      {
        ja: 'お{願|ねが}いします',
        romaji: 'onegaishimasu',
        en: 'Please (when asking for something)',
      },
      {
        ja: '{英語|えいご}を{話|はな}せますか？',
        romaji: 'eigo o hanasemasu ka?',
        en: 'Do you speak English?',
      },
      {
        ja: '{日本語|にほんご}が{少|すこ}しだけ{話|はな}せます',
        romaji: 'nihongo ga sukoshi dake hanasemasu',
        en: 'I only speak a little Japanese',
      },
      {
        ja: '{写真|しゃしん}を{撮|と}ってもいいですか？',
        romaji: 'shashin o tottemo ii desu ka?',
        en: 'May I take a photo?',
        note: 'Ask before photographing people, shops and some temple interiors.',
      },
      {
        ja: '{写真|しゃしん}を{撮|と}っていただけますか？',
        romaji: 'shashin o totte itadakemasu ka?',
        en: 'Could you take a photo of us?',
      },
      {
        ja: 'カードは{使|つか}えますか？',
        romaji: 'kaado wa tsukaemasu ka?',
        en: 'Can I pay by card?',
        note: 'Many small shops and restaurants are still cash only. Ask before you order, and carry yen.',
        answers: [
          { ja: '{現金|げんきん}のみ', en: 'Cash only' },
          { ja: 'カードOK', en: 'Card OK' },
        ],
      },
    ],
  },
  {
    id: 'stuck',
    title: "When I'm Stuck",
    phrases: [
      { ja: '{分|わ}かりません', romaji: 'wakarimasen', en: "I don't understand" },
      {
        ja: 'もう{一度|いちど}お{願|ねが}いします',
        romaji: 'mou ichido onegaishimasu',
        en: 'One more time, please',
      },
      {
        ja: 'ゆっくり{話|はな}してください',
        romaji: 'yukkuri hanashite kudasai',
        en: 'Please speak slowly',
      },
      {
        ja: '{書|か}いていただけますか？',
        romaji: 'kaite itadakemasu ka?',
        en: 'Could you write it down?',
      },
      {
        ja: '{地図|ちず}で{指|さ}していただけますか？',
        romaji: 'chizu de sashite itadakemasu ka?',
        en: 'Could you point to it on the map?',
        note: 'Hold out your phone map with this card.',
      },
      {
        ja: '{翻訳|ほんやく}アプリに{話|はな}していただけますか？',
        romaji: "hon'yaku apuri ni hanashite itadakemasu ka?",
        en: 'Could you speak into my translation app?',
      },
      {
        ja: 'これは{何|なん}ですか？',
        romaji: 'kore wa nan desu ka?',
        en: 'What is this?',
      },
    ],
  },
  {
    id: 'ask-a-local',
    title: 'Ask a Local',
    phrases: [
      {
        ja: 'おすすめは{何|なん}ですか？',
        romaji: 'osusume wa nan desu ka?',
        en: 'What do you recommend?',
        note: 'Works best at small restaurants, where the owner will point to their best dish.',
      },
      {
        ja: 'この{辺|へん}でよく{食|た}べに{行|い}くお{店|みせ}はありますか？',
        romaji: 'kono hen de yoku tabe ni iku omise wa arimasu ka?',
        en: 'Where do you like to eat around here?',
        note: 'Asks where they go themselves, which gets you local places rather than the tourist list.',
      },
      {
        ja: 'この{子|こ}におすすめは{何|なん}ですか？',
        romaji: 'kono ko ni osusume wa nan desu ka?',
        en: "What's good for kids?",
        note: 'Point to your child so they can judge the age. Works for food, places or things to do.',
      },
      {
        ja: '{地元|じもと}の{人|ひと}が{行|い}くお{店|みせ}はありますか？',
        romaji: 'jimoto no hito ga iku omise wa arimasu ka?',
        en: 'Is there a place the locals go?',
      },
      {
        ja: '{安|やす}くて{美味|おい}しいお{店|みせ}はありますか？',
        romaji: 'yasukute oishii omise wa arimasu ka?',
        en: 'Is there a cheap and tasty place nearby?',
      },
      {
        ja: 'この{町|まち}の{名物|めいぶつ}は{何|なん}ですか？',
        romaji: 'kono machi no meibutsu wa nan desu ka?',
        en: "What is this town's local specialty?",
      },
      {
        ja: 'この{辺|へん}で{好|す}きな{場所|ばしょ}はどこですか？',
        romaji: 'kono hen de suki na basho wa doko desu ka?',
        en: 'What is your favorite place around here?',
      },
      {
        ja: '{観光客|かんこうきゃく}があまり{知|し}らない{場所|ばしょ}はありますか？',
        romaji: 'kankoukyaku ga amari shiranai basho wa arimasu ka?',
        en: "Is there somewhere tourists don't usually know about?",
      },
      {
        ja: '{地元|じもと}の{人|ひと}は{休|やす}みの{日|ひ}に{何|なに}をしますか？',
        romaji: 'jimoto no hito wa yasumi no hi ni nani o shimasu ka?',
        en: 'What do people here do on their days off?',
      },
      {
        ja: '{夜|よる}に{行|い}くならどこがおすすめですか？',
        romaji: 'yoru ni iku nara doko ga osusume desu ka?',
        en: 'Where do you recommend going at night?',
      },
    ],
  },
  {
    id: 'directions',
    title: 'Directions',
    phrases: [
      {
        ja: 'トイレはどこですか？',
        romaji: 'toire wa doko desu ka?',
        en: 'Where is the bathroom?',
      },
      {
        ja: '{駅|えき}はどこですか？',
        romaji: 'eki wa doko desu ka?',
        en: 'Where is the station?',
      },
      {
        ja: 'コンビニはどこですか？',
        romaji: 'konbini wa doko desu ka?',
        en: 'Where is a convenience store?',
      },
      {
        ja: 'ATMはどこですか？',
        romaji: 'ee-tii-emu wa doko desu ka?',
        en: 'Where is an ATM?',
        note: 'ATMs in 7-Eleven and Japan Post offices accept most foreign cards.',
      },
      {
        ja: 'コインロッカーはどこですか？',
        romaji: 'koin rokkaa wa doko desu ka?',
        en: 'Where are the coin lockers?',
      },
      {
        ja: 'ここに{行|い}きたいです',
        romaji: 'koko ni ikitai desu',
        en: 'I want to go here',
        note: 'Show the place on your phone with this card.',
      },
      {
        ja: '{歩|ある}いて{行|い}けますか？',
        romaji: 'aruite ikemasu ka?',
        en: 'Can I walk there?',
      },
      {
        ja: 'どのくらいかかりますか？',
        romaji: 'dono kurai kakarimasu ka?',
        en: 'How long does it take?',
        answers: [
          { ja: '5{分|ふん}くらい', en: 'About 5 min' },
          { ja: '15{分|ふん}くらい', en: 'About 15 min' },
          { ja: '30{分|ぷん}{以上|いじょう}', en: '30 min or more' },
        ],
      },
      {
        ja: 'ここはどこですか？',
        romaji: 'koko wa doko desu ka?',
        en: 'Where am I right now?',
      },
      {
        ja: '{道|みち}に{迷|まよ}いました',
        romaji: 'michi ni mayoimashita',
        en: "I'm lost",
      },
    ],
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    phrases: [
      {
        ja: '{二人|ふたり}です',
        romaji: 'futari desu',
        en: 'Two people, please',
        note: 'Or hold up fingers. 1 hitori, 2 futari, 3 sannin, 4 yonin.',
      },
      {
        ja: '{予約|よやく}していません',
        romaji: 'yoyaku shite imasen',
        en: "We don't have a reservation",
      },
      {
        ja: '{待|ま}ち{時間|じかん}はどのくらいですか？',
        romaji: 'machi jikan wa dono kurai desu ka?',
        en: 'How long is the wait?',
        answers: [
          { ja: '5{分|ふん}くらい', en: 'About 5 min' },
          { ja: '15{分|ふん}くらい', en: 'About 15 min' },
          { ja: '30{分|ぷん}{以上|いじょう}', en: '30 min or more' },
        ],
      },
      {
        ja: '{英語|えいご}のメニューはありますか？',
        romaji: 'eigo no menyuu wa arimasu ka?',
        en: 'Do you have an English menu?',
      },
      {
        ja: 'これをください',
        romaji: 'kore o kudasai',
        en: 'This one, please',
        note: 'Point at the menu or the plastic food display.',
      },
      {
        ja: 'これを{二|ふた}つください',
        romaji: 'kore o futatsu kudasai',
        en: 'Two of these, please',
      },
      { ja: 'お{水|みず}をください', romaji: 'omizu o kudasai', en: 'Water, please' },
      { ja: 'お{箸|はし}をください', romaji: 'ohashi o kudasai', en: 'Chopsticks, please' },
      {
        ja: 'お{会計|かいけい}お{願|ねが}いします',
        romaji: 'okaikei onegaishimasu',
        en: 'The check, please',
      },
      {
        ja: '{別々|べつべつ}に{払|はら}えますか？',
        romaji: 'betsubetsu ni haraemasu ka?',
        en: 'Can we pay separately?',
      },
      {
        ja: '{持|も}ち{帰|かえ}りできますか？',
        romaji: 'mochikaeri dekimasu ka?',
        en: 'Can I get this to go?',
      },
      {
        ja: 'ごちそうさまでした。{美味|おい}しかったです',
        romaji: 'gochisousama deshita. oishikatta desu',
        en: 'Thank you for the meal. It was delicious',
        note: 'Say it on the way out. There is no tipping in Japan.',
      },
    ],
  },
  {
    id: 'diet',
    title: 'Allergies & Diet',
    phrases: [
      {
        ja: '{食|た}べ{物|もの}のアレルギーがあります',
        romaji: 'tabemono no arerugii ga arimasu',
        en: 'I have a food allergy',
        note: 'For a serious allergy, show the card rather than saying it: spoken food names get misheard.',
      },
      {
        ja: 'ピーナッツアレルギーです',
        romaji: 'piinattsu arerugii desu',
        en: "I'm allergic to peanuts",
      },
      {
        ja: 'ナッツ{類|るい}アレルギーです',
        romaji: 'nattsu-rui arerugii desu',
        en: "I'm allergic to tree nuts",
      },
      {
        ja: 'えび・かにアレルギーです',
        romaji: 'ebi kani arerugii desu',
        en: "I'm allergic to shellfish (shrimp, crab)",
      },
      {
        ja: 'そばアレルギーです',
        romaji: 'soba arerugii desu',
        en: "I'm allergic to buckwheat (soba)",
      },
      {
        ja: '{小麦|こむぎ}アレルギーです',
        romaji: 'komugi arerugii desu',
        en: "I'm allergic to wheat",
      },
      {
        ja: '{卵|たまご}アレルギーです',
        romaji: 'tamago arerugii desu',
        en: "I'm allergic to eggs",
      },
      {
        ja: '{乳製品|にゅうせいひん}アレルギーです',
        romaji: 'nyuuseihin arerugii desu',
        en: "I'm allergic to dairy",
      },
      {
        ja: 'これに{肉|にく}は{入|はい}っていますか？',
        romaji: 'kore ni niku wa haitte imasu ka?',
        en: 'Is there meat in this?',
        answers: [
          { ja: '{肉|にく}が{入|はい}っています', en: 'Has meat' },
          { ja: '{魚|さかな}のだしが{入|はい}っています', en: 'No meat, but fish stock (dashi)' },
          { ja: '{肉|にく}も{魚|さかな}も{入|はい}っていません', en: 'No meat or fish' },
        ],
      },
      {
        ja: 'ベジタリアンです。{肉|にく}と{魚|さかな}は{食|た}べられません',
        romaji: 'bejitarian desu. niku to sakana wa taberaremasen',
        en: "I'm vegetarian. I can't eat meat or fish",
      },
      {
        ja: '{魚|さかな}のだしも{食|た}べられません',
        romaji: 'sakana no dashi mo taberaremasen',
        en: "I can't eat fish stock (dashi) either",
        note: 'Most soups, noodle broths and sauces use fish-based dashi.',
      },
      {
        ja: '{豚肉|ぶたにく}は{食|た}べられません',
        romaji: 'butaniku wa taberaremasen',
        en: "I can't eat pork",
      },
      {
        ja: 'お{酒|さけ}は{飲|の}めません',
        romaji: 'osake wa nomemasen',
        en: "I don't drink alcohol",
      },
      {
        ja: '{辛|から}いものは{苦手|にがて}です',
        romaji: 'karai mono wa nigate desu',
        en: "I can't handle spicy food",
      },
      {
        ja: 'これはどのくらい{辛|から}いですか？',
        romaji: 'kore wa dono kurai karai desu ka?',
        en: 'How spicy is this?',
        answers: [
          { ja: '{辛|から}くない', en: 'Not spicy' },
          { ja: '{少|すこ}し{辛|から}い', en: 'A little spicy' },
          { ja: 'とても{辛|から}い', en: 'Very spicy' },
        ],
      },
    ],
  },
  {
    id: 'shopping',
    title: 'Shopping & Money',
    phrases: [
      {
        ja: 'これはいくらですか？',
        romaji: 'kore wa ikura desu ka?',
        en: 'How much is this?',
      },
      {
        ja: '{金額|きんがく}を{見|み}せていただけますか？',
        romaji: 'kingaku o misete itadakemasu ka?',
        en: 'Could you show me the price (on a calculator or screen)?',
      },
      {
        ja: '{免税|めんぜい}できますか？',
        romaji: 'menzei dekimasu ka?',
        en: 'Can I buy this tax-free?',
        note: 'Bring your passport.',
        answers: [
          { ja: 'できます', en: 'Yes' },
          { ja: '{金額|きんがく}が{足|た}りません', en: 'Not enough spent yet' },
          { ja: 'できません', en: 'No' },
        ],
      },
      { ja: '{見|み}ているだけです', romaji: 'mite iru dake desu', en: "I'm just looking" },
      {
        ja: '{試着|しちゃく}してもいいですか？',
        romaji: 'shichaku shite mo ii desu ka?',
        en: 'May I try this on?',
      },
      {
        ja: '{他|ほか}のサイズはありますか？',
        romaji: 'hoka no saizu wa arimasu ka?',
        en: 'Do you have another size?',
      },
      { ja: 'これにします', romaji: 'kore ni shimasu', en: "I'll take this one" },
      { ja: '{袋|ふくろ}をください', romaji: 'fukuro o kudasai', en: 'A bag, please' },
      {
        ja: '{袋|ふくろ}はいりません',
        romaji: 'fukuro wa irimasen',
        en: "I don't need a bag",
      },
      {
        ja: '{温|あたた}めてください',
        romaji: 'atatamete kudasai',
        en: 'Please heat it up',
        note: 'Convenience store bento and snacks.',
      },
    ],
  },
  {
    id: 'transport',
    title: 'Trains & Taxis',
    phrases: [
      {
        ja: 'この{電車|でんしゃ}はここに{行|い}きますか？',
        romaji: 'kono densha wa koko ni ikimasu ka?',
        en: 'Does this train go here?',
        note: 'Show the station name on your phone with this card.',
        answers: [
          { ja: '{行|い}きます', en: 'Yes, it goes there' },
          { ja: '{乗|の}り{換|か}えが{必要|ひつよう}です', en: 'You need to transfer' },
          { ja: '{行|い}きません', en: 'No' },
        ],
      },
      {
        ja: '{何番線|なんばんせん}ですか？',
        romaji: 'nan-bansen desu ka?',
        en: 'Which platform is it?',
      },
      {
        ja: '{切符|きっぷ}はどこで{買|か}えますか？',
        romaji: 'kippu wa doko de kaemasu ka?',
        en: 'Where can I buy a ticket?',
      },
      {
        ja: '{乗|の}り{換|か}えはどこですか？',
        romaji: 'norikae wa doko desu ka?',
        en: 'Where do I transfer?',
      },
      {
        ja: '{次|つぎ}の{駅|えき}は{何|なん}ですか？',
        romaji: 'tsugi no eki wa nan desu ka?',
        en: 'What is the next station?',
      },
      {
        ja: 'ICカードのチャージはどこでできますか？',
        romaji: 'ai-shii kaado no chaaji wa doko de dekimasu ka?',
        en: 'Where can I top up my IC card (Suica / PASMO)?',
      },
      {
        ja: 'タクシー{乗|の}り{場|ば}はどこですか？',
        romaji: 'takushii noriba wa doko desu ka?',
        en: 'Where is the taxi stand?',
      },
      {
        ja: 'この{住所|じゅうしょ}までお{願|ねが}いします',
        romaji: 'kono juusho made onegaishimasu',
        en: 'To this address, please',
        note: 'Show the address on your phone. Taxi doors open and close by themselves.',
      },
      {
        ja: 'ここで{止|と}めてください',
        romaji: 'koko de tomete kudasai',
        en: 'Please stop here',
      },
    ],
  },
  {
    id: 'hotel',
    title: 'Hotel',
    phrases: [
      {
        ja: '{予約|よやく}しています。チェックインお{願|ねが}いします',
        romaji: 'yoyaku shite imasu. chekkuin onegaishimasu',
        en: 'I have a reservation. Check-in, please',
      },
      {
        ja: '{荷物|にもつ}を{預|あず}かっていただけますか？',
        romaji: 'nimotsu o azukatte itadakemasu ka?',
        en: 'Could you hold my luggage?',
      },
      {
        ja: 'Wi-Fiのパスワードは{何|なん}ですか？',
        romaji: 'waifai no pasuwaado wa nan desu ka?',
        en: 'What is the Wi-Fi password?',
      },
      {
        ja: 'チェックアウトは{何時|なんじ}ですか？',
        romaji: 'chekkuauto wa nanji desu ka?',
        en: 'What time is check-out?',
        answers: [
          { ja: '10{時|じ}', en: '10:00' },
          { ja: '11{時|じ}', en: '11:00' },
          { ja: '12{時|じ}', en: '12:00' },
        ],
      },
      {
        ja: '{朝食|ちょうしょく}は{何時|なんじ}からですか？',
        romaji: 'choushoku wa nanji kara desu ka?',
        en: 'What time does breakfast start?',
        answers: [
          { ja: '6{時|じ}{半|はん}', en: '6:30' },
          { ja: '7{時|じ}', en: '7:00' },
          { ja: '7{時|じ}{半|はん}', en: '7:30' },
        ],
      },
      {
        ja: '{朝食|ちょうしょく}は{料金|りょうきん}に{含|ふく}まれていますか？',
        romaji: 'choushoku wa ryoukin ni fukumarete imasu ka?',
        en: 'Is breakfast included in the price?',
        answers: [
          { ja: '{含|ふく}まれています', en: 'Included' },
          { ja: '{別料金|べつりょうきん}です', en: 'Extra charge' },
          { ja: '{素泊|すど}まりです', en: 'Room only, no meals' },
        ],
      },
      {
        ja: 'ここで{夕食|ゆうしょく}は{食|た}べられますか？',
        romaji: 'koko de yuushoku wa taberaremasu ka?',
        en: 'Can I have dinner here?',
        note: 'Ryokan often serve dinner only if it was booked with the room; business hotels usually have none.',
        answers: [
          { ja: 'できます', en: 'Yes' },
          { ja: '{予約|よやく}が{必要|ひつよう}です', en: 'Only if booked ahead' },
          { ja: 'できません', en: 'No' },
        ],
      },
      {
        ja: 'タクシーを{呼|よ}んでいただけますか？',
        romaji: 'takushii o yonde itadakemasu ka?',
        en: 'Could you call me a taxi?',
      },
      {
        ja: '{部屋|へや}に{鍵|かぎ}を{置|お}き{忘|わす}れました',
        romaji: 'heya ni kagi o okiwasuremashita',
        en: 'I left my key in the room',
      },
    ],
  },
  {
    id: 'emergency',
    title: 'Emergency & Health',
    phrases: [
      { ja: '{助|たす}けてください', romaji: 'tasukete kudasai', en: 'Help me, please!' },
      {
        ja: '{救急車|きゅうきゅうしゃ}を{呼|よ}んでください',
        romaji: 'kyuukyuusha o yonde kudasai',
        en: 'Please call an ambulance',
        note: 'Ambulance and fire: 119. Free from any phone.',
      },
      {
        ja: '{警察|けいさつ}を{呼|よ}んでください',
        romaji: 'keisatsu o yonde kudasai',
        en: 'Please call the police',
        note: 'Police: 110.',
      },
      {
        ja: '{病院|びょういん}はどこですか？',
        romaji: 'byouin wa doko desu ka?',
        en: 'Where is a hospital?',
      },
      {
        ja: '{英語|えいご}が{話|はな}せるお{医者|いしゃ}さんはいますか？',
        romaji: 'eigo ga hanaseru oishasan wa imasu ka?',
        en: 'Is there a doctor who speaks English?',
      },
      {
        ja: '{薬局|やっきょく}はどこですか？',
        romaji: 'yakkyoku wa doko desu ka?',
        en: 'Where is a pharmacy?',
      },
      {
        ja: '{気分|きぶん}が{悪|わる}いです',
        romaji: 'kibun ga warui desu',
        en: 'I feel sick',
      },
      {
        ja: 'ここが{痛|いた}いです',
        romaji: 'koko ga itai desu',
        en: 'It hurts here',
        note: 'Point to where it hurts.',
      },
      {
        ja: '{交番|こうばん}はどこですか？',
        romaji: 'kouban wa doko desu ka?',
        en: 'Where is the police box?',
        note: 'Koban are small police posts near most stations; they also help with directions.',
      },
      {
        ja: '{財布|さいふ}をなくしました',
        romaji: 'saifu o nakushimashita',
        en: 'I lost my wallet',
      },
      {
        ja: 'パスポートをなくしました',
        romaji: 'pasupooto o nakushimashita',
        en: 'I lost my passport',
      },
    ],
  },
];

/** Every card numbered 1, 2, 3… in page order, so numbers never have gaps. */
export const PHRASE_CARD_GROUPS: PhraseCardGroup[] = (() => {
  let no = 0;
  return GROUPS.map((g) => ({ ...g, phrases: g.phrases.map((p) => ({ ...p, no: ++no })) }));
})();
