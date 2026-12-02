/* Condition-aware rules for the diet generator and exercise guide.
   General wellness guidance only: not a substitute for advice from the user's own doctor or dietitian. */
(function (root) {
  const RICH = ['Aloo paratha', 'Masala dosa', 'Palak paneer', 'Paneer bhurji', 'Besan gatte sabzi', 'Ven pongal', 'Rajasthani kadhi', 'Falafel with hummus'];
  const ADD_ONLY = ['Brazil nuts', 'Walnuts'];

  const C = (id, label, o) => Object.assign({ id, label, excludeHG: false, exclude: [], boost: [], add: [], noHighProtein: false, allergens: [], group: '', banner: null, diet: [], move: [], prefer: [], caution: {} }, o);

  const CONDITIONS = [
    C('diabetes', 'Diabetes / pre-diabetes', {
      excludeHG: true,
      boost: ['Dal (plain, tempered)', 'Rajma', 'Chole', 'Sprouts salad', 'Sprouts chaat', 'Brown rice', 'Multigrain roti', 'Besan chilla', 'Moong dal chilla', 'Vegetable oats upma', 'Lentil soup', 'Palak dal (spinach dal)', 'Roasted chana'],
      diet: ['Higher-GI foods such as white rice, poha, dosa, parathas and fried rice are skipped automatically.', 'Pair carbohydrates with protein or fibre, and keep meal timings regular.', 'If you take insulin or glucose-lowering tablets, follow your doctor\'s advice on meal timing and carbohydrate amounts.'],
      move: ['Aim for about 150 minutes of moderate activity a week, plus 2 or 3 days of strength work.', 'A 10 to 15 minute walk after meals can help blood sugar.', 'If you use insulin or tablets that can cause low sugar, check glucose before and after exercise and carry a quick sugar source.'],
      prefer: ['walk', 'squat', 'bridge', 'birddog', 'rwalk', 'r10'],
    }),
    C('hypertension', 'Hypertension (high blood pressure)', {
      boost: ['Fruit (apple/banana/guava)', 'Cucumber raita', 'Cucumber-tomato kachumber', 'Buttermilk (chaas)', 'Vegetable oats upma', 'Oats porridge with milk', 'Dal (plain, tempered)', 'Almonds', 'Greek yogurt', 'Milk', 'Quinoa vegetable pulao'],
      diet: ['Keep salt under about 5 g (one level teaspoon) a day. Cook with less salt and avoid pickles, papad, chips and processed foods.', 'Fruit, vegetables, dals, nuts and low-fat dairy (a DASH-style pattern) are favoured. Use unsalted buttermilk.', 'Check with your doctor before using potassium-based salt substitutes, especially if you also have kidney disease.'],
      move: ['Brisk walking on most days is a good base.', 'Breathe out on effort and never hold your breath while lifting. Avoid very heavy lifting.', 'Skip intense intervals and head-below-heart poses until your blood pressure is controlled and your doctor agrees.'],
      prefer: ['walk', 'march', 'child', 'rwalk', 'rstretch'],
      caution: { surya: 'Forward folds and head-below-heart poses can raise blood pressure. Ask your doctor first if it is not controlled.', rsurya: 'Includes head-below-heart poses. Ask your doctor first if your blood pressure is not controlled.', plank: 'Isometric holds can raise blood pressure. Keep holds short and keep breathing.', stepjack: 'Faster intervals raise heart rate and blood pressure. Keep the pace easy.', rcardio: 'Interval bursts raise blood pressure. Keep the pace easy.' },
    }),
    C('cholesterol', 'High cholesterol / lipids', {
      exclude: RICH, add: ['Walnuts'],
      boost: ['Oats porridge with milk', 'Vegetable oats upma', 'Dal (plain, tempered)', 'Rajma', 'Chole', 'Soya chunks curry', 'Tofu and vegetable stir-fry (Chinese style)', 'Tofu stir-fry', 'Sprouts salad', 'Almonds', 'Fruit (apple/banana/guava)', 'Fish curry', 'Grilled fish with lemon and herbs', 'Lentil soup', 'Minestrone soup with beans', 'Hummus with carrot sticks', 'Roasted chana'],
      diet: ['Fried and ghee-rich dishes and full-fat paneer dishes are skipped to limit saturated fat.', 'Oats, dals, beans, nuts, fruit and vegetables are favoured for fibre. A small portion of walnuts is added daily.', 'If you eat fish, fatty fish once or twice a week supports heart health.'],
      move: ['About 150 minutes a week of moderate aerobic activity helps improve cholesterol levels.', 'Add 2 days of strength work.'],
      prefer: ['walk', 'march', 'rwalk', 'rcardio', 'squat'],
    }),
    C('hypothyroid', 'Hypothyroidism (underactive thyroid)', {
      add: ['Brazil nuts'],
      boost: ['Boiled eggs', 'Milk', 'Greek yogurt', 'Cucumber raita', 'Almonds'],
      diet: ['Brazil nuts (2 a day) are added as a selenium source. Their selenium content varies a lot, so do not eat more than 1 or 2 a day.', 'Eggs, milk and curd provide iodine. Do not take kelp or iodine supplements unless your doctor advises.', 'Take your thyroid tablet consistently as advised, and keep calcium or iron supplements at least 4 hours apart from it. Soy and very high-fibre meals can also affect absorption, so ask your doctor about timing.', 'Cooked cabbage, cauliflower and broccoli are fine in normal amounts.'],
      move: ['If you feel tired, start gently. Walking plus 2 or 3 strength sessions a week helps maintain muscle and energy.'],
      prefer: ['walk', 'squat', 'bridge', 'r10', 'rstretch'],
    }),
    C('hyperthyroid', 'Hyperthyroidism (overactive thyroid)', {
      add: ['Brazil nuts'],
      boost: ['Milk', 'Greek yogurt', 'Cucumber raita', 'Dal (plain, tempered)', 'Boiled eggs'],
      diet: ['Brazil nuts (2 a day) are added as a selenium source. Their content varies widely, so do not eat more than 1 or 2 a day, and ask your doctor whether they suit you.', 'Avoid kelp, seaweed or iodine supplements unless your doctor advises.', 'Make sure you get enough calories, protein, calcium and vitamin D. Limit caffeine if you have palpitations or tremor.'],
      move: ['Avoid intense cardio, jumping and heavy lifting until your heart rate and symptoms are controlled and your doctor agrees. Gentle walking, stretching and yoga are better choices.'],
      prefer: ['walk', 'catcow', 'child', 'rstretch', 'rdesk'],
      caution: { stepjack: 'High-intensity bursts can trigger palpitations. Skip until your doctor agrees.', rcardio: 'High-intensity bursts can trigger palpitations. Skip until your doctor agrees.', lunge: 'Hard strength work may be too much while symptoms are active. Keep it light.' },
    }),
    C('pcos', 'PCOS / PCOD', {
      excludeHG: true,
      boost: ['Moong dal chilla', 'Besan chilla', 'Dal (plain, tempered)', 'Rajma', 'Greek yogurt', 'Soya chunks curry', 'Tofu stir-fry', 'Sprouts salad', 'Boiled eggs', 'Grilled chicken breast', 'Palak dal (spinach dal)', 'Lentil soup'],
      diet: ['Lower-GI, higher-fibre and protein-rich choices are favoured to support insulin sensitivity.', 'Refined carbohydrates and sweets are limited.'],
      move: ['A mix of strength training (2 to 3 days) and regular aerobic activity works well. Regular movement matters more than intensity.'],
      prefer: ['squat', 'bridge', 'lunge', 'walk', 'r10'],
    }),
    C('fattyliver', 'Fatty liver', {
      excludeHG: true, exclude: RICH,
      boost: ['Oats porridge with milk', 'Vegetable oats upma', 'Dal (plain, tempered)', 'Sprouts salad', 'Fruit (apple/banana/guava)', 'Lentil soup', 'Minestrone soup with beans', 'Cucumber-tomato kachumber'],
      diet: ['Fried foods, refined carbohydrates and sweets are limited. Fibre-rich foods are favoured.', 'If you are overweight, gradual weight loss of about 5 to 10 percent of body weight helps. Avoid alcohol unless your doctor says otherwise.'],
      move: ['Regular aerobic activity plus strength training helps reduce liver fat. Build up to 150 minutes or more a week.'],
      prefer: ['walk', 'rwalk', 'r10', 'squat'],
    }),
    C('kidney', 'Kidney disease', {
      exclude: ['Whey protein shake (water)', 'Soya chunks curry', 'Roasted peanuts', 'Tofu stir-fry', 'Tofu and vegetable stir-fry (Chinese style)'], noHighProtein: true,
      banner: 'Kidney diets depend on your stage and blood results (protein, potassium, phosphorus, salt and fluid). Use this chart only as a starting point and follow your nephrologist or renal dietitian. The water goal may also need to be limited, so check with your doctor before using it.',
      diet: ['Protein powders, soy chunks, tofu and peanuts are skipped, and high-protein mode is switched off.', 'Ask your doctor or renal dietitian about potassium, phosphorus and fluid limits. This app does not track them.'],
      move: ['Light to moderate activity such as walking is usually fine. Ask your doctor what intensity suits your stage.'],
      prefer: ['walk', 'march', 'catcow'],
    }),
    C('gout', 'Gout / high uric acid', {
      exclude: ['Fish curry', 'Grilled fish with lemon and herbs'],
      boost: ['Milk', 'Greek yogurt', 'Fruit (apple/banana/guava)', 'Buttermilk (chaas)', 'Cucumber raita'],
      diet: ['Fish dishes are skipped. Limit red meat, organ meat, shellfish and alcohol, and drink plenty of water.', 'Low-fat dairy and vitamin C-rich fruit are favoured.'],
      move: ['Keep exercise gentle and low impact, and rest affected joints during a flare.'],
      prefer: ['walk', 'march', 'catcow', 'rstretch'],
      caution: { lunge: 'Can stress knees and big toes. Skip during a flare.', stepjack: 'Impact can irritate joints. Skip during a flare.', rcardio: 'Impact can irritate joints. Skip during a flare.' },
    }),
    C('anemia', 'Anemia / low iron', {
      boost: ['Palak dal (spinach dal)', 'Rajma', 'Chole', 'Roasted chana', 'Sprouts salad', 'Boiled eggs', 'Chicken curry', 'Egg curry', 'Moong dal chilla', 'Fruit (apple/banana/guava)', 'Lentil soup', 'Minestrone soup with beans'],
      diet: ['Iron-rich foods (dals, beans, greens, eggs, meat) are favoured. Pair them with vitamin C such as citrus, guava or tomato.', 'Avoid tea and coffee within an hour of meals. Do not start iron tablets without a blood test and your doctor\'s advice.'],
      move: ['Build up gradually. Stop and rest if you feel dizzy, breathless or unusually tired, and tell your doctor.'],
      prefer: ['walk', 'march', 'catcow', 'child'],
      caution: { rcardio: 'Intense exercise can cause dizziness when anemic. Keep it easy.', stepjack: 'Intense exercise can cause dizziness when anemic. Keep it easy.' },
    }),
    C('heart', 'Heart disease', {
      exclude: RICH, add: ['Walnuts'],
      boost: ['Oats porridge with milk', 'Vegetable oats upma', 'Dal (plain, tempered)', 'Rajma', 'Sprouts salad', 'Almonds', 'Fruit (apple/banana/guava)', 'Fish curry', 'Grilled fish with lemon and herbs', 'Lentil soup', 'Minestrone soup with beans', 'Cucumber raita'],
      banner: 'Please get your cardiologist\'s clearance and an exercise plan before starting any workout in this app. Stop at once and seek help for chest pain, severe breathlessness, dizziness or fainting.',
      diet: ['Fried and ghee-rich dishes are skipped. Keep salt low (under about 5 g a day).', 'Fibre-rich foods are favoured, with a small portion of walnuts daily.'],
      move: ['Follow the intensity your cardiologist sets. Gentle walking is the usual starting point.'],
      prefer: ['walk', 'march', 'rstretch'],
      caution: { stepjack: 'Needs your cardiologist\'s clearance for this intensity.', rcardio: 'Needs your cardiologist\'s clearance for this intensity.', plank: 'Isometric holds can strain the heart. Ask your cardiologist first.', surya: 'Needs your cardiologist\'s clearance.', rsurya: 'Needs your cardiologist\'s clearance.', lunge: 'Needs your cardiologist\'s clearance for strength work.' },
    }),
    C('acidity', 'Acidity / GERD', {
      exclude: RICH,
      diet: ['Fried and heavy dishes are skipped. Smaller, more frequent meals help, so try 5 meals a day.', 'Avoid lying down for 2 to 3 hours after eating, and limit caffeine, very spicy food and fizzy drinks if they trigger symptoms.'],
      move: ['Wait at least 2 hours after a meal before exercising, and avoid planks and deep forward bends right after eating.'],
      prefer: ['walk', 'march'],
      caution: { plank: 'Pressure on the stomach can bring on reflux. Avoid soon after meals.', surya: 'Forward folds can trigger reflux. Avoid soon after meals.', rsurya: 'Forward folds can trigger reflux. Avoid soon after meals.', child: 'Folding forward soon after meals can trigger reflux.' },
    }),
    C('osteoporosis', 'Osteoporosis / weak bones', {
      boost: ['Milk', 'Greek yogurt', 'Cucumber raita', 'Buttermilk (chaas)', 'Ragi roti', 'Ragi porridge with milk', 'Almonds', 'Curd rice', 'Greek yogurt parfait with oats'],
      diet: ['Calcium-rich foods (dairy, ragi, greens, almonds) are favoured. Make sure you get vitamin D from safe sunlight or supplements as your doctor advises.'],
      move: ['Weight-bearing activity such as walking and gentle strength work helps bones. Avoid deep forward bends and twisting with a rounded spine.'],
      prefer: ['walk', 'squat', 'bridge', 'birddog', 'rwalk'],
      caution: { surya: 'Forward folds with a rounded spine can strain weak vertebrae. Skip or keep your back straight.', rsurya: 'Forward folds with a rounded spine can strain weak vertebrae. Skip or modify.', child: 'Deep flexion of the spine may be unsuitable. Keep your back long.', cooldown: 'Avoid rounding your back in the hamstring stretch. Hinge from the hips.', stepjack: 'Impact may be unsuitable. March instead.', rcardio: 'Impact may be unsuitable. March instead.' },
    }),

    // ----- v4: more conditions
    C('obesity', 'Overweight / obesity', {
      exclude: [...RICH, 'Peanut butter toast'],
      boost: ['Sprouts salad', 'Dal (plain, tempered)', 'Lentil soup', 'Greek yogurt', 'Boiled eggs', 'Grilled chicken breast', 'Cucumber-tomato kachumber', 'Fruit (apple/banana/guava)', 'Vegetable oats upma', 'Minestrone soup with beans', 'Buttermilk (chaas)', 'Mixed vegetable sabzi'],
      diet: ['Fried, ghee-rich and very energy-dense dishes are skipped. Protein and fibre-rich foods are favoured because they keep you full.', 'Set your goal to "Lose weight" in your Profile for a modest deficit. A loss of about 0.25 to 0.5 kg a week is a safe pace.', 'If you have diabetes, high blood pressure or joint problems as well, tick them too.'],
      move: ['Start with low-impact activity such as walking, and build up gradually to 150 minutes or more a week, plus 2 or 3 days of strength work.', 'Break activity into short 10 minute sessions if that is easier.'],
      prefer: ['walk', 'march', 'wallpush', 'rwalk', 'r10'],
      caution: { stepjack: 'High-impact moves load the joints. March in place instead until you build fitness.', rcardio: 'High-impact moves load the joints. March in place instead until you build fitness.' },
    }),
    C('underweight', 'Underweight / poor appetite', {
      boost: ['Peanut butter toast', 'Almonds', 'Milk', 'Greek yogurt', 'Paneer bhurji', 'Ragi porridge with milk', 'Oats porridge with milk', 'Aloo paratha', 'Egg bhurji with toast', 'Greek yogurt parfait with oats'],
      diet: ['Energy-dense, protein-rich foods are favoured. Try 5 meals a day, with snacks between meals.', 'Set your goal to "Gain weight" in your Profile. If weight loss is unintended, ask your doctor to check for an underlying cause.'],
      move: ['Focus on strength work 2 or 3 days a week to build muscle, and keep cardio light so you do not burn off your gains.'],
      prefer: ['squat', 'wallpush', 'bridge', 'lunge', 'birddog', 'r10'],
    }),
    C('pregnancy', 'Pregnancy', {
      exclude: ['Sprouts salad', 'Sprouts chaat'],
      boost: ['Milk', 'Greek yogurt', 'Palak dal (spinach dal)', 'Rajma', 'Chole', 'Lentil soup', 'Boiled eggs', 'Fruit (apple/banana/guava)', 'Almonds', 'Ragi porridge with milk', 'Ragi roti', 'Dal (plain, tempered)'],
      banner: 'Pregnancy needs are individual and the calorie target in this app is not adjusted for pregnancy. Please follow your obstetrician\'s or dietitian\'s plan for calories, supplements (such as folic acid, iron and calcium) and exercise.',
      diet: ['Raw sprout dishes are skipped, because raw sprouts carry a food-safety risk. Cook sprouts well, and keep eggs, meat and fish fully cooked.', 'Avoid unpasteurised milk and cheese, and choose low-mercury fish. Keep caffeine under about 200 mg a day (roughly 2 cups of tea or 1 cup of coffee).', 'Do not diet to lose weight in pregnancy. Set your goal to "Maintain weight" in your Profile and ask your doctor about the right weight gain for you.'],
      move: ['Walking and gentle prenatal activity are usually fine if your doctor agrees. Keep the pace so you can still hold a conversation, and avoid overheating.', 'After the first trimester avoid lying flat on your back for long, and avoid activities with a risk of falling.', 'Stop and call your doctor for bleeding, leaking fluid, dizziness, chest pain, calf pain or regular contractions.'],
      prefer: ['walk', 'march', 'catcow', 'wallpush', 'rstretch'],
      caution: { plank: 'Core pressure grows with the bump. Ask your doctor, and use the wall or knee version if cleared.', bridge: 'Lying flat on your back after the first trimester can reduce blood flow. Skip it or prop yourself up.', surya: 'Avoid deep forward folds and twists as the pregnancy advances. Ask a prenatal instructor.', rsurya: 'Avoid deep forward folds and twists as the pregnancy advances. Ask a prenatal instructor.', stepjack: 'Keep the pace easy enough to talk. March instead if needed.', rcardio: 'Keep the pace easy enough to talk. March instead if needed.', lunge: 'Balance changes during pregnancy. Hold a chair or wall.' },
    }),
    C('menopause', 'Menopause / perimenopause', {
      boost: ['Milk', 'Greek yogurt', 'Cucumber raita', 'Buttermilk (chaas)', 'Ragi roti', 'Ragi porridge with milk', 'Almonds', 'Tofu stir-fry', 'Fruit (apple/banana/guava)', 'Dal (plain, tempered)', 'Sprouts salad'],
      diet: ['Calcium-rich foods (dairy, ragi, almonds) are favoured to protect bones. Make sure you get enough vitamin D and protein.', 'Limit caffeine, alcohol and very spicy food if they trigger hot flushes. Ask your doctor before using supplements for symptoms.'],
      move: ['Weight-bearing and strength work 2 or 3 days a week protects bones and muscle, and regular walking helps mood, sleep and weight.'],
      prefer: ['walk', 'squat', 'bridge', 'birddog', 'lunge', 'wallpush', 'r10'],
    }),
    C('hypotension', 'Low blood pressure (hypotension)', {
      boost: ['Buttermilk (chaas)', 'Milk', 'Masala chai (milk, no sugar)', 'Fruit (apple/banana/guava)', 'Almonds', 'Dal (plain, tempered)', 'Rasam'],
      diet: ['Eat small, regular meals and do not skip meals. Drink enough fluid through the day.', 'Do not cut salt unless your doctor tells you to. Ask your doctor how much salt and fluid suit you.'],
      move: ['Get up slowly from lying or sitting, and avoid long periods of standing still. Stop and sit down if you feel dizzy or faint.'],
      prefer: ['walk', 'march', 'catcow', 'rstretch'],
      caution: { surya: 'Rapid up and down movement can make you dizzy. Rise slowly.', rsurya: 'Rapid up and down movement can make you dizzy. Rise slowly.', child: 'Come up slowly from this pose.', stepjack: 'Hydrate first, and stop if you feel dizzy.', rcardio: 'Hydrate first, and stop if you feel dizzy.' },
    }),
    C('vitd', 'Vitamin D deficiency', {
      boost: ['Milk', 'Greek yogurt', 'Boiled eggs', 'Egg curry', 'Fish curry', 'Grilled fish with lemon and herbs', 'Buttermilk (chaas)', 'Cucumber raita', 'Greek yogurt parfait with oats'],
      diet: ['Few foods have much vitamin D, so food helps only in part. Safe sunlight and the supplement dose your doctor prescribes matter most. Do not self-dose high amounts.', 'Eggs, fish and fortified milk are favoured. Keep calcium intake adequate too.'],
      move: ['A walk outdoors in daylight helps. Weight-bearing exercise supports bones.'],
      prefer: ['walk', 'squat', 'bridge', 'wallpush', 'rwalk'],
    }),
    C('b12', 'Vitamin B12 deficiency', {
      boost: ['Milk', 'Greek yogurt', 'Boiled eggs', 'Egg curry', 'Chicken curry', 'Fish curry', 'Grilled fish with lemon and herbs', 'Cucumber raita', 'Buttermilk (chaas)', 'Curd rice', 'Paneer bhurji'],
      diet: ['B12 comes from dairy, eggs, fish and meat. If you are vegan, food alone cannot supply it, so fortified foods or the supplement your doctor prescribes are needed.', 'Tell your doctor about numbness, tingling or balance problems. Do not start high-dose injections or tablets without advice.'],
      move: ['Build up gradually. Stop and rest if you feel dizzy, weak or unsteady.'],
      prefer: ['walk', 'march', 'catcow', 'child'],
    }),
    C('ibs', 'IBS / sensitive gut', {
      exclude: RICH,
      boost: ['Idli', 'Vegetable khichdi', 'Steamed rice', 'Curd rice', 'Fruit (apple/banana/guava)', 'Boiled eggs', 'Grilled chicken breast', 'Cucumber raita', 'Rasam', 'Oats porridge with milk', 'Mixed vegetable sabzi'],
      diet: ['Fried, rich and heavy dishes are skipped, and simple, easily digested foods are favoured. Eat smaller meals at regular times.', 'Triggers differ from person to person. Keep a food and symptom diary. A low-FODMAP diet is best done with a dietitian, and you can add specific foods in the exclusion box.', 'See a doctor for blood in stools, black stools, unexplained weight loss or night-time symptoms.'],
      move: ['Regular walking and gentle yoga often ease symptoms. Avoid hard exercise straight after a meal.'],
      prefer: ['walk', 'catcow', 'child', 'march', 'rstretch'],
    }),
    C('constipation', 'Constipation', {
      boost: ['Fruit (apple/banana/guava)', 'Sprouts salad', 'Oats porridge with milk', 'Vegetable oats upma', 'Multigrain roti', 'Palak dal (spinach dal)', 'Ragi roti', 'Lentil soup', 'Rajma', 'Chole', 'Mixed vegetable sabzi', 'Brown rice', 'Vegetable khichdi', 'Cucumber-tomato kachumber'],
      diet: ['Fibre-rich foods are favoured. Increase fibre gradually to about 25 to 30 g a day, and drink enough water, because fibre without fluid can make things worse.', 'Keep regular meal and toilet times. See a doctor if constipation is new, lasts weeks, or comes with pain, bleeding or weight loss.'],
      move: ['Daily walking helps your bowels. Gentle twists and cat-cow can also help.'],
      prefer: ['walk', 'catcow', 'child', 'march', 'rstretch'],
    }),
    C('celiac', 'Celiac disease / gluten intolerance', {
      allergens: ['gluten'],
      boost: ['Idli', 'Plain dosa', 'Bajra roti', 'Ragi roti', 'Brown rice', 'Quinoa vegetable pulao', 'Dal (plain, tempered)', 'Vegetable khichdi', 'Bajra khichdi', 'Quinoa tabbouleh'],
      banner: 'Celiac disease needs a strictly gluten-free diet. This app only removes dishes whose recipes contain gluten grains. Flours, oats, spice mixes and sauces can be cross-contaminated, so check labels and follow your doctor or dietitian.',
      diet: ['Dishes made with wheat, rava, oats and similar grains are skipped. Rice, millets (bajra, ragi), quinoa, dals and vegetables are favoured.', 'Ask your doctor whether you also need iron, calcium or vitamin supplements.'],
      move: ['No exercise restrictions from this condition. If you feel weak, build up gradually.'],
      prefer: ['walk', 'squat', 'bridge'],
    }),
    C('lactose', 'Lactose intolerance', {
      allergens: ['lactose'],
      boost: ['Ragi roti', 'Almonds', 'Palak dal (spinach dal)', 'Lentil soup', 'Dal (plain, tempered)', 'Tofu stir-fry', 'Fruit (apple/banana/guava)'],
      diet: ['Dishes with milk, curd, paneer and other dairy are skipped. Many people tolerate small amounts of curd or lactose-free milk, so ask your dietitian.', 'Get calcium from ragi, almonds, greens and fortified or lactose-free products, and check your vitamin D.'],
      move: ['No exercise restrictions from this condition.'],
      prefer: ['walk', 'squat', 'bridge'],
    }),
    C('gallstones', 'Gallstones / gallbladder disease', {
      exclude: [...RICH, 'Peanut butter toast'],
      boost: ['Oats porridge with milk', 'Vegetable oats upma', 'Dal (plain, tempered)', 'Lentil soup', 'Sprouts salad', 'Fruit (apple/banana/guava)', 'Cucumber-tomato kachumber', 'Idli', 'Grilled chicken breast'],
      diet: ['Fried and ghee-rich foods are skipped, because fatty meals can trigger pain. Fibre-rich foods are favoured.', 'Do not skip meals or crash-diet, as rapid weight loss can make stones worse.', 'Severe upper-right abdominal pain, fever or yellow eyes need urgent medical care.'],
      move: ['Light to moderate activity is fine. Keep it gentle on days when you have pain.'],
      prefer: ['walk', 'march', 'catcow'],
    }),
    C('kidneystones', 'Kidney stones', {
      boost: ['Buttermilk (chaas)', 'Fruit (apple/banana/guava)', 'Cucumber raita', 'Cucumber-tomato kachumber', 'Dal (plain, tempered)'],
      diet: ['Drinking enough is the main protection. Many doctors advise 2.5 to 3 litres of fluid a day, so check your water goal with your doctor.', 'Keep salt low and do not cut calcium. Very high animal protein can raise stone risk.', 'Which foods to limit (for example high-oxalate spinach or nuts) depends on your stone type, so ask your doctor. Use the exclusion box for any foods you are told to avoid.'],
      move: ['Stay well hydrated when exercising, especially in hot weather.'],
      prefer: ['walk', 'march', 'rwalk'],
    }),
    C('arthritis', 'Arthritis / joint pain', {
      boost: ['Fish curry', 'Grilled fish with lemon and herbs', 'Almonds', 'Fruit (apple/banana/guava)', 'Dal (plain, tempered)', 'Sprouts salad', 'Lentil soup', 'Milk', 'Greek yogurt', 'Minestrone soup with beans'],
      diet: ['Fish, nuts, fruit, vegetables and pulses are favoured as part of an anti-inflammatory style of eating.', 'Staying at a healthy weight lowers load on the joints. Ask your doctor about calcium and vitamin D.'],
      move: ['Gentle, low-impact movement and muscle strengthening protect joints. Warm up first and stop if pain sharpens.', 'Rest a hot, swollen joint during a flare.'],
      prefer: ['walk', 'march', 'wallpush', 'bridge', 'birddog', 'catcow', 'rstretch'],
      caution: { squat: 'Keep the range shallow and pain-free, for example sit back to a chair.', lunge: 'Deep knee bends can aggravate arthritis. Use a short range or skip.', stepjack: 'Impact loads the joints. March instead.', rcardio: 'Impact loads the joints. March instead.', plank: 'Weight on the wrists can hurt. Use forearms or skip.', surya: 'Puts weight on wrists and knees. Modify or skip.', rsurya: 'Puts weight on wrists and knees. Modify or skip.' },
    }),
    C('backpain', 'Back pain / sciatica', {
      diet: ['No specific food changes. A healthy weight reduces strain on the back, and enough protein, calcium and vitamin D support muscles and bones.'],
      move: ['Gentle walking and core-stability work such as bird-dog and bridges are usually safer than bending and twisting. Stay active within comfort.', 'See a doctor urgently for leg weakness, numbness in the groin or loss of bladder or bowel control.'],
      prefer: ['walk', 'birddog', 'bridge', 'catcow', 'child', 'rstretch'],
      caution: { surya: 'Forward folds can aggravate disc or sciatic pain. Bend your knees and keep your back long, or skip.', rsurya: 'Forward folds can aggravate disc or sciatic pain. Bend your knees, or skip.', lunge: 'Keep the torso upright and the range short.', plank: 'Hold only if pain-free, and stop if pain increases.', squat: 'Keep your back neutral and reduce the depth.', stepjack: 'Impact can aggravate back pain. March instead.', rcardio: 'Impact can aggravate back pain. March instead.' },
    }),
    C('knee', 'Knee pain / knee problems', {
      diet: ['No specific food changes. Staying at a healthy weight lowers knee load. Ask your doctor about calcium and vitamin D.'],
      move: ['Choose low-impact activity and strengthen the muscles around the knee. Stop if pain sharpens or the knee swells.'],
      prefer: ['bridge', 'birddog', 'catcow', 'wallpush', 'march', 'rstretch'],
      caution: { squat: 'Deep knee bends may hurt. Use a shallow range, or sit back to a chair.', lunge: 'Loads the knee. Use a short range or skip.', stepjack: 'Impact loads the knee. March instead.', rcardio: 'Impact loads the knee. March instead.', surya: 'Includes lunges and deep knee bends. Modify or skip.', rsurya: 'Includes lunges and deep knee bends. Modify or skip.' },
    }),
    C('asthma', 'Asthma / COPD', {
      diet: ['No fixed food rules. Smaller meals can ease breathing, and some people react to specific foods or additives, so note your triggers.', 'Stay well hydrated, and keep taking your preventer medicine as prescribed.'],
      move: ['Warm up for 5 to 10 minutes and keep your reliever inhaler within reach. Cold, dry or polluted air can trigger symptoms, so prefer indoor activity on those days.', 'Stop and use your reliever if you wheeze or become breathless. Seek help if it does not settle.'],
      prefer: ['walk', 'march', 'catcow', 'child', 'rstretch', 'rwalk'],
      caution: { stepjack: 'Fast intervals can trigger exercise-induced symptoms. Warm up and keep your reliever nearby.', rcardio: 'Fast intervals can trigger exercise-induced symptoms. Warm up and keep your reliever nearby.' },
    }),
    C('migraine', 'Migraine / frequent headaches', {
      boost: ['Almonds', 'Fruit (apple/banana/guava)', 'Palak dal (spinach dal)', 'Ragi roti', 'Dal (plain, tempered)', 'Oats porridge with milk'],
      diet: ['Regular meal times matter, since skipped meals are a common trigger. Drink enough water through the day.', 'Triggers vary. Common ones include caffeine swings, alcohol, aged cheese and processed meats. Keep a diary, and add any foods you identify in the exclusion box.'],
      move: ['Regular moderate exercise can reduce attacks. Warm up slowly, stay hydrated, and avoid sudden intense effort.'],
      prefer: ['walk', 'catcow', 'child', 'neck', 'rstretch'],
      caution: { stepjack: 'Sudden intense bursts can trigger a headache in some people. Warm up and hydrate.', rcardio: 'Sudden intense bursts can trigger a headache in some people. Warm up and hydrate.' },
    }),
    C('anxiety', 'Anxiety / stress / low mood', {
      boost: ['Almonds', 'Milk', 'Fruit (apple/banana/guava)', 'Oats porridge with milk', 'Dal (plain, tempered)', 'Boiled eggs', 'Palak dal (spinach dal)'],
      diet: ['Regular balanced meals help keep mood and energy steady. Limit caffeine and alcohol, which can worsen anxiety and sleep.', 'If low mood or anxiety affects your daily life, please talk to a doctor or counsellor.'],
      move: ['Regular walks, stretching and yoga help mood. Try the Mind tab for meditation, me-time, journaling and mood tracking.'],
      prefer: ['walk', 'catcow', 'child', 'rstretch', 'surya', 'rsurya'],
    }),
    C('insomnia', 'Poor sleep / insomnia', {
      exclude: RICH,
      boost: ['Milk', 'Fruit (apple/banana/guava)', 'Almonds', 'Oats porridge with milk', 'Vegetable khichdi', 'Dal (plain, tempered)'],
      diet: ['Heavy, fried dinners are skipped. Finish dinner 2 to 3 hours before bed, and avoid caffeine after midday and alcohol close to bedtime.', 'A warm glass of milk or a light snack at night is fine if you get hungry.'],
      move: ['Exercise earlier in the day, since hard exercise within about 3 hours of bed can disturb sleep. Gentle stretching or yoga in the evening helps you wind down.'],
      prefer: ['walk', 'child', 'catcow', 'rstretch'],
      caution: { stepjack: 'Vigorous exercise close to bedtime can disturb sleep. Do it earlier in the day.', rcardio: 'Vigorous exercise close to bedtime can disturb sleep. Do it earlier in the day.' },
    }),
  ];

  // dropdown groups (shown in this order)
  const GROUP_ORDER = ['Heart & blood pressure', 'Diabetes, thyroid & hormones', 'Weight & nutrition', 'Digestive & liver', 'Kidney & urinary', 'Bones, joints & pain', 'Lungs', 'Mind, sleep & nerves', "Women's health"];
  const GROUPS = { hypertension: 0, hypotension: 0, cholesterol: 0, heart: 0, diabetes: 1, hypothyroid: 1, hyperthyroid: 1, pcos: 1, obesity: 2, underweight: 2, anemia: 2, vitd: 2, b12: 2, fattyliver: 3, acidity: 3, ibs: 3, constipation: 3, gallstones: 3, celiac: 3, lactose: 3, kidney: 4, kidneystones: 4, osteoporosis: 5, arthritis: 5, gout: 5, backpain: 5, knee: 5, asthma: 6, migraine: 7, anxiety: 7, insomnia: 7, pregnancy: 8, menopause: 8 };
  CONDITIONS.forEach((c) => { c.group = GROUP_ORDER[GROUPS[c.id]]; });

  const byId = Object.fromEntries(CONDITIONS.map((c) => [c.id, c]));
  const active = (prefs) => (prefs.conditions || []).map((id) => byId[id]).filter(Boolean);

  function rules(prefs) {
    const r = { excludeHG: false, exclude: new Set(), boost: new Set(), allergens: new Set(), add: [], noHighProtein: false, banners: [] };
    active(prefs).forEach((c) => {
      if (c.excludeHG) r.excludeHG = true;
      c.allergens.forEach((a) => r.allergens.add(a)); c.exclude.forEach((n) => r.exclude.add(n)); c.boost.forEach((n) => r.boost.add(n));
      c.add.forEach((n) => { if (!r.add.includes(n)) r.add.push(n); });
      if (c.noHighProtein) r.noHighProtein = true;
      if (c.banner) r.banners.push(c.banner);
    });
    return r;
  }
  function exerciseNotes(prefs, id) { return active(prefs).filter((c) => c.caution[id]).map((c) => ({ label: c.label, text: c.caution[id] })); }
  function exercisePrefer(prefs) { return new Set(active(prefs).flatMap((c) => c.prefer)); }

  const api = { CONDITIONS, GROUP_ORDER, ADD_ONLY, active, rules, exerciseNotes, exercisePrefer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Conditions = api;
})(typeof self !== 'undefined' ? self : this);
