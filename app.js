const { createApp, ref, computed, nextTick, onMounted } = Vue;

createApp({
  setup() {
    const {
      profile, cycle, nutrition, tabs, foodDatabase, mealPlans,
      trainingWeek, noteSections, references, muscleWikiSlugs,
      foodGroups, macroGuidance, macroCallout
    } = window.fitnessData;

    const selIdx = ref(0);
    const weekIdx = ref(0);
    const weekendDouble = ref(true);
    const lowStaple = ref('potato');
    const activeTab = ref('plan');
    const tabsEl = ref(null);
    const dpanelEl = ref(null);
    const weeks = Array.from({ length: cycle.weeks }, (_, i) => i);
    const round = value => Math.round(value * 10) / 10;
    const restingCalories = Math.round(10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age + (profile.sex === 'male' ? 5 : -161));
    const maintenanceCalories = Math.round((10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age + (profile.sex === 'male' ? 5 : -161)) * profile.maintenanceFactor);

    function formatRange(values, decimals = 1) {
      const format = value => decimals === 0 ? Math.round(value) : round(value);
      return values[0] === values[1] ? `${format(values[0])}` : `${format(values[0])}–${format(values[1])}`;
    }

    function targetFor(key) {
      const rule = nutrition[key];
      const weight = profile.weightKg;
      const pro = weight * rule.exampleProteinPerKg;
      const carb_g = weight * rule.exampleCarbsPerKg;
      const fat = weight * rule.fatPerKg;
      const ranges = {
        pro: rule.proteinPerKg.map(value => value * weight),
        carb_g: rule.carbsPerKg.map(value => value * weight),
        fat: [fat, fat]
      };
      ranges.cal = [0, 1].map(index => 4 * (ranges.pro[index] + ranges.carb_g[index]) + 9 * fat);
      return { cal: Math.round(4 * (pro + carb_g) + 9 * fat), pro, carb_g, fat, ranges };
    }

    function mealNutrition(foods) {
      return foods.reduce((sum, portion) => {
        const food = foodDatabase[portion.food];
        for (const key of ['kcal', 'pro', 'carb', 'fat']) {
          sum[key] += food[key] * portion.grams / 100;
        }
        return sum;
      }, { kcal: 0, pro: 0, carb: 0, fat: 0 });
    }

    function allocateMealPlan(key) {
      const template = mealPlans[key];
      const target = targetFor(key);
      const stapleKey = key === 'high' ? 'rice' : lowStaple.value;
      const staple = foodDatabase[stapleKey];
      const chicken = foodDatabase.chicken;
      const fixed = mealNutrition(template.flatMap(meal => meal.foods.filter(portion => portion.grams !== undefined)));
      // Count the nutrients in every fixed food before allocating the remaining staple, chicken and oil.
      const stapleAmount = (target.carb_g - fixed.carb) / staple.carb * 100;
      const stapleGrams = target.carb_g === target.ranges.carb_g[1] ? Math.floor(stapleAmount) : Math.round(stapleAmount);
      const chickenAmount = (target.pro - fixed.pro - staple.pro * stapleGrams / 100) / chicken.pro * 100;
      const chickenGrams = target.pro === target.ranges.pro[1] ? Math.floor(chickenAmount) : Math.round(chickenAmount);
      const oilGrams = round(target.fat - fixed.fat - staple.fat * stapleGrams / 100 - chicken.fat * chickenGrams / 100);
      const totals = { staple: stapleGrams, chicken: chickenGrams, oil: oilGrams };
      if (Object.values(totals).some(value => !Number.isFinite(value) || value < 0)) {
        throw new Error('当前食材组合无法满足目标，请调整固定食材或营养目标。');
      }
      const used = { staple: 0, chicken: 0, oil: 0 };
      const remaining = Object.fromEntries(Object.keys(totals).map(key => [key, template.flatMap(meal => meal.foods).filter(portion => portion.food === key && portion.share !== undefined).length]));
      return template.map(meal => ({
        ...meal,
        foods: meal.foods.map(portion => {
          if (portion.grams !== undefined) return { ...portion };
          const pool = portion.food;
          remaining[pool] -= 1;
          const allocated = remaining[pool] === 0 ? totals[pool] - used[pool] : totals[pool] * portion.share;
          const grams = pool === 'oil' ? round(allocated) : Math.round(allocated);
          used[pool] = round(used[pool] + grams);
          return { food: pool === 'staple' ? stapleKey : pool, grams };
        }).filter(portion => portion.grams > 0)
      }));
    }

    function buildMeals(key, day, double) {
      const times = { breakfast: double ? '08:15' : '07:30', lunch: '12:00', snack: '15:30', pre: '17:00', dinner: day.isRest ? '19:00' : '19:30' };
      const meals = allocateMealPlan(key).map(meal => ({
        ...meal, time: times[meal.slot],
        name: day.isRest && meal.slot === 'pre' ? '下午水果' : day.isRest && meal.slot === 'dinner' ? '晚餐' : meal.name,
        foods: meal.foods.map(portion => ({ ...portion }))
      }));
      if (double) {
        const banana = meals.find(meal => meal.slot === 'pre').foods.find(portion => portion.food === 'banana');
        const morningGrams = key === 'high' ? 50 : 40;
        banana.grams -= morningGrams;
        meals.unshift({ slot: 'morning', time: '07:00', name: '晨间补给（从当天水果中分出）', foods: [{ food: 'banana', grams: morningGrams }] });
      }
      return meals.map(meal => {
        const total = mealNutrition(meal.foods);
        return {
          ...meal,
          items: meal.foods.map(portion => {
            const food = foodDatabase[portion.food];
            const eggNote = portion.food === 'egg' ? '，约2个' : '';
            return `${food.name} ${portion.grams}g（${food.state}${eggNote}）`;
          }).join(' + '),
          total
        };
      });
    }

    function buildSessions(day, double) {
      if (day.isRest) return [{ time: '全天', name: '休息与恢复', detail: '不安排力量或正式有氧；可轻松散步、舒展。' }];
      const sessions = [];
      if (double) sessions.push({ time: '07:30', name: '早间有氧', detail: '20–30分钟轻松快走、骑车或椭圆机，以能完整说话为准。' });
      sessions.push({ time: '18:00', name: day.name, detail: `${day.isWeekend ? '45–60' : '45–70'}分钟力量训练，每组保留1–3次余力。` });
      if (day.isWeekend) sessions.push({ time: '19:00', name: '力量后有氧', detail: '10–20分钟轻松有氧；腿部疲劳明显时缩短或跳过。' });
      return sessions;
    }

    const allDays = computed(() => Array.from({ length: cycle.weeks * 7 }, (_, index) => {
      const day = trainingWeek[index % 7];
      const carb = cycle.pattern[index % cycle.pattern.length];
      const double = day.isWeekend && weekendDouble.value;
      const mealKey = carb === 'high' ? 'high' : 'low';
      const meals = buildMeals(mealKey, day, double);
      const total = meals.reduce((sum, meal) => {
        for (const key of ['kcal', 'pro', 'carb', 'fat']) sum[key] += meal.total[key];
        return sum;
      }, { kcal: 0, pro: 0, carb: 0, fat: 0 });
      const portions = {};
      meals.forEach(meal => meal.foods.forEach(portion => {
        portions[portion.food] = (portions[portion.food] || 0) + portion.grams;
      }));
      return {
        ...day, ...targetFor(mealKey), carb, double, meals, portions, cycleDay: index + 1,
        type: day.isRest ? '休息日' : double ? '周末双练' : day.isWeekend ? '周末仅晚练' : '工作日晚练',
        sessions: buildSessions(day, double),
        foodSummary: ['rice', 'potato', 'sweetPotato', 'banana'].filter(key => portions[key] > 0).map(key => `${foodDatabase[key].name} ${portions[key]}g（${foodDatabase[key].state}）`).join(' · '),
        actual: { cal: Math.round(total.kcal), pro: round(total.pro), carb_g: round(total.carb), fat: round(total.fat) }
      };
    }));
    const days = computed(() => allDays.value.slice(weekIdx.value * 7, (weekIdx.value + 1) * 7));
    const currentDay = computed(() => days.value[selIdx.value]);
    const weekHighDays = computed(() => days.value.filter(day => day.carb === 'high').map(day => day.label).join('、'));
    const cycleAverage = computed(() => Math.round(allDays.value.reduce((sum, day) => sum + day.cal, 0) / allDays.value.length));
    const cycleActualAverage = computed(() => Math.round(allDays.value.reduce((sum, day) => sum + day.actual.cal, 0) / allDays.value.length));
    const rangeSummary = ['high', 'low'].map(key => ({
      key, name: key === 'high' ? '高碳日' : '低碳日', ...targetFor(key)
    }));
    const macroStats = rangeSummary.flatMap(rule => [
      { label: `${rule.name}碳水范围`, value: formatRange(rule.ranges.carb_g), unit: 'g' },
      { label: `${rule.name}蛋白质范围`, value: formatRange(rule.ranges.pro), unit: 'g' }
    ]);
    const macroRules = macroGuidance.map(rule => {
      if (!nutrition[rule.key]) return rule;
      const target = targetFor(rule.key);
      return {
        ...rule,
        sub: `碳水 ${formatRange(target.ranges.carb_g)}g / 蛋白质 ${formatRange(target.ranges.pro)}g / 总脂肪 ${round(target.fat)}g`,
        progress: Math.round(target.carb_g / targetFor('high').carb_g * 100)
      };
    });
    const equivalences = rangeSummary.flatMap(rule => {
      const rows = [
        { name: '大米 / 大米饭', nutrient: '碳水', range: rule.ranges.carb_g, raw: 'rawRice', cooked: 'rice' },
        { name: '去皮鸡胸肉', nutrient: '蛋白质', range: rule.ranges.pro, raw: 'rawChicken', cooked: 'chicken' }
      ];
      if (rule.key === 'low') rows.push({ name: '土豆（生重为含皮可食部参考，熟重为水煮去皮）', nutrient: '碳水', range: rule.ranges.carb_g, raw: 'rawPotato', cooked: 'potato' });
      return rows.map(row => {
        const nutrientKey = row.nutrient === '碳水' ? 'carb' : 'pro';
        return {
          ...row, day: rule.name,
          rawGrams: formatRange(row.range.map(value => value / foodDatabase[row.raw][nutrientKey] * 100), 0),
          cookedGrams: formatRange(row.range.map(value => value / foodDatabase[row.cooked][nutrientKey] * 100), 0),
          sourceUrl: foodDatabase[row.raw].sourceUrl
        };
      });
    });
    const foodSections = foodGroups.map(section => ({
      ...section,
      items: section.keys.map(key => {
        const food = foodDatabase[key];
        return { name: food.name, sourceUrl: food.sourceUrl, desc: `每100g（${food.state}）约 ${food.kcal}kcal · 蛋白质 ${round(food.pro)}g · 碳水 ${round(food.carb)}g · 脂肪 ${round(food.fat)}g。` };
      })
    }));
    const carbEquivalents = ['rice', 'potato', 'sweetPotato', 'banana'].map(key => {
      const food = foodDatabase[key];
      return { name: food.name, state: food.state, carbs: round(food.carb), grams: Math.round(25 / food.carb * 100) };
    });

    const carbClass = carb => carb === 'high' ? 'bh' : 'bl';
    const carbLabel = carb => carb === 'high' ? '高碳日' : '低碳日';
    const dayFocus = day => day.isRest ? '休息恢复，碳循环照常' : day.double ? '两次训练分配补给' : day.carb === 'high' ? '保证训练与恢复补给' : '保留训练前后碳水';
    const tipShort = text => text && text.length > 20 ? text.slice(0, 20) + '…' : text;

    function pick(index) {
      selIdx.value = index;
      nextTick(() => {
        if (window.gsap) gsap.fromTo('.hero-num', { scale: .88, opacity: .5 }, { scale: 1, opacity: 1, duration: .26, stagger: .04, ease: 'back.out(1.4)' });
      });
    }
    function selectWeek(index) {
      if (index >= 0 && index < cycle.weeks) weekIdx.value = index;
    }
    function switchTab(tab) {
      activeTab.value = tab;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (tab === 'macro') nextTick(() => {
        setTimeout(() => {
          if (!window.gsap) return;
          document.querySelectorAll('.bar-fill').forEach(bar => {
            gsap.fromTo(bar, { width: '0%' }, { width: bar.dataset.w + '%', duration: .8, ease: 'power2.out', delay: .1 });
          });
        }, 80);
      });
    }
    function sendPrompt(text) {
      if (typeof window.parent !== 'undefined' && window.parent !== window) {
        try { window.parent.postMessage({ type: 'prompt', text }, '*'); } catch (error) {}
      }
    }
    const getMuscleWikiLink = name => {
      const slug = muscleWikiSlugs[name];
      return slug ? `https://musclewiki.com/zh-cn/exercises/${slug}` : 'https://musclewiki.com/zh-cn/exercises/';
    };
    onMounted(() => {
      let scrollTimer = null;
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            if (tabsEl.value) tabsEl.value.classList.add('is-scrolling');
            ticking = false;
          });
          ticking = true;
        }
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          if (tabsEl.value) tabsEl.value.classList.remove('is-scrolling');
        }, 150);
      }, { passive: true });
      const animate = () => {
        if (!window.gsap) return;
        gsap.fromTo('.hero-copy', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .55, ease: 'power2.out' });
        gsap.fromTo('.hero-panel', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .55, delay: .1, ease: 'power2.out' });
        gsap.fromTo('.tabs', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, delay: .22, ease: 'power2.out' });
      };
      if (document.readyState === 'complete') animate();
      else window.addEventListener('load', animate, { once: true });
    });

    return {
      profile, cycle, nutrition, tabs, weeks, weekIdx, weekendDouble, lowStaple, selectWeek,
      restingCalories, maintenanceCalories, cycleAverage, cycleActualAverage, weekHighDays,
      macroStats, macroRules, macroCallout, rangeSummary, equivalences, formatRange, foodSections, carbEquivalents, noteSections, references,
      days, selIdx, activeTab, tabsEl, dpanelEl, currentDay,
      round, carbClass, carbLabel, dayFocus, tipShort, pick, switchTab, sendPrompt, getMuscleWikiLink
    };
  }
}).mount('#app');
