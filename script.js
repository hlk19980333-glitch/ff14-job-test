const jobs = {
  骑士: {
    sigil: "盾",
    icon: "Paladin_Icon_3.png",
    role: "身负重担之忧",
    desc: "你不是喜欢当英雄，你只是见不得队友把自己玩没。别人说“随便打打”，你已经在脑内排好减伤、救场和善后方案。你最大的毛病是太想兜底，兜着兜着就把全队当成需要看护的易碎品。",
    traits: { care: 96, team: 82, plan: 74, rush: 24, show: 42, chill: 20 }
  },
  战士: {
    sigil: "斧",
    icon: "Warrior_Icon_3.png",
    role: "不假思索之莽",
    desc: "你的脑子不是没有，只是开怪那一刻暂时交给斧头保管了。攻略可以看，但不要影响你冲。残血对别人是危机，对你是回血系统启动提示。你的人生信条很简单：先干，干碎了再说。",
    traits: { care: 54, team: 42, plan: 18, rush: 100, show: 68, chill: 50 }
  },
  暗黑骑士: {
    sigil: "暗",
    icon: "Dark_Knight_Icon_3.png",
    role: "恻隐悲恼之郁",
    desc: "你看起来很酷，实际上很容易替全队背情绪债。队友犯错，你嘴上不说，心里已经开始播放漆黑维兰斯最终章。你不是中二，你只是把“我来扛”这句话说得比较像遗言。",
    traits: { care: 86, team: 50, plan: 52, rush: 46, show: 82, chill: 22 }
  },
  绝枪战士: {
    sigil: "铳",
    icon: "Gunbreaker_Icon_3.png",
    role: "炫技忘防之躁",
    desc: "你当然知道自己是坦克，但爆发期来了，减伤可能要先给帅让路。你享受连段、音效、手感和自己像主角的那三秒。别人问你稳不稳，你说稳，指的是动作很稳。",
    traits: { care: 58, team: 48, plan: 56, rush: 74, show: 92, chill: 20 }
  },
  白魔法师: {
    sigil: "杖",
    icon: "White_Mage_Icon_3.png",
    role: "圣光审判之怒",
    desc: "你表面是治疗，实际是拿着法杖的班主任。队友掉血你奶，队友犯病你沉默，怪聚好了你开始神圣。你的慈悲很直接：先把大家救活，再用石头和眼神进行思想教育。",
    traits: { care: 90, team: 70, plan: 38, rush: 50, show: 48, chill: 18 }
  },
  学者: {
    sigil: "书",
    icon: "Scholar_Icon_3.png",
    role: "预读成疾之虑",
    desc: "你不是在治疗，你是在写副本风险控制报告。机制还没来，你的盾、豆子、仙女和焦虑已经提前到场。你最恨的不是掉血，而是队友用随机走位污染你精密的人生表格。",
    traits: { care: 78, team: 62, plan: 100, rush: 12, show: 28, chill: 10 }
  },
  占星术士: {
    sigil: "星",
    icon: "Astrologian_Icon_3.png",
    role: "抽卡改命之痴",
    desc: "你相信命运，但更相信命运应该按你的爆发窗口发牌。你优雅、忙碌、想掌控宇宙秩序，却总被队友的走位打断施法。你不是迷信，你只是把团队配合包装成了星象学。",
    traits: { care: 74, team: 90, plan: 80, rush: 34, show: 88, chill: 16 }
  },
  贤者: {
    sigil: "翼",
    icon: "Sage_Icon_3.png",
    role: "冷眼施救之倦",
    desc: "你很关心队友，但不想表现得太热情。你一边输出一边治疗，一边在心里质疑为什么有人能连续三次用脸接机制。你的爱是浮游炮形状的，精准、冷静，并且略带嫌弃。",
    traits: { care: 72, team: 52, plan: 88, rush: 38, show: 30, chill: 44 }
  },
  武僧: {
    sigil: "拳",
    icon: "Monk_Icon_3.png",
    role: "苦修成瘾之执",
    desc: "你把打本玩成健身，把循环练成修行。别人换职业图个新鲜，你在木人旁边默默把手指练出宗教感。你不一定爱说话，但你的按键频率已经替你念经。",
    traits: { care: 30, team: 36, plan: 76, rush: 88, show: 38, chill: 12 }
  },
  龙骑士: {
    sigil: "枪",
    icon: "Dragoon_Icon_3.png",
    role: "纵身坠地之狂",
    desc: "你的人生需要起跳，也接受落地位置不受控。帅是第一生产力，死法如果足够漂亮，也算一种战斗记录。别人躲机制，你在思考这一跳能不能成为亲友群表情包。",
    traits: { care: 28, team: 50, plan: 30, rush: 82, show: 96, chill: 34 }
  },
  忍者: {
    sigil: "印",
    icon: "Ninja_Icon_3.png",
    role: "结印生兔之羞",
    desc: "你表面低调，实际掌管全队爆发窗口。成功时你是火影，失误时你头顶的兔子会替你公开处刑。你最怕的不是机制，而是自己手比脑子快，脑子比结印慢。",
    traits: { care: 42, team: 92, plan: 76, rush: 78, show: 36, chill: 18 }
  },
  武士: {
    sigil: "刃",
    icon: "Samurai_Icon_3.png",
    role: "自嗨无辅之傲",
    desc: "你不太需要团队理解你，你只需要那一刀够漂亮。没有团辅怎么了，你有尊严、木人和输出数字。队友在沟通机制，你在心里和自己的循环谈恋爱。",
    traits: { care: 16, team: 18, plan: 78, rush: 54, show: 70, chill: 26 }
  },
  钐镰客: {
    sigil: "镰",
    icon: "Reaper_Icon_3.png",
    role: "背善向邪之酷",
    desc: "你喜欢暗黑、压迫感和那种“我不说话但我很有故事”的气质。你不是故意装酷，只是技能一开就像和冥界签了劳务合同。你的快乐很简单：帅，爆发，最好还带点反派味。",
    traits: { care: 22, team: 28, plan: 42, rush: 72, show: 94, chill: 36 }
  },
  蝰蛇剑士: {
    sigil: "蛇",
    icon: "Viper_Icon_3.png",
    role: "疾走无暇之躁",
    desc: "你讨厌停下来，讨厌空窗，讨厌别人还在解释而你不能开打。你的手指像在赶末班车，连段像在催命。你不是急，你只是觉得人生太短，不适合慢慢读条。",
    traits: { care: 14, team: 28, plan: 26, rush: 100, show: 58, chill: 8 }
  },
  吟游诗人: {
    sigil: "弦",
    icon: "Bard_Icon_3.png",
    role: "众志齐鸣之诚",
    desc: "你有很强的团队意识，快乐来自“大家一起打得漂亮”。你会看队友节奏、看爆发、看气氛，甚至会替别人没对齐感到难受。你不是背景音乐，你是全队的无线电台。",
    traits: { care: 68, team: 100, plan: 56, rush: 32, show: 62, chill: 42 }
  },
  机工士: {
    sigil: "械",
    icon: "Machinist_Icon_3.png",
    role: "孤军开火之淡",
    desc: "你喜欢清楚、直接、少废话。别人靠羁绊和团辅，你靠枪、机器人和自己的手。你不是没团队意识，只是觉得很多问题不如先开一枪来得有效。",
    traits: { care: 18, team: 24, plan: 64, rush: 56, show: 28, chill: 74 }
  },
  舞者: {
    sigil: "舞",
    icon: "Dancer_Icon_3.png",
    role: "偏爱独占之私",
    desc: "你很会社交，也很会偏心。舞伴一牵，私心就写在了技能栏上。你喜欢让别人发光，但最好是你选中的那个人发光。你不是辅助，你是带着爱意和占有欲的聚光灯。",
    traits: { care: 58, team: 92, plan: 28, rush: 38, show: 96, chill: 40 }
  },
  黑魔法师: {
    sigil: "焰",
    icon: "Black_Mage_Icon_3.png",
    role: "寸步不移之执",
    desc: "你不是不懂机制，你只是觉得机制应该尊重读条。能不动就不动，能晚动就晚动，实在要动就让队友当轮椅。你和地板之间不是站位关系，是长期战略合作。",
    traits: { care: 10, team: 12, plan: 94, rush: 14, show: 72, chill: 22 }
  },
  召唤师: {
    sigil: "兽",
    icon: "Summoner_Icon_3.png",
    role: "随缘摆烂之闲",
    desc: "你不是不想打输出，你只是觉得游戏没必要再考一次研。循环清楚一点，机制简单一点，巴哈姆特大一点，人生就已经很好。你负责把场面撑起来，剩下的交给命运和队友。",
    traits: { care: 32, team: 46, plan: 18, rush: 20, show: 64, chill: 100 }
  },
  赤魔法师: {
    sigil: "赤",
    icon: "Red_Mage_Icon_3.png",
    role: "舍己救场之仁",
    desc: "你是团灭边缘的续命按钮，也是红色职业里最像治疗的那位。输出可以不是第一，但拉人必须有传说。你享受那种“都别慌，我还能救”的戏剧性时刻。",
    traits: { care: 88, team: 78, plan: 42, rush: 38, show: 74, chill: 24 }
  },
  绘灵法师: {
    sigil: "绘",
    icon: "Pictomancer_Icon_3.png",
    role: "欣喜若狂之妄",
    desc: "你不是单纯想赢，你想赢得好看、可爱、离谱、有个人风格。别人打技能，你像在交一份会爆炸的美术作业。你的精神状态很明亮，但明亮得有点危险。",
    traits: { care: 20, team: 52, plan: 34, rush: 24, show: 100, chill: 56 }
  }
};

