export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  summary: string;
  longDescription: string[];
  hero: string;
  gallery: string[];
  specs: [string, string][];
  highlights: string[];
};

export const products: Product[] = [
  {
    slug: 'cold-rolling-mills',
    name: 'Cold Rolling Mills',
    subtitle: '4-Hi & 6-Hi Reversing and Tandem Mills',
    summary: 'Controlled strip thickness reduction with engineered rolling force, tension, speed and automatic gauge control.',
    longDescription: [
      'MAS Cold Rolling Mills are engineered for controlled reduction of steel strip from hot rolled pickled input to thinner cold rolled gauges. Depending on production requirements, the mill can be configured as a reversing or tandem arrangement using 4-Hi or 6-Hi mill stands.',
      'The rolling process combines roll force, strip tension, speed control and automatic gauge control to achieve the required final thickness while maintaining stable strip processing.'
    ],
    hero: '/images/02_cold_rolling_mills/cold_rolling_mill_3d_render.webp',
    gallery: ['/images/02_cold_rolling_mills/cold_rolling_mill_product_photo_01.webp','/images/02_cold_rolling_mills/cold_rolling_mill_product_photo_02.webp','/images/02_cold_rolling_mills/cold_rolling_mill_product_photo_03.webp'],
    specs: [['Mill Type','4-Hi / 6-Hi Reversing & Tandem'],['Strip Width','500–1,650 mm'],['Entry Thickness','1.2–6.0 mm HRPO'],['Exit Thickness','0.12–3.0 mm'],['Mill Speed','Up to 1,500 m/min'],['Rolling Force','Up to 2,000 t'],['Coil Weight','Up to 35 t'],['Roll Drive','AC VFD, individual'],['AGC','Within 5 micron accuracy']],
    highlights: ['4-Hi / 6-Hi configurations','Reversing & tandem arrangements','Individual AC VFD roll drives','Automatic Gauge Control']
  },
  {
    slug: 'continuous-galvanizing-lines', name: 'Continuous Galvanizing Lines', subtitle: 'Hot-Dip Zinc, Galfan & Galvalume Coating',
    summary: 'Continuous metallic coating systems for GI, Galfan and Galvalume strip production.',
    longDescription: ['MAS Continuous Galvanizing Lines are designed for continuous metallic coating of steel strip using zinc-based coating systems. The line integrates the process stages required to prepare, heat-treat, coat and finish the strip within a continuous production route.','The brochure covers GI, Galfan (ZA) and Galvalume (AZ) coating types, with radiant-tube or direct-fired furnace options and downstream skin-pass and tension-levelling capability.'],
    hero: '/images/03_continuous_galvanizing_lines/cgl_3d_render_02.webp', gallery: ['/images/03_continuous_galvanizing_lines/cgl_3d_render_01.webp','/images/03_continuous_galvanizing_lines/cgl_product_photo_01.webp','/images/03_continuous_galvanizing_lines/cgl_product_photo_02.webp','/images/03_continuous_galvanizing_lines/cgl_product_photo_03.webp'],
    specs: [['Strip Width','650–1,550 mm'],['Thickness','0.15–3.0 mm'],['Line Speed','Up to 180 m/min'],['Coating Types','GI / Galfan (ZA) / Galvalume (AZ)'],['Coating Weight','40–600 g/m² both sides'],['Furnace','Radiant tube / Direct-fired'],['Skin-Pass','2-Hi / 4-Hi, up to 2% elongation'],['Tension Level','0.1–1.0% elongation'],['Coil Weight','Up to 30 t']],
    highlights: ['GI / Galfan / Galvalume','Radiant-tube or direct-fired furnace','2-Hi / 4-Hi skin-pass options','Integrated tension levelling']
  },
  {
    slug: 'electrolytic-cleaning-lines', name: 'Electrolytic Cleaning Lines', subtitle: 'Electrochemical Degreasing & Conditioning',
    summary: 'Integrated spray, brush, electrolytic, rinse and drying stages for high-quality strip cleaning.',
    longDescription: ['Electrolytic Cleaning Lines prepare cold rolled strip for downstream processing by removing rolling oil and surface contamination. MAS combines multiple cleaning stages so the strip can be progressively cleaned, rinsed and dried in one continuous line.','The brochure configuration includes spray cleaning, brushing, electrolytic cleaning, rinsing, hot-air drying and edge wiping with alkaline electrolyte chemistry.'],
    hero: '/images/04_electrolytic_cleaning_lines/ecl_3d_render.webp', gallery: ['/images/04_electrolytic_cleaning_lines/ecl_product_photo_01.webp','/images/04_electrolytic_cleaning_lines/ecl_product_photo_02.webp'],
    specs: [['Strip Width','650–1,650 mm'],['Thickness','0.15–3.0 mm'],['Line Speed','Up to 250 m/min'],['Section','Spray + Brush + Electrolytic + Rinse'],['Electrolyte','Alkaline NaOH / Na₂CO₃'],['Cell Current','Up to 12,000 A per cell'],['Cleanliness','< 5 mg/m² residual oil'],['Drying','Hot-air dryer and edge wiping'],['Entry / Exit','Double payoff + coiler'],['Coil Weight','Up to 25 t']],
    highlights: ['Multi-stage cleaning','Up to 12,000 A per cell','< 5 mg/m² residual oil','Hot-air drying & edge wiping']
  },
  {
    slug: 'colour-coating-lines', name: 'Colour Coating Lines', subtitle: 'Primer & Topcoat for Pre-Painted Steel (PPGI/PPGL)',
    summary: 'Pretreatment, coating and curing systems for pre-painted steel production.',
    longDescription: ['MAS Colour Coating Lines are designed for applying pretreatment, primer and topcoat systems to metallic-coated steel strip for the production of pre-painted products such as PPGI and PPGL.','The brochure includes 2-coat/2-bake and 3-coat/3-bake configurations, reverse-roll coating, gas-fired or electric ovens, chromium-free pretreatment and optional decorative printing.'],
    hero: '/images/05_colour_coating_lines/ccl_3d_render.webp', gallery: ['/images/05_colour_coating_lines/ccl_product_photo_01.webp','/images/05_colour_coating_lines/ccl_product_photo_02.webp'],
    specs: [['Strip Width','650–1,550 mm'],['Thickness','0.15–1.5 mm GI/GL substrate'],['Line Speed','Up to 180 m/min'],['Coating','2-coat/2-bake or 3-coat/3-bake'],['Film Thickness','5–25 µm per coat'],['Oven','Gas-fired / Electric-heated'],['Coater Type','3-roll or 2-roll reverse'],['Decorative Printing','Single or multi-color'],['Pre-Treatment','Alkaline + Cr-free passivation'],['Coil Weight','Up to 25 t']],
    highlights: ['2-coat/2-bake or 3-coat/3-bake','Reverse-roll coating','Gas or electric ovens','Decorative printing option']
  },
  {
    slug: 'push-pull-pickling-lines', name: 'Push-Pull Pickling Lines', subtitle: 'Hydrochloric Acid Pickling for Hot Rolled Strip',
    summary: 'Coil-to-coil HCl pickling to remove mill scale and prepare hot rolled strip for downstream processing.',
    longDescription: ['MAS Push-Pull Pickling Lines are designed to remove mill scale and oxide from hot rolled strip using hydrochloric acid. In a push-pull arrangement, the strip is processed coil-to-coil through the pickling section.','The brochure covers low-carbon, medium-carbon, high-carbon and HSLA material across a wide dimensional range.'],
    hero: '/images/06_push_pull_pickling_lines/push_pull_pickling_line_3d_render.webp', gallery: ['/images/06_push_pull_pickling_lines/push_pull_pickling_product_photo_01.webp','/images/06_push_pull_pickling_lines/push_pull_pickling_product_photo_02.webp'],
    specs: [['Material','HR Low Carbon, Medium Carbon, High Carbon, HSLA'],['Width','300–2,000 mm'],['Thickness','1.2–12.7 mm'],['Capacity','Up to 600,000 TPA'],['Coil Weight','Up to 35 MT'],['Speed','60–180 m/min'],['Acid','Hydrochloric Acid (HCl), 18–22%']],
    highlights: ['Broad HR grade range','1.2–12.7 mm thickness','Up to 600,000 TPA','HCl pickling']
  },
  {
    slug: 'rewinding-trimming-lines', name: 'Rewinding cum Trimming Lines', subtitle: 'Inspection, Trimming & Precision Recoiling',
    summary: 'High-speed strip inspection, edge trimming and controlled recoiling for finished coil quality.',
    longDescription: ['Rewinding cum Trimming Lines are used to inspect processed strip, trim coil edges and rewind the material under controlled tension. The line provides a dedicated finishing stage where coil quality can be reviewed while producing clean edges and a controlled final coil build.','MAS brochure configurations include quick-change side trimming and PLC-based speed and tension recipes.'],
    hero: '/images/07_rewinding_trimming_lines/rewinding_trimming_3d_render.webp', gallery: ['/images/07_rewinding_trimming_lines/rewinding_trimming_product_photo_01.webp','/images/07_rewinding_trimming_lines/rewinding_trimming_product_photo_02.webp'],
    specs: [['Strip Width','650–2,100 mm'],['Thickness','0.15–6.0 mm'],['Line Speed','Up to 600 m/min'],['Coil Weight','Up to 30 t'],['Side Trimmer','Quick-change head'],['Edge Trim','5–50 mm per side'],['Tension Control','Constant or taper tension'],['Control','PLC speed / tension recipe']],
    highlights: ['Up to 600 m/min','Quick-change side trimmer','Constant or taper tension','PLC speed/tension recipes']
  },
  {
    slug: 'slitting-lines', name: 'HR & CR Slitting Lines', subtitle: 'Precision Multi-Slit Processing',
    summary: 'Precision rotary slitting for converting master coils into multiple narrow coils.',
    longDescription: ['MAS Slitting Lines process wide master coils into multiple narrower coils. Rotary slitting knives divide the strip longitudinally while the line controls strip handling and recoiling so the individual slit strands can be wound into finished coils.','The brochure covers both hot rolled and cold rolled applications, up to 40 slit strips, with a minimum slit width of 12 mm.'],
    hero: '/images/08_slitting_lines/hr_cr_slitting_line_3d_render_01.webp', gallery: ['/images/08_slitting_lines/hr_cr_slitting_line_3d_render_02.webp','/images/08_slitting_lines/slitting_product_photo_01.webp','/images/08_slitting_lines/slitting_product_photo_02.webp','/images/08_slitting_lines/slitting_product_photo_03.webp'],
    specs: [['Entry Width','650–2,100 mm'],['Thickness','0.15–12.0 mm'],['No. of Slits','Up to 40 strips'],['Min. Slit Width','12 mm'],['Line Speed','Up to 300 m/min'],['Coil Weight','Up to 30 t'],['Slitter Head','Arbor type, hydraulic preload'],['Knife Material','D2 tool steel, TiN coated'],['Tension Control','Closed-loop AC per recoiler']],
    highlights: ['HR & CR applications','Up to 40 strips','12 mm minimum slit width','Closed-loop recoiler tension']
  },
  {
    slug: 'cut-to-length-lines', name: 'Cut-to-Length Lines', subtitle: 'Precision Flat Sheet Production',
    summary: 'Coil-to-sheet processing with straightening, precision length control and shearing.',
    longDescription: ['Cut-to-Length Lines convert coiled steel into finished flat sheets. The process combines decoiling, strip straightening, length measurement, shearing and downstream sheet handling to produce sheets at the required length.','MAS brochure configurations include rotary knife or guillotine shearing and multi-roll straighteners with 7 to 21 rolls.'],
    hero: '/images/09_cut_to_length_line/cut_to_length_3d_render.webp', gallery: ['/images/09_cut_to_length_line/cut_to_length_product_photo_01.webp','/images/09_cut_to_length_line/cut_to_length_product_photo_02.webp'],
    specs: [['Strip Width','650–2,100 mm'],['Thickness','0.3–12.0 mm'],['Sheet Length','500–6,000 mm'],['Length Tolerance','±0.5 mm'],['Line Speed','Up to 120 m/min'],['Shear Type','Rotary knife / Guillotine'],['Straightener','Multi-roll, 7–21 rolls'],['Coil Weight','Up to 30 t']],
    highlights: ['Rotary or guillotine shear','7–21 roll straighteners','±0.5 mm length tolerance','Up to 6,000 mm sheet length']
  },
  {
    slug: 'tension-levelling-lines', name: 'Tension Levelling Lines', subtitle: 'Flatness Correction for Shape-Perfect Coils',
    summary: 'Controlled tension and bending for improved strip shape and flatness.',
    longDescription: ['Tension Levelling Lines correct strip shape by combining tension with repeated controlled bending. The objective is to improve flatness and reduce shape defects before downstream processing or final dispatch.','MAS brochure configurations use a 6-Hi construction with reflex and anti-bending cassettes, motorized penetration control, quick disengagement and a cassette change car.'],
    hero: '/images/10_tension_levelling_line/tension_leveller_3d_render.webp', gallery: ['/images/10_tension_levelling_line/tension_leveller_product_photo_01.webp','/images/10_tension_levelling_line/tension_leveller_product_photo_02.webp'],
    specs: [['Type','6-Hi construction for reflex & anti-bending cassettes'],['Strip Thickness','Up to 3 mm'],['Strip Width','Up to 1,650 mm'],['Features','Quick disengage, motorized penetration control, cassette change car']],
    highlights: ['6-Hi leveller construction','Reflex & anti-bending cassettes','Motorized penetration','Cassette change car']
  },
  {
    slug: 'rto', name: 'RTO Systems', subtitle: 'Regenerative Thermal Oxidation',
    summary: 'Thermal treatment of solvent-bearing process exhaust with regenerative heat recovery.',
    longDescription: ['MAS RTO systems are configured to treat solvent-bearing process exhaust through high-temperature thermal oxidation. Regenerative canisters recover and reuse heat within the process, supporting thermal treatment of exhaust generated by industrial coating and process-line applications.','The brochure lists 2-canister, 3-canister and 5-canister arrangements with flow capability up to 80,000 Nm³/h.'],
    hero: '/images/11_rto/rto_3d_render.webp', gallery: ['/images/11_rto/rto_product_photo_01.webp','/images/11_rto/rto_product_photo_02.webp'],
    specs: [['Type','2 Canister, 3 Canister, 5 Canister'],['Flow','Up to 80,000 Nm³/h'],['Solvent Load','Up to 900 l/h'],['Operating Temperature','850°C max']],
    highlights: ['2 / 3 / 5 canister options','Up to 80,000 Nm³/h','Up to 900 l/h solvent load','850°C max operating temperature']
  },
  {
    slug: 'specialized-equipment', name: 'Specialized Equipment', subtitle: 'Butt Welders & Electrostatic Oilers',
    summary: 'Standalone equipment engineered for integration into new or existing strip-processing lines.',
    longDescription: ['In addition to complete rolling and processing lines, MAS Group provides specialized standalone equipment that can be integrated into new or existing strip-processing systems.','The brochure highlights Butt Welders and Electrostatic Oilers for strip joining and controlled oil application.'],
    hero: '/images/12_specialized_equipment/specialized_equipment_render_01.webp', gallery: ['/images/12_specialized_equipment/specialized_equipment_render_02.webp'],
    specs: [['Butt Welder','MIG / LASER (Fiber), up to 6 mm thick, up to 2,000 mm wide'],['Welder Features','Auto centring, pre & post heating, visual weld quality monitoring, inbuilt shear'],['Electrostatic Oiler','Top & bottom surface oiling'],['Oil Weight','0.2–3.0 g/m²/side'],['Oil Coating Accuracy','±10%'],['Line Speed','Up to 600 mpm'],['Width','Up to 2,000 mm']],
    highlights: ['MIG / Fiber Laser welding','Up to 6 mm welding thickness','Top & bottom electrostatic oiling','Up to 600 mpm oiling speed']
  }
];

export const clients = [
'aarti_steel','accil','african_industries','akg','alaf','am_ns_india','assam_roofing_limited','bahman_steel','bbl_daido','bmw_industries_ltd','colorshine','danieli','fives','iup_jindal','jindal','jindal_united_steel_limited','jsl_jindal_stainless','jsw_jfe_electrical_steel','jsw_steel','jyoti_strips','kandil_steel','manaksia_coated_metals','pdp','steel_plantech','steel_strips_wheels_limited','surya','tata_steel','tata_steel_bsl','thyssenkrupp','tk_group','trishan_metals_pvt_ltd','uttam_strips_limited'
];
