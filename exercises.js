/* Exercise library + ready-made timed routines. General fitness guidance, not medical advice. */
(function (root) {
  const E = (id, name, cat, level, met, reps, t, steps, tips) => ({ id, name, cat, level, met, reps, t, steps, tips });
  const EXERCISES = [
    E('march', 'March in place and arm circles', 'Warm-up', 'Beginner', 'Walking', '2–3 minutes', { work: 120, rest: 0, rounds: 1 },
      ['Stand tall with feet hip-width apart.', 'March on the spot, lifting knees to a comfortable height.', 'Swing your arms, then add small arm circles forward and back.', 'Gradually speed up until you feel warm.'],
      ['You should be able to talk easily.', 'Use this before any strength or cardio session.']),
    E('catcow', 'Cat-cow', 'Warm-up', 'Beginner', 'Stretching', '8–10 slow cycles', { work: 40, rest: 10, rounds: 2 },
      ['Come onto hands and knees, wrists under shoulders, knees under hips.', 'Breathe in: drop the belly, lift the chest and tailbone (cow).', 'Breathe out: round the spine toward the ceiling, tuck chin (cat).', 'Move slowly with your breath.'],
      ['Keep movements pain-free and smooth.', 'Place a folded towel under your knees if they are sensitive.']),
    E('squat', 'Bodyweight squat', 'Strength', 'Beginner', 'Strength training', '12–15 reps × 3', { work: 40, rest: 20, rounds: 3 },
      ['Stand with feet shoulder-width apart, toes slightly turned out.', 'Brace your core and keep your chest up.', 'Push your hips back and bend your knees as if sitting on a chair.', 'Lower until thighs are near parallel, or as low as is comfortable.', 'Press through your heels to stand, squeezing your glutes.'],
      ['Knees follow the direction of your toes.', 'Breathe in on the way down, out on the way up.', 'Hold a chair back for balance if needed. Stop if you feel knee pain.']),
    E('wallpush', 'Wall or knee push-up', 'Strength', 'Beginner', 'Strength training', '8–12 reps × 3', { work: 30, rest: 30, rounds: 3 },
      ['Wall version: stand an arm\'s length from a wall, hands on it at shoulder height.', 'Keep your body in one straight line from head to heels.', 'Bend your elbows to bring your chest toward the wall.', 'Push back to the start. For knee version, do the same on the floor from your knees.'],
      ['Elbows about 45° from your body, not flared wide.', 'Progress by moving to a lower surface such as a sturdy table, then the floor.']),
    E('bridge', 'Glute bridge', 'Strength', 'Beginner', 'Strength training', '12–15 reps × 3', { work: 40, rest: 20, rounds: 3 },
      ['Lie on your back, knees bent, feet flat and hip-width apart.', 'Arms rest by your sides.', 'Press through your heels and lift your hips until shoulders, hips and knees form a line.', 'Squeeze your glutes for 1–2 seconds, then lower slowly.'],
      ['Do not arch your lower back at the top.', 'Keep your ribs down and your core gently braced.']),
    E('plank', 'Forearm plank', 'Strength', 'Beginner', 'Strength training', 'Hold 20–40 s × 3', { work: 30, rest: 30, rounds: 3 },
      ['Place forearms on the floor with elbows under shoulders.', 'Extend your legs behind you (or keep knees down to make it easier).', 'Hold a straight line from head to heels or knees.', 'Brace your abs, squeeze your glutes and keep breathing steadily.'],
      ['Stop the set when your hips sag or your lower back aches.', 'Look at the floor to keep your neck neutral.']),
    E('lunge', 'Reverse lunge', 'Strength', 'Intermediate', 'Strength training', '10 per leg × 2–3', { work: 45, rest: 15, rounds: 3 },
      ['Stand tall with feet hip-width apart.', 'Step one foot back and lower until both knees bend to about 90°.', 'Keep your front knee over your ankle and your torso upright.', 'Push through the front heel to return, then switch legs.'],
      ['Hold a wall or chair for balance if needed.', 'Take a long enough step so the front knee stays behind your toes.']),
    E('birddog', 'Bird-dog', 'Strength', 'Beginner', 'Strength training', '8 per side × 2', { work: 40, rest: 20, rounds: 2 },
      ['Start on hands and knees with a flat back.', 'Reach one arm forward and the opposite leg back at the same time.', 'Hold for 2–3 seconds without letting your hips twist.', 'Return slowly and switch sides.'],
      ['Imagine a glass of water balanced on your lower back.', 'Move slowly. Control matters more than height.']),
    E('walk', 'Brisk walk', 'Cardio', 'Beginner', 'Brisk walk', '30 minutes', { work: 1800, rest: 0, rounds: 1 },
      ['Start with 5 minutes at an easy pace.', 'Pick up speed to a brisk pace: you can talk but not sing.', 'Swing your arms and keep your head up and shoulders relaxed.', 'Finish with 5 minutes at an easy pace.'],
      ['Wear supportive shoes.', 'Try the "20-minute walk intervals" routine below if you want structure.']),
    E('stepjack', 'Low-impact step jacks', 'Cardio', 'Beginner', 'Dance / Zumba', '30 s on, 30 s easy × 6', { work: 30, rest: 30, rounds: 6 },
      ['Stand with feet together and arms by your sides.', 'Step one foot out to the side while raising both arms overhead.', 'Step back in, then repeat on the other side.', 'Keep a steady rhythm with no jumping.'],
      ['A gentle option for knees and joints.', 'Speed up for more intensity.']),
    E('surya', 'Surya Namaskar (sun salutation)', 'Yoga and stretch', 'Beginner', 'Yoga', '5 rounds', { work: 90, rest: 15, rounds: 5 },
      ['1. Pranamasana: stand with palms together at the chest.', '2. Hasta Uttanasana: raise your arms and arch back gently.', '3. Padahastasana: fold forward, hands toward the floor (bend knees if needed).', '4. Ashwa Sanchalanasana: step one leg back, knee down, look ahead.', '5. Parvatasana: step the other leg back into an inverted V.', '6. Ashtanga Namaskara: lower knees, chest and chin to the floor.', '7. Bhujangasana: slide forward and lift your chest into cobra.', '8. Parvatasana: press back into the inverted V.', '9. Ashwa Sanchalanasana: bring one foot forward between your hands.', '10. Padahastasana: step the other foot forward and fold.', '11. Hasta Uttanasana: rise up with arms overhead.', '12. Pranamasana: return to the start. Repeat, alternating the leg that steps back.'],
      ['Move with your breath: inhale to extend, exhale to fold.', 'Skip it if you have wrist, back or blood-pressure concerns and check with your doctor first.']),
    E('child', 'Child\'s pose', 'Yoga and stretch', 'Beginner', 'Stretching', 'Hold 60 s', { work: 60, rest: 0, rounds: 1 },
      ['Kneel with big toes touching and knees apart.', 'Sit back toward your heels and fold forward.', 'Rest your forehead on the floor and stretch your arms ahead.', 'Breathe slowly into your back.'],
      ['Place a cushion under your hips or forehead if you need support.']),
    E('cooldown', 'Full-body cool-down stretch', 'Yoga and stretch', 'Beginner', 'Stretching', '30 s each', { work: 30, rest: 5, rounds: 6 },
      ['Standing quad stretch: hold one ankle behind you, knees together.', 'Hamstring stretch: heel forward, hinge at the hips.', 'Chest opener: clasp hands behind you and lift.', 'Cross-body shoulder stretch.', 'Triceps stretch overhead.', 'Calf stretch against a wall. Do each for the timed period, switching sides on alternate rounds.'],
      ['Stretch to mild tension, never pain.', 'Do not bounce. Keep breathing.']),
    E('neck', 'Neck and shoulder release', 'Yoga and stretch', 'Beginner', 'Stretching', '5 minutes', { work: 45, rest: 5, rounds: 6 },
      ['Sit tall. Slowly tilt your ear toward your shoulder and hold.', 'Switch sides.', 'Roll your shoulders back 10 times, then forward 10 times.', 'Interlace fingers, turn palms out and reach forward to stretch the upper back.', 'Gently look over each shoulder, moving only to a comfortable range.'],
      ['Ideal as a break every 1–2 hours at a desk.', 'Never force the neck. Skip if you have dizziness or arm tingling and speak to your doctor.']),
  ];

  const P = (n, s, type = 'work') => ({ n, s, type });
  const circuit = (rounds, moves, work, rest) => {
    const out = [];
    for (let r = 1; r <= rounds; r++) moves.forEach((m, i) => { out.push(P(`${m} (round ${r} of ${rounds})`, work[i] || work[0])); if (!(r === rounds && i === moves.length - 1)) out.push(P('Rest', rest[i] ?? rest[0], 'rest')); });
    return out;
  };

  const ROUTINES = [
    { id: 'r10', name: '10-minute beginner full body', level: 'Beginner', met: 'Strength training',
      desc: 'Warm-up, two rounds of squat, wall push-up, glute bridge and plank, then a cool-down.',
      phases: [P('Warm-up: march in place', 60), ...circuit(2, ['Squats', 'Wall push-ups', 'Glute bridges', 'Plank'], [40, 40, 40, 30], [20, 20, 20, 30]), P('Cool-down stretch', 60, 'rest')].map((p, i, a) => p) },
    { id: 'rwalk', name: '20-minute walk intervals', level: 'Beginner', met: 'Brisk walk',
      desc: 'Easy start, four brisk-and-easy intervals, then a calm finish.',
      phases: [P('Easy walk', 180, 'rest'), ...[1, 2, 3, 4].flatMap((i) => [P(`Brisk walk (${i} of 4)`, 120), P('Easy walk', 60, 'rest')]), P('Cool-down walk', 300, 'rest')] },
    { id: 'rcardio', name: '12-minute low-impact cardio', level: 'Beginner', met: 'Dance / Zumba',
      desc: 'March warm-up, eight 30-second step-jack bursts, then march to cool down.',
      phases: [P('March warm-up', 120, 'rest'), ...[...Array(8)].flatMap((_, i) => [P(`Step jacks fast (${i + 1} of 8)`, 30), P('Easy march', 30, 'rest')]), P('Cool-down march', 120, 'rest')] },
    { id: 'rstretch', name: '8-minute morning stretch', level: 'Beginner', met: 'Stretching',
      desc: 'Gentle mobility to start the day.',
      phases: [P('Neck tilts', 45), P('Shoulder rolls', 45), P('Chest opener', 45), P('Cat-cow', 60), P('Child\'s pose', 60), P('Hamstring stretch, left', 45), P('Hamstring stretch, right', 45), P('Quad stretch, left', 45), P('Quad stretch, right', 45), P('Deep breathing', 45, 'rest')] },
    { id: 'rdesk', name: '5-minute desk reset', level: 'Beginner', met: 'Stretching',
      desc: 'Quick break for neck, shoulders and legs between work blocks.',
      phases: [P('Neck and shoulder release', 60), P('Seated spinal twist, left', 30), P('Seated spinal twist, right', 30), P('Stand and hamstring stretch', 45), P('March in place', 60), P('Wrist and finger stretch', 45), P('Slow deep breaths', 30, 'rest')] },
    { id: 'rsurya', name: 'Surya Namaskar, 5 rounds', level: 'Beginner', met: 'Yoga',
      desc: 'Five 90-second rounds of the 12-step sun salutation with short pauses.',
      phases: [...[1, 2, 3, 4, 5].flatMap((i) => i < 5 ? [P(`Sun salutation, round ${i} of 5`, 90), P('Pause and breathe', 15, 'rest')] : [P('Sun salutation, round 5 of 5', 90)])] },
  ];
  ROUTINES.forEach((r) => { r.mins = Math.round(r.phases.reduce((a, p) => a + p.s, 0) / 60); });

  const api = { EXERCISES, ROUTINES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else { root.EXERCISES = EXERCISES; root.ROUTINES = ROUTINES; }
})(typeof self !== 'undefined' ? self : this);
