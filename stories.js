const STORIES = {
  butterfly: {
    themeKey: "nature",
    theme: "Behind the Beauty",
    readTime: "2 min read",
    title: "If It Were Still a Caterpillar",
    teaser: "A butterfly landed on my hand like a fairy—until I asked myself how I’d react if it were still in its larval stage.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="bf-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBF3E8"/>
            <stop offset="100%" stop-color="#F2E2CF"/>
          </linearGradient>
          <radialGradient id="bf-sun" cx="50%" cy="40%" r="48%">
            <stop offset="0%" stop-color="#FFE6C7" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#F5D5B8" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="bf-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E8935A"/>
            <stop offset="100%" stop-color="#C45E3B"/>
          </linearGradient>
        </defs>
        <rect width="320" height="155" fill="url(#bf-sky)"/>
        <circle cx="170" cy="65" r="72" fill="url(#bf-sun)"/>

        <!-- Soft floating golden light motes -->
        <circle class="anim-bokeh-1" cx="95" cy="48" r="3" fill="#E6A57E" opacity="0.5"/>
        <circle class="anim-bokeh-2" cx="225" cy="42" r="2.5" fill="#D9825B" opacity="0.45"/>
        <circle class="anim-bokeh-3" cx="248" cy="78" r="3.5" fill="#E6B89C" opacity="0.4"/>

        <!-- Expressive open hand & wrist -->
        <path d="M55 155 C76 135, 102 126, 134 123 C152 121, 174 112, 194 103 C201 100, 205 106, 196 112 C180 121, 162 127, 146 130 C168 128, 188 125, 196 128 C200 132, 184 139, 156 142 C130 145, 102 148, 84 155 Z" fill="#E9D3BE" stroke="#9C7B5E" stroke-width="1.3" stroke-linejoin="round"/>
        <!-- Subtle palm shadow & thumb line -->
        <path d="M98 134 C116 124, 132 119, 146 119 C153 119, 156 123, 148 126 C135 129, 118 134, 106 140" fill="#DEC1A6" stroke="#9C7B5E" stroke-width="1.1" stroke-linecap="round"/>

        <!-- Detailed Monarch Butterfly sitting on fingertips & fluttering aloft -->
        <g class="anim-butterfly">
          <g class="wing-left">
            <path d="M168 78 C144 48, 118 54, 133 78 C139 86, 154 88, 168 83 Z" fill="url(#bf-wing)" stroke="#5E3524" stroke-width="1.1"/>
            <path d="M168 83 C148 86, 136 96, 147 104 C156 109, 165 98, 168 88 Z" fill="#D97A4B" stroke="#5E3524" stroke-width="1"/>
            <circle cx="136" cy="68" r="2.2" fill="#FFF3E0" opacity="0.85"/>
            <circle cx="144" cy="62" r="1.5" fill="#FFF3E0" opacity="0.8"/>
            <circle cx="148" cy="96" r="1.6" fill="#FFF3E0" opacity="0.8"/>
          </g>
          <g class="wing-right">
            <path d="M170 78 C194 48, 220 54, 205 78 C199 86, 184 88, 170 83 Z" fill="url(#bf-wing)" stroke="#5E3524" stroke-width="1.1"/>
            <path d="M170 83 C190 86, 202 96, 191 104 C182 109, 173 98, 170 88 Z" fill="#D97A4B" stroke="#5E3524" stroke-width="1"/>
            <circle cx="202" cy="68" r="2.2" fill="#FFF3E0" opacity="0.85"/>
            <circle cx="194" cy="62" r="1.5" fill="#FFF3E0" opacity="0.8"/>
            <circle cx="190" cy="96" r="1.6" fill="#FFF3E0" opacity="0.8"/>
          </g>
          <!-- Body & Antennae -->
          <ellipse cx="169" cy="84" rx="2.2" ry="9" fill="#3B2921"/>
          <path d="M168 75 Q163 66 159 64" fill="none" stroke="#3B2921" stroke-width="1" stroke-linecap="round"/>
          <path d="M170 75 Q175 66 179 64" fill="none" stroke="#3B2921" stroke-width="1" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    paragraphs: [
      "Today, a butterfly landed gently on my hand. For a second, it felt completely magical—almost like holding a tiny fairy.",
      "I watched the colors on its wings in awe. And then, out of nowhere, an uncomfortable question crossed my mind: How would I have reacted if this exact same creature had fallen onto my hand while it was still in its larval stage?",
      "If it were a crawling larva, I probably would have flinched or shaken it off. Sitting there, I realized how easily we admire the final beauty of things—and people—while ignoring, or pulling away from, the painful struggle and messy transformation it took to get there."
    ],
    reflection: "We often celebrate the wings while looking away from the suffering that created them.",
    question: "Have you ever caught yourself admiring someone's success only after they survived the hardest stage? What did this make you think?"
  },

  train: {
    themeKey: "gratitude",
    theme: "Grit & Gratitude",
    readTime: "3 min read",
    title: "The State-Level Athlete on the Train",
    teaser: "She wins state sports medals for prize money and goes right back to daily-wage work. Meeting her made me thank life.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F6EAD8"/>
            <stop offset="65%" stop-color="#EBDAC8"/>
            <stop offset="100%" stop-color="#D7DFD1"/>
          </linearGradient>
        </defs>
        <rect width="320" height="155" fill="url(#tr-sky)"/>
        <!-- Warm Setting Sun & Distant Hills -->
        <circle cx="245" cy="68" r="24" fill="#F4C79B" opacity="0.75"/>
        <path d="M0 118 Q80 86 175 112 T320 105 L320 155 L0 155 Z" fill="#C4D0BD"/>
        <path d="M0 124 Q110 104 220 122 T320 118 L320 155 L0 155 Z" fill="#A5B79C"/>

        <!-- Endless Scrolling Trees & Telegraph Poles behind the Train -->
        <g class="anim-parallax-trees">
          <g transform="translate(30,0)">
            <line x1="0" y1="68" x2="0" y2="122" stroke="#7E8C77" stroke-width="1.5"/>
            <line x1="-6" y1="74" x2="6" y2="74" stroke="#7E8C77" stroke-width="1.2"/>
            <circle cx="52" cy="108" r="11" fill="#7D9674"/>
            <circle cx="62" cy="112" r="8" fill="#6F8767"/>
            <circle cx="155" cy="106" r="13" fill="#7D9674"/>
            <line x1="230" y1="68" x2="230" y2="122" stroke="#7E8C77" stroke-width="1.5"/>
            <line x1="224" y1="74" x2="236" y2="74" stroke="#7E8C77" stroke-width="1.2"/>
            <circle cx="275" cy="110" r="10" fill="#6F8767"/>
          </g>
          <g transform="translate(350,0)">
            <line x1="0" y1="68" x2="0" y2="122" stroke="#7E8C77" stroke-width="1.5"/>
            <line x1="-6" y1="74" x2="6" y2="74" stroke="#7E8C77" stroke-width="1.2"/>
            <circle cx="52" cy="108" r="11" fill="#7D9674"/>
            <circle cx="62" cy="112" r="8" fill="#6F8767"/>
            <circle cx="155" cy="106" r="13" fill="#7D9674"/>
            <line x1="230" y1="68" x2="230" y2="122" stroke="#7E8C77" stroke-width="1.5"/>
            <line x1="224" y1="74" x2="236" y2="74" stroke="#7E8C77" stroke-width="1.2"/>
            <circle cx="275" cy="110" r="10" fill="#6F8767"/>
          </g>
        </g>

        <!-- Train Track & Moving Sleepers -->
        <rect x="0" y="130" width="320" height="25" fill="#766F66"/>
        <line x1="0" y1="130" x2="320" y2="130" stroke="#4D4842" stroke-width="2.5"/>
        <g class="anim-track-ties">
          <path d="M0 132 L-4 139 M20 132 L16 139 M40 132 L36 139 M60 132 L56 139 M80 132 L76 139 M100 132 L96 139 M120 132 L116 139 M140 132 L136 139 M160 132 L156 139 M180 132 L176 139 M200 132 L196 139 M220 132 L216 139 M240 132 L236 139 M260 132 L256 139 M280 132 L276 139 M300 132 L296 139 M320 132 L316 139 M340 132 L336 139" stroke="#5A534C" stroke-width="2.5"/>
        </g>

        <!-- Detailed Train Gliding in Center Frame -->
        <g class="anim-train-bob">
          <!-- Soft smoke puffs trailing backward -->
          <circle class="anim-smoke-1" cx="222" cy="72" r="5" fill="#FFFFFF" opacity="0.7"/>
          <circle class="anim-smoke-2" cx="206" cy="64" r="7" fill="#FAF8F5" opacity="0.5"/>

          <!-- Coach 1 -->
          <rect x="26" y="88" width="110" height="36" rx="5" fill="#3B5943"/>
          <rect x="26" y="109" width="110" height="5" fill="#D9825B"/>
          <rect x="35" y="94" width="18" height="11" rx="2" fill="#FFE6B8"/>
          <rect x="60" y="94" width="18" height="11" rx="2" fill="#FFE6B8"/>
          <rect x="85" y="94" width="18" height="11" rx="2" fill="#FFE6B8"/>
          <rect x="110" y="94" width="18" height="11" rx="2" fill="#FFE6B8"/>
          <circle cx="48" cy="126" r="4.5" fill="#2F2E2A"/>
          <circle cx="114" cy="126" r="4.5" fill="#2F2E2A"/>

          <!-- Connector -->
          <rect x="136" y="104" width="8" height="12" fill="#2F2E2A"/>

          <!-- Engine / Front Car -->
          <path d="M144 88 L236 88 C252 88, 266 100, 272 124 L144 124 Z" fill="#2F4A36"/>
          <path d="M144 109 L267 109 L269 114 L144 114 Z" fill="#D9825B"/>
          <rect x="154" y="94" width="18" height="11" rx="2" fill="#FFE6B8"/>
          <rect x="179" y="94" width="18" height="11" rx="2" fill="#FFE6B8"/>
          <rect x="204" y="94" width="18" height="11" rx="2" fill="#FFE6B8"/>
          <path d="M230 93 L248 93 C254 96, 257 100, 258 105 L230 105 Z" fill="#FFF3D6"/>
          <!-- Headlight beam -->
          <polygon points="270,115 318,108 318,125" fill="#FFE8BA" opacity="0.35"/>
          <circle cx="166" cy="126" r="4.5" fill="#2F2E2A"/>
          <circle cx="242" cy="126" r="4.5" fill="#2F2E2A"/>
        </g>
      </svg>
    `,
    paragraphs: [
      "I met a young girl on a train journey who quietly changed how I looked at my own life.",
      "She came from a small village. Her father struggled with drinking, and her mother worked hard as a daily-wage earner to keep the family going. Somehow, in the middle of all that weight, this girl competed in sports at the state level—not just for trophies, but for the prize money—and right after the tournaments, she went straight back to daily-wage work.",
      "Listening to her, I felt deeply humbled and grateful for every single comfort I had in my life. And in that moment, a sharp thought stayed with me: money really does matter when it decides whether someone gets to rest or has to keep fighting just to survive."
    ],
    reflection: "Gratitude hits deepest when someone shares their struggle with quiet dignity—not asking for pity, just keeping going.",
    question: "Has a brief conversation with a stranger ever made you look at your own comforts completely differently?"
  },

  cafe: {
    themeKey: "strangers",
    theme: "Passing Strangers",
    readTime: "3 min read",
    title: "The Rich Man Sitting Alone at the Cafe",
    teaser: "He had wealth, yet nobody to look after him. Sharing that cafe moment changed what I believed about money and trust.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="cf-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F6EDE2"/>
            <stop offset="100%" stop-color="#EADBC9"/>
          </linearGradient>
          <radialGradient id="cf-lamp" cx="50%" cy="22%" r="55%">
            <stop offset="0%" stop-color="#FFE0A3" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#F6EDE2" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="cf-win" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60737D"/>
            <stop offset="100%" stop-color="#9BA8A2"/>
          </linearGradient>
        </defs>
        <rect width="320" height="155" fill="url(#cf-bg)"/>

        <!-- Arched Evening Cafe Window Behind -->
        <path d="M118 115 L118 46 A42 42 0 0 1 202 46 L202 115 Z" fill="url(#cf-win)" stroke="#B59F89" stroke-width="2"/>
        <circle cx="176" cy="40" r="5" fill="#FBE6B2" opacity="0.8"/>
        <line x1="160" y1="4" x2="160" y2="115" stroke="#B59F89" stroke-width="1.2" opacity="0.6"/>

        <!-- Warm Pendant Lamp Swaying Softly -->
        <circle cx="160" cy="44" r="70" fill="url(#cf-lamp)"/>
        <g class="anim-lamp">
          <line x1="160" y1="0" x2="160" y2="26" stroke="#4D4239" stroke-width="1.5"/>
          <path d="M144 36 C144 26, 176 26, 176 36 Z" fill="#D9825B"/>
          <ellipse cx="160" cy="36" rx="14" ry="3" fill="#FFF0C2"/>
        </g>

        <!-- Two Seated Figures Sharing Quiet Conversation -->
        <g fill="#3B5943">
          <circle cx="96" cy="70" r="9.5"/>
          <path d="M74 134 C76 96, 110 92, 118 122 L106 134 Z"/>
          <path d="M104 102 L126 112" stroke="#3B5943" stroke-width="5.5" stroke-linecap="round"/>
        </g>
        <g fill="#6B5846">
          <circle cx="224" cy="70" r="9.5"/>
          <path d="M246 134 C244 96, 210 92, 202 122 L214 134 Z"/>
          <path d="M216 102 L196 112" stroke="#6B5846" stroke-width="5.5" stroke-linecap="round"/>
        </g>

        <!-- Wooden Cafe Table & Floor -->
        <rect x="0" y="134" width="320" height="21" fill="#D2BEAA"/>
        <rect x="112" y="112" width="96" height="5" rx="2" fill="#8C6D52"/>
        <line x1="160" y1="117" x2="160" y2="142" stroke="#755A43" stroke-width="3.5"/>
        <line x1="142" y1="142" x2="178" y2="142" stroke="#755A43" stroke-width="3" stroke-linecap="round"/>

        <!-- Steaming Cups -->
        <rect x="132" y="102" width="13" height="10" rx="2.5" fill="#C96D45"/>
        <rect x="175" y="102" width="13" height="10" rx="2.5" fill="#C96D45"/>
        <path class="anim-steam-1" d="M138 98 C134 90, 142 84, 138 76" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <path class="anim-steam-2" d="M181 98 C185 90, 177 84, 181 76" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `,
    paragraphs: [
      "Not long after thinking that money solves almost everything, I met a very wealthy man at a cafe.",
      "On the outside, he had everything most people chase their entire lives. Yet as we sat and talked, I realized something heartbreaking: he had nobody in his life to truly look after him.",
      "Before meeting him, I used to think that if you have enough money, it's easy to gather people around you. Listening to him made me realize how hard it actually is to trust people when wealth is involved—and how deeply people, genuine care, and real relationships matter too."
    ],
    reflection: "Money matters for survival and comfort—but genuine people and trust are a wealth money can never buy.",
    question: "What do you think matters more when life gets quiet—security, or having people you can truly trust? How do you balance both?"
  },

  "fathers-dream": {
    themeKey: "courage",
    theme: "Quiet Courage",
    readTime: "4 min read",
    title: "A Father’s Dream",
    teaser: "From his lifelong struggle and constant encouragement to boarding a plane alone on a travel grant to Cambridge.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="fd-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#DCE4EA"/>
            <stop offset="55%" stop-color="#F6DFCA"/>
            <stop offset="100%" stop-color="#E7C2A0"/>
          </linearGradient>
          <radialGradient id="fd-sun" cx="72%" cy="62%" r="40%">
            <stop offset="0%" stop-color="#FFF2D6" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#F6DFCA" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="320" height="155" fill="url(#fd-sky)"/>
        <circle cx="235" cy="96" r="64" fill="url(#fd-sun)"/>

        <!-- Soft Drifting Evening Clouds -->
        <g class="anim-cloud-slow" opacity="0.65">
          <path d="M115 48 Q125 38 138 41 Q148 33 160 42 Q170 41 172 49 Z" fill="#FFFFFF"/>
          <path d="M215 68 Q224 60 235 63 Q244 56 254 64 Q262 63 264 69 Z" fill="#FFF7EB"/>
        </g>

        <!-- Distant Horizon & Silhouetted Trees -->
        <path d="M0 130 Q120 122 320 132 L320 155 L0 155 Z" fill="#5D6B59"/>
        <path d="M0 138 L320 138 L320 155 L0 155 Z" fill="#3B5943"/>

        <!-- Proud Father Looking Upward at the Sky -->
        <g fill="#2B3E2F">
          <circle cx="76" cy="84" r="7.5"/>
          <path d="M64 142 L67 98 C67 93, 85 93, 85 98 L88 142 Z"/>
          <!-- Slight hopeful posture raising one hand gently -->
          <path d="M84 102 L98 94" stroke="#2B3E2F" stroke-width="3.5" stroke-linecap="round"/>
        </g>

        <!-- Gentle Contrail Arc -->
        <path d="M104 98 Q185 62 272 26" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.7"/>

        <!-- Sleek Commercial Airplane Climbing Gracefully -->
        <g class="anim-plane">
          <path d="M0 14 L24 8 L33 0 L37 0 L33 7 L45 5 L49 1 L52 1 L49 6 L53 8 L49 10 L34 11 L29 19 L25 19 L28 11 L5 15 Z" fill="#2F4A36"/>
        </g>
      </svg>
    `,
    paragraphs: [
      "Behind every solo journey across the world, there are people who started dreaming long before the flight ever took off.",
      "This is the story of a father who struggled since childhood, working tirelessly through every hardship—yet never letting his own exhaustion stop him from encouraging his child every single day.",
      "Years later, she traveled all alone on a travel grant to attend a conference in Cambridge. Stepping into a distant country alone felt surreal, and yet her heart was overflowing with gratitude—for her father's lifelong belief, and for her research supervisor whose support and trust made that dream take flight."
    ],
    reflection: "No big leap happens alone—we fly on the quiet sacrifices of our parents and the trust of mentors who believe in us.",
    question: "Who is one person whose quiet encouragement or trust helped carry you further than you thought you could go?"
  },

  "friends": {
    themeKey: "gratitude",
    theme: "Grit & Gratitude",
    readTime: "4 min read",
    title: "The Friends Who Carried Me",
    teaser: "From PG stays, a declined registration card, silent prayers at the airport, to celebrating my journey as their own.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="fr-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ECE6DC"/>
            <stop offset="100%" stop-color="#F7E4CE"/>
          </linearGradient>
          <radialGradient id="fr-glow" cx="50%" cy="52%" r="48%">
            <stop offset="0%" stop-color="#FFE4BD" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#F7E4CE" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="320" height="155" fill="url(#fr-sky)"/>
        <circle cx="160" cy="82" r="76" fill="url(#fr-glow)"/>

        <!-- Warm Glowing Floating Bokeh Lights (Prayers & Cheers) -->
        <circle class="anim-bokeh-1" cx="110" cy="46" r="4" fill="#E6A57E" opacity="0.65"/>
        <circle class="anim-bokeh-2" cx="160" cy="34" r="5" fill="#D9825B" opacity="0.7"/>
        <circle class="anim-bokeh-3" cx="212" cy="48" r="4" fill="#4A6B53" opacity="0.5"/>
        <circle class="anim-bokeh-1" cx="84" cy="70" r="2.5" fill="#D9825B" opacity="0.5"/>
        <circle class="anim-bokeh-2" cx="236" cy="68" r="2.5" fill="#E6A57E" opacity="0.6"/>

        <!-- Ground Curve -->
        <path d="M0 132 Q160 120 320 132 L320 155 L0 155 Z" fill="#C9D2C1"/>

        <!-- Three Friends Standing Close Shoulder-to-Shoulder -->
        <g fill="#3B5943">
          <circle cx="116" cy="76" r="7"/>
          <path d="M104 134 C105 98, 127 98, 128 134 Z"/>
          <path d="M124 96 L142 94" stroke="#3B5943" stroke-width="4" stroke-linecap="round"/>
        </g>
        <g fill="#D9825B">
          <circle cx="160" cy="72" r="7.5"/>
          <path d="M146 134 C148 94, 172 94, 174 134 Z"/>
        </g>
        <g fill="#4D6E55">
          <circle cx="204" cy="77" r="7"/>
          <path d="M192 134 C193 98, 215 98, 216 134 Z"/>
          <path d="M196 96 L178 94" stroke="#4D6E55" stroke-width="4" stroke-linecap="round"/>
        </g>
      </svg>
    `,
    paragraphs: [
      "Whenever I look back at how I made it to Cambridge, it wasn't one big miracle—it was dozens of small, fierce acts of friendship.",
      "It started before the flight ever existed: when my bank card declined on the conference registration deadline, one of my juniors stepped right in and paid the fee. When I had to travel twice for stressful visa biometrics, my school friend convinced her PG owners to let me stay and took care of me both times.",
      "Through every tedious step—registration, the first visa application, the heartbreak of rejection, and reapplying—my roommate walked beside me, silently praying for my approval. When the visa finally arrived with only 48 hours left, my friends jumped into the scramble to book my Airbnb, kept asking for live updates so I felt safe, and my roommate even came inside the airport with me since it was my very first flight.",
      "And the best part? When I finally came home, they didn't just congratulate me—they celebrated it as if it were their very own journey."
    ],
    reflection: "True friendship shows up in the unglamorous moments—declined cards, PG negotiations, silent prayers, and cheering for your win like it belongs to everyone.",
    question: "Who is a friend who showed up for you during a stressful behind-the-scenes moment—and made your win feel shared?"
  },

  "visa-village": {
    themeKey: "gratitude",
    theme: "Grit & Gratitude",
    readTime: "3 min read",
    title: "Two Days Before the Flight",
    teaser: "My visa got rejected and I gave up at the last moment—until mentors and staff refused to let me quit.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="vv-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FAF4EA"/>
            <stop offset="100%" stop-color="#EADBC7"/>
          </linearGradient>
          <linearGradient id="vv-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFE6BA" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#FAF4EA" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="320" height="155" fill="url(#vv-sky)"/>
        <!-- Sunbeam diagonally across desk -->
        <polygon points="0,0 135,0 245,155 40,155" fill="url(#vv-sun)"/>
        <!-- Warm Desk Surface -->
        <rect x="0" y="122" width="320" height="33" fill="#D5C1AC"/>

        <!-- Passport Booklet & Open Envelope -->
        <rect x="76" y="76" width="44" height="56" rx="4" fill="#3B5943"/>
        <circle cx="98" cy="100" r="9" fill="none" stroke="#E6B89C" stroke-width="1.3"/>
        <rect x="108" y="88" width="66" height="44" rx="4" fill="#FFFFFF" stroke="#A68E77" stroke-width="1.4"/>
        <path d="M108 90 L141 112 L174 90" fill="none" stroke="#A68E77" stroke-width="1.3"/>

        <!-- Glowing Approval Seal -->
        <circle class="anim-pulse" cx="164" cy="120" r="11" fill="#3B5943"/>
        <path d="M159 120 L163 124 L170 116" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Origami Airplane Soaring Into Sunbeam -->
        <g class="anim-paper-plane">
          <path d="M188 68 L248 40 L216 78 L210 66 Z" fill="#D9825B"/>
          <path d="M248 40 L210 66 L213 81 Z" fill="#B55F3C"/>
          <path d="M150 88 Q170 80 184 72" fill="none" stroke="#C47A59" stroke-width="1.2" stroke-dasharray="3 4"/>
        </g>
      </svg>
    `,
    paragraphs: [
      "Before I ever reached Cambridge, my visa got rejected. Exhausted and defeated, I literally gave up at the last moment.",
      "But the people around me refused to let me quit. A kind madam from Strategic Initiatives sat down to personally review my application, motivated me not to give up, and promised to help if anything was needed.",
      "Meanwhile, my supervisor took my visa rejection as his own—with his wife caring deeply too—and the other professors in my department kept asking for updates all the time. Because they refused to stop believing, I tried one more time—and just two days before the conference began, the visa arrived."
    ],
    reflection: "Sometimes our own hope runs dry—and we only survive a rejection because someone else lends us their belief.",
    question: "Have you ever been ready to give up on something important, only for a mentor or kind stranger to push you to try once more?"
  },

  "first-flight": {
    themeKey: "courage",
    theme: "Quiet Courage",
    readTime: "3 min read",
    title: "My Very First Flight",
    teaser: "Never having stepped on an airplane before, I flew internationally alone—guided across a new country by caring neighbors.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="ff-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8FA9BC"/>
            <stop offset="55%" stop-color="#E8CFC0"/>
            <stop offset="100%" stop-color="#F7E3C6"/>
          </linearGradient>
          <linearGradient id="ff-bezel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#EFEAE1"/>
            <stop offset="100%" stop-color="#D7CFC2"/>
          </linearGradient>
        </defs>
        <rect width="320" height="155" fill="#EBE5DA"/>

        <!-- Cabin Window Frame -->
        <rect x="108" y="14" width="104" height="127" rx="52" fill="url(#ff-bezel)" stroke="#C2B8A9" stroke-width="2"/>
        <rect x="118" y="24" width="84" height="107" rx="42" fill="url(#ff-sky)"/>

        <!-- Soft Horizon & Wing Tip Outside -->
        <path d="M120 96 L200 84 L200 100 L120 104 Z" fill="#E3DDD3" opacity="0.9"/>

        <!-- Drifting Layered Clouds Outside Window -->
        <g class="anim-cloud-drift-1">
          <path d="M128 74 Q138 62 152 66 Q162 56 176 66 Q188 64 192 75 Z" fill="#FFFFFF" opacity="0.88"/>
        </g>
        <g class="anim-cloud-drift-2">
          <path d="M124 114 Q142 100 162 106 Q178 96 196 112 L196 124 Q160 135 124 124 Z" fill="#FFF7EE" opacity="0.85"/>
        </g>

        <!-- Morning Star Sparkle -->
        <circle class="anim-pulse" cx="172" cy="44" r="2.5" fill="#FFF6D6"/>
        <!-- Subtle Window Glass Sheen -->
        <rect x="118" y="24" width="84" height="107" rx="42" fill="none" stroke="#9C9284" stroke-width="1.5"/>
      </svg>
    `,
    paragraphs: [
      "What made that trip feel monumental wasn't just going internationally all alone from India—it was that I had never even been on an airplane before. It was my very first flight ever.",
      "Everything felt surreal watching the clouds through that tiny oval window for the first time, still carrying nervous thoughts about whether I'd manage everything alone once I touched down.",
      "Yet the moment I landed, a neighbor settled in the UK guided my every single move—from how to catch the Tube to catching the right trains—while his wife spoke so sweetly and welcomed me to their home. Even though I didn't get the time to visit, knowing an open door was waiting made the whole journey feel safe and easy."
    ],
    reflection: "Stepping into the sky for the first time is terrifying—until kindness meets you right at the landing.",
    question: "What was a terrifying 'first time' in your life, and what small kindness made the unknown feel safe?"
  },

  "kings-college": {
    themeKey: "strangers",
    theme: "Passing Strangers",
    readTime: "3 min read",
    title: "The 85-Year-Old Stranger Outside King’s College",
    teaser: "Sitting alone in shock outside King's College smiling to myself, an 85-year-old stranger stopped and changed my trip.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="kc-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#DCE4EA"/>
            <stop offset="65%" stop-color="#F6E3CF"/>
            <stop offset="100%" stop-color="#E7CEB5"/>
          </linearGradient>
          <radialGradient id="kc-flash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#FFE0A3" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="320" height="155" fill="url(#kc-sky)"/>

        <!-- Detailed King's College Chapel Silhouette -->
        <g fill="#B3AAA0">
          <!-- Left & Right Tall Corner Towers -->
          <rect x="64" y="48" width="12" height="72"/>
          <polygon points="64,48 70,22 76,48"/>
          <rect x="166" y="48" width="12" height="72"/>
          <polygon points="166,48 172,22 178,48"/>
          <!-- Main Nave & Gothic Pinnacles -->
          <rect x="76" y="62" width="90" height="58"/>
          <polygon points="88,62 91,48 94,62"/>
          <polygon points="108,62 111,48 114,62"/>
          <polygon points="128,62 131,48 134,62"/>
          <polygon points="148,62 151,48 154,62"/>
        </g>
        <!-- Warm Arched Chapel Windows -->
        <g fill="#F8DFB4" opacity="0.85">
          <rect x="85" y="74" width="10" height="24" rx="5"/>
          <rect x="105" y="74" width="10" height="24" rx="5"/>
          <rect x="125" y="74" width="10" height="24" rx="5"/>
          <rect x="145" y="74" width="10" height="24" rx="5"/>
        </g>

        <!-- College Lawn -->
        <path d="M0 118 Q160 112 320 120 L320 155 L0 155 Z" fill="#8EA684"/>

        <!-- Swaying Willow Branch on Left -->
        <g class="anim-willow" stroke="#627A59" stroke-width="1.3" fill="none" opacity="0.75">
          <path d="M18 0 Q24 35 16 74"/>
          <path d="M28 0 Q36 32 28 66"/>
          <path d="M38 0 Q44 26 39 54"/>
        </g>

        <!-- Gentle Elderly Gentleman Holding Camera -->
        <g fill="#3D4C3E">
          <circle cx="238" cy="84" r="6.5"/>
          <path d="M228 134 L230 98 C230 93, 246 93, 246 98 L248 134 Z"/>
          <!-- Holding camera up -->
          <rect x="218" y="84" width="13" height="9" rx="2" fill="#2F2E2A"/>
          <circle cx="222" cy="88.5" r="2.5" fill="#FAF8F5"/>
        </g>

        <!-- Golden Camera Shutter Glow -->
        <circle class="anim-camera-glow" cx="216" cy="87" r="22" fill="url(#kc-flash)"/>
      </svg>
    `,
    paragraphs: [
      "During my first days in Cambridge, I was still in quiet shock. Growing up as an introvert in school—slowly becoming an ambivert—I carried a head full of worries coming from India: cultural differences, my communication skills, how people would treat me.",
      "One afternoon, I sat near King's College, simply smiling to myself because I felt genuinely happy. Out of everyone rushing by, an elderly passing stranger—he told me he was around 85 years old—noticed that smile and stopped.",
      "He asked warmly if he could click my picture to capture that exact moment. Then he stood and talked with me, shared pieces of his life experiences, and told me something I still carry: 'Life is very beautiful—just enjoy every moment.'"
    ],
    reflection: "Sometimes a complete stranger at 85 notices the quiet joy you barely noticed in yourself—and reminds you to cherish right now.",
    question: "What is one sentence a passing stranger said to you that has stayed in your heart for years?"
  },

  "cambridge-streets": {
    themeKey: "strangers",
    theme: "Passing Strangers",
    readTime: "3 min read",
    title: "Roaming Every Road Like the Last Time",
    teaser: "Before that day I stayed in my room after talks—then his words sent me wandering every street of Cambridge.",
    visualSvg: `
      <svg viewBox="0 0 320 155" class="scene-svg">
        <defs>
          <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4A5B6B"/>
            <stop offset="55%" stop-color="#8C7E7B"/>
            <stop offset="100%" stop-color="#D9B18F"/>
          </linearGradient>
          <radialGradient id="cs-lamp" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFE6A8" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#FFE6A8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="320" height="155" fill="url(#cs-sky)"/>

        <!-- Warm Historic Cottages & Roofs in Perspective -->
        <polygon points="0,155 0,66 48,46 92,74 92,155" fill="#786A62"/>
        <polygon points="320,155 320,60 264,44 224,76 224,155" fill="#6B5E56"/>
        <!-- Warm glowing windows -->
        <rect x="24" y="84" width="14" height="18" rx="2" fill="#FFDFA0" opacity="0.85"/>
        <rect x="52" y="88" width="12" height="16" rx="2" fill="#FFDFA0" opacity="0.75"/>
        <rect x="266" y="78" width="16" height="20" rx="2" fill="#FFDFA0" opacity="0.8"/>

        <!-- Winding Cobblestone Street -->
        <path d="M92 155 L140 105 L180 105 L224 155 Z" fill="#C9BAA9"/>
        <path d="M135 155 Q152 128 160 105" fill="none" stroke="#B09F8E" stroke-width="1.5" stroke-dasharray="4 4"/>

        <!-- Ornate Vintage Streetlamp & Pool of Amber Light -->
        <circle class="anim-pulse" cx="110" cy="58" r="34" fill="url(#cs-lamp)"/>
        <line x1="110" y1="138" x2="110" y2="62" stroke="#2F2E2A" stroke-width="2.5"/>
        <path d="M104 62 L116 62 L114 52 L106 52 Z" fill="#FFF2C4" stroke="#2F2E2A" stroke-width="1.2"/>

        <!-- Solo Traveler Walking Peacefully -->
        <g fill="#2F3B31">
          <circle cx="164" cy="112" r="4.2"/>
          <path d="M159 138 L161 118 Q164 116 167 118 L169 138 Z"/>
        </g>

        <!-- Gently Tumbling Autumn Leaves -->
        <path class="anim-leaf-sway-1" d="M204 28 Q212 22 215 30 Q207 34 204 28 Z" fill="#E69A67"/>
        <path class="anim-leaf-sway-2" d="M148 18 Q156 12 158 20 Q151 24 148 18 Z" fill="#D97A4B"/>
      </svg>
    `,
    paragraphs: [
      "Until the afternoon I met that 85-year-old gentleman, my routine in Cambridge was predictable: finish the conference talks, go straight back to my room, and rest.",
      "But his words—'enjoy every moment'—refused to leave my mind. Suddenly, I stopped hiding in my room. I started roaming all the roads of Cambridge with wide-open eyes, laughing to myself, soaking in every building and turn as if I would never get this opportunity again.",
      "And the biggest surprise? Every worry I carried about cultural barriers dissolved. I received warm, unprompted compliments from Chinese researchers at the conference—and even from Chinese passersby while simply wandering the city streets."
    ],
    reflection: "The walls we fear between cultures mostly live inside our own heads—step outside your room, and the world is often kinder than expected.",
    question: "Have you ever stepped outside your comfort zone in a new place and been surprised by unexpected warmth from people unlike you?"
  }
};