// Every project, in the order the site presents them. The Ph.D. research comes first, as one card
// among equals; it links to its manuscripts, and each other project is its own page.
import sepCfd from '../assets/img/sep-cfd.jpg';
import ahuVelocity from '../assets/img/ahu-velocity-tile.jpg';
import pcmRow from '../assets/img/pcm-row.jpg';
import channelStreaks from '../assets/img/channel-streaks.png';
import podCascade from '../assets/img/pod-cascade.png';
import pemElectrolyzer from '../assets/img/pem-electrolyzer.png';
import solarEnd from '../assets/img/solar-end.jpg';
import sepMl from '../assets/img/sep-ml.jpg';
import rovFlow from '../assets/img/rov-flow.jpg';
import rovCad from '../assets/img/rov-cad.jpg';
import meshSampling from '../assets/img/mesh-sampling.png';
import meshVoronoi from '../assets/img/mesh-voronoi.jpg';

// A card shows one picture (thumb), one or two labeled pictures (thumbs) or a diagram. linkLabel
// replaces "Read more". On wide screens a row is 24 columns and a card takes 8 of them; desktopSpan
// lets two cards share a row unevenly, split so that their texts end at the same height. tabletFull
// makes a card fill its row on tablet-width screens.
export type Thumb = { src: ImageMetadata; alt: string; label: string };
export type Project = { href: string; kicker: string; title: string; summary: string; thumb?: ImageMetadata; thumbAlt?: string; thumbs?: Thumb[]; cover?: boolean; diagram?: 'coupled-plant' | 'control-loop' | 'bookshelf'; linkLabel?: string; desktopSpan?: number; tabletFull?: boolean };
export const projects: Project[] = [
  {
    // Manuscripts in preparation: the card links to their current submission statuses.
    href: '/#manuscripts', desktopSpan: 12, kicker: 'Wastewater treatment · Ph.D. research · Manuscripts in preparation',
    title: 'Better decisions for water infrastructure',
    summary: 'My research aims to help engineers make better decisions about the design and control of wastewater and stormwater treatment infrastructure. Two first-author manuscripts are in preparation. The talk on the multi-fidelity activated-sludge process model received the SE3 2026 Best Presentation Award.',
    diagram: 'coupled-plant',
    // Half of the first row, so the plant diagram can be read. It shares the row with the live-control
    // card; the even split and the live-control label below make both texts end at the same height.
    tabletFull: true,
    linkLabel: 'The manuscripts',
  },
  {
    // The live layer of the research, described in general terms; its entry on the Experience page
    // carries the details that can be shared.
    href: '/experience/#live-control', desktopSpan: 12, kicker: 'Wastewater treatment · U.S. Department of Energy project',
    title: 'From live sensing to automated aeration control',
    summary: 'For a U.S. Department of Energy project on energy-efficient aeration, I lead the electrical control of dissolved oxygen in a laboratory activated-sludge reactor. Live sensors feed a controller that adjusts the air pump, with safety stops and alerts. I am now connecting these live measurements to activated-sludge process models.',
    diagram: 'control-loop',
    tabletFull: true,
    linkLabel: 'More in Experience',
  },
  {
    href: '/projects/stormwater/', desktopSpan: 8, kicker: 'Stormwater treatment · J. Environ. Eng., 2026',
    title: 'An 18.5-hour transient 3D storm simulation, replayed in 7 seconds',
    summary: 'Can a learned model reproduce unsteady 3D flow and particle transport? I tested it on a stormwater separator, where every storm is different.',
    thumbs: [
      { src: sepCfd, alt: 'Particle concentration in a stormwater separator during a test storm, from CFD.', label: 'CFD' },
      { src: sepMl, alt: 'The same storm as the learned model predicts it.', label: 'Learned model' },
    ],
  },
  {
    href: '/projects/air2o-hvac/', desktopSpan: 8, kicker: 'HVAC · Air2O · 2021 – 2023',
    title: 'Using CFD to cut the predicted energy use of HVAC designs by 31%',
    summary: 'At Air2O I used Ansys CFD to guide HVAC designs and cooling technologies, including a 69,800-cfm air-handling unit with its coils and fans modeled by their effect.',
    thumb: ahuVelocity, thumbAlt: 'Velocity on the symmetry plane of an air-handling unit, from CFD: air accelerates through the fan opening into the outlet duct.', cover: true,
  },
  {
    href: '/projects/heat-storage/', desktopSpan: 8, kicker: 'Thermal energy storage · J. Energy Storage, 2024',
    title: 'Fin geometry that shortens the charging time of a heat-storage unit',
    summary: '42.6% shorter melting time, 20 mm against 5 mm fins at +30°, simulated. Validated against a published measurement; largest deviation 4.1%.',
    thumb: pcmRow, thumbAlt: 'Four finned heat-storage units after 18 minutes of charging, colored by temperature and liquid fraction; longer fins have melted more of the paraffin.',
  },
  {
    href: '/projects/numerical-methods/', desktopSpan: 11, kicker: 'Turbulence, solvers, meshes and computing · 2020 – 2025',
    title: 'Below the surrogates: turbulence, solvers, meshes and computing',
    summary: 'Direct numerical simulation (DNS) of turbulent channel flow, flow solvers checked against benchmarks, a C++ mesh generator, and 5,000 automated OpenFOAM runs.',
    thumb: channelStreaks, thumbAlt: 'Streamwise velocity near the wall of a turbulent channel at one instant: long fast and slow streaks run in the flow direction.', cover: true,
  },
  {
    // Undergraduate research, credited to the supervisor with his affiliation right after his name.
    href: '/projects/mesh-generation/', desktopSpan: 13, kicker: 'Computational geometry · undergraduate research · 2020 – 2021',
    title: 'A 2D mesh generator in C++, from boundary points to Voronoi cells',
    summary: 'I wrote C++ code that builds a 2D mesh from the boundary points of a part and its domain, using maximal Poisson-disk sampling, Voronoi cells and Delaunay triangulation, with a kd-tree for point searches. Supervised by Dr. Mohamed S. Ebeida, research scientist at Sandia National Laboratories.',
    thumbs: [
      { src: meshSampling, alt: 'Points placed along a lobed boundary, each drawn as a small yellow disk.', label: 'Points on the boundary' },
      { src: meshVoronoi, alt: 'Voronoi cells of a star-shaped part (green) inside a square domain (red), with layered cells along its boundary (blue).', label: 'Voronoi cells' },
    ],
  },
  {
    // The picture is the analysis itself (one measured field and four of its POD modes), not the
    // laboratory setup; the page credits the measurements to Dr. Li's laboratory.
    href: '/projects/piv-reduced-order-model/', desktopSpan: 12, kicker: 'Reduced-order modeling (ROM) · measured flow · 2024',
    title: 'Extracting dominant structures in a turbulent flow from 9,000 PIV measurements',
    summary: 'Reduced-order modeling describes a flow by a few dominant patterns. I wrote the code that finds them by proper orthogonal decomposition (POD) in particle image velocimetry (PIV) measurements of a model separator.',
    thumb: podCascade, thumbAlt: 'One measured velocity field in a model separator, with a fast jet across its top, and four of its POD modes: mode 1 is one large patch in the jet, mode 11 a wave along its edge, and modes 101 and 401 finer and finer ripples.',
  },
  {
    href: '/projects/energy-devices/', desktopSpan: 12, kicker: 'Energy conversion · freelance and undergraduate · 2020 – 2023',
    title: 'Four energy devices, three of them checked against experiments',
    summary: 'A PEM water electrolyzer and fuel cell, an evacuated-tube solar collector and a vortex tube, simulated for freelance clients and during my mechanical engineering degree. The electrolyzer, the collector and the vortex tube were compared with experimental data.',
    thumbs: [
      { src: pemElectrolyzer, alt: 'Current density in a cross-section of a PEM water electrolyzer, simulated in Ansys Fluent.', label: 'PEM electrolyzer' },
      { src: solarEnd, alt: 'Structured hexahedral mesh at the closed end of an evacuated solar-collector tube.', label: 'Solar collector' },
    ],
  },
  {
    href: '/projects/underwater-vehicle/', desktopSpan: 9, kicker: 'Underwater robotics · student team · 2021',
    title: 'Lift, drag and center of pressure for a student-built underwater robot',
    summary: 'For two years I worked with Robo-Tech, a student team that designed and built an underwater robot for the MATE Egypt Regional ROV Competition. I ran the external-flow CFD in Ansys Fluent.',
    thumbs: [
      { src: rovFlow, alt: 'Streamlines around the underwater robot in a CFD simulation: the flow speeds up over its dome and curls into eddies behind it.', label: 'CFD' },
      { src: rovCad, alt: 'CAD assembly of the underwater robot: a frame carrying a clear dome and black thrusters.', label: 'CAD assembly' },
    ],
  },
  {
    // Two team projects of one natural language processing course, and the last card: a chatbot on a
    // fine-tuned language model with retrieval (RAG), and authorship classifiers. The card draws the
    // novels; Mohamed's own part is described on the page, not on the card. Being last, it fills its row
    // on tablets.
    href: '/projects/natural-language-processing/', desktopSpan: 15, tabletFull: true, kicker: 'Natural language processing · team course projects · 2024',
    title: 'Adapting an open-weight LLM to specific documents with fine-tuning and RAG',
    summary: 'A general language model knows little about a particular set of documents. Our team fine-tuned Llama 3.2, an open-weight large language model, on 154 question-and-answer pairs about Agatha Christie\'s novels, and used retrieval-augmented generation (RAG) to give it the relevant text with each question. In an earlier project, our classifiers told from word use whether Christie wrote a book, and judged 15 of the instructor\'s 18 test texts correctly.',
    diagram: 'bookshelf',
  },
];

// Reading order for the previous / next links at the bottom of each project page.
export const sequence: { href: string; title: string }[] = projects
  .filter((p) => p.href.startsWith('/projects/'))
  .map((p) => ({ href: p.href, title: p.title }));