const traitLabels = {
  care: "兜底欲",
  team: "团队感",
  plan: "预读脑",
  rush: "开干值",
  show: "显眼包",
  chill: "随缘度"
};

const questions = [
  {
    title: "朋友临时说“今晚出去吃饭”，你第一反应是？",
    options: [
      ["可以，去哪你们定。", { team: 3, chill: 2 }],
      ["先看看时间、路线和排队情况。", { plan: 4 }],
      ["我已经准备出门了。", { rush: 4, show: 1 }],
      ["不如点外卖，少折腾。", { chill: 4, plan: 1 }]
    ]
  },
  {
    title: "你做计划时更像？",
    options: [
      ["写清楚每一步才安心。", { plan: 5 }],
      ["有个大方向就能动。", { chill: 2, rush: 2 }],
      ["计划赶不上变化，先冲。", { rush: 5 }],
      ["计划可以没有，但氛围要有。", { show: 3, team: 2 }]
    ]
  },
  {
    title: "群里突然冷场了，你会？",
    options: [
      ["丢个话题救一下。", { team: 4, care: 1 }],
      ["默默观察，不强行说话。", { plan: 2, chill: 2 }],
      ["发个抽象表情包。", { show: 4, chill: 1 }],
      ["直接消失，冷场也挺好。", { chill: 5 }]
    ]
  },
  {
    title: "朋友情绪不好来找你，你通常？",
    options: [
      ["先陪着听他说完。", { care: 4, team: 2 }],
      ["开始分析问题根源。", { plan: 4 }],
      ["想办法带他转移注意力。", { team: 3, show: 2 }],
      ["嘴上笨拙，但会做点实际的事。", { care: 3, chill: 1 }]
    ]
  },
  {
    title: "你更受不了哪种情况？",
    options: [
      ["事情没人负责。", { care: 4, plan: 1 }],
      ["逻辑完全混乱。", { plan: 5 }],
      ["气氛尴尬无聊。", { show: 3, team: 2 }],
      ["一直磨叽不行动。", { rush: 5 }]
    ]
  },
  {
    title: "面对截止日期，你一般？",
    options: [
      ["提前处理，避免心慌。", { plan: 4, care: 1 }],
      ["分阶段推进。", { plan: 5 }],
      ["最后一晚爆发奇迹。", { rush: 3, show: 2 }],
      ["先放着，到了再说。", { chill: 5 }]
    ]
  },
  {
    title: "和朋友意见不合时，你会？",
    options: [
      ["先稳住气氛。", { team: 3, care: 2 }],
      ["认真讲道理。", { plan: 4 }],
      ["直接表达不爽。", { rush: 3, show: 1 }],
      ["换个话题，别扫兴。", { chill: 3, team: 1 }]
    ]
  },
  {
    title: "你的精神状态更接近？",
    options: [
      ["表面稳定，内心排班。", { plan: 4, care: 2 }],
      ["表面随缘，突然上头。", { chill: 2, rush: 3 }],
      ["表面冷静，实际很在意。", { care: 3, plan: 2 }],
      ["表面快乐，内核抽象。", { show: 4, chill: 2 }]
    ]
  },
  {
    title: "刚上线 FF14，你最可能先做什么？",
    options: [
      ["看亲友或部队有没有人。", { team: 4 }],
      ["清日随或任务。", { plan: 3, care: 1 }],
      ["换幻化、拍照、装修。", { show: 5 }],
      ["站主城发呆。", { chill: 5 }]
    ]
  },
  {
    title: "亲友说“来打个本，很简单”，你会？",
    options: [
      ["先问缺什么位置。", { care: 3, team: 2 }],
      ["问要不要看攻略。", { plan: 4 }],
      ["直接进队。", { rush: 4 }],
      ["看心情，主要看谁喊我。", { team: 2, chill: 3 }]
    ]
  },
  {
    title: "你对幻化的态度是？",
    options: [
      ["能看就行，别太离谱。", { chill: 3 }],
      ["必须符合角色人设。", { plan: 2, show: 3 }],
      ["今天想当暗黑男主。", { show: 5 }],
      ["为了一件衣服可以刷到破防。", { show: 3, rush: 2 }]
    ]
  },
  {
    title: "部队或亲友群里有人求帮忙，你会？",
    options: [
      ["能帮就去。", { care: 4, team: 2 }],
      ["先确认要花多久。", { plan: 4 }],
      ["如果好玩就去。", { show: 2, rush: 2 }],
      ["不说话，但可能已经在路上。", { care: 3, chill: 2 }]
    ]
  },
  {
    title: "你在主城挂机时更像？",
    options: [
      ["等朋友叫我。", { team: 4, chill: 1 }],
      ["看别人幻化。", { show: 2, plan: 1 }],
      ["自己摆姿势截图。", { show: 5 }],
      ["灵魂已经下线。", { chill: 5 }]
    ]
  },
  {
    title: "市场板买东西时，你通常？",
    options: [
      ["比价到最后一页。", { plan: 5 }],
      ["差不多就买，省事。", { chill: 4 }],
      ["适合幻化就买。", { show: 4 }],
      ["先收藏，永远不买。", { plan: 2, chill: 3 }]
    ]
  },
  {
    title: "看到新人豆芽迷路，你会？",
    options: [
      ["主动带路。", { care: 4, team: 2 }],
      ["简单告诉他怎么走。", { plan: 2, care: 2 }],
      ["看他迷一会儿，有点可爱。", { show: 2, chill: 2 }],
      ["假装没看见，但心里祝福。", { chill: 5 }]
    ]
  },
  {
    title: "你最喜欢哪种游戏快乐？",
    options: [
      ["和朋友一起完成什么。", { team: 5 }],
      ["自己变强、变熟练。", { plan: 3, rush: 2 }],
      ["角色变好看。", { show: 5 }],
      ["什么都不做也很快乐。", { chill: 5 }]
    ]
  },
  {
    title: "副本里第一次出事故，你会？",
    options: [
      ["先救场。", { care: 5 }],
      ["先判断原因。", { plan: 5 }],
      ["先笑一下。", { show: 3, chill: 2 }],
      ["先继续打，别停。", { rush: 5 }]
    ]
  },
  {
    title: "队友连续失误时，你心里想的是？",
    options: [
      ["没事，慢慢来。", { care: 3, team: 3 }],
      ["这个机制到底哪里没懂。", { plan: 5 }],
      ["好好好，节目效果来了。", { show: 4, chill: 1 }],
      ["能不能快点下一把。", { rush: 4 }]
    ]
  },
  {
    title: "如果要你在队里承担职责，你更愿意？",
    options: [
      ["保护和兜底。", { care: 5 }],
      ["指挥和规划。", { plan: 5 }],
      ["输出和高光。", { rush: 2, show: 3 }],
      ["气氛和配合。", { team: 5 }]
    ]
  },
  {
    title: "打本前有人问“看攻略了吗”，你会？",
    options: [
      ["看了重点。", { plan: 2, team: 1 }],
      ["看了三遍。", { plan: 5 }],
      ["没看，但我很自信。", { rush: 4, show: 1 }],
      ["看了，但忘了。", { chill: 4 }]
    ]
  },
  {
    title: "机制来临前，你更像？",
    options: [
      ["提前站好。", { plan: 4, care: 1 }],
      ["跟着队友走。", { team: 3, chill: 1 }],
      ["读完这个再动。", { plan: 2, show: 2 }],
      ["先把手里这套打完。", { rush: 4, show: 1 }]
    ]
  },
  {
    title: "团灭之后你会？",
    options: [
      ["复盘一下。", { plan: 5 }],
      ["鼓励大家。", { team: 4, care: 2 }],
      ["发“哈哈哈哈哈”。", { show: 4, chill: 1 }],
      ["马上再来。", { rush: 5 }]
    ]
  },
  {
    title: "你最享受哪种瞬间？",
    options: [
      ["救回快崩的局面。", { care: 5 }],
      ["全队配合刚刚好。", { team: 5 }],
      ["自己打出漂亮一套。", { show: 3, rush: 2 }],
      ["场面特别离谱。", { show: 4, chill: 2 }]
    ]
  },
  {
    title: "对输出数字的态度是？",
    options: [
      ["能过就行。", { chill: 4, team: 1 }],
      ["想变好，但不魔怔。", { plan: 3, team: 1 }],
      ["我当然在意。", { show: 2, plan: 3 }],
      ["别问，问就是娱乐玩家。", { chill: 5 }]
    ]
  }
];

