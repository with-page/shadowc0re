// 샤샤의 겨울 상자 (id 0) — 의상 · 꼬리/날개

GACHA_BOXES.push({
  id: 0,
  name: '샤샤의 겨울 상자',
  icon: '❄️',
  cost: 2500,
  isMystery: false,
  description: '은하수와 눈꽃의 감성을 담은 남·여 의상과 다채로운 꼬리 · 날개가 담긴 룩템 상자입니다.',
  items: [
    // --- 사용자 지정 원문 프롬프트 SSR 2종 ---
    {
      id: 'win_ssr_tail_ribbon',
      name: '[별빛꼬리 리본장식]',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🦊',
      description: '깊은 밤하늘 성운 무늬가 수놓아진 풍성한 아홉 꼬리와 커다란 은색 리본 장식입니다.',
      prompt: 'one enormous fluffy nine-tailed fox tail, extremely full soft bushy fur, midnight-black and deep-navy base with shimmering galaxy nebula patterns, tiny embedded stars and silver stardust, subtle violet-blue gradients, oversized silver ribbon bow tied clearly at the tail base, long flowing ribbon streamers and tiny star charms'
    },
    {
      id: 'win_ssr_ice_wings',
      name: '[눈요정날개]',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🧚',
      description: '섬세한 눈꽃 결정 문양이 새겨진 반투명 얼음 요정의 나비 날개입니다.',
      prompt: 'large symmetrical butterfly-shaped fairy wings, translucent frosted-glass ice membranes, intricate crystalline snowflake veins, icy-blue and silver gradients, sharp delicate frost edges, tiny sparkling ice crystals, elegant winter fairy silhouette'
    },

    // --- 다채로운 겨울 · 별 꼬리 & 날개 ---
    {
      id: 'win_ssr_astro_wings',
      name: '유성우 천체 아스트롤라베 날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🪐',
      description: '황동 천체 궤도 고리와 유리 깃털이 어우러진 기계식 천문 날개입니다.',
      prompt: 'wide mechanical celestial wings formed from delicate brass astrolabe rings and orbiting gearwork, translucent glass feathers between the rings, miniature star charms, fine engraved zodiac markings, antique golden observatory aesthetic'
    },
    {
      id: 'win_ssr_rosegold_fox',
      name: '로즈골드 설화 구미호 꼬리',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🌸',
      description: '로즈골드와 블러쉬 핑크 털결에 진주 사슬이 감긴 아홉 꼬리입니다.',
      prompt: 'nine voluminous fluffy fox tails, silky blush-pink to rose-gold fur gradient, soft rounded tips, delicate pearl chains draped between tails, tiny gold star charms, warm luminous fairytale elegance'
    },
    {
      id: 'win_ssr_emerald_dragon',
      name: '에메랄드 오로라 서리룡 날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🐉',
      description: '에메랄드 그린과 민트 컬러의 반투명 빙정 비늘을 지닌 서리룡 날개입니다.',
      prompt: 'majestic pair of broad frost-dragon wings, translucent emerald and mint ice membranes, articulated crystalline spines along the outer edges, subtle aurora ribbons within the membranes, sharp elegant wing tips, fantasy dragon anatomy'
    },
    {
      id: 'win_ssr_swan_wings',
      name: '만년설 백조 순백 대날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🦢',
      description: '겹겹이 쌓인 순백의 깃털 끝에 은색 서리가 맺힌 우아한 백조 대날개입니다.',
      prompt: 'large graceful swan wings, layered pristine-white feathers with soft natural feather texture, silver-frosted tips, tiny hanging ice-crystal droplets, broad arched silhouette, elegant symmetrical feather arrangement'
    },
    {
      id: 'win_ssr_dawn_rose_wings',
      name: '새벽 장미의 사슬 날개',
      category: 'wingtail',
      rarity: 'SSR',
      icon: '🌹',
      description: '아이보리빛 깃털과 연분홍 장미, 은빛 사슬이 어우러진 몽환적인 파스텔 고딕 날개입니다.',
      prompt: 'a large symmetrical pair of elegant ivory-white raven feather wings attached to the character\'s upper back, soft layered feathers with subtle pastel blush pink gradients, delicate pale pink and creamy white roses decorating the wing bases and outer edges, fine silver chains draped gracefully between the feathers, tiny pearl-like silver ornaments, dreamy pastel gothic fantasy aesthetic, elegant and ethereal design, clearly visible feather details'
    },
    {
      id: 'win_sr_galaxy_cat',
      name: '은하수 고양이 롱테일',
      category: 'wingtail',
      rarity: 'SR',
      icon: '🐈‍⬛',
      description: '네이비 벨벳 털결 위에 은하수 별자리가 수놓아진 길고 유연한 고양이 꼬리입니다.',
      prompt: 'one long slender feline tail, deep-navy velvet fur, delicate silver constellation markings along its length, tiny crescent-moon charm at the pointed tip, faint star-dust sparkle, sleek graceful curve'
    },
    {
      id: 'win_sr_arctic_fox',
      name: '북극여우 솜털 흰꼬리',
      category: 'wingtail',
      rarity: 'SR',
      icon: '❄️',
      description: '눈처럼 보송보송한 순백의 모피에 하늘색 벨벳 리본을 묶은 북극여우 꼬리입니다.',
      prompt: 'one oversized plush arctic-fox tail, thick snowy-white fur with rounded fluffy tip, pastel-sky-blue velvet bow tied visibly near the base, tiny silver snowflake bells, soft dense fur texture'
    },
    {
      id: 'win_sr_aurora_butterfly',
      name: '오로라 쉬폰 나비 날개',
      category: 'wingtail',
      rarity: 'SR',
      icon: '🦋',
      description: '민트와 라벤더가 교차하는 얇은 오간자 쉬폰 소재의 나비 날개입니다.',
      prompt: 'large translucent butterfly wings, sheer organza membranes fading from pastel mint to lavender, delicate silver filigree veins, softly scalloped edges, scattered tiny star sequins, airy symmetrical fairy-wing silhouette'
    },
    {
      id: 'win_sr_amber_comet',
      name: '앰버 토파즈 유성 불꽃 꼬리',
      category: 'wingtail',
      rarity: 'SR',
      icon: '☄️',
      description: '호박색 토파즈와 코랄 오렌지 불꽃이 유성처럼 흐르는 화려한 꼬리입니다.',
      prompt: 'a long, slender celestial tail accessory attached to the lower back, shaped like a graceful curved meteor trail, translucent amber crystal core with flowing coral-orange light, delicate golden star particles along its curved path, clearly defined tapered tip, elegant elongated silhouette'
    },
    {
      id: 'win_sr_cobalt_origami',
      name: '검은 장미의 사슬 날개',
      category: 'wingtail',
      rarity: 'SR',
      icon: '🥀',
      description: '검은 깃털 사이로 와인빛 장미와 은빛 사슬이 드리운 고딕 판타지 날개입니다.',
      prompt: 'a large symmetrical pair of elegant black raven feather wings attached to the character\'s upper back, deep black layered feathers with subtle burgundy undertones, several dark wine-red roses decorating the wing bases and outer edges, delicate silver chains draped between the feathers, small dangling silver chain ornaments, intricate gothic fantasy aesthetic, luxurious and elegant design, clearly visible feather details'
    },
    {
      id: 'win_r_snow_leopard',
      name: '눈표범 폭신 장모 꼬리',
      category: 'wingtail',
      rarity: 'R',
      icon: '🐆',
      description: '연회색 털 바탕에 은은한 눈꽃 반점이 새겨진 두툼한 눈표범 꼬리입니다.',
      prompt: 'one thick long snow-leopard tail, plush silver-gray fur, distinct charcoal rosette spots, softly rounded tip, faint frost dusting along the fur ends, natural gentle curve'
    },
    {
      id: 'win_r_snow_bunny',
      name: '눈토끼 몽글 폼폼 꼬리',
      category: 'wingtail',
      rarity: 'R',
      icon: '🐇',
      description: '동그랗고 폭신한 솜뭉치에 작은 별 단추가 달린 귀여운 눈토끼 꼬리입니다.',
      prompt: 'one small round fluffy white rabbit pom-pom tail, dense cotton-soft fur, tiny pastel-blue ribbon and miniature silver star button at the base, cute compact silhouette'
    },
    {
      id: 'win_r_frost_sparrow',
      name: '서리 참새 깃털 소형 날개',
      category: 'wingtail',
      rarity: 'R',
      icon: '🕊️',
      description: '아담하고 단정한 크기의 회청색 깃털과 흰 솜털이 어우러진 소형 날개입니다.',
      prompt: 'small pair of compact sparrow wings, layered slate-blue and warm-cream feathers, fluffy white down along the upper edges, neat symmetrical feather rows, delicate winter-bird proportions'
    },
    {
      id: 'win_r_lilac_spade',
      name: '라일락 벨벳 스페이드 악마별 꼬리',
      category: 'wingtail',
      rarity: 'R',
      icon: '💜',
      description: '연보라빛 벨벳 리본과 별 모양 끝장식이 달린 개성 있는 롱테일입니다.',
      prompt: 'one slender lilac demon tail, smooth flexible curve ending in a distinct spade-shaped tip, pastel-violet satin bow near the base, fine silver chain accent, elegant mischievous fantasy accessory'
    },
    {
      id: 'win_n_polar_bear',
      name: '북극곰 둥근 솜사탕 꼬리',
      category: 'wingtail',
      rarity: 'N',
      icon: '🐻‍❄️',
      description: '포근한 크림 화이트 털뭉치로 이루어진 앙증맞은 북극곰 꼬리입니다.',
      prompt: 'one tiny rounded polar-bear tail, cream-white fleece texture, soft plush spherical shape, minimal cute winter accessory'
    },
    {
      id: 'win_n_squirrel_tail',
      name: '겨울 다람쥐 도토리 꼬리',
      category: 'wingtail',
      rarity: 'N',
      icon: '🐿️',
      description: '코코아 브라운과 크림색 줄무늬가 말려 올라간 보송한 다람쥐 꼬리입니다.',
      prompt: 'one large curled squirrel tail, fluffy cocoa-brown fur with cream stripes, rounded curled silhouette, tiny pine-needle sprig and subtle frost details'
    },
    {
      id: 'win_n_snowflake_mini',
      name: '눈송이 레이스 아기 날개',
      category: 'wingtail',
      rarity: 'N',
      icon: '🤍',
      description: '하얀 코튼 레이스로 눈결정 모양을 수놓은 아담한 장식 날개입니다.',
      prompt: 'tiny symmetrical fairy wings made of white cotton lace, crocheted snowflake motifs, delicate scalloped edges, soft fabric texture, miniature decorative wing proportions'
    },
    {
      id: 'win_n_mint_penguin',
      name: '와인 벨벳 방울꼬리',
      category: 'wingtail',
      rarity: 'N',
      icon: '🔔',
      description: '버건디 벨벳 리본과 은빛 방울이 달린 우아한 검은 고양이 꼬리입니다.',
      prompt: 'a long, elegant black cat tail with a naturally curved shape, smooth silky black fur, a luxurious deep burgundy velvet ribbon tied into a neat bow around the tail, a small polished silver bell hanging from the center of the ribbon, clearly visible metallic silver bell, rich velvet texture, elegant gothic aesthetic, tail accessory naturally attached to the character\'s lower back'
    },

    // --- 의상 (남자 모던/귀여운 룩 & 여자 섹시/귀여운 룩 포함) ---
    {
      id: 'win_ssr_m_coat',
      name: '미드나잇 캐시미어 테일러드 롱코트 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🧥',
      description: '세련된 실루엣의 블랙·차콜 캐시미어 롱코트에 은색 별 라펠 핀과 가죽 장갑을 매치한 모던룩입니다.',
      prompt: 'long midnight-black cashmere overcoat reaching mid-calf, sharp tailored shoulders, structured lapels with a silver star pin, charcoal high-neck knit, slim black wool trousers, leather gloves, polished ankle boots, quiet luxurious city winter style'
    },
    {
      id: 'win_ssr_m_admiral',
      name: '은하수 제독 성운 코트 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🎖️',
      description: '깊은 남색 벨벳 제복 위에 은색 별자리 자수와 견장을 장식한 예복 코트입니다.',
      prompt: 'deep-navy velvet admiral frock coat reaching mid-thigh, fitted waist, silver constellation embroidery across shoulders and cuffs, ornate epaulettes and braided aiguillette, crisp ivory high-collar shirt, dark tailored trousers, polished knee boots, ceremonial celestial uniform'
    },
    {
      id: 'win_ssr_f_ice_dress',
      name: '만년설 서리꽃 얼음 드레스 (여)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '👗',
      description: '눈꽃 레이스와 반투명 오간자 프릴이 층층이 겹쳐진 겨울 공주풍 드레스입니다.',
      prompt: 'fantasy couture, floor-length icy-blue princess ball gown, fitted snowflake-lace bodice, layered translucent organza skirt with a soft train, silver ribbon waist detail, delicate crystal embroidery, sheer long bell sleeves, elegant winter fairytale silhouette'
    },
    {
      id: 'win_sr_f_corset_sexy',
      name: '윈터 미드나잇 레이스 코르셋 바디수트 & 가터 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🖤',
      description: '네이비 새틴 코르셋과 레이스업 디테일, 벨벳 케이프 숄과 가터벨트가 어우러진 매혹적인 겨울 룩입니다.',
      prompt: 'dark winter fashion, fitted midnight-navy satin corset bodysuit with secure full torso coverage, black floral lace panels, delicate ribbon lacing, short plush velvet bolero, detachable lace garter straps over opaque thigh-high stockings, refined alluring cabaret mood'
    },
    {
      id: 'win_sr_m_astronomer',
      name: '북극성 천문학자 망토 튜닉 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🔭',
      description: '별자리 지도가 안감에 그려진 비대칭 망토와 단정한 베스트 튜닉 의상입니다.',
      prompt: 'asymmetrical midnight-blue short cape falling to one hip, star-chart lining, cream pleated long tunic, fitted navy waistcoat with silver star buttons, narrow dark breeches, tall leather boots, antique celestial scholar aesthetic'
    },
    {
      id: 'win_sr_f_nebula_dress',
      name: '별무리 성운 리본 드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🎀',
      description: '연보라와 하늘색 그라데이션 스커트에 큰 새틴 리본이 장식된 낭만적인 드레스입니다.',
      prompt: 'romantic fantasy dress, knee-length lavender-to-sky-blue chiffon dress, fitted waist with oversized satin bow at the back, softly layered flared skirt, puffed sheer elbow sleeves, scattered silver star beadwork, airy youthful stargazer mood'
    },
    {
      id: 'win_r_m_duffle_cute',
      name: '겨울 별사탕 오버핏 떡볶이 코트 & 귀마개 (남)',
      category: 'outfit',
      rarity: 'R',
      icon: '🧸',
      description: '파스텔 민트·크림 더플 코트에 별 자수 멜빵 반바지와 보송한 폼폼 귀마개를 더한 귀여운 겨울 룩입니다.',
      prompt: 'oversized pastel-mint duffle coat ending above the knee, cream toggle closures, star-embroidered suspender shorts, thick striped knit scarf, fluffy earmuffs, warm ribbed socks and rounded winter boots, playful cozy street style'
    },
    {
      id: 'win_r_f_sailor_cute',
      name: '별빛 폼폼 세일러 니트 & 플리츠 스커트 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '🧁',
      description: '베이비 핑크 세일러 카라 니트 가디건과 체크 플리츠 스커트, 폼폼 부츠로 완성한 사랑스러운 소녀 룩입니다.',
      prompt: 'outfit, baby-pink oversized sailor-collar knit cardigan, pearl star buttons, white ribbon necktie, high-waisted pastel-plaid pleated mini skirt, fluffy pom-pom hair accents, cream knee socks, cute preppy winter mood'
    },
    {
      id: 'win_n_m_sweater',
      name: '눈송이 노르딕 니트 스웨터 (남)',
      category: 'outfit',
      rarity: 'N',
      icon: '🧶',
      description: '포근한 아이보리 바탕에 하늘색 눈꽃 무늬가 짜인 데일리 겨울 니트웨어입니다.',
      prompt: 'relaxed ivory Nordic knit sweater with sky-blue snowflake pattern, ribbed crew neckline and cuffs, straight cocoa corduroy trousers, simple knitted mittens, understated cozy cabin style'
    },
    {
      id: 'win_n_f_onepiece',
      name: '구름 솜털 코듀로이 원피스 (여)',
      category: 'outfit',
      rarity: 'N',
      icon: '☁️',
      description: '부드러운 크림색 코듀로이 원피스 위에 레이스 카라가 달린 단정한 겨울 의상입니다.',
      prompt: 'outfit, calf-length cream corduroy pinafore dress with softly flared skirt, white Peter Pan lace collar, fitted long-sleeve knit blouse underneath, slim ribbed tights, tiny fabric buttons, gentle cottage winter mood'
    },

    // --- 신규 추가 남자 의상 (겨울 상자 배정 7종) ---
    {
      id: 'win_ssr_m_holy_knight',
      name: '백설의 성기사 갑옷 (남)',
      category: 'outfit',
      rarity: 'SSR',
      icon: '🛡️',
      description: '진주빛 화이트와 실버 판금 갑옷에 빙정 크리스탈과 깃털 숄더 케이프를 장식한 성기사 갑옷입니다.',
      prompt: 'male fantasy armor, elegant full-body pearly-white and silver plate armor, layered articulated breastplate and gauntlets, pale icy-blue crystal insets, engraved snowflake motifs, short feathered shoulder mantle, armored greaves and boots, noble sacred-knight silhouette'
    },
    {
      id: 'win_sr_m_cashmere_look',
      name: '캐시미어 윈터 룩 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🧣',
      description: '크림 캐시미어 터틀넥과 라이트 베이지 울 팬츠 위에 카멜 롱코트를 걸친 세련된 미니멀 윈터 룩입니다.',
      prompt: 'relaxed cream cashmere turtleneck, tailored light-beige wool trousers, long camel coat worn open and reaching below the knee, leather belt and clean ankle boots, refined quiet-luxury winter casual style'
    },
    {
      id: 'win_sr_m_silver_street',
      name: '실버 스노우 스트릿 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🏂',
      description: '메탈릭 실버 오버핏 패딩과 블랙 레이어드 후드, 차콜 카고 팬츠와 크로스백을 매치한 스트릿 패션입니다.',
      prompt: 'metallic-silver oversized puffer jacket with high collar, black layered hoodie, loose charcoal cargo trousers with utility pockets, chunky snow sneakers, knit beanie, urban tech-street winter mood'
    },
    {
      id: 'win_sr_m_xmas_gentleman',
      name: '크리스마스 젠틀맨 (남)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🎄',
      description: '포레스트 그린 벨벳 연미복과 딥 레드 베스트, 금빛 자수 라펠과 호랑가시나무 브로치가 돋보이는 홀리데이 룩입니다.',
      prompt: 'forest-green velvet tailcoat ending behind the knees, deep-crimson waistcoat, ivory dress shirt, gold embroidered lapels, decorative holly brooch, tailored black trousers, polished formal shoes, festive vintage gentleman style'
    },
    {
      id: 'win_r_m_teddy_bear',
      name: '테디베어 방한복 (남)',
      category: 'outfit',
      rarity: 'R',
      icon: '🧸',
      description: '둥근 곰돌이 귀가 달린 코코아 브라운 후리스 후드와 양털 안감, 곰발바닥 자수가 귀여운 방한복입니다.',
      prompt: 'oversized cocoa-brown fleece hoodie with small rounded bear ears on the hood, cream sherpa lining, beige knitted scarf, relaxed dark-brown jogger trousers, soft padded boots, cute plush lounge-wear mood'
    },
    {
      id: 'win_r_m_hotchoco_barista',
      name: '핫초코 카페 바리스타 (남)',
      category: 'outfit',
      rarity: 'R',
      icon: '☕',
      description: '크림 케이블 니트 위에 다크 코코아 앞치마와 황금 커피콩 핀, 체크 머플러를 매치한 겨울 카페 유니폼입니다.',
      prompt: 'cream cable-knit sweater with rolled cuffs, dark-cocoa waist apron with front pockets, small gold coffee-bean pin, warm plaid neck scarf, straight brown trousers, sturdy leather shoes, cozy vintage café barista style'
    },
    {
      id: 'win_n_m_penguin_padding',
      name: '꼬마 펭귄 패딩 (남)',
      category: 'outfit',
      rarity: 'N',
      icon: '🐧',
      description: '둥근 펭귄 후드와 오렌지 지퍼, 가슴의 펭귄 얼굴 자수와 벙어리장갑이 앙증맞은 겨울 패딩 룩입니다.',
      prompt: 'oversized navy-and-white penguin puffer jacket reaching the hips, rounded penguin-inspired hood, orange zipper accents, black mittens, loose white snow trousers, insulated boots, playful padded winter outfit'
    },

    // --- 신규 추가 여자 의상 (겨울 상자 배정 7종) ---
    {
      id: 'win_sr_f_snow_pearl_party',
      name: '스노우 펄 파티룩 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🦪',
      description: '샴페인 아이보리 새틴 미니 드레스에 화이트 퍼 케이프릿과 진주 네크라인, 크리스탈 벨트를 매치한 파티룩입니다.',
      prompt: 'eveningwear, champagne-ivory satin mini dress ending mid-thigh, clean fitted bodice and softly flared skirt, pearl-embroidered neckline, slim crystal belt, short white faux-fur capelet, sheer wrist-length gloves, elegant party mood'
    },
    {
      id: 'win_sr_f_pink_ski_resort',
      name: '핑크 스키 리조트 룩 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🎿',
      description: '파스텔 핑크 크롭 패딩과 페일 그레이 스노우 팬츠, 보송한 귀마개와 핑크 스키 고글을 매치한 스포티 윈터 룩입니다.',
      prompt: 'sporty winter outfit, pastel-pink cropped puffer jacket ending at the waist, white thermal mock-neck top, pale-gray high-waisted snow pants with relaxed straight legs, fluffy earmuffs, pink ski goggles, insulated white snow boots, energetic resort style'
    },
    {
      id: 'win_sr_f_rudolph_xmas',
      name: '루돌프의 크리스마스 드레스 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🦌',
      description: '크랜베리 레드 벨벳 상의와 포레스트 그린 스커트에 크림 퍼 트림과 순록 브로치, 방울 장식을 더한 드레스입니다.',
      prompt: 'festive dress, cranberry-red velvet fitted bodice, forest-green knee-length circle skirt, cream faux-fur hem and cuffs, tiny gold bell details, delicate reindeer brooch, warm brown ankle boots, whimsical Christmas mood'
    },
    {
      id: 'win_sr_f_lavender_fairy',
      name: '라벤더 스노우 페어리 (여)',
      category: 'outfit',
      rarity: 'SR',
      icon: '🧚‍♀️',
      description: '소프트 라벤더와 펄 화이트 튤 스커트에 서리 자수와 벨 소매, 눈꽃 허리 장식을 더한 눈요정 의상입니다.',
      prompt: 'winter fairy outfit, pearl-white fitted bodice with lavender frost embroidery, short layered tulle skirt above the knee, translucent bell sleeves reaching the wrists, delicate snowflake waist ornaments, pale-lilac ballet boots, light ethereal fairy mood'
    },
    {
      id: 'win_r_f_milktea_knit',
      name: '밀크티 니트 원피스 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '🧋',
      description: '오버핏 밀크티 베이지 케이블 니트 원피스에 두툼한 아이보리 목도리와 크림 울 베레모를 매치한 포근한 룩입니다.',
      prompt: 'oversized milk-tea beige cable-knit sweater dress reaching mid-thigh, thick ivory knitted scarf, long ribbed sleeves, slim warm-brown waist belt, cream over-the-knee socks, soft suede ankle boots, relaxed café-date mood'
    },
    {
      id: 'win_r_f_strawberry_bakery',
      name: '스트로베리 케이크 베이커리 (여)',
      category: 'outfit',
      rarity: 'R',
      icon: '🍓',
      description: '딸기 핑크와 생크림 화이트 배색의 퍼프 블라우스에 작은 딸기 자수 앞치마와 리본 헤어밴드를 더한 베이커리 룩입니다.',
      prompt: 'bakery uniform, whipped-cream white puff-sleeve blouse, strawberry-pink fitted waist apron with tiny berry embroidery, short flared skirt over opaque bloomers, scalloped collar, white tights and pink Mary Jane shoes, sweet patisserie mood'
    },
    {
      id: 'win_n_f_snow_bunny_hoodie',
      name: '눈토끼 포근 후드복 (여)',
      category: 'outfit',
      rarity: 'N',
      icon: '🐰',
      description: '길게 늘어진 토끼 귀 후드와 파스텔 핑크 안감, 당근 자수와 토끼 슬리퍼가 사랑스러운 겨울 홈웨어 룩입니다.',
      prompt: 'playful loungewear, fluffy ivory hoodie with long floppy rabbit ears and pastel-pink inner hood, relaxed fleece shorts layered over opaque warm leggings, ribbed cuffs, soft indoor winter slippers, adorable cozy mood'
    }
  ]
});
