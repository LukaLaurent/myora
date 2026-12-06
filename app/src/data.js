window.MUSCLES = {
  sternocleidomastoid: {
    latin: 'Sternocleidomastoideus', parts: ['neck'],
    en: { name: 'Neck', group: 'Neck', about: 'Turns and tilts the head, and pulls the chin down toward the chest.' },
    fr: { name: 'Cou', group: 'Cou', about: 'Tourne et incline la tête, et rapproche le menton de la poitrine.' },
    ex: ['neck_curl', 'neck_side_raise']
  },
  trapezius: {
    latin: 'Trapezius', parts: ['neck', 'chest'],
    en: { name: 'Traps', group: 'Back', about: 'Lifts, squeezes and stabilises the shoulder blades. Gives the neck and upper back their shape.' },
    fr: { name: 'Trapèzes', group: 'Dos', about: 'Élève, rapproche et stabilise les omoplates. Dessine le haut du dos et la nuque.' },
    ex: ['shrug', 'barbell_shrug', 'farmer_walk']
  },
  latissimus_dorsi: {
    latin: 'Latissimus dorsi', parts: ['torso'],
    en: { name: 'Lats', group: 'Back', about: 'The widest muscle of the back. Pulls the arms down and back toward the body.' },
    fr: { name: 'Grand dorsal', group: 'Dos', about: 'Le plus large muscle du dos. Ramène les bras vers le bas et vers l’arrière.' },
    ex: ['pull_up', 'lat_pulldown', 'barbell_row']
  },
  rhomboid: {
    latin: 'Rhomboideus major et minor', parts: ['chest'],
    en: { name: 'Rhomboids', group: 'Back', about: 'Pulls the shoulder blades together. Key for good posture.' },
    fr: { name: 'Rhomboïdes', group: 'Dos', about: 'Rapproche les omoplates l’une de l’autre. Essentiel pour une bonne posture.' },
    ex: ['cable_row', 'barbell_row', 'chest_supported_row']
  },
  teres_major: {
    latin: 'Teres major', parts: ['chest', 'delt'],
    en: { name: 'Teres major', group: 'Back', about: 'Works with the lats to pull the arm down and rotate it inward.' },
    fr: { name: 'Grand rond', group: 'Dos', about: 'Aide le grand dorsal à abaisser le bras et à le tourner vers l’intérieur.' },
    ex: ['lat_pulldown', 'straight_arm_pulldown', 'pull_up']
  },
  front_delt: {
    latin: 'Deltoideus, pars clavicularis', parts: ['delt'],
    en: { name: 'Front delts', group: 'Shoulders', about: 'Raises the arm forward and helps with every pressing movement.' },
    fr: { name: 'Deltoïdes antérieurs', group: 'Épaules', about: 'Lève le bras vers l’avant et participe à tous les mouvements de poussée.' },
    ex: ['overhead_press', 'db_press', 'front_raise']
  },
  side_delt: {
    latin: 'Deltoideus, pars acromialis', parts: ['delt'],
    en: { name: 'Side delts', group: 'Shoulders', about: 'Lifts the arm out to the side. Builds shoulder width.' },
    fr: { name: 'Deltoïdes moyens', group: 'Épaules', about: 'Écarte le bras sur le côté. Donne de la largeur aux épaules.' },
    ex: ['lateral_raise', 'upright_row', 'cable_lateral_raise']
  },
  rear_delt: {
    latin: 'Deltoideus, pars spinalis', parts: ['delt'],
    en: { name: 'Rear delts', group: 'Shoulders', about: 'Pulls the arm backward and keeps the shoulder balanced and healthy.' },
    fr: { name: 'Deltoïdes postérieurs', group: 'Épaules', about: 'Tire le bras vers l’arrière et équilibre l’épaule.' },
    ex: ['face_pull', 'reverse_fly', 'band_pull_apart']
  },
  chest_upper: {
    latin: 'Pectoralis major, pars clavicularis', parts: ['chest'],
    en: { name: 'Upper chest', group: 'Chest', about: 'Brings the arm forward and up across the body. Shapes the top of the chest.' },
    fr: { name: 'Haut des pectoraux', group: 'Pectoraux', about: 'Amène le bras vers l’avant et vers le haut. Dessine le haut de la poitrine.' },
    ex: ['incline_press', 'incline_db_press', 'cable_fly']
  },
  chest_lower: {
    latin: 'Pectoralis major, pars sternocostalis', parts: ['chest'],
    en: { name: 'Lower chest', group: 'Chest', about: 'The main pushing muscle. Brings the arm across and down in front of the body.' },
    fr: { name: 'Bas des pectoraux', group: 'Pectoraux', about: 'Le principal muscle de poussée. Ramène le bras devant le corps, vers le bas.' },
    ex: ['bench_press', 'dips', 'push_up']
  },
  serratus_anterior: {
    latin: 'Serratus anterior', parts: ['chest'],
    en: { name: 'Serratus', group: 'Chest', about: 'Holds the shoulder blade against the ribs and pushes it forward.' },
    fr: { name: 'Dentelé antérieur', group: 'Pectoraux', about: 'Plaque l’omoplate contre les côtes et la pousse vers l’avant.' },
    ex: ['push_up_plus', 'cable_punch', 'push_up']
  },
  biceps_brachii: {
    latin: 'Biceps brachii', parts: ['ua'],
    en: { name: 'Biceps', group: 'Arms', about: 'Bends the elbow and turns the palm up.' },
    fr: { name: 'Biceps', group: 'Bras', about: 'Plie le coude et tourne la paume vers le haut.' },
    ex: ['curl', 'preacher_curl', 'concentration_curl']
  },
  brachialis: {
    latin: 'Brachialis', parts: ['ua'],
    en: { name: 'Brachialis', group: 'Arms', about: 'Lies under the biceps. A main elbow flexor, working whatever the grip.' },
    fr: { name: 'Brachial', group: 'Bras', about: 'Situé sous le biceps. Un fléchisseur majeur du coude, actif quelle que soit la prise.' },
    ex: ['preacher_curl', 'concentration_curl', 'spider_curl']
  },
  flexors: {
    latin: 'Flexores antebrachii', parts: ['fa'],
    en: { name: 'Forearm flexors', group: 'Arms', about: 'Bends the wrist and closes the fingers. The source of grip strength.' },
    fr: { name: 'Fléchisseurs de l’avant-bras', group: 'Bras', about: 'Plient le poignet et ferment les doigts. La base de la force de préhension.' },
    ex: ['wrist_curl', 'farmer_walk', 'dead_hang']
  },
  extensors: {
    latin: 'Extensores antebrachii, brachioradialis', parts: ['fa'],
    en: { name: 'Forearm extensors', group: 'Arms', about: 'Lifts the back of the hand and opens the fingers. Includes the brachioradialis, which bends the elbow with the thumb up.' },
    fr: { name: 'Extenseurs de l’avant-bras', group: 'Bras', about: 'Relèvent le dos de la main et ouvrent les doigts. Comprennent le brachio-radial, qui plie le coude pouce vers le haut.' },
    ex: ['reverse_wrist_curl', 'reverse_curl', 'hammer_curl']
  },
  triceps_brachii: {
    latin: 'Triceps brachii', parts: ['ua'],
    en: { name: 'Triceps', group: 'Arms', about: 'Straightens the elbow. Makes up most of the upper arm.' },
    fr: { name: 'Triceps', group: 'Bras', about: 'Tend le coude. Représente la plus grande partie du bras.' },
    ex: ['close_grip_bench', 'pushdown', 'overhead_extension']
  },
  external_oblique: {
    latin: 'Obliquus externus abdominis', parts: ['core'],
    en: { name: 'Obliques', group: 'Core', about: 'Twists and bends the trunk to the side, and protects the spine.' },
    fr: { name: 'Obliques', group: 'Abdominaux', about: 'Fait pivoter et pencher le tronc sur le côté, et protège la colonne.' },
    ex: ['side_plank', 'woodchop', 'bicycle_crunch']
  },
  rectus_abdominis: {
    latin: 'Rectus abdominis', parts: ['core'],
    en: { name: 'Abs', group: 'Core', about: 'Curls the trunk forward and keeps the core tight under load.' },
    fr: { name: 'Abdominaux', group: 'Abdominaux', about: 'Enroule le tronc vers l’avant et gaine le ventre sous la charge.' },
    ex: ['crunch', 'hanging_leg_raise', 'ab_wheel']
  },
  quads: {
    latin: 'Quadriceps femoris', parts: ['th'],
    en: { name: 'Quads', group: 'Legs', about: 'Four muscles on the front of the thigh. Straighten the knee.' },
    fr: { name: 'Quadriceps', group: 'Jambes', about: 'Quatre muscles à l’avant de la cuisse. Ils tendent le genou.' },
    ex: ['squat', 'lunge', 'leg_extension']
  },
  hamstrings: {
    latin: 'Biceps femoris, semitendinosus, semimembranosus', parts: ['th'],
    en: { name: 'Hamstrings', group: 'Legs', about: 'Back of the thigh. Bend the knee and extend the hip.' },
    fr: { name: 'Ischio-jambiers', group: 'Jambes', about: 'Arrière de la cuisse. Plient le genou et étendent la hanche.' },
    ex: ['rdl', 'leg_curl', 'nordic_curl']
  },
  glutes: {
    latin: 'Gluteus maximus, medius et minimus', parts: ['glute'],
    en: { name: 'Glutes', group: 'Legs', about: 'Includes the largest muscle of the body. Extends the hip and lifts the leg out to the side.' },
    fr: { name: 'Fessiers', group: 'Jambes', about: 'Comprend le plus gros muscle du corps. Étend la hanche et écarte la jambe sur le côté.' },
    ex: ['hip_thrust', 'squat', 'deadlift']
  },
  inner_thigh: {
    latin: 'Musculi adductores', parts: ['th'],
    en: { name: 'Inner thigh', group: 'Legs', about: 'Pulls the legs together and steadies the hips.' },
    fr: { name: 'Adducteurs', group: 'Jambes', about: 'Rapprochent les jambes et stabilisent le bassin.' },
    ex: ['hip_adduction', 'sumo_squat', 'copenhagen_plank']
  },
  calves: {
    latin: 'Triceps surae', parts: ['sh'],
    en: { name: 'Calves', group: 'Legs', about: 'Rises onto the toes. Powers every step, run and jump.' },
    fr: { name: 'Mollets', group: 'Jambes', about: 'Montent sur la pointe des pieds. Propulsent chaque pas, course et saut.' },
    ex: ['calf_raise', 'seated_calf_raise', 'jump_rope']
  },
  shins: {
    latin: 'Tibialis anterior', parts: ['sh'],
    en: { name: 'Shins', group: 'Legs', about: 'Lifts the foot and toes up, and controls the foot as it lands.' },
    fr: { name: 'Tibial antérieur', group: 'Jambes', about: 'Relève le pied et les orteils, et contrôle le pied à la réception.' },
    ex: ['tibialis_raise', 'heel_walk', 'jump_rope']
  }
};
