// 샤샤의 장미 정원 상자 (id 3) — 꽃 테마 의상 40종 (남 20 · 여 20)
// ⚠ index.html 에서 mystery.js 다음에 로드되어야 합니다 (배열 순서 = 상자 id)

GACHA_BOXES.push({
  id: 3,
  name: '샤샤의 장미 정원 상자',
  icon: '🌹',
  cost: 3000,
  isMystery: false,
  description: '꽃을 테마로 한 의상 상자입니다.',
  items: [
    // --- SSR ---
    {
      id: 'ros_ssr_f_velvet_desire',
      name: '진홍 장미의 고백 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🌹',
      description: '크림슨 벨벳 보디스 위로 입체 장미가 허리를 감싸 피어나는 오프숄더 코르셋 미니드레스에 루비 초커와 황금 숄더 체인을 더한 룩입니다.',
      prompt: 'crimson red off shoulder corset mini dress, sculpted black velvet bodice, oversized three dimensional crimson roses blooming around the waist, ruby gemstone choker, delicate gold shoulder chains, black lace gloves, layered asymmetrical sheer petal skirt, jeweled rose brooches, intricate floral lace embroidery, luxurious ornamental details'
    },
    {
      id: 'ros_ssr_f_midnight_garden',
      name: '자정의 비밀 정원 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🖤',
      description: '에메랄드 그린과 블랙 레이스가 어우러진 이브닝 가운에 검은 장미 코르사주와 황금 가시 자수를 새긴 바로크풍 드레스입니다.',
      prompt: 'deep emerald green and black lace evening gown, fitted black rose corset bodice, intricate golden thorn embroidery, oversized black rose waist ornaments, emerald gemstone brooches, jeweled ornamental waist belt, delicate gold vine chains, dramatic high slit, sheer lace panels, elaborate baroque decorations'
    },
    {
      id: 'ros_ssr_f_tulip_reverie',
      name: '붉은 튤립의 꿈결 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🌷',
      description: '진홍색과 아이보리 꽃잎 패널이 겹겹이 몸을 감싸는 튤립 꽃봉오리 실루엣의 쿠튀르 미니드레스입니다. 진주 벨트와 황금 체인이 우아함을 더합니다.',
      prompt: 'two-tone palette, vivid crimson red and warm ivory, elaborate couture mini dress, sculpted off-shoulder neckline with softly folded satin edges, structured sweetheart bodice with curved corset boning, overlapping petal-shaped fabric panels wrapping diagonally around the torso, rounded tulip-bud silhouette, fitted waist with intricate curved seam construction, voluminous layered skirt composed of individually folded petal-like panels, alternating short and long curved hems, delicate ivory tulle underskirt peeking through the outer layers, softly gathered satin texture, pearl-encrusted waist belt with tiny gold settings, fine double-layered gold chains draped asymmetrically across the hips, miniature three-dimensional ribbon brooch pinned at the shoulder, delicate pearl strands attached to the neckline, fitted ivory lace gloves with scalloped edges, tiny jeweled buttons along the back closure, intricate gold thread embroidery following the corset seams, subtle crystal accents scattered across the fabric folds, elegant satin sheen, highly detailed garment construction, luxurious ornamental finishing'
    },
    {
      id: 'ros_ssr_f_hydrangea_haze',
      name: '파우더 블루 수국의 여왕 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🪻',
      description: '연보라와 파우더 블루 시폰이 수국 송이처럼 층층이 흘러내리는 몽환적인 가운입니다. 이슬 같은 크리스털 비즈가 곳곳에서 반짝입니다.',
      prompt: 'two-tone palette, muted lavender and powder blue, ethereal layered chiffon gown, softly structured fitted bodice with a gently draped sweetheart neckline, translucent powder-blue organza overlay crossing diagonally over the torso, asymmetrical waistline with gathered fabric folds, cascading rounded tiers of chiffon arranged in clustered layers around the skirt, airy petal-like ruffles concentrated over one shoulder, long sheer sleeves with gathered upper arms and narrow embellished cuffs, one voluminous draped sleeve balanced by a delicate exposed shoulder line, layered tulle underskirt creating a floating silhouette, crystal bead clusters arranged like tiny droplets across the bodice and sleeve edges, pearl waist chain with dangling teardrop charms, silver filigree brooch at the hip, fine glass-bead embroidery following the diagonal fabric folds, translucent lace inserts, delicate silver threadwork along the hem, narrow satin ribbon fastening at the back, luminous organza and chiffon textures, intricate couture layering and ornamental details'
    },
    {
      id: 'ros_ssr_m_crimson_thorn',
      name: '와인 새틴 가시장미 정장 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🍷',
      description: '버건디 새틴 셔츠에 블랙 코르셋 벨트를 두르고, 어깨 위 입체 장미와 황금 가시 체인으로 화려함을 더한 룩입니다.',
      prompt: 'deep burgundy satin shirt, plunging open neckline, black ornamental corset waist belt, oversized three dimensional crimson rose on one shoulder, intricate gold thorn chains draped across the chest, ruby gemstone brooches, dangling waist chains, sheer black lace cuffs, elaborate floral embroidery, slim black tailored trousers, highly elaborate costume design, luxurious gemstone settings, ornate metallic filigree'
    },
    {
      id: 'ros_ssr_m_poison_garden',
      name: '에메랄드 독화원 정장 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🍃',
      description: '에메랄드 벨벳 웨이스트코트에 황금 덩굴 장미 자수와 에메랄드 장미 브로치를 매치한 바로크풍 정원사의 룩입니다.',
      prompt: 'emerald green velvet waistcoat, glossy black silk shirt, deep V neckline, elaborate gold climbing rose embroidery, oversized emerald rose brooch, jeweled ornamental shoulder chains, antique gold buttons, decorative gold waist clasp, black tailored trousers, intricate baroque detailing, luxurious gemstone embellishments'
    },
    {
      id: 'ros_ssr_m_ivory_calla',
      name: '흑백 칼라 귀공자 정장 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🤍',
      description: '칼라 릴리처럼 가슴을 가로지르는 비대칭 라펠의 블랙 재킷에 아이보리 실크 셔츠와 황금 웨이스트 체인을 더한 포멀 룩입니다.',
      prompt: 'two-tone palette, deep black and warm ivory, sharply tailored formal ensemble, black fitted jacket with elongated sculptural asymmetrical lapels, one lapel forming a long curved fold sweeping diagonally across the chest, ivory silk shirt with a high softly open collar and concealed button placket, narrow flowing necktie panel tucked beneath the jacket and extending slightly below the waist, precisely shaped torso with clean vertical contour seams, layered folded fabric accent at one hip, structured shoulders with a narrow waist, straight tailored trousers with a subtle front crease, fine gold waist chain draped from a side button to a small ornamental clasp, pearl cufflinks set in polished metal, sculptural gold brooch securing the lapel fold, fine ivory piping along the jacket edge, decorative buttons with engraved centers, delicate embroidery along the cuffs and lapel tips, satin sheen against matte suiting fabric, elegant elongated proportions, precise couture tailoring and understated ornamentation'
    },
    {
      id: 'ros_ssr_m_scarlet_poppy',
      name: '양귀비 왕국의 군주 예복 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🌺',
      description: '블랙 벨벳 재킷과 스칼렛 새틴 셔츠에 꽃잎처럼 겹친 페플럼과 황금 견장을 더한 드라마틱한 예복 룩입니다.',
      prompt: 'two-tone palette, saturated scarlet red and deep black, dramatic velvet-and-satin formal ensemble, fitted black velvet jacket with a structured shoulder line and sharply shaped waist, scarlet satin shirt with a softly open collar and narrow concealed placket, short flared peplum panels extending from the waist, layered curved fabric tabs overlapping like folded petals, asymmetrical panel lengths creating movement around the hips, tailored black trousers with a narrow silhouette and pressed front crease, ornate gold shoulder ornaments with fine engraved detailing, decorative gold buttons arranged in a double row, ruby centerpiece brooch at the chest, narrow black ribbon tie secured by a small metal clasp, black lace cuffs extending just beyond the jacket sleeves, delicate layered chains crossing from the lapel to the waist, small red gemstone accents set into gold fittings, intricate gold embroidery following the jacket seams and peplum edges, velvet texture contrasted with glossy satin, dramatic yet refined formal styling, detailed ornamental construction'
    },
    // --- SR ---
    {
      id: 'ros_sr_f_champagne_rose',
      name: '샴페인 골드 장미 드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🥂',
      description: '샴페인 골드 새틴 슬립 드레스에 더스티 핑크 장미 장식과 진주 숄더 체인이 흐르는 우아한 룩입니다.',
      prompt: 'champagne gold satin slip dress, dusty pink rose appliques on delicate shoulder straps, deep open back, cascading pearl shoulder chains, crystal waist belt, dangling pearl ornaments, elegant thigh high slit, intricate floral lace trim, tiny rose gemstone decorations, flowing silk fabric, refined luxury details'
    },
    {
      id: 'ros_sr_f_lilac_thorn',
      name: '라일락 가시 코르셋 미니드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '💜',
      description: '한쪽 어깨를 조각 같은 라벤더 장미가 덮은 미니드레스에 실버 코르셋과 크리스털 체인을 더한 미래적 쿠튀르입니다.',
      prompt: 'lavender mini dress, asymmetrical one shoulder silhouette, oversized sculptural lavender rose covering one shoulder, silver metallic corset detailing, cascading silver crystal chains, jeweled rose choker, translucent layered petal fabric, delicate gemstone brooches, intricate silver filigree, decorative thigh straps, luxurious futuristic couture'
    },
    {
      id: 'ros_sr_f_blue_temptation',
      name: '사파이어 장미 이브닝 드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '💙',
      description: '로열블루 벨벳 가운에 허리의 블랙 장미 코르사주, 블랙 시폰 드레이프와 실버 크리스털 장식을 더한 룩입니다.',
      prompt: 'royal blue velvet gown, black rose corsage at the waist, elegant off shoulder neckline, fitted bodice, elaborate silver crystal shoulder ornaments, black pearl chains, flowing black chiffon drapes, high slit, blue rose embroidery, jeweled floral clasps, intricate silver thorn details, dramatic luxurious silhouette'
    },
    {
      id: 'ros_sr_f_calla_noir',
      name: '누아르 칼라 새틴 드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🕯️',
      description: '칼라 릴리를 닮은 아이보리 새틴 드레이프가 어깨를 휘감고 블랙 레이스로 마무리한 조각적인 새틴 가운입니다.',
      prompt: 'two-tone palette, rich ivory and deep black, sophisticated sculptural satin gown, sleek fitted silhouette with a sharply defined waist, asymmetrical neckline formed by a broad curved fold of ivory satin, one shoulder wrapped in a long calla-like drape that curves diagonally across the chest and falls toward the hip, precisely tailored bodice with smooth contour seams, elegant overlapping fabric panels creating an elongated silhouette, narrow high slit partially veiled by a floating black outer panel, sculpted folded satin accent at one hip, black sheer lace inset at the side waist, delicate black pearl choker with a gold centerpiece, fine gold chain belt resting low on the waist, long geometric earrings, polished gold brooch securing the shoulder drape, fitted lace gloves with subtle scalloped edges, pearl-tipped fastening details, fine metallic embroidery tracing the neckline and side seams, glossy satin contrasted with matte lace, refined dramatic couture construction'
    },
    {
      id: 'ros_sr_f_poppy_fever',
      name: '주홍 양귀비 고딕 드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '❤️',
      description: '스칼렛 새틴 패널과 블랙 레이스를 겹친 낭만 고딕 코르셋 드레스에 붉은 리본 레이싱과 루비 브로치가 포인트입니다.',
      prompt: 'two-tone palette, vivid scarlet red and jet black, dramatic romantic-gothic corset dress, structured fitted bodice with visible curved boning and a sharply defined waist, sweetheart neckline framed by narrow black lace, layered scarlet satin panels crossing over the corset front, dramatic asymmetrical flared skirt built from overlapping translucent organza and tulle panels, one side cut shorter with curved scalloped layers while the opposite side falls into a longer trailing drape, sculptural gathered fabric concentrated at the hip, sheer black lace sleeves fitted along the forearms with delicate scalloped cuffs, red satin ribbon lacing threaded through small metal eyelets along the corset seams, black lace underskirt visible between the outer layers, ruby centerpiece brooch at the neckline, black velvet ribbon choker, fine jeweled chains draped diagonally across the waist, tiny red gemstone drops, ornate embroidery following the corset boning, delicate lace trim along the skirt edges, glossy satin contrasted with transparent fabric, elaborate layered construction and intricate finishing'
    },
    {
      id: 'ros_sr_f_daisy_picnic',
      name: '버터 옐로 데이지 피크닉 원피스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🌼',
      description: '버터 옐로 피너포어 보디스에 화이트 퍼프 블라우스와 레이스 칼라를 매치한 사랑스러운 데이지 소풍 룩입니다.',
      prompt: 'two-tone palette, butter yellow and soft porcelain white, romantic playful couture ensemble, fitted white blouse with a softly squared neckline and delicate front pleating, voluminous puff sleeves gathered at the shoulder and finished with layered scalloped cuffs, rounded oversized lace collar with fine eyelet detailing, structured butter-yellow pinafore bodice with curved princess seams and a softly defined waist, full flared skirt with alternating rounded panels that create a light petal-like outline, layered white lace underskirt visible beneath the hem, fine embroidered edging along the skirt panels, wide satin sash fitted at the waist and tied into a dimensional bow at the back, pearl-trimmed neckline, tiny yellow gemstone buttons arranged down the bodice, small enamel brooch at the collar, delicate pearl bracelet, miniature ribbon loops and dangling charms, decorative pintuck details, subtle botanical-inspired stitching, crisp cotton contrasted with soft satin and airy lace, intricate finishing throughout'
    },
    {
      id: 'ros_sr_m_ivory_bloom',
      name: '백장미 코르사주 셔츠룩 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🕊️',
      description: '아이보리 실크 셔츠에 차콜 메시를 덧입고 쇄골을 따라 아이보리 장미 코르사주와 진주 체인을 늘어뜨린 룩입니다.',
      prompt: 'ivory fitted silk shirt, charcoal sheer mesh overlay, asymmetrical open neckline, large ivory rose corsage along the collarbone, cascading pearl chains, silver flower bud brooches, crystal buttons, ornate silver vine embroidery, decorative asymmetrical waist drapes, fitted charcoal trousers, intricate lacework, exquisite embroidery, delicate metallic ornaments'
    },
    {
      id: 'ros_sr_m_frozen_rose',
      name: '블루 서리장미 실크 셔츠룩 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '❄️',
      description: '더스티 블루 실크 셔츠에 실버 장미 자수와 얼음 결정 장미 브로치를 더한 서리꽃 같은 룩입니다.',
      prompt: 'dusty blue flowing silk shirt, asymmetrical deep neckline, silver rose embroidery, oversized icy crystal rose brooch, translucent dangling bead chains, silver filigree waist ornaments, delicate crystal buttons, flowing asymmetrical fabric panels, wide leg tailored trousers, elaborate frost flower embellishments, intricate silver details'
    },
    {
      id: 'ros_sr_m_scarlet_venom',
      name: '스칼렛 장미 하네스 가죽 재킷룩 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🥀',
      description: '크롭 블랙 레더 재킷 위로 스칼렛 장미 하네스와 가시 모양 버클을 두른 거친 매력의 룩입니다.',
      prompt: 'cropped black leather jacket, fitted black sleeveless top, elaborate scarlet rose harness across the torso, red gemstone studs, thorn shaped metallic buckles, rose shaped zipper ornaments, layered silver chains, decorative leather straps, embroidered red thorn motifs, slim black leather trousers, edgy luxurious styling'
    },
    {
      id: 'ros_sr_m_tulip_dandy',
      name: '버건디 튤립 신사 정장 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🎩',
      description: '버건디 웨이스트코트와 크림 랩 셔츠에 꽃봉오리처럼 둥근 페플럼을 더한 낭만적인 댄디 룩입니다.',
      prompt: 'two-tone palette, deep burgundy and warm cream, refined romantic tailored ensemble, softly folded cream wrap-front shirt with an overlapping V-shaped front and narrow concealed fastening, burgundy waistcoat with a gently curved neckline and sculpted fitted waist, curved seam panels shaping the torso, layered peplum-like fabric tabs extending slightly over the hips to create a rounded bud-like outline, structured shoulders with softly gathered sleeve heads, narrow cuffs finished with pearl cufflinks, high-waisted tailored trousers with front pleats and clean pressed creases, small cream ribbon necktie secured by an ornate gold pin, fine gold chain running from the vest pocket to a decorative waist button, engraved gold buttons arranged along the vest front, miniature sculptural brooch at the collar, delicate embroidery tracing the vest edges and curved seams, cream piping along the lapels, subtle satin-backed fabric accents, polished tailoring cloth, elaborate yet balanced decorative construction'
    },
    {
      id: 'ros_sr_m_lavender_dusk',
      name: '라벤더 황혼 코트 정장 (공용)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🌆',
      description: '라일락 롱코트에 차콜 하이넥 셔츠를 맞추고 은빛 자수를 흘린, 길고 우아한 테일러드 룩입니다.',
      prompt: 'two-tone palette, muted lilac and charcoal gray, elegant elongated tailored ensemble, long lilac coat with a fluid straight silhouette and softly structured shoulders, elongated curved lapels with charcoal facing, precise vertical seam panels shaping the torso, fitted charcoal high-neck shirt with a narrow folded collar, layered lilac waistcoat featuring overlapping front panels and a subtly curved hem, narrow waist fastening with small ornamental buttons, long coat tails with a split back vent and softly weighted edges, slim charcoal tailored trousers with sharp front creases, fine silver thread embroidery running along the lapels, cuffs and coat hem, amethyst-toned jeweled brooch at the chest, delicate pearl chains connecting two vest buttons, engraved silver buttons, lace inset beneath the shirt cuffs, narrow decorative straps at the waist, subtle pleating at the back yoke, smooth wool-like fabric contrasted with satin accents, intricate ornamental stitching, restrained luxurious detailing'
    },
    {
      id: 'ros_sr_m_sunny_daze',
      name: '레몬 크림 니트 베스트룩 (공용)',
      category: 'outfit',
      rarity: 'SR',
      icon: '☀️',
      description: '레몬 옐로 니트 베스트와 크림 셔츠, 케이블 니트 무늬가 포인트인 산뜻한 프레피 룩입니다.',
      prompt: 'two-tone palette, bright lemon yellow and soft cream, playful polished preppy ensemble, crisp cream shirt with a softly rounded collar and narrow front placket, gently puffed sleeve heads tapering into fitted cuffs, lemon-yellow knit vest with a curved neckline and precisely ribbed edges, delicate cable-knit panels running vertically down the front, rounded embroidered details arranged along the collar and vest hem, fitted waist with a narrow cream belt and small gold buckle, tailored high-waisted shorts with double front pleats, clean cuffed hems and decorative side tabs, slim ribbon tie secured with a tiny enamel brooch, pearl buttons down the shirt front, miniature gold chain attached to the vest pocket, scalloped trim along the vest edges, fine tonal stitching around the pockets, small embroidered accents near the cuffs, layered collar tabs, decorative metal button details, soft knit texture contrasted with crisp cotton tailoring, carefully finished playful silhouette'
    },
    // --- R ---
    {
      id: 'ros_r_f_rosy_ribbon',
      name: '분홍 장미 리본 원피스 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '🎀',
      description: '베이비 핑크 퍼프 드레스에 입체 장미 리본과 레이스 칼라, 진주 목걸이를 더한 로맨틱 룩입니다.',
      prompt: 'baby pink puff sleeve mini dress, cream lace collar, oversized three dimensional rose ribbon at the waist, cascading pearl necklace, flower shaped gemstone brooch, layered petal shaped skirt, delicate white lace trim, miniature rose buttons, dangling ribbon tails, ornate floral embroidery, charming romantic silhouette'
    },
    {
      id: 'ros_r_f_lemon_garden',
      name: '레몬 옐로 장미 자수 원피스 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '🍋',
      description: '레몬 옐로 민소매 드레스에 세이지 그린 리본 벨트와 꽃잎 러플 밑단을 더한 싱그러운 정원 룩입니다.',
      prompt: 'soft lemon yellow sleeveless dress, sage green oversized ribbon waist belt, delicate rose embroidery, layered petal ruffle hem, tiny butterfly brooches, dangling pearl chains, miniature flower bud beads, green leaf shaped buttons, scalloped lace trim, whimsical botanical ornaments'
    },
    {
      id: 'ros_r_f_violet_candy',
      name: '제비꽃 리본 캔디룩 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '🍬',
      description: '라벤더 블라우스에 큼직한 화이트 리본, 플리츠 미니스커트와 하트 보석을 매치한 사탕 같은 룩입니다.',
      prompt: 'lavender blouse with oversized white ribbon bow, delicate lace collar, white pearl button details, lavender pleated mini skirt, violet rose brooch, cascading pearl waist chain, heart shaped gemstone ornaments, decorative floral lace socks, layered ribbon details, elaborate romantic embellishments'
    },
    {
      id: 'ros_r_f_sky_blossom',
      name: '하늘색 장미 코르사주 오프숄더룩 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '☁️',
      description: '스카이블루 오프숄더 블라우스에 버터 옐로 꽃잎 스커트와 하늘색 장미 코르사주를 더한 룩입니다.',
      prompt: 'sky blue off shoulder blouse, butter yellow layered petal skirt, oversized sky blue rose corsage, tiny golden star beads, cascading pearl shoulder ornaments, delicate ribbon straps, flower shaped buttons, scalloped lace edges, decorative crystal droplets, whimsical floral details'
    },
    {
      id: 'ros_r_f_coral_fairy',
      name: '코랄 오렌지 꽃잎 요정 드레스 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '🧚',
      description: '코랄 오렌지 리본 미니드레스에 민트 레이스와 장미 꽃잎 소매를 더한 꽃요정 룩입니다.',
      prompt: 'coral orange ribbon mini dress, mint green lace overlay, three dimensional rose petal sleeves, layered flower shaped skirt, pearl embellished waist belt, tiny rosebud brooches, delicate butterfly charms, miniature dangling crystal beads, scalloped lace edges, oversized floral ribbon, elaborate whimsical ornaments'
    },
    {
      id: 'ros_r_f_tulip_pop',
      name: '빨간 튤립 벌룬 후디룩 (공용)',
      category: 'outfit',
      rarity: 'R',
      icon: '🎈',
      description: '튤립 레드와 아이보리의 풍선 후디에 벌룬 쇼츠, 레트로 스니커즈를 매치한 오버사이즈 스트리트 룩입니다.',
      prompt: 'two-tone palette, vivid tulip red and creamy ivory, oversized balloon hoodie with an exaggerated rounded silhouette, dropped shoulders, extremely wide sleeves gathered at the wrists, oversized hood with contrasting ivory lining, curved color-block panels across the torso, cropped front hem with an elongated rounded back hem, layered ribbed inner shirt peeking out underneath, voluminous balloon shorts with gathered leg openings, decorative drawstrings with rounded metal tips, oversized patch pockets, small embroidered tulip emblem on the chest, contrast piping following the curved garment panels, thick cotton fleece, soft padded fabric sections, striped knee-high socks, chunky retro sneakers, playful oversized proportions, layered casual streetwear styling'
    },
    {
      id: 'ros_r_m_strawberry_rose',
      name: '딸기 우유 장미 니트룩 (공용)',
      category: 'outfit',
      rarity: 'R',
      icon: '🍓',
      description: '딸기 핑크 니트 카디건에 크림 셔츠와 장미 리본 타이를 더한 달콤한 룩입니다.',
      prompt: 'strawberry pink fluffy knit cardigan, cream white collared shirt, oversized rose ribbon tie, pearl buttons, heart shaped gemstone brooch, tiny rose embroidery, flower shaped decorative clasps, dangling miniature bell charms, cream pleated shorts, delicate lace trim, charming romantic details'
    },
    {
      id: 'ros_r_m_mint_petal',
      name: '민트 꽃잎 니트 조끼룩 (공용)',
      category: 'outfit',
      rarity: 'R',
      icon: '🌿',
      description: '민트 그린 니트 조끼에 라벤더 퍼프 셔츠와 꽃잎 모양 칼라를 매치한 산뜻한 룩입니다.',
      prompt: 'mint green knitted vest, lavender puff sleeve shirt, oversized petal shaped collar, lavender rose brooch, tiny butterfly charms, delicate pearl sleeve buttons, dangling pastel bead chains, embroidered floral patterns, cream loose shorts, decorative ribbon details'
    },
    {
      id: 'ros_r_m_blueberry_bloom',
      name: '베이비 블루 장미 세일러룩 (공용)',
      category: 'outfit',
      rarity: 'R',
      icon: '🫐',
      description: '베이비 블루 세일러 칼라 셔츠에 화이트 리본과 파란 장미 브로치를 더한 청량한 룩입니다.',
      prompt: 'baby blue sailor collar shirt, white ribbon bow, oversized blue rose brooch on the chest, silver star ornaments, delicate pearl chains along the collar, flower shaped buttons, embroidered tiny blossoms, white tailored shorts, decorative blue piping, charming youthful details'
    },
    {
      id: 'ros_r_m_honey_garden',
      name: '꿀색 정원사 멜빵룩 (공용)',
      category: 'outfit',
      rarity: 'R',
      icon: '🐝',
      description: '버터 옐로 오버핏 니트에 초콜릿 브라운 멜빵바지와 꿀벌 브로치를 매치한 포근한 룩입니다.',
      prompt: 'butter yellow oversized knit sweater, warm chocolate brown suspender trousers, embroidered orange rose patches, wooden flower shaped buttons, tiny honeybee brooch, decorative brown ribbon bows, miniature dangling charms, cream lace collar, soft knitted textures, charming botanical details'
    },
    {
      id: 'ros_r_m_peach_blossom',
      name: '살구색 복사꽃 재킷룩 (공용)',
      category: 'outfit',
      rarity: 'R',
      icon: '🍑',
      description: '복숭아 코랄 크롭 재킷에 입체 코랄 장미 장식과 꽃잎 모양 커프스를 더한 룩입니다.',
      prompt: 'peach coral cropped jacket, ivory fitted inner shirt, oversized three dimensional coral rose lapel appliques, pearl buttons, scalloped petal shaped cuffs, delicate gold mini chains, flower shaped collar pin, decorative ivory waist ribbon, loose rounded ivory trousers, elaborate floral ornaments'
    },
    {
      id: 'ros_r_m_tulip_varsity',
      name: '버건디 튤립 캠퍼스룩 (공용)',
      category: 'outfit',
      rarity: 'R',
      icon: '🏉',
      description: '버건디와 크림의 와이드 럭비 셔츠에 코듀로이 팬츠를 매치한 빈티지 캠퍼스 룩입니다.',
      prompt: 'two-tone palette, deep burgundy and warm cream, oversized collegiate rugby shirt with a wide cream polo collar, broad horizontal color-block stripes, relaxed dropped shoulders, oversized long sleeves with thick ribbed cuffs, small embroidered tulip emblem on the chest, cream undershirt visible at the neckline, loose high-waisted corduroy trousers with a relaxed straight-leg silhouette, oversized folded hems, decorative side tabs, leather belt with a rounded brass buckle, burgundy knitted scarf loosely draped around the neck, retro canvas sneakers, subtle embroidered motifs near the trouser pockets, thick cotton jersey, soft corduroy texture, relaxed vintage campus styling'
    },
    // --- N ---
    {
      id: 'ros_n_f_daisy_varsity',
      name: '노란 데이지 스포츠 저지룩 (여)',
      category: 'outfit',
      rarity: 'N',
      icon: '🏅',
      description: '버터 옐로 빈티지 스포츠 저지에 플리츠 스코트, 데이지 패치를 더한 레트로 스포티 룩입니다.',
      prompt: 'two-tone palette, butter yellow and crisp white, oversized vintage sports jersey with wide short sleeves, deep V-neckline with striped ribbed collar, large athletic number graphic across the front, contrast white side panels, fitted white athletic tank underneath, high-waisted pleated sport skort with built-in shorts, curved hemline, elastic waistband with adjustable drawstring, striped arm warmers, detachable sporty waist pouch, layered leg warmers, chunky retro running shoes, embroidered daisy patches scattered across the jersey, tiny flower-shaped zipper pulls, glossy athletic fabric mixed with breathable mesh panels, playful varsity-inspired graphics, energetic retro sports styling'
    },
    {
      id: 'ros_n_f_hydrangea_drizzle',
      name: '연보라 수국 레인룩 (공용)',
      category: 'outfit',
      rarity: 'N',
      icon: '🌧️',
      description: '라벤더와 파우더 블루 투명 윈드브레이커에 파라슈트 팬츠를 맞춘 수국빛 테크웨어 룩입니다.',
      prompt: 'two-tone palette, muted lavender and powder blue, oversized translucent technical windbreaker with a high protective collar, oversized hood with transparent visor detail, irregular color-blocked panels, multiple concealed zippers, adjustable elastic cords along the sleeves and hem, lightweight sheer mesh inner top, asymmetrical long tunic layer with translucent overlapping fabric strips, loose parachute pants with exaggerated gathered volume, oversized detachable cargo pockets, adjustable ankle toggles, small reflective piping, clustered rounded fabric appliques inspired by hydrangea florets, translucent silicone hardware, iridescent zipper pulls, lightweight ripstop fabric, layered mesh and translucent nylon, futuristic utility sneakers'
    },
    {
      id: 'ros_n_f_calla_voyage',
      name: '칼라 릴리 아웃도어 유틸리티룩 (공용)',
      category: 'outfit',
      rarity: 'N',
      icon: '🎒',
      description: '블랙과 아이보리 유틸리티 베스트에 파라슈트 트라우저, 흩날리는 스트리머를 더한 아웃도어 룩입니다.',
      prompt: 'two-tone palette, deep black and warm ivory, oversized cropped utility vest with a sculptural funnel collar, asymmetrical double-layered front closure, ivory detachable hood attached beneath the collar, fitted long-sleeved black compression top with elongated ivory curved panels wrapping around the forearms, loose ivory parachute trousers with exaggerated curved side seams, black reinforced knee panels, oversized adjustable cargo pockets, gathered drawstring waist, long detachable fabric streamers flowing from the hip, curved overlapping fabric details inspired by calla lily petals, silver toggle hardware, concealed zippers, narrow reflective piping, black utility belt with sculptural metal buckle, layered technical nylon and matte cotton fabric, monochrome outdoor streetwear styling, chunky black trail sneakers'
    },
    {
      id: 'ros_n_f_poppy_riot',
      name: '붉은 양귀비 펑크룩 (공용)',
      category: 'outfit',
      rarity: 'N',
      icon: '🎸',
      description: '스칼렛 그래픽 스웻셔츠에 블랙 카고 팬츠와 플랫폼 부츠를 매치한 펑크 스트리트 룩입니다.',
      prompt: 'two-tone palette, saturated scarlet red and jet black, oversized distressed graphic sweatshirt with an exaggerated wide silhouette, large abstract poppy-inspired screen print across the front, uneven raw-cut hem, layered black mesh long sleeves underneath, asymmetrical striped fabric panels, loose black cargo pants with oversized utility pockets, multiple detachable straps hanging from the hips, red contrast stitching, silver eyelets and safety-pin hardware, distressed fabric patches, red-and-black striped leg warmers, chunky lace-up platform boots, layered chain accessories, oversized graphic lettering, rough cotton jersey texture, distressed mesh, rebellious underground punk streetwear styling'
    },
    {
      id: 'ros_n_m_daisy_skater',
      name: '레몬 옐로 데이지 스케이트룩 (공용)',
      category: 'outfit',
      rarity: 'N',
      icon: '🛹',
      description: '레몬 옐로 그래픽 티셔츠에 데님 쇼츠, 스케이트 스니커즈를 매치한 발랄한 스케이트 룩입니다.',
      prompt: 'two-tone palette, bright lemon yellow and creamy white, oversized short-sleeved graphic T-shirt with a loose boxy silhouette, layered white long-sleeved shirt underneath, large playful daisy-inspired graphic on the front, loose knee-length denim shorts with wide leg openings, contrast stitching, oversized carpenter pockets, detachable striped fabric belt, yellow bandana tied loosely around the wrist, ribbed crew socks with contrasting stripes, worn-in skate sneakers, small enamel flower pins attached to the shirt, decorative fabric patches, relaxed dropped shoulder construction, washed cotton jersey, distressed denim texture, youthful retro skateboarding fashion'
    },
    {
      id: 'ros_n_m_hydrangea_trail',
      name: '더스티 퍼플 수국 아노락룩 (공용)',
      category: 'outfit',
      rarity: 'N',
      icon: '🥾',
      description: '더스티 라일락 아노락에 트랙 팬츠와 트레일 스니커즈를 맞춘 기능적인 아웃도어 룩입니다.',
      prompt: 'two-tone palette, dusty lilac and charcoal gray, technical oversized anorak with a high funnel neckline, half-zip front closure, spacious hood with adjustable toggles, large front kangaroo pocket with concealed compartments, reinforced elbow panels, adjustable sleeve straps, loose technical track pants with articulated knee construction, oversized zippered side pockets, gathered ankle cuffs, detachable utility straps, reflective piping along the seams, small clustered lavender-colored fabric tabs attached to the shoulders, matte waterproof nylon, breathable mesh lining, rubberized zipper pulls, rugged trail sneakers, functional outdoor utility styling'
    },
    {
      id: 'ros_n_m_calla_drift',
      name: '구름색 칼라 후드룩 (공용)',
      category: 'outfit',
      rarity: 'N',
      icon: '🌫️',
      description: '아이보리 롱라인 후디에 블랙 드롭크로치 팬츠를 맞춘 미니멀 아방가르드 캐주얼 룩입니다.',
      prompt: 'two-tone palette, soft ivory and matte black, oversized longline hooded sweatshirt with an unusually elongated curved hood, deep overlapping neckline, extended asymmetrical fabric panel draping from one shoulder, layered black mock-neck shirt underneath, relaxed black drop-crotch trousers with a loose tapered silhouette, wide adjustable waistband, subtle curved seam construction, elongated side pockets, detachable ivory fabric sash hanging from the waist, sculptural knit arm warmers, minimal monochrome graphics, small abstract calla-inspired embroidery near the hem, soft brushed cotton fleece, smooth matte jersey, understated layered avant-garde casualwear, minimalist slip-on sneakers'
    },
    {
      id: 'ros_n_m_poppy_circuit',
      name: '진홍 양귀비 레이싱룩 (공용)',
      category: 'outfit',
      rarity: 'N',
      icon: '🏁',
      description: '스칼렛과 블랙의 레이싱 윈드브레이커에 트랙 팬츠를 맞춘 에너제틱 모터스포츠 룩입니다.',
      prompt: 'two-tone palette, vivid scarlet red and deep black, oversized racing-inspired windbreaker with a high padded collar, bold asymmetrical color-blocking, contrast black shoulder panels, oversized sleeve stripes, multiple racing number patches, large graphic lettering across the back, front zipper with oversized pull tab, adjustable elastic hem, black fitted inner sports shirt, loose black track pants with red side stripes, zippered utility pockets, detachable knee-length fabric panels, red webbing belt, fingerless sports gloves, silver zipper hardware, reflective piping, small poppy-inspired embroidered patches, glossy technical nylon mixed with matte mesh, chunky racing sneakers, energetic motorsport streetwear aesthetic'
    }
  ]
});
