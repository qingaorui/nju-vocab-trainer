// A级词选词填空语篇：1篇官方样卷（Part IV Section A）+ 6篇原创仿真题
// 每篇15空，词库20词（A-T），每词限用一次。blank 用 {n} 标记。
window.PASSAGES = [
{
  id: 'sample',
  title: 'A New Way to Fight Diabetes',
  zh: '对抗糖尿病的新方法',
  tag: '官方样卷',
  paras: [
    'In general, people around the world are eating better and living longer, but they are also moving less. This is {1} to the rise of diabetes (糖尿病), a condition that {2} 422 million people and is fast becoming a major problem, especially in poor countries. Two {3} are critical for the successful treatment of diabetes patients. First is a correct diagnosis of the type of the disease, and second is the administration of the {4} drugs.',
    'A misdiagnosis and, {5}, the wrong treatment can cause many problems. "If you {6} someone who actually has type 2 diabetes as type 1, they\'ll be left on insulin (胰岛素) for the rest of their life when they don\'t need it," said Dr. Richard Oram of the U.K. National Institute for Health Research. "Even worse, if someone with type 1 diabetes is mislabeled as having type 2 diabetes, then they may not be treated with the insulin they need, and they may suffer life-threatening complications."',
    'A new, less expensive test, developed at the University of Exeter Medical School, measures 30 genetic {7} in the patient\'s DNA and calculates the risk for type 1 or type 2. {8} diagnoses can be completed with a commonly used test for antibodies. Scientists are now trying to develop an even simpler DNA-based test that could be done with a smartphone app. In the meantime, {9} in South Korea are developing a nanotechnology-based (基于纳米技术的) adhesive strip that takes away pain and {10} of daily injections for diabetes patients. "The device is a patch type that {11} [diabetics] to monitor blood sugar levels {12} sweat without taking blood samples and injections, as well as to control glucose (葡萄糖) levels by injecting medication," said Kim Dae-hyeong, a professor in the School of Chemical and Biological Engineering at Seoul National University.',
    'The patch is studded with micro needles that painlessly enter subcutaneous (皮下的) tissue. When the connected chip senses that the level of glucose has risen above {13}, a small heating element dissolves medication and {14} it into the bloodstream. Tests done on lab mice were promising, so scientists hope they will soon start testing the patch on humans. In this {15}, experiments are still expensive, but scientists say the price will drop once the patch is ready for mass production.'
  ],
  bank: [
    {l:'A',w:'appropriate',b:'appropriate'},{l:'B',w:'variation',b:'vary'},{l:'C',w:'phase',b:'phase'},{l:'D',w:'researchers',b:'research'},{l:'E',w:'period',b:'period'},
    {l:'F',w:'releases',b:'release'},{l:'G',w:'normal',b:'normal'},{l:'H',w:'enables',b:'enable'},{l:'I',w:'reinforces',b:'reinforce'},{l:'J',w:'contributing',b:'contribute'},
    {l:'K',w:'stress',b:'stress'},{l:'L',w:'factors',b:'factor'},{l:'M',w:'finally',b:'final'},{l:'N',w:'affects',b:'affect'},{l:'O',w:'elements',b:'element'},
    {l:'P',w:'label',b:'label'},{l:'Q',w:'via',b:'via'},{l:'R',w:'consequently',b:'consequent'},{l:'S',w:'individual',b:'individual'},{l:'T',w:'variants',b:'vary'}
  ],
  ans: {1:'J',2:'N',3:'L',4:'A',5:'R',6:'P',7:'T',8:'S',9:'D',10:'K',11:'H',12:'Q',13:'G',14:'F',15:'C'},
  exp: {
    1:'contributing 促成。contribute to 为固定搭配，"这是导致糖尿病上升的原因之一"。',
    2:'affects 影响。定语从句主语 a condition 为单数，"影响4.22亿人"。',
    3:'factors 因素。two 后接复数名词，"两个因素对成功治疗至关重要"。',
    4:'appropriate 恰当的。修饰 drugs，"施用对症的药物"。',
    5:'consequently 因此。插入语，表因果：误诊→错误治疗。',
    6:'label 把…归类为。label sb as… "把2型糖尿病患者误标为1型"。',
    7:'variants 变异。genetic variants 基因变异，30个，用复数。',
    8:'Individual 个体的。修饰 diagnoses，与上文基因检测对应，"个体化诊断"。',
    9:'researchers 研究人员。韩国"正在研发"的主语应为人。',
    10:'stress 压力。与 pain 并列，"免除每日注射的痛苦与压力"。',
    11:'enables 使能够。enable sb to do sth，贴片"使患者能够监测血糖"。',
    12:'via 通过。介词，"通过汗液监测血糖"。',
    13:'normal 正常（水平）。above normal 高于正常值。',
    14:'releases 释放。与 dissolves 并列，"溶解药物并将其释放入血液"。',
    15:'phase 阶段。in this phase "在这一阶段"，实验仍然昂贵。'
  }
},
{
  id: 'sleep',
  title: 'Sleep and the Freshman Year',
  zh: '睡眠与大一生活',
  tag: '原创仿真',
  paras: [
    'Few habits shape a student\'s first year as quietly — and as powerfully — as sleep. Most freshmen arrive on campus convinced that burning the midnight oil is the price of good grades. Yet a growing body of research {1} that this belief is mistaken. When sleep is cut short night after night, the effects do not simply disappear; they {2} into a debt that the body eventually demands back.',
    'The {3} of this debt on learning is easy to observe. Students who sleep fewer than six hours show a marked {4} in attention and memory, and their grades tend to follow. One {5} is biological: during deep sleep, the brain consolidates what it has learned, transferring fragile new memories into more {6} storage. Without enough rest, this process is interrupted, and the {7} is predictable — effort in, little out.',
    'The good news is that the damage is not permanent. After a week of {8} rest — most adults need seven to nine hours a night — attention and mood begin to {9}. It is therefore {10} that sleep is not the enemy of achievement but its {11} foundation.',
    'Building a routine that you can {12} matters more than any single perfect night. Keep a regular sleep {13}, keep screens out of the bedroom, and treat rest as part of your training rather than a reward. Small improvements, repeated daily, {14} memory, mood and immunity alike. The lesson for every freshman is {15}: protecting your sleep is protecting your future.'
  ],
  bank: [
    {l:'A',w:'accumulate',b:'accumulate'},{l:'B',w:'adequate',b:'adequate'},{l:'C',w:'constant',b:'constant'},{l:'D',w:'cycle',b:'cycle'},{l:'E',w:'decline',b:'decline'},
    {l:'F',w:'evident',b:'evident'},{l:'G',w:'enhance',b:'enhance'},{l:'H',w:'factor',b:'factor'},{l:'I',w:'fundamental',b:'fundamental'},{l:'J',w:'impact',b:'impact'},
    {l:'K',w:'indicates',b:'indicate'},{l:'L',w:'initial',b:'initial'},{l:'M',w:'maintain',b:'maintain'},{l:'N',w:'normal',b:'normal'},{l:'O',w:'option',b:'option'},
    {l:'P',w:'outcome',b:'outcome'},{l:'Q',w:'recover',b:'recover'},{l:'R',w:'stable',b:'stable'},{l:'S',w:'straightforward',b:'straightforward'},{l:'T',w:'trend',b:'trend'}
  ],
  ans: {1:'K',2:'A',3:'J',4:'E',5:'H',6:'R',7:'P',8:'B',9:'Q',10:'F',11:'I',12:'M',13:'D',14:'G',15:'S'},
  exp: {
    1:'indicates 表明。research 作主语（单数），后接 that 从句引出研究结论。',
    2:'accumulate 累积。"效应累积成睡眠债"，accumulate into 逐渐积成。',
    3:'impact 影响。the impact of A on B 为固定搭配。',
    4:'decline 下降。a marked decline in attention "注意力的明显下降"。',
    5:'factor 因素。one factor is biological "一个因素是生理性的"。',
    6:'stable 稳定的。与 fragile（脆弱的）相对，"更稳定的存储"。',
    7:'outcome 结果。"结果是可以预见的——付出多、收获少"。',
    8:'adequate 充足的。adequate rest 充足休息，破折号后给出时长佐证。',
    9:'recover 恢复。begin to recover "注意力和情绪开始恢复"。',
    10:'evident 明显的。it is evident that… "显而易见"。',
    11:'fundamental 根本的。"睡眠不是成就的敌人，而是其根本基础"。',
    12:'maintain 维持。a routine that you can maintain "能坚持下来的作息"。',
    13:'cycle 周期。sleep cycle 睡眠周期，与 regular 搭配。',
    14:'enhance 增强。"增强记忆、情绪与免疫力"。',
    15:'straightforward 简单明了的。冒号后直接点明道理，"道理很简单"。'
  }
},
{
  id: 'attention',
  title: 'The Attention Economy',
  zh: '注意力经济',
  tag: '原创仿真',
  paras: [
    'Every time you unlock your {1}, a quiet auction begins. Within milliseconds, dozens of companies bid for the chance to appear on your screen. In the digital economy, human attention is the scarcest resource, and the platforms that {2} it can earn {3} sums from advertisers.',
    'The business model is simple. Services that are free to {4} — social feeds, short videos, search engines — make their money by selling advertising {5}. The longer you scroll, the more they {6}. This creates a powerful {7} to design products that are hard to put down: endless feeds, autoplay, and notifications engineered to pull you back.',
    'Critics argue that these systems {8} our weaknesses rather than serve our goals. We open an app to reply to one message and {9} an hour of videos instead. The {10} of this design is a gradual {11} of control away from our own intentions and toward the platform\'s {12}.',
    'None of this means technology is the enemy. The same {13} that can trap us can also connect us, teach us and inform us. What matters is whether the tools serve your goals or {14} them. Turning off non-essential notifications and deciding in advance what to read are small acts of independence — a personal {15} for protecting your attention.'
  ],
  bank: [
    {l:'A',w:'access',b:'access'},{l:'B',w:'consume',b:'consume'},{l:'C',w:'device',b:'device'},{l:'D',w:'display',b:'display'},{l:'E',w:'dominate',b:'dominate'},
    {l:'F',w:'element',b:'element'},{l:'G',w:'enormous',b:'enormous'},{l:'H',w:'exploit',b:'exploit'},{l:'I',w:'focus',b:'focus'},{l:'J',w:'generate',b:'generate'},
    {l:'K',w:'incentive',b:'incentive'},{l:'L',w:'link',b:'link'},{l:'M',w:'media',b:'medium'},{l:'N',w:'negate',b:'negate'},{l:'O',w:'outcome',b:'outcome'},
    {l:'P',w:'revenue',b:'revenue'},{l:'Q',w:'shift',b:'shift'},{l:'R',w:'strategy',b:'strategy'},{l:'S',w:'target',b:'target'},{l:'T',w:'virtual',b:'virtual'}
  ],
  ans: {1:'C',2:'E',3:'G',4:'A',5:'P',6:'J',7:'K',8:'H',9:'B',10:'O',11:'Q',12:'S',13:'M',14:'N',15:'R'},
  exp: {
    1:'device 设备。unlock your device "解锁你的设备"，指手机。',
    2:'dominate 主导。"主导注意力的平台"，that 从句修饰 platforms。',
    3:'enormous 巨大的。enormous sums 巨额收入。',
    4:'access 访问/使用。free to access "免费使用"，与后文靠广告赚钱对应。',
    5:'revenue 收入。advertising revenue 广告收入。',
    6:'generate 产生。"你刷得越久，它们赚得越多"，generate 与前文 make money 呼应。',
    7:'incentive 动机/激励。a powerful incentive to do sth "强烈的做某事的动机"。',
    8:'exploit 利用。exploit our weaknesses "利用我们的弱点"，含贬义，与 critics 立场一致。',
    9:'consume 消费/消耗。consume an hour of videos "刷掉一小时视频"。',
    10:'outcome 结果。the outcome of this design "这种设计的结果"。',
    11:'shift 转移。a shift of control away from… "控制权的逐渐转移"。',
    12:'target 目标。"控制权从我们自己的意图转向平台的目标"，与 intentions 相对。',
    13:'media 媒体。the same media "同样的媒体"，medium 的复数。',
    14:'negate 使无效/否定。与 serve 相对，"工具是服务你的目标还是使其落空"。',
    15:'strategy 策略。a personal strategy "保护注意力的个人策略"。'
  }
},
{
  id: 'cities',
  title: 'Why Cities Keep Growing',
  zh: '城市为何不断扩张',
  tag: '原创仿真',
  paras: [
    'For the first time in history, more than half of humanity lives in cities, and the {1} shows no sign of reversing. By 2050, the {2} of people living in urban areas is expected to reach two thirds. Every week, millions {3} from villages to towns in search of work, schools and hospitals.',
    'The logic is powerful. Cities {4} jobs, capital and ideas in one place, and that density makes them engines of the national {5}. A single square kilometre of a well-run city can {6} more economic value than a whole province of farmland. Firms {7} where other firms already are, because proximity cuts costs and speeds up the exchange of knowledge.',
    'Yet growth brings problems as fast as it brings wealth. Roads, water pipes and power grids — the {8} of urban life — rarely keep pace with the people arriving. Housing costs climb, informal settlements {9} on the edges and then {10} outward, and local governments must {11} billions in services they cannot yet afford. The {12} is not growth itself but managing it.',
    'The cities that succeed are those that plan ahead: they {13} rail and bus lines before districts fill up, they {14} a {15} of parks and wetlands even as land values rise, and they treat housing as a system rather than a market. Urbanisation is inevitable; whether it produces prosperity or misery is a choice.'
  ],
  bank: [
    {l:'A',w:'challenge',b:'challenge'},{l:'B',w:'concentrate',b:'concentrate'},{l:'C',w:'construct',b:'construct'},{l:'D',w:'create',b:'create'},{l:'E',w:'domestic',b:'domestic'},
    {l:'F',w:'economy',b:'economy'},{l:'G',w:'emerge',b:'emerge'},{l:'H',w:'expand',b:'expand'},{l:'I',w:'infrastructure',b:'infrastructure'},{l:'J',w:'invest',b:'invest'},
    {l:'K',w:'locate',b:'locate'},{l:'L',w:'manual',b:'manual'},{l:'M',w:'migrate',b:'migrate'},{l:'N',w:'network',b:'network'},{l:'O',w:'proportion',b:'proportion'},
    {l:'P',w:'retain',b:'retain'},{l:'Q',w:'route',b:'route'},{l:'R',w:'sector',b:'sector'},{l:'S',w:'trend',b:'trend'},{l:'T',w:'volume',b:'volume'}
  ],
  ans: {1:'S',2:'O',3:'M',4:'B',5:'F',6:'D',7:'K',8:'I',9:'G',10:'H',11:'J',12:'A',13:'C',14:'P',15:'N'},
  exp: {
    1:'trend 趋势。"这一趋势没有逆转的迹象"，指城市化。',
    2:'proportion 比例。the proportion of people "城市人口比例"，后接 two thirds。',
    3:'migrate 迁移。migrate from villages to towns "从乡村迁往城镇"。',
    4:'concentrate 集中。"城市把就业、资本和想法集中在一处"。',
    5:'economy 经济。the national economy 国民经济。',
    6:'create 创造。create economic value "创造经济价值"。',
    7:'locate 选址/位于。firms locate where… "企业选址在其他企业已在之处"。',
    8:'infrastructure 基础设施。道路、水管、电网即基础设施，破折号给出定义。',
    9:'emerge 出现。"非正规聚落在边缘出现"。',
    10:'expand 扩张。与 emerge 先后承接，"随后向外扩张"。',
    11:'invest 投资。invest billions in services "向公共服务投入数十亿"。',
    12:'challenge 挑战。"挑战不在于增长本身，而在于管理增长"。',
    13:'construct 建造。construct rail and bus lines "修建轨道与公交线路"。',
    14:'retain 保留。"即使地价上涨也保留公园与湿地"。',
    15:'network 网络。a network of parks and wetlands "公园与湿地网络"。'
  }
},
{
  id: 'habits',
  title: 'The Science of Habits',
  zh: '习惯的科学',
  tag: '原创仿真',
  paras: [
    'Much of what we do each day is not really decided at all. Psychologists estimate that nearly half of our daily actions are habits — behaviours that a {1} in the environment sets in motion without any deliberate choice. The brain builds these loops because they save effort: once a behaviour becomes automatic, the mind is free to think about other things.',
    'Every habit has three parts: a cue, a routine and a reward. The cue is the {2} that tells the brain which pattern to use — a time of day, a place, a feeling. The routine is the behaviour itself. The reward is what helps the brain {3} the loop and remember it for next time. Neuroscientists have traced this {4} to a small region deep in the brain, showing that habits are not a weakness of character but an {5} feature of how minds work.',
    'This is why willpower alone rarely works. If you want to {6} a bad habit, fighting the urge head-on usually fails, because the cue is still there. A more effective {7} is to keep the cue and the reward but {8} the routine: when stress makes you reach for your phone, reach for a walk instead. The {9} stays the same; only the middle step changes.',
    'New habits form the same way. To {10} a routine that sticks, attach it to something you already do, make the first step small, and give yourself an immediate reward. Over weeks, the decision disappears: the cue alone is enough to {11} the action. The {12} is not motivation but design: arrange your {13} so that the right action is the easy one, and let repetition {14} the loop. That is the {15} of habit: not one grand decision, but a thousand small ones, made in advance.'
  ],
  bank: [
    {l:'A',w:'context',b:'context'},{l:'B',w:'definite',b:'definite'},{l:'C',w:'eliminate',b:'eliminate'},{l:'D',w:'environment',b:'environment'},{l:'E',w:'eventual',b:'eventual'},
    {l:'F',w:'induce',b:'induce'},{l:'G',w:'inherent',b:'inherent'},{l:'H',w:'initiate',b:'initiate'},{l:'I',w:'logic',b:'logic'},{l:'J',w:'mechanism',b:'mechanism'},
    {l:'K',w:'method',b:'method'},{l:'L',w:'motive',b:'motive'},{l:'M',w:'process',b:'process'},{l:'N',w:'random',b:'random'},{l:'O',w:'reinforce',b:'reinforce'},
    {l:'P',w:'rigid',b:'rigid'},{l:'Q',w:'somewhat',b:'somewhat'},{l:'R',w:'substitute',b:'substitute'},{l:'S',w:'sustain',b:'sustain'},{l:'T',w:'trigger',b:'trigger'}
  ],
  ans: {1:'T',2:'A',3:'O',4:'M',5:'G',6:'C',7:'K',8:'R',9:'L',10:'H',11:'F',12:'J',13:'D',14:'S',15:'I'},
  exp: {
    1:'trigger 触发因素。"环境中的触发因素启动行为"，与 sets in motion 搭配。',
    2:'context 情境/背景。时间、地点、情绪即情境，破折号给出解释。',
    3:'reinforce 强化。"奖赏帮助大脑强化这一回路"。',
    4:'process 过程。"科学家将这一过程追溯到大脑深处的小区域"。',
    5:'inherent 固有的。"习惯是心智运作的固有特征"，与 weakness of character 相对。',
    6:'eliminate 消除。eliminate a bad habit "戒除坏习惯"。',
    7:'method 方法。a more effective method "更有效的方法"。',
    8:'substitute 替换。"保留提示和奖赏，但替换惯常行为"，冒号后举例说明。',
    9:'motive 动机。"动机不变，只是中间步骤改变"——减压的需求仍在。',
    10:'initiate 启动/开始。initiate a routine "开始一个惯例"。',
    11:'induce 引发。"提示本身就足以引发行动"。',
    12:'mechanism 机制。"机制不在于动力，而在于设计"。',
    13:'environment 环境。arrange your environment "安排你的环境"。',
    14:'sustain 维持。"让重复维持这一回路"。',
    15:'logic 逻辑。the logic of habit "习惯的逻辑"，冒号后总结。'
  }
},
{
  id: 'water',
  title: 'The Global Water Challenge',
  zh: '全球水资源挑战',
  tag: '原创仿真',
  paras: [
    'Earth is often called the blue planet, yet the water we can actually drink is astonishingly rare. Of all the water on the planet, less than one percent is fresh and easily {1}. The rest is salt, ice, or locked deep underground — and as populations grow, demand for this limited {2} keeps rising.',
    'Agriculture is by far the largest user: growing food and raising livestock {3} roughly seventy percent of global withdrawals. Producing a single kilogram of beef can {4} fifteen thousand litres of water. In many regions, farmers {5} groundwater faster than rain can replace it, and the amount stored underground continues to {6}. Cities, too, lose enormous {7} of treated water through leaking pipes before it ever reaches a tap.',
    'The solutions exist, but they {8} money and coordination. Governments can {9} the price of water so that waste becomes expensive, {10} the use of efficient irrigation, and {11} that every new building recycles its grey water. Farmers can switch to less thirsty crops; cities can repair their pipes and harvest rain. None of this is technically difficult. What is missing is the {12} to act before the crisis arrives.',
    'Water differs from oil or coal in one {13} way: there is no substitute for it. A country can import food — which is, in effect, importing the water used to grow it — but it cannot import a river. The {14} of water across borders has already begun to shape diplomacy, and treating it as a shared trust rather than a private commodity may be the most {15} decision of this century.'
  ],
  bank: [
    {l:'A',w:'consume',b:'consume'},{l:'B',w:'crucial',b:'crucial'},{l:'C',w:'diminish',b:'diminish'},{l:'D',w:'ensure',b:'ensure'},{l:'E',w:'extract',b:'extract'},
    {l:'F',w:'finite',b:'finite'},{l:'G',w:'fluctuate',b:'fluctuate'},{l:'H',w:'involve',b:'involve'},{l:'I',w:'minimal',b:'minimal'},{l:'J',w:'obtained',b:'obtain'},
    {l:'K',w:'overall',b:'overall'},{l:'L',w:'policy',b:'policy'},{l:'M',w:'previous',b:'previous'},{l:'N',w:'promote',b:'promote'},{l:'O',w:'regulate',b:'regulate'},
    {l:'P',w:'require',b:'require'},{l:'Q',w:'resource',b:'resource'},{l:'R',w:'significant',b:'significant'},{l:'S',w:'transfer',b:'transfer'},{l:'T',w:'volume',b:'volume'}
  ],
  ans: {1:'J',2:'Q',3:'P',4:'A',5:'E',6:'C',7:'T',8:'H',9:'O',10:'N',11:'D',12:'L',13:'B',14:'S',15:'R'},
  exp: {
    1:'obtained 获得。"淡水且易于获取的不到百分之一"，obtain 的过去分词作表语。',
    2:'resource 资源。this limited resource 指淡水。',
    3:'require 需要。"种植与养殖需要全球取水量的约七成"。',
    4:'consume 消耗。"生产一公斤牛肉可消耗一万五千升水"。',
    5:'extract 抽取。extract groundwater "抽取地下水"。',
    6:'diminish 减少。"地下储水量持续减少"，与抽取快于补充对应。',
    7:'volume 量。enormous volume of treated water "大量的水"。',
    8:'involve 涉及/需要。"方案涉及资金与协调"。',
    9:'regulate 调控。regulate the price "调控水价"。',
    10:'promote 推广。promote the use of efficient irrigation "推广高效灌溉"。',
    11:'ensure 确保。ensure that… "确保每栋新建筑回收中水"。',
    12:'policy 政策。"缺的是在危机到来前行动的政策"。',
    13:'crucial 关键的。in one crucial way "在一个关键方面"，冒号后解释：无可替代。',
    14:'transfer 转移/调拨。the transfer of water across borders "跨境调水"。',
    15:'significant 重大的。the most significant decision "最重大的决定"。'
  }
},
{
  id: 'thinking',
  title: 'What a University Is For',
  zh: '大学何以为大学',
  tag: '原创仿真',
  paras: [
    'It is tempting to think of a university as a place where facts are handed out and stored. But the real purpose of higher education is not to fill your memory; it is to change the way you {1} a question. A graduate should be able to walk into an unfamiliar problem and know where to begin.',
    'That skill has several parts. The first is learning to {2} what you read rather than simply accept it: Who claims this? On what evidence? The second is learning to {3} between what is shown and what is merely {4} — a distinction that sounds obvious until you meet a confident speaker with a beautiful slide deck. The third is learning to {5} your own conclusions, to ask what would have to be true for them to hold, and to change your mind when the facts refuse to cooperate.',
    'In practice, this means treating every claim as a {6} to be tested, not a truth to be admired. You gather evidence, you {7} what follows from it, and you {8} whether the argument is {9} — whether the conclusion really follows from the premises. A scientific paper does this openly: it states its methods so that others can {10} the results and, if necessary, {11} them.',
    'None of this is cold or negative. The ability to {12} an argument from the inside is also the ability to understand why reasonable people disagree. When you can {13} a position you do not share, and {14} it fairly against your own, you have gained something rarer than information: a {15} that can hold more than one point of view at once. That, not the diploma, is what a university is for.'
  ],
  bank: [
    {l:'A',w:'appreciate',b:'appreciate'},{l:'B',w:'approach',b:'approach'},{l:'C',w:'assess',b:'assess'},{l:'D',w:'confirm',b:'confirm'},{l:'E',w:'contrast',b:'contrast'},
    {l:'F',w:'discriminate',b:'discriminate'},{l:'G',w:'empirical',b:'empirical'},{l:'H',w:'evaluate',b:'evaluate'},{l:'I',w:'hypothesis',b:'hypothesis'},{l:'J',w:'infer',b:'infer'},
    {l:'K',w:'interpret',b:'interpret'},{l:'L',w:'notion',b:'notion'},{l:'M',w:'objective',b:'objective'},{l:'N',w:'perspective',b:'perspective'},{l:'O',w:'presume',b:'presume'},
    {l:'P',w:'reject',b:'reject'},{l:'Q',w:'thesis',b:'thesis'},{l:'R',w:'valid',b:'valid'},{l:'S',w:'assumed',b:'assume'},{l:'T',w:'justify',b:'justify'}
  ],
  ans: {1:'B',2:'C',3:'F',4:'S',5:'T',6:'I',7:'J',8:'H',9:'R',10:'D',11:'P',12:'K',13:'A',14:'E',15:'N'},
  exp: {
    1:'approach 着手处理。approach a question "处理一个问题"，与 know where to begin 呼应。',
    2:'assess 评估。"评估所读内容而非照单全收"，冒号后两个问句即评估方式。',
    3:'discriminate 区分。discriminate between A and B "区分已证明的与 merely assumed"。',
    4:'assumed 假定的。与 shown（已证明）相对，"仅仅是假定的"。',
    5:'justify 证明…正当。justify your own conclusions "为自己的结论辩护"。',
    6:'hypothesis 假设。"把每个主张当作待检验的假设"，与 to be tested 搭配。',
    7:'infer 推断。infer what follows "推断由此得出的结论"。',
    8:'evaluate 评价。"评价论证是否 valid"。',
    9:'valid 有效的/站得住脚的。破折号后解释：结论是否真由前提推出。',
    10:'confirm 证实。"他人可以证实结果"，与 states its methods 对应。',
    11:'reject 否定/拒斥。与 confirm 相对，"必要时予以否定"。',
    12:'interpret 解读。interpret an argument from the inside "从内部解读论证"。',
    13:'appreciate 理解/领会。"领会你不认同的立场"。',
    14:'contrast 对照。contrast it against your own "与自己的立场公正对照"。',
    15:'perspective 视角。"一种能同时容纳多种观点的视角"。'
  }
}
];