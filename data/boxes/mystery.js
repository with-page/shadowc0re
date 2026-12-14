// 샤샤의 미스터리 상자 (id 2) — FOOD_ITEMS 포함

GACHA_BOXES.push({
  id: 2,
  name: '샤샤의 미스터리 상자',
  icon: '🔮',
  cost: 3000,
  isMystery: true,
  description: '정체가 봉인된 상자입니다. 안에는 무엇이 들어있을까요?',
  items: [
    // --- 시크릿 SSR ---
    {
      id: 'mys_ssr_m_winter_prince',
      name: '설원의 황태자 제복 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🤴',
      description: '딥 네이비와 실버 배색의 하이칼라 제복 코트에 흰 모피 숄더 트림과 은빛 눈꽃 자수를 수놓은 황태자 예복입니다.',
      prompt: 'deep-navy and silver royal winter uniform, structured high-collar long military coat reaching the knees, white fur shoulder trim, intricate silver snowflake embroidery, decorative silver buttons, fitted black trousers, polished knee-high boots, dignified princely silhouette'
    },
    {
      id: 'mys_ssr_m_frost_gothic',
      name: '프로스트 고딕 귀족복 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🧛',
      description: '블랙과 딥 버건디 벨벳 롱코트에 은색 체인과 레이스 크라바트, 서리빛 자수를 더한 고딕 귀족복입니다.',
      prompt: 'black and deep-burgundy velvet gothic long coat reaching the calves, fitted layered waistcoat, ornate silver chains, elaborate lace cravat, frosted silver embroidery, slim black trousers, leather gloves and pointed boots, aristocratic dark-romantic mood'
    },
    {
      id: 'mys_ssr_f_ice_empress',
      name: '빙결의 여제 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '👑',
      description: '아이스 화이트와 페일 블루 실크 레이어드 오프숄더 드레스에 은빛 눈꽃 자수와 긴 트레인을 더한 여제의 드레스입니다.',
      prompt: 'regal fantasy gown, icy-white and pale-blue silk off-shoulder bodice, sculpted waist, floor-length layered skirt with a long sweeping train, translucent draped sleeves, intricate silver snowflake embroidery and crystal ornaments, majestic winter empress mood'
    },
    {
      id: 'mys_ssr_f_frost_rose_gothic',
      name: '서리 장미 고딕 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🥀',
      description: '블랙과 다크 버건디 겹벨벳 스커트에 블랙 레이스 소매와 은빛 장미 자수를 수놓은 로맨틱 고딕 드레스입니다.',
      prompt: 'gothic couture, black and dark-burgundy velvet ankle-length layered skirt, high-neck fitted bodice, delicate black lace sleeves, silver rose embroidery, jeweled waist detailing, sheer dark overskirt, dramatic romantic gothic mood'
    },
    {
      id: 'mys_ssr_f_aurora_hologram',
      name: '오로라 홀로그램 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🌈',
      description: '라벤더·아쿠아·페일 핑크로 오묘하게 빛나는 홀로그램 오간자 원단에 크리스탈 비즈를 수놓은 요정 드레스입니다.',
      prompt: 'short aurora fairy dress, iridescent holographic mini dress ending high above the knees, fitted shimmering bodice, flared double-layer organza skirt, lavender aqua and pale-pink color shifts, delicate crystal beadwork, short detached translucent puff sleeves, playful luminous fairy-couture mood'
    },
    {
      id: 'mys_ssr_f_velvet_slit',
      name: '벨벳 슬릿 오프숄더 드레스 & 초커 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🍷',
      description: '버건디와 블랙 투톤 벨벳 오프숄더 드레스에 하이슬릿, 시스루 튤 소매와 은빛 별 체인 초커를 매치한 고혹적인 룩입니다.',
      prompt: 'glamorous eveningwear, burgundy-and-black velvet off-shoulder gown reaching the ankles, high thigh slit on one side, fitted waist, sheer black tulle bishop sleeves, silver star-chain choker, lace-up back, sleek heeled ankle boots, sultry gothic lounge mood'
    },
    {
      id: 'mys_ssr_f_angel_vow',
      name: '천사의 서약 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '👼',
      description: '금빛 자수와 진주 장식이 가득한 하이넥 예복에 하트 모양 가슴 컷아웃이 더해진 성스러운 드레스입니다.',
      prompt: 'high-collar ceremonial dress, oversized elegant sleeves, delicate lace gloves, layered flowing skirt, white stockings, elegant heeled boots, intricate golden embroidery, jeweled pearl necklace, a heart-shaped cutout opening at the center of the chest, delicate pearl embellishments scattered across the dress, tiny luminous white crystals embedded in the golden embroidery, iridescent gemstones, shimmering pearl accents along the collar and sleeves, sparkling jewels surrounding the heart-shaped chest cutout, elegant dangling pearl ornaments, subtle magical glitter particles'
    },
    {
      id: 'mys_ssr_nebula_frost_wings',
      name: '성운 결정 서리 날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🌌',
      description: '보랏빛 성운 구름과 날카로운 얼음 결정 프레임이 결합된 환상적인 시크릿 날개입니다.',
      prompt: 'large symmetrical crystalline wings, sharp clear-ice frames enclosing swirling violet and deep-blue nebula mist, floating star shards suspended within, faceted frost tips, dramatic cosmic winter silhouette'
    },
    {
      id: 'mys_ssr_icicle_prism',
      name: '고드름 크리스탈 프리즘 날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '💎',
      description: '투명한 고드름 기둥들이 날개 모양으로 배열되어 무지개 프리즘을 반사하는 날개입니다.',
      prompt: 'pair of symmetrical wings formed from long faceted clear-ice pillars arranged like feathers, subtle rainbow prism refractions, delicate hanging frost chains, crystalline translucent structure'
    },
    {
      id: 'mys_ssr_blood_ruby_wings',
      name: '블러드 루비 일식 크림슨 날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '♥️',
      description: '진홍빛 루비 깃털과 칠흑의 일식 고리가 어우러진 강렬한 대비의 대날개입니다.',
      prompt: 'dramatic broad feathered wings, deep blood-ruby crimson feathers fading to jet-black tips, layered sharp feather rows, metallic-red crystal accents, subtle black eclipse halo motif behind the wings'
    },
    {
      id: 'mys_ssr_infernal_demon_wings',
      name: '인페르노 악마 대날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '😈',
      description: '칠흑의 막 위로 불씨 같은 붉은 핏줄이 번지는, 사악하고 매혹적인 악마의 대날개입니다.',
      prompt: 'large bat-like demon wings, obsidian-black membrane with glowing ember-red veins, sharp bone-like wing arches, crimson glowing edges, drifting smoke and floating embers, seductive dark fantasy aesthetic, dramatic lighting'
    },
    {
      id: 'mys_ssr_title_abs',
      name: '절대자',
      category: 'title',
      rarity: 'SSR',
      icon: '👑',
      description: '미스터리 상자의 가장 깊은 비밀을 손에 넣은 자에게 허락된 단 하나의 칭호입니다.'
    },

    // --- 시크릿 SR: 성인용 고수위 패션 의상 ---
    {
      id: 'mys_sr_m_black_harness',
      name: '블랙 레더 하네스 딥브이 셋업 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '⛓️',
      description: '깊게 파인 블랙 새틴 셔츠 위로 가죽 하네스와 실버 체인을 겹쳐 입은 대담한 다크웨어입니다.',
      prompt: 'dark fashion, deep-V black satin shirt worn loosely open at the chest while keeping the torso covered, intricate black leather chest harness layered over the shirt, slim silver chains and metal rings, fitted black trousers, narrow waist belt, polished pointed boots, sleek provocative clubwear styling'
    },
    {
      id: 'mys_sr_m_sheer_mesh',
      name: '시스루 메쉬 셔츠 & 레더 슬랙스 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🕸️',
      description: '은은하게 비치는 블랙 메쉬 셔츠에 가죽 슬랙스와 초커를 매치한 관능적인 룩입니다.',
      prompt: 'fashion, fitted black sheer mesh long-sleeve shirt layered over an opaque black fitted sleeveless inner top, high collar, slim leather trousers, double waist straps, small metal rings, black choker, dark editorial club aesthetic'
    },
    {
      id: 'mys_sr_m_burgundy_corset',
      name: '버건디 레더 웨이스트 코르셋 룩 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🍷',
      description: '버건디 가죽 허리 코르셋과 오픈 칼라 셔츠, 긴 장갑을 조합한 고딕 무대 의상입니다.',
      prompt: 'gothic stagewear, fitted black silk shirt with a dramatically open collar, structured deep-burgundy leather waist corset worn over the shirt, ornate front lacing and silver buckles, slim tailored black trousers, long fitted gloves, heeled ankle boots, luxurious dark cabaret mood'
    },
    {
      id: 'mys_sr_m_strapless_vest',
      name: '크롭 베스트 스트랩 바디핏 셋업 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🖤',
      description: '허리선에 걸치는 크롭 베스트와 어깨·허리 스트랩 디테일이 돋보이는 날렵한 무대 룩입니다.',
      prompt: 'high-fashion stage outfit, sharply tailored sleeveless cropped waistcoat over a fitted opaque black shirt, decorative shoulder and waist straps, subtle side cutout panels over the shirt, high-waisted slim trousers, silver buckle belt, long leather gloves, sleek dramatic silhouette'
    },
    {
      id: 'mys_sr_m_satin_bodysuit',
      name: '미드나잇 새틴 오픈칼라 점프수트 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🌑',
      description: '광택 있는 새틴 점프수트에 깊은 오픈 칼라와 허리 컷아웃을 더한 대담한 파티룩입니다.',
      prompt: 'midnight-black satin tailored jumpsuit, deep open collar with chest kept tastefully covered, fitted long sleeves, sculpted waist with narrow side cutout panels, metallic waist clasp, sleek tapered legs, glossy black boots, sensual luxury partywear editorial'
    },
    {
      id: 'mys_sr_f_lace_corset',
      name: '블랙 로즈 레이스업 코르셋 바디수트 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🥀',
      description: '블랙 로즈 레이스와 새틴 코르셋 실루엣, 가터 스트랩이 어우러진 매혹적인 란제리풍 패션입니다.',
      prompt: 'high-fashion lingerie-inspired outfit, structured black satin corset bodysuit with secure opaque coverage, intricate black rose lace overlays, elegant front lacing, detachable garter straps over opaque thigh-high stockings, long sheer gloves, delicate choker, dramatic editorial styling'
    },
    {
      id: 'mys_sr_f_wetlook_dress',
      name: '블랙 웻룩 슬릿 미니드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🖤',
      description: '광택이 도는 블랙 웻룩 원단과 과감한 옆트임, 실버 바디 체인이 돋보이는 드레스입니다.',
      prompt: 'black wet-look mini dress, glossy sculpted fabric, asymmetric one-shoulder neckline, high side slit with secure opaque lining, fitted waist, delicate silver body chain draped at the hips, long opera gloves, sleek high heels, bold nightlife couture'
    },
    {
      id: 'mys_sr_f_sheer_peignoir',
      name: '시스루 튤 로브 & 새틴 코르셋 셋업 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🪽',
      description: '비치는 블랙 튤 로브 안에 불투명 새틴 코르셋과 쇼츠를 매치한 고혹적인 레이어드 룩입니다.',
      prompt: 'eveningwear, long flowing sheer black tulle robe with feather-light sleeves, opaque black satin corset top and matching fitted shorts underneath, lace-trim edges, slim waist belt, crystal drop earrings, elegant high heels, alluring layered silhouette'
    },
    {
      id: 'mys_sr_f_red_velvet_garter',
      name: '크림슨 벨벳 오프숄더 가터 드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🍒',
      description: '진홍색 벨벳 오프숄더 미니드레스에 레이스 가터와 초커를 더한 고딕 카바레 룩입니다.',
      prompt: 'crimson velvet off-shoulder mini dress, fitted opaque bodice with sweetheart neckline, black lace trim, sculpted waist, detachable garter straps over opaque thigh-high stockings, velvet choker with a small ruby pendant, elegant heels, seductive gothic cabaret couture'
    },

    // --- 시크릿 SR: 추가 글램·시스루 컬렉션 ---
    {
      id: 'mys_sr_m_chain_mesh_coat',
      name: '블랙 다이아 체인 메쉬 롱코트 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🖤',
      description: '촘촘한 블랙 메쉬 셔츠 위에 비대칭 시스루 롱코트를 겹치고, 다이아 체인과 크리스탈 브로치로 장식한 화려한 클럽 쿠튀르입니다.',
      prompt: 'black sheer mesh high-neck shirt layered with an asymmetric transparent black organza long coat, opaque fitted inner top, sharply tailored high-waisted trousers, cascading gunmetal diamond chains across shoulders and waist, crystal spiderweb brooch, jeweled collar pins, ornate belt with dangling charms, long satin gloves, dramatic luxury club couture'
    },
    {
      id: 'mys_sr_m_velvet_harness_cape',
      name: '자수정 벨벳 하네스 케이프 룩 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '💜',
      description: '딥 퍼플 벨벳 베스트와 얇은 시스루 케이프, 보석 하네스와 허리 체인을 겹쳐 귀족적인 관능미를 살린 의상입니다.',
      prompt: 'deep-amethyst velvet fitted vest over a sheer black fine-mesh high-neck layer with opaque chest coverage, short transparent draped cape, ornate jeweled chest harness with silver filigree, layered waist chains, violet gemstone buttons, embroidered cuffs, fitted black trousers, decorative thigh strap, polished heeled boots, extravagant dark aristocratic stagewear'
    },
    {
      id: 'mys_sr_f_crystal_web_catsuit',
      name: '크리스탈 웹 시스루 오버레이 룩 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '💎',
      description: '불투명 새틴 바디수트 위로 크리스탈 거미줄 패턴의 망사 오버레이를 겹친 대담한 무대 의상입니다.',
      prompt: 'sleek black opaque satin bodysuit with elegant high-cut leg line and secure coverage, layered crystal-web patterned sheer mesh overlay, long detachable mesh sleeves, jeweled shoulder epaulettes, delicate rhinestone harness tracing the waist, crystal waist chain, ornate choker, sparkling ear cuffs, sheer thigh panels over opaque lining, dramatic high-fashion stage costume'
    },
    {
      id: 'mys_sr_f_rose_lace_mini',
      name: '루비 로즈 레이스 시스루 미니드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🌹',
      description: '딥 루비 새틴 미니드레스에 장미 자수 망사 소매와 투명 오버스커트를 더하고, 진주와 루비 장신구를 풍성하게 매치했습니다.',
      prompt: 'deep-ruby satin fitted mini dress with opaque structured bodice and tasteful coverage, sheer black floral-lace long sleeves, transparent embroidered tulle overskirt, ornate ruby-and-pearl shoulder necklace, layered pearl waist chains, rose-shaped jeweled choker, dangling crystal earrings, lace garter accents over opaque stockings, satin opera gloves, lavish romantic cabaret couture'
    },

    // --- 시크릿 SR ---
    {
      id: 'mys_sr_m_moon_mage',
      name: '월광의 겨울 마도사 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🌙',
      description: '미드나잇 블루 겹로브에 은빛 초승달과 별 자수, 비대칭 소매와 크리스탈 장식을 더한 겨울 마도사 의상입니다.',
      prompt: 'fantasy mage attire, layered midnight-blue robe reaching the ankles, asymmetrical front opening over pale-blue inner tunic, silver crescent and star embroidery, wide draped sleeves, ornate waist sash, slim dark trousers and soft boots, serene moonlit mystic mood'
    },
    {
      id: 'mys_sr_m_modern_blazer',
      name: '스노우 화이트 터틀넥 & 크롭 블레이저 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🤍',
      description: '깔끔한 아이보리 터틀넥 위에 그레이 더블 크롭 블레이저와 은빛 체인을 레이어드한 세련된 모던룩입니다.',
      prompt: 'crisp ivory ribbed turtleneck, tailored heather-gray cropped double-breasted blazer ending at the waist, subtle silver pocket chain, wide-leg pleated charcoal trousers, sleek leather shoes, minimalist contemporary editorial style'
    },
    {
      id: 'mys_sr_stained_glass_wings',
      name: '유리별 스테인드글라스 날개',
      category: 'wingtail',
      rarity: 'SR',
      icon: '🪟',
      description: '은세공 프레임 안에 파스텔 블루와 핑크 색유리를 끼워 맞춘 성당 창문형 날개입니다.',
      prompt: 'pair of ornate stained-glass wings, delicate silver filigree framework, translucent pastel-blue lavender and rose glass panes arranged in star patterns, jewel-like light refractions, symmetrical cathedral-window silhouette'
    },
    {
      id: 'mys_sr_title_forbidden',
      name: '금기시된',
      category: 'title',
      rarity: 'SR',
      icon: '🔏',
      description: '봉인된 상자의 열쇠를 몰래 열어버린 호기심 많은 모험가의 칭호입니다.'
    },

    // --- 시크릿 R ---
    {
      id: 'mys_r_clockwork_crescent',
      name: '초승달 깃털 시계태엽 날개',
      category: 'wingtail',
      rarity: 'R',
      icon: '🌙',
      description: '은빛 초승달 프레임과 작은 태엽 장식이 달린 아담한 깃털 날개입니다.',
      prompt: 'pair of crescent-shaped feather wings, crisp white and pale-blue feathers, silver moon filigree frames, small exposed clockwork gears near the base, miniature star pendulum charms, refined symmetrical design'
    },
    {
      id: 'mys_r_peach_cloud_wings',
      name: '피치 코랄 솜사탕 구름 날개',
      category: 'wingtail',
      rarity: 'R',
      icon: '🍑',
      description: '복숭아 코랄과 크림색 뭉게구름 형태로 빚어진 포근한 날개입니다.',
      prompt: 'pair of fluffy cloud-shaped wings, soft peach-coral fading into warm cream, layered cotton-candy cloud tufts, tiny gold star pins nestled among the fluff, rounded soft silhouette'
    },
    {
      id: 'mys_r_title_secret',
      name: '비밀을 아는 자',
      category: 'title',
      rarity: 'R',
      icon: '🗝️',
      description: '샤샤의 비밀상점 뒷편에 숨겨진 이야기를 엿들은 자의 칭호입니다.'
    },

    // --- 시크릿 N ---
    {
      id: 'mys_n_m_apprentice',
      name: '성운 견습생의 밤하늘 망토 (남)',
      category: 'outfit',
      rarity: 'N',
      icon: '🧙‍♂️',
      description: '단정한 짙은 남색 견습생 튜닉 위에 짧은 별무늬 숄더 망토를 걸친 의상입니다.',
      prompt: 'neat dark-navy apprentice tunic reaching mid-thigh, short shoulder capelet printed with tiny white stars, simple leather belt and small utility pouch, straight dark trousers, practical ankle boots, modest young celestial scholar mood'
    },
    {
      id: 'mys_n_f_apron',
      name: '별먼지 레이스 에이프런 드레스 (여)',
      category: 'outfit',
      rarity: 'N',
      icon: '🧺',
      description: '연보라빛 원피스 위에 프릴 앞치마와 리본을 묶은 단정한 공방 의상입니다.',
      prompt: 'cottagecore outfit, pastel-lilac dress with a fitted waist and calf-length gathered skirt, crisp white ruffled pinafore apron, small embroidered star pocket, ribbon waist tie, puffed short sleeves over a white blouse, delicate lace-up shoes, gentle stardust cottage mood'
    },
    {
      id: 'mys_n_title_witness',
      name: '수수께끼 목격자',
      category: 'title',
      rarity: 'N',
      icon: '👀',
      description: '안개 속에서 반짝이는 미스터리 상자를 처음 발견한 목격자 칭호입니다.'
    },
    { id: 'mys_sr_title_sugar_comet', name: '혜성의 주인', category: 'title', rarity: 'SR', icon: '🍬', description: '반짝이는 별사탕 혜성을 손에 넣고 밤하늘에 자신만의 궤적을 남긴 이의 칭호입니다.' },
    { id: 'mys_r_title_midnight_guest', name: '자정의 특별 손님', category: 'title', rarity: 'R', icon: '🌙', description: '모두가 잠든 자정, 비밀상점의 문을 두드린 이에게 주어지는 칭호입니다.' },
    { id: 'mys_ssr_title_fortune', name: '운명의 수집가', category: 'title', rarity: 'SSR', icon: '💎', description: '수많은 가능성 중 가장 빛나는 운명을 스스로 골라낸 전설적인 수집가의 칭호입니다.' },
    { id: 'mys_ssr_title_story_outside', name: '이야기의 바깥에서', category: 'title', rarity: 'SSR', icon: '📖', description: '정해진 결말과 이야기의 경계를 넘어 자신만의 길을 선택한 사람에게 주어지는 칭호입니다.' },
    { id: 'mys_ssr_title_ruby_lips', name: '붉은 입술의 지배자', category: 'title', rarity: 'SSR', icon: '💋', description: '루비빛 립스틱 자국 하나로 밤의 주인이 된 이에게 허락되는 농염한 칭호입니다.' },
    { id: 'mys_ssr_title_fallen_kiss', name: '타락한 천사의 입맞춤', category: 'title', rarity: 'SSR', icon: '😈', description: '순백의 날개 끝이 서서히 검게 물들어 가는, 위험하게 달콤한 입맞춤의 칭호입니다.' },
    { id: 'mys_ssr_title_black_rose', name: '흑장미', category: 'title', rarity: 'SSR', icon: '🥀', description: '가시 돋친 어둠 속에서 홀로 피어나 누구도 쉽게 꺾지 못하는 치명적인 아름다움의 칭호입니다.' },
    { id: 'mys_ssr_title_breath_thief', name: '숨결을 훔치는 자', category: 'title', rarity: 'SSR', icon: '💋', description: '눈이 마주치는 순간 숨을 멎게 만드는, 위험하도록 매혹적인 이에게 허락되는 칭호입니다.' },
    { id: 'mys_sr_title_dangerous_charm', name: '위험한 매력', category: 'title', rarity: 'SR', icon: '🔥', description: '알면서도 빠져들고 마는, 선을 넘나드는 아슬아슬한 매력의 칭호입니다.' },
    { id: 'mys_sr_title_abyss', name: '심연의', category: 'title', rarity: 'SR', icon: '🌑', description: '끝을 알 수 없는 깊은 어둠 속에서 은은하게 빛나는 비밀스러운 칭호입니다.' },
    { id: 'mys_sr_title_delusion_overload', name: '망상 과부하', category: 'title', rarity: 'SR', icon: '💭', description: '달콤하고 위험한 상상이 멈추지 않는 이에게 붙는 장난스러운 칭호입니다.' },
    { id: 'mys_r_title_bad_taste', name: '나쁜 취향', category: 'title', rarity: 'R', icon: '🖤', description: '남들이 말려도 기어이 끌리고 마는, 독특하고 위험한 취향의 칭호입니다.' },
    { id: 'mys_r_title_dreamy', name: '몽환', category: 'title', rarity: 'R', icon: '🌫️', description: '안개 낀 꿈속을 걷는 듯 아련하고 나른한 분위기의 칭호입니다.' },
    { id: 'mys_sr_title_uninvited', name: '달빛 아래의 불청객', category: 'title', rarity: 'SR', icon: '🕯️', description: '초대받지 않은 밤에도 자신만의 방식으로 존재감을 남기는 이의 칭호입니다.' },
    { id: 'mys_r_dye_rose', name: '염색약', category: 'consumable', rarity: 'R', icon: '🧴', description: '원하는 색상으로 염색할 수 있는 염색약입니다.' },
    { id: 'mys_ssr_coco_seed', name: '코코의 황금해바라기씨', category: 'consumable', rarity: 'SSR', icon: '🌻', description: '코코가 아끼는 황금 해바라기씨. 사용하면 영구 행운 수치가 0.05 상승합니다. 계정당 단 한 번만 획득할 수 있습니다.', uniqueOnce: true },
    ...FOOD_ITEMS
  ]
});