let index = 0;
let answers = [];
let traitScores = {};

const $ = (selector) => document.querySelector(selector);

function iconUrl(fileName) {
  return `https://ffxiv.gamerescape.com/wiki/Special:Redirect/file/${fileName}`;
}

function iconMarkup(job, className = "job-icon") {
  return `
    <span class="${className}" aria-hidden="true">
      <img src="${iconUrl(job.icon)}" alt="" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.opacity=1" />
      <span>${job.sigil}</span>
    </span>
  `;
}

function resetScores() {
  answers = [];
  traitScores = Object.fromEntries(Object.keys(traitLabels).map((trait) => [trait, 0]));
}

function show(panel) {
  ["#intro-panel", "#quiz-panel", "#result-panel", "#gallery-panel"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== panel);
  });
}

function startQuiz() {
  index = 0;
  resetScores();
  show("#quiz-panel");
  renderQuestion();
}

function questionType() {
  if (index < 8) return "日常人格";
  if (index < 16) return "艾欧泽亚生活";
  return "战斗习惯";
}

function renderQuestion() {
  const question = questions[index];
  $("#question-count").textContent = `${questionType()} · ${index + 1} / ${questions.length}`;
  $("#question-title").textContent = question.title;
  $("#progress-bar").style.width = `${(index / questions.length) * 100}%`;
  $("#options").innerHTML = question.options
    .map(
      ([text], optionIndex) => `
      <button class="option" data-option="${optionIndex}">
        ${text}
      </button>
    `
    )
    .join("");
}

function choose(optionIndex) {
  const [, traits] = questions[index].options[optionIndex];
  answers.push(optionIndex);

  for (const [trait, value] of Object.entries(traits)) {
    traitScores[trait] += value;
  }

  index += 1;
  if (index >= questions.length) {
    $("#progress-bar").style.width = "100%";
    setTimeout(renderResult, 160);
  } else {
    renderQuestion();
  }
}

function jobScore(job) {
  let score = 0;
  for (const [trait, target] of Object.entries(job.traits)) {
    const player = traitScores[trait] || 0;
    score += 100 - Math.abs(player * 4 - target);
  }
  return score;
}

function renderResult() {
  const topName = Object.entries(jobs).sort(([, a], [, b]) => jobScore(b) - jobScore(a))[0][0];
  const job = jobs[topName];

  $("#result-sigil").innerHTML = iconMarkup(job);
  $("#result-name").textContent = topName;
  $("#result-role").textContent = job.role;
  $("#result-desc").textContent = job.desc;

  const maxTrait = Math.max(...Object.values(traitScores), 1);
  $("#meter-grid").innerHTML = Object.entries(traitScores)
    .map(([trait, value]) => {
      const percent = Math.round((value / maxTrait) * 100);
      return `
        <div class="meter">
          <span>${traitLabels[trait]}</span>
          <div class="meter-track"><span style="width:${percent}%"></span></div>
          <span>${percent}</span>
        </div>
      `;
    })
    .join("");

  renderShareQr();

  show("#result-panel");
}

function renderShareQr() {
  const qrWrap = $("#qr-wrap");
  const hint = $("#share-hint");
  const pageUrl = window.location.href.split("#")[0];
  const isLocal = window.location.protocol === "file:";

  if (isLocal) {
    qrWrap.innerHTML = `<span class="qr-placeholder">发布后<br>生成二维码</span>`;
    hint.textContent = "现在还是本地文件，部署到 Netlify、Vercel 或 GitHub Pages 后，这里会自动显示二维码。";
    return;
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=10&data=${encodeURIComponent(pageUrl)}`;
  qrWrap.innerHTML = `<img src="${qrUrl}" alt="测试页面二维码" loading="lazy" />`;
  hint.textContent = "扫码即可打开测试。截图结果页发给亲友会更有节目效果。";
}

function renderGallery() {
  $("#job-grid").innerHTML = Object.entries(jobs)
    .map(
      ([name, job]) => `
      <article class="job-card">
        ${iconMarkup(job, "mini-sigil")}
        <strong>${name}</strong>
        <p>${job.role}</p>
      </article>
    `
    )
    .join("");
}

function drawAether() {
  const canvas = $("#aether-field");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const particles = Array.from({ length: 72 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.8 + 0.4,
    s: Math.random() * 0.002 + 0.0006,
    hue: [42, 174, 220, 316][Math.floor(Math.random() * 4)]
  }));

  function resize() {
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const p of particles) {
      p.y -= p.s;
      if (p.y < -0.05) p.y = 1.05;
      const x = p.x * window.innerWidth;
      const y = p.y * window.innerHeight;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 78%, 72%, 0.58)`;
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const ax = a.x * window.innerWidth;
        const ay = a.y * window.innerHeight;
        const bx = b.x * window.innerWidth;
        const by = b.y * window.innerHeight;
        const dist = Math.hypot(ax - bx, ay - by);
        if (dist < 120) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  frame();
}

$("#start-btn").addEventListener("click", startQuiz);
$("#again-btn").addEventListener("click", startQuiz);
$("#restart-btn").addEventListener("click", startQuiz);
$("#gallery-btn").addEventListener("click", () => show("#gallery-panel"));
$("#show-gallery-btn").addEventListener("click", () => show("#gallery-panel"));
$("#back-btn").addEventListener("click", () => show("#intro-panel"));
$("#options").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-option]");
  if (button) choose(Number(button.dataset.option));
});

resetScores();
renderGallery();
drawAether();
