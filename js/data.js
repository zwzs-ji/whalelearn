/* =========================================================
 * 鲸学英语 WhaleLearn · 学习内容数据
 * ---------------------------------------------------------
 * CET4_WORDS / CET6_WORDS：核心词库（词、音标、释义、例句、译文）
 * EXTRA_GLOSSARY：阅读中可点击查词的拓展词汇
 * READINGS：精读文章 + 题目
 * WRITING：写作模板、句型、题目
 * QUOTES：每日一句
 * ========================================================= */

const CET4_WORDS = [
  { w: "abandon", p: "/əˈbændən/", m: "v. 放弃；抛弃", e: "He abandoned his plan after careful thought.", t: "经过深思熟虑，他放弃了计划。" },
  { w: "ability", p: "/əˈbɪləti/", m: "n. 能力；才能", e: "Reading widely improves your ability to think.", t: "广泛阅读能提升你的思考能力。" },
  { w: "absorb", p: "/əbˈzɔːb/", m: "v. 吸收；吸引", e: "Plants absorb sunlight to make food.", t: "植物吸收阳光制造养分。" },
  { w: "abstract", p: "/ˈæbstrækt/", m: "adj. 抽象的 n. 摘要", e: "Abstract ideas can be hard to grasp.", t: "抽象的概念可能难以理解。" },
  { w: "abundant", p: "/əˈbʌndənt/", m: "adj. 丰富的；充裕的", e: "The region has abundant natural resources.", t: "该地区自然资源丰富。" },
  { w: "accelerate", p: "/əkˈseləreɪt/", m: "v. 加速；促进", e: "The new policy will accelerate economic growth.", t: "新政策将加速经济增长。" },
  { w: "access", p: "/ˈækses/", m: "n. 进入；使用权 v. 访问", e: "Students have free access to the library's database.", t: "学生可免费使用图书馆的数据库。" },
  { w: "accommodate", p: "/əˈkɒmədeɪt/", m: "v. 容纳；使适应", e: "The hall can accommodate 500 people.", t: "大厅可容纳 500 人。" },
  { w: "accompany", p: "/əˈkʌmpəni/", m: "v. 陪伴；伴奏", e: "I accompanied my friend to the interview.", t: "我陪朋友去面试。" },
  { w: "accomplish", p: "/əˈkʌmplɪʃ/", m: "v. 完成；实现", e: "She accomplished the task ahead of schedule.", t: "她提前完成了任务。" },
  { w: "accumulate", p: "/əˈkjuːmjəleɪt/", m: "v. 积累；积聚", e: "Knowledge accumulates through daily reading.", t: "知识通过每日阅读积累。" },
  { w: "accurate", p: "/ˈækjərət/", m: "adj. 准确的；精确的", e: "The report gives an accurate picture of the situation.", t: "这份报告准确反映了情况。" },
  { w: "achieve", p: "/əˈtʃiːv/", m: "v. 达到；完成", e: "You can achieve your goals with steady effort.", t: "持续努力，你就能实现目标。" },
  { w: "acquire", p: "/əˈkwaɪə(r)/", m: "v. 获得；习得", e: "Children acquire language naturally.", t: "儿童习得语言是自然而然的。" },
  { w: "adapt", p: "/əˈdæpt/", m: "v. 适应；改编", e: "Freshmen need time to adapt to college life.", t: "新生需要时间适应大学生活。" },
  { w: "adequate", p: "/ˈædɪkwət/", m: "adj. 足够的；适当的", e: "Make sure you get adequate sleep before the exam.", t: "考前要保证充足的睡眠。" },
  { w: "adjust", p: "/əˈdʒʌst/", m: "v. 调整；适应", e: "You can adjust the seat to suit your height.", t: "你可以调整座椅以适合你的身高。" },
  { w: "admire", p: "/ədˈmaɪə(r)/", m: "v. 钦佩；欣赏", e: "I admire her courage to speak in public.", t: "我钦佩她公开发言的勇气。" },
  { w: "adopt", p: "/əˈdɒpt/", m: "v. 采用；领养", e: "The school adopted a new teaching method.", t: "学校采用了新的教学方法。" },
  { w: "advocate", p: "/ˈædvəkeɪt/", m: "v. 提倡；拥护 n. 倡导者", e: "Many experts advocate regular exercise.", t: "许多专家提倡规律运动。" },
  { w: "affect", p: "/əˈfekt/", m: "v. 影响；感动", e: "Lack of sleep can affect your memory.", t: "睡眠不足会影响记忆力。" },
  { w: "afford", p: "/əˈfɔːd/", m: "v. 买得起；承担得起", e: "I can't afford to waste this opportunity.", t: "这个机会我浪费不起。" },
  { w: "alternative", p: "/ɔːlˈtɜːnətɪv/", m: "n. 替代方案 adj. 供选择的", e: "Cycling is a healthy alternative to driving.", t: "骑行是开车之外的健康选择。" },
  { w: "ambition", p: "/æmˈbɪʃn/", m: "n. 抱负；雄心", e: "Her ambition is to become a translator.", t: "她的抱负是成为一名翻译。" },
  { w: "analyze", p: "/ˈænəlaɪz/", m: "v. 分析", e: "Let's analyze the problem before making a decision.", t: "做决定前先分析问题。" },
  { w: "announce", p: "/əˈnaʊns/", m: "v. 宣布；通告", e: "The school announced the exam schedule yesterday.", t: "学校昨天公布了考试安排。" },
  { w: "annual", p: "/ˈænjuəl/", m: "adj. 每年的 n. 年刊", e: "The annual sports meeting will be held next week.", t: "年度运动会将于下周举行。" },
  { w: "anticipate", p: "/ænˈtɪsɪpeɪt/", m: "v. 预料；期望", e: "We anticipate a rise in enrollment this year.", t: "我们预计今年招生人数会上升。" },
  { w: "anxiety", p: "/æŋˈzaɪəti/", m: "n. 焦虑；担忧", e: "Deep breathing can reduce exam anxiety.", t: "深呼吸可以缓解考试焦虑。" },
  { w: "apparent", p: "/əˈpærənt/", m: "adj. 明显的；表面上的", e: "It was apparent that he had not prepared.", t: "很明显他没有准备。" },
  { w: "appeal", p: "/əˈpiːl/", m: "v./n. 呼吁；吸引力", e: "The idea of studying abroad appeals to many students.", t: "出国留学的想法吸引着许多学生。" },
  { w: "appreciate", p: "/əˈpriːʃieɪt/", m: "v. 欣赏；感激", e: "I really appreciate your help with my essay.", t: "非常感谢你帮我修改作文。" },
  { w: "approach", p: "/əˈprəʊtʃ/", m: "n. 方法；接近 v. 接近", e: "We need a new approach to learning vocabulary.", t: "我们需要新的背单词方法。" },
  { w: "appropriate", p: "/əˈprəʊpriət/", m: "adj. 合适的；恰当的", e: "Choose appropriate examples to support your opinion.", t: "选择合适的例子支持你的观点。" },
  { w: "approve", p: "/əˈpruːv/", m: "v. 批准；赞成", e: "My parents approved of my study plan.", t: "父母赞成我的学习计划。" },
  { w: "arise", p: "/əˈraɪz/", m: "v. 出现；产生", e: "New problems may arise during the project.", t: "项目进行中可能出现新问题。" },
  { w: "arrange", p: "/əˈreɪndʒ/", m: "v. 安排；整理", e: "Could you arrange a meeting for next Monday?", t: "你能安排下周一开会吗？" },
  { w: "artificial", p: "/ˌɑːtɪˈfɪʃl/", m: "adj. 人工的；人造的", e: "Artificial intelligence is changing our lives.", t: "人工智能正在改变我们的生活。" },
  { w: "assess", p: "/əˈses/", m: "v. 评估；评定", e: "Teachers assess students' progress in different ways.", t: "老师用不同方式评估学生的进步。" },
  { w: "assist", p: "/əˈsɪst/", m: "v. 帮助；协助", e: "Volunteers assisted the new students with registration.", t: "志愿者协助新生报到。" },
  { w: "assume", p: "/əˈsjuːm/", m: "v. 假定；承担", e: "Don't assume you know the answer before checking.", t: "未经核实，不要假定自己知道答案。" },
  { w: "attach", p: "/əˈtætʃ/", m: "v. 附上；系上", e: "Please attach your resume to the email.", t: "请将简历附在邮件中。" },
  { w: "attempt", p: "/əˈtempt/", m: "v./n. 尝试；企图", e: "He made an attempt to solve the problem alone.", t: "他尝试独自解决问题。" },
  { w: "attitude", p: "/ˈætɪtjuːd/", m: "n. 态度；看法", e: "A positive attitude helps you overcome difficulties.", t: "积极的态度帮助你克服困难。" },
  { w: "attract", p: "/əˈtrækt/", m: "v. 吸引", e: "The exhibition attracted thousands of visitors.", t: "展览吸引了数千名参观者。" },
  { w: "available", p: "/əˈveɪləbl/", m: "adj. 可获得的；有空的", e: "The book is available in the school library.", t: "这本书在图书馆可以借到。" },
  { w: "avoid", p: "/əˈvɔɪd/", m: "v. 避免；躲开", e: "Try to avoid making the same mistake twice.", t: "尽量避免重复犯同样的错误。" },
  { w: "awareness", p: "/əˈweənəs/", m: "n. 意识；觉悟", e: "Environmental awareness is growing among young people.", t: "年轻人的环保意识正在增强。" },
  { w: "balance", p: "/ˈbæləns/", m: "n. 平衡 v. 使平衡", e: "Try to keep a balance between study and rest.", t: "尽量保持学习和休息的平衡。" },
  { w: "barrier", p: "/ˈbæriə(r)/", m: "n. 障碍；屏障", e: "Language is not necessarily a barrier to friendship.", t: "语言不一定是友谊的障碍。" },
  { w: "benefit", p: "/ˈbenɪfɪt/", m: "n. 好处 v. 受益", e: "Reading English news can benefit your writing.", t: "读英文新闻对写作有好处。" },
  { w: "budget", p: "/ˈbʌdʒɪt/", m: "n. 预算 v. 编预算", e: "College students should learn to budget their money.", t: "大学生应该学会规划开支。" },
  { w: "burden", p: "/ˈbɜːdn/", m: "n. 负担 v. 使负重", e: "Heavy homework can be a burden for some students.", t: "繁重的作业对有些学生是负担。" },
  { w: "campaign", p: "/kæmˈpeɪn/", m: "n. 运动；活动", e: "The school launched a campaign to save water.", t: "学校发起了一场节水活动。" },
  { w: "capable", p: "/ˈkeɪpəbl/", m: "adj. 有能力的", e: "She is capable of finishing the task on time.", t: "她有能力按时完成任务。" },
  { w: "capacity", p: "/kəˈpæsəti/", m: "n. 容量；能力", e: "The new library has a capacity of 2,000 seats.", t: "新图书馆可容纳 2000 人。" },
  { w: "career", p: "/kəˈrɪə(r)/", m: "n. 职业；事业", e: "Internships help you plan your future career.", t: "实习有助于规划未来的职业。" },
  { w: "casual", p: "/ˈkæʒuəl/", m: "adj. 随意的；偶然的", e: "He wore casual clothes to the party.", t: "他穿着休闲装去参加聚会。" },
  { w: "challenge", p: "/ˈtʃælɪndʒ/", m: "n. 挑战 v. 向…挑战", e: "Learning a language is a challenge worth taking.", t: "学习一门语言是值得接受的挑战。" },
  { w: "character", p: "/ˈkærəktə(r)/", m: "n. 性格；角色；汉字", e: "Reading novels helps you understand different characters.", t: "读小说帮助你理解不同人物。" },
  { w: "circumstance", p: "/ˈsɜːkəmstəns/", m: "n. 情况；环境", e: "Under no circumstances should you cheat in exams.", t: "任何情况下都不应在考试中作弊。" },
  { w: "claim", p: "/kleɪm/", m: "v./n. 声称；索赔", e: "The company claims its product is environmentally friendly.", t: "该公司声称其产品环保。" },
  { w: "classify", p: "/ˈklæsɪfaɪ/", m: "v. 分类；归类", e: "Please classify these words by part of speech.", t: "请按词性给这些单词分类。" },
  { w: "climate", p: "/ˈklaɪmət/", m: "n. 气候；氛围", e: "Climate change is a global issue.", t: "气候变化是全球性问题。" },
  { w: "combine", p: "/kəmˈbaɪn/", m: "v. 结合；组合", e: "Combine theory with practice.", t: "理论要结合实践。" },
  { w: "commercial", p: "/kəˈmɜːʃl/", m: "adj. 商业的 n. 广告", e: "The film was a huge commercial success.", t: "这部电影取得了巨大的商业成功。" },
  { w: "commit", p: "/kəˈmɪt/", m: "v. 犯（错）；承诺；投入", e: "She committed herself to helping the poor.", t: "她致力于帮助穷人。" },
  { w: "community", p: "/kəˈmjuːnəti/", m: "n. 社区；群体", e: "The community center offers free classes.", t: "社区中心提供免费课程。" },
  { w: "compete", p: "/kəmˈpiːt/", m: "v. 竞争；比赛", e: "Hundreds of students competed for the scholarship.", t: "数百名学生竞争奖学金。" },
  { w: "complex", p: "/ˈkɒmpleks/", m: "adj. 复杂的 n. 综合体", e: "The issue is more complex than it seems.", t: "这个问题比看上去更复杂。" },
  { w: "concentrate", p: "/ˈkɒnsntreɪt/", m: "v. 集中；专心", e: "Turn off your phone and concentrate on reading.", t: "关掉手机，专心阅读。" },
  { w: "conclude", p: "/kənˈkluːd/", m: "v. 推断；结束", e: "The study concluded that exercise improves mood.", t: "研究得出结论：运动能改善情绪。" },
  { w: "conduct", p: "/kənˈdʌkt/", m: "v. 进行；实施 n. 行为", e: "Researchers conducted a survey among freshmen.", t: "研究人员在新生中做了一项调查。" },
  { w: "confident", p: "/ˈkɒnfɪdənt/", m: "adj. 自信的；有把握的", e: "Practice makes you more confident in speaking.", t: "练习让你说英语更自信。" },
  { w: "confirm", p: "/kənˈfɜːm/", m: "v. 确认；证实", e: "Please confirm your attendance by Friday.", t: "请在周五前确认是否出席。" },
  { w: "conflict", p: "/ˈkɒnflɪkt/", m: "n. 冲突 v. 冲突", e: "Conflicts between roommates can be solved by talking.", t: "室友间的矛盾可以通过沟通解决。" },
  { w: "consequence", p: "/ˈkɒnsɪkwəns/", m: "n. 结果；后果", e: "Every choice has its consequences.", t: "每个选择都有后果。" },
  { w: "consider", p: "/kənˈsɪdə(r)/", m: "v. 考虑；认为", e: "You should consider studying abroad.", t: "你应该考虑出国留学。" },
  { w: "constant", p: "/ˈkɒnstənt/", m: "adj. 不断的；恒定的", e: "Constant practice is the key to fluency.", t: "持续练习是流利的关键。" },
  { w: "consume", p: "/kənˈsjuːm/", m: "v. 消耗；消费", e: "Online games can consume too much of your time.", t: "网络游戏可能占用你太多时间。" },
  { w: "contemporary", p: "/kənˈtemprəri/", m: "adj. 当代的；同时代的", e: "Contemporary art often reflects social change.", t: "当代艺术常常反映社会变化。" },
  { w: "context", p: "/ˈkɒntekst/", m: "n. 上下文；背景", e: "Guess the word's meaning from the context.", t: "根据上下文猜测词义。" },
  { w: "contribute", p: "/kənˈtrɪbjuːt/", m: "v. 贡献；促成", e: "Everyone contributed ideas to the project.", t: "每个人都为这个项目贡献了想法。" },
  { w: "convenient", p: "/kənˈviːniənt/", m: "adj. 方便的", e: "Mobile payment is convenient for students.", t: "移动支付对学生很方便。" },
  { w: "convince", p: "/kənˈvɪns/", m: "v. 说服；使确信", e: "I convinced my friend to join the club.", t: "我说服朋友加入了社团。" },
  { w: "cooperate", p: "/kəʊˈɒpəreɪt/", m: "v. 合作；配合", e: "Group members should cooperate with each other.", t: "小组成员应相互合作。" },
  { w: "courage", p: "/ˈkʌrɪdʒ/", m: "n. 勇气；胆量", e: "It takes courage to admit your mistakes.", t: "承认错误需要勇气。" },
  { w: "crucial", p: "/ˈkruːʃl/", m: "adj. 至关重要的", e: "Time management is crucial for college students.", t: "时间管理对大学生至关重要。" },
  { w: "cultivate", p: "/ˈkʌltɪveɪt/", m: "v. 培养；耕作", e: "Reading every day cultivates a good habit.", t: "每天阅读能培养好习惯。" },
  { w: "curious", p: "/ˈkjʊəriəs/", m: "adj. 好奇的", e: "Curious students are more willing to ask questions.", t: "好奇的学生更愿意提问。" },
  { w: "current", p: "/ˈkʌrənt/", m: "adj. 当前的 n. 水流；电流", e: "The current situation calls for action.", t: "当前形势需要行动。" },
  { w: "damage", p: "/ˈdæmɪdʒ/", m: "n./v. 损害；破坏", e: "Smoking can seriously damage your health.", t: "吸烟会严重损害健康。" },
  { w: "debate", p: "/dɪˈbeɪt/", m: "n./v. 辩论；讨论", e: "The class held a debate on online learning.", t: "班上就网络学习展开了辩论。" },
  { w: "decline", p: "/dɪˈklaɪn/", m: "v./n. 下降；谢绝", e: "The number of readers declined last year.", t: "去年读者人数下降了。" },
  { w: "define", p: "/dɪˈfaɪn/", m: "v. 定义；界定", e: "Success is hard to define for everyone.", t: "成功对每个人来说都难以定义。" },
  { w: "deliver", p: "/dɪˈlɪvə(r)/", m: "v. 递送；发表", e: "He delivered a speech at the opening ceremony.", t: "他在开幕式上发表了演讲。" },
  { w: "demand", p: "/dɪˈmɑːnd/", m: "n./v. 需求；要求", e: "The demand for English speakers is increasing.", t: "对英语人才的需求正在增长。" },
  { w: "demonstrate", p: "/ˈdemənstreɪt/", m: "v. 证明；演示", e: "The experiment demonstrates the importance of sleep.", t: "实验证明了睡眠的重要性。" },
  { w: "deny", p: "/dɪˈnaɪ/", m: "v. 否认；拒绝", e: "He denied taking the book without permission.", t: "他否认未经允许拿走书。" },
  { w: "determine", p: "/dɪˈtɜːmɪn/", m: "v. 决定；查明", e: "Hard work often determines success.", t: "努力常常决定成败。" },
  { w: "device", p: "/dɪˈvaɪs/", m: "n. 装置；设备", e: "Mobile devices are widely used in class.", t: "移动设备在课堂上被广泛使用。" },
  { w: "devote", p: "/dɪˈvəʊt/", m: "v. 奉献；致力于", e: "She devoted her free time to volunteering.", t: "她把空闲时间投入志愿服务。" },
  { w: "distinguish", p: "/dɪˈstɪŋɡwɪʃ/", m: "v. 区分；辨别", e: "It's important to distinguish facts from opinions.", t: "区分事实和观点很重要。" },
  { w: "distribute", p: "/dɪˈstrɪbjuːt/", m: "v. 分发；分布", e: "The teacher distributed the handouts to everyone.", t: "老师把讲义发给每个人。" },
  { w: "diverse", p: "/daɪˈvɜːs/", m: "adj. 多样的；不同的", e: "A diverse campus culture enriches student life.", t: "多元的校园文化丰富学生生活。" },
  { w: "domestic", p: "/dəˈmestɪk/", m: "adj. 国内的；家庭的", e: "Domestic tourism is booming this year.", t: "今年国内旅游火热。" },
  { w: "dominant", p: "/ˈdɒmɪnənt/", m: "adj. 占主导地位的", e: "English is the dominant language of science.", t: "英语是科学领域的主导语言。" },
  { w: "donate", p: "/dəʊˈneɪt/", m: "v. 捐赠", e: "Students donated books to the rural school.", t: "学生们把书捐给了乡村学校。" },
  { w: "efficient", p: "/ɪˈfɪʃnt/", m: "adj. 高效的", e: "Make an efficient study plan for finals.", t: "为期末做一个高效的学习计划。" },
  { w: "eliminate", p: "/ɪˈlɪmɪneɪt/", m: "v. 消除；淘汰", e: "The new system eliminates paperwork.", t: "新系统省去了纸质工作。" }
];

const CET6_WORDS = [
  { w: "abolish", p: "/əˈbɒlɪʃ/", m: "v. 废除；取消", e: "The law was abolished after years of debate.", t: "经过多年辩论，该法律被废除了。" },
  { w: "aesthetic", p: "/iːsˈθetɪk/", m: "adj. 审美的；美学的", e: "The library's architecture has great aesthetic value.", t: "图书馆的建筑具有很高的审美价值。" },
  { w: "alleviate", p: "/əˈliːvieɪt/", m: "v. 减轻；缓解", e: "Exercise can alleviate stress and anxiety.", t: "运动可以缓解压力和焦虑。" },
  { w: "ambiguity", p: "/ˌæmbɪˈɡjuːəti/", m: "n. 模糊；歧义", e: "The ambiguity of the sentence caused confusion.", t: "句子的歧义造成了困惑。" },
  { w: "anonymous", p: "/əˈnɒnɪməs/", m: "adj. 匿名的", e: "An anonymous donor gave the school 100,000 yuan.", t: "一位匿名捐赠者向学校捐了 10 万元。" },
  { w: "arbitrary", p: "/ˈɑːbɪtrəri/", m: "adj. 任意的；武断的", e: "The decision seemed arbitrary and unfair.", t: "这个决定显得武断且不公平。" },
  { w: "articulate", p: "/ɑːˈtɪkjuleɪt/", m: "v. 清楚表达 adj. 口齿清楚的", e: "She articulated her views clearly in the meeting.", t: "她在会上清楚地表达了自己的观点。" },
  { w: "authentic", p: "/ɔːˈθentɪk/", m: "adj. 真实的；正宗的", e: "The restaurant serves authentic Italian food.", t: "这家餐厅提供正宗的意大利菜。" },
  { w: "coherent", p: "/kəʊˈhɪərənt/", m: "adj. 连贯的；一致的", e: "Your essay needs a coherent argument.", t: "你的文章需要连贯的论证。" },
  { w: "collaboration", p: "/kəˌlæbəˈreɪʃn/", m: "n. 合作；协作", e: "The project is a collaboration between two universities.", t: "该项目是两所大学的合作成果。" },
  { w: "compatible", p: "/kəmˈpætəbl/", m: "adj. 兼容的；一致的", e: "The software is compatible with most computers.", t: "该软件与大多数电脑兼容。" },
  { w: "compensate", p: "/ˈkɒmpenseɪt/", m: "v. 补偿；弥补", e: "Hard work cannot always compensate for lack of talent.", t: "努力并不总能弥补天赋的不足。" },
  { w: "consensus", p: "/kənˈsensəs/", m: "n. 共识；一致意见", e: "The committee reached a consensus on the plan.", t: "委员会就该计划达成共识。" },
  { w: "constraint", p: "/kənˈstreɪnt/", m: "n. 限制；约束", e: "Time constraints forced us to simplify the project.", t: "时间限制迫使我们简化项目。" },
  { w: "contradict", p: "/ˌkɒntrəˈdɪkt/", m: "v. 反驳；与…矛盾", e: "The new evidence contradicts his statement.", t: "新证据与他的说法相矛盾。" },
  { w: "controversial", p: "/ˌkɒntrəˈvɜːʃl/", m: "adj. 有争议的", e: "Online education remains a controversial topic.", t: "在线教育仍是一个有争议的话题。" },
  { w: "conventional", p: "/kənˈvenʃənl/", m: "adj. 传统的；常规的", e: "Conventional teaching is being challenged by technology.", t: "传统教学正受到技术的挑战。" },
  { w: "correlation", p: "/ˌkɒrəˈleɪʃn/", m: "n. 相关性", e: "There is a strong correlation between sleep and memory.", t: "睡眠与记忆之间有很强的相关性。" },
  { w: "deteriorate", p: "/dɪˈtɪəriəreɪt/", m: "v. 恶化；变坏", e: "His health deteriorated after staying up late for weeks.", t: "连续熬夜几周后，他的健康恶化了。" },
  { w: "dilemma", p: "/dɪˈlemə/", m: "n. 困境；进退两难", e: "Choosing between a job and graduate school is a dilemma.", t: "在工作和读研之间做选择是个两难。" },
  { w: "diminish", p: "/dɪˈmɪnɪʃ/", m: "v. 减少；削弱", e: "The noise gradually diminished as the train left.", t: "火车离开后噪音逐渐减小。" },
  { w: "discrepancy", p: "/dɪsˈkrepənsi/", m: "n. 差异；不一致", e: "There is a discrepancy between the two reports.", t: "两份报告之间存在差异。" },
  { w: "disrupt", p: "/dɪsˈrʌpt/", m: "v. 打断；扰乱", e: "The storm disrupted the school's power supply.", t: "暴风雨中断了学校的电力供应。" },
  { w: "empirical", p: "/ɪmˈpɪrɪkl/", m: "adj. 实证的；经验主义的", e: "The theory is supported by empirical evidence.", t: "该理论得到了实证证据的支持。" },
  { w: "enhance", p: "/ɪnˈhɑːns/", m: "v. 增强；提高", e: "Discussion can enhance your understanding.", t: "讨论可以加深你的理解。" },
  { w: "entail", p: "/ɪnˈteɪl/", m: "v. 需要；使必要", e: "The job entails working with children.", t: "这份工作需要与孩子打交道。" },
  { w: "equivalent", p: "/ɪˈkwɪvələnt/", m: "adj. 相等的 n. 等价物", e: "One dollar is equivalent to about seven yuan.", t: "一美元约等于七元人民币。" },
  { w: "exaggerate", p: "/ɪɡˈzædʒəreɪt/", m: "v. 夸大；夸张", e: "The media should not exaggerate the risks.", t: "媒体不应夸大风险。" },
  { w: "facilitate", p: "/fəˈsɪlɪteɪt/", m: "v. 促进；使便利", e: "Group work facilitates communication among students.", t: "小组合作促进学生之间的交流。" },
  { w: "feasible", p: "/ˈfiːzəbl/", m: "adj. 可行的", e: "Your plan is creative but not feasible.", t: "你的计划有创意但不可行。" },
  { w: "fluctuate", p: "/ˈflʌktʃueɪt/", m: "v. 波动；起伏", e: "Prices fluctuate according to supply and demand.", t: "价格随供需波动。" },
  { w: "hypothesis", p: "/haɪˈpɒθəsɪs/", m: "n. 假设；假说", e: "The experiment tested a bold hypothesis.", t: "该实验验证了一个大胆的假设。" },
  { w: "implicit", p: "/ɪmˈplɪsɪt/", m: "adj. 含蓄的；隐含的", e: "There was an implicit criticism in his words.", t: "他的话里带有隐含的批评。" },
  { w: "incentive", p: "/ɪnˈsentɪv/", m: "n. 激励；动机", e: "Scholarships provide an incentive to study hard.", t: "奖学金提供努力学习的动力。" },
  { w: "inevitable", p: "/ɪnˈevɪtəbl/", m: "adj. 不可避免的", e: "Some mistakes are inevitable when learning a language.", t: "学语言时有些错误是不可避免的。" },
  { w: "inherent", p: "/ɪnˈhɪərənt/", m: "adj. 固有的；内在的", e: "There are risks inherent in any investment.", t: "任何投资都有内在风险。" },
  { w: "initiate", p: "/ɪˈnɪʃieɪt/", m: "v. 发起；开始", e: "The university initiated a program to help freshmen.", t: "大学发起了一个帮助新生的项目。" },
  { w: "innovative", p: "/ˈɪnəveɪtɪv/", m: "adj. 创新的；革新的", e: "The app offers innovative ways to learn English.", t: "这个应用提供了创新的英语学习方式。" },
  { w: "integrity", p: "/ɪnˈteɡrəti/", m: "n. 诚实；正直；完整", e: "Academic integrity is a core value of the university.", t: "学术诚信是大学的核心价值。" },
  { w: "intensify", p: "/ɪnˈtensɪfaɪ/", m: "v. 加强；加剧", e: "The competition for jobs is intensifying.", t: "就业竞争正在加剧。" },
  { w: "intervene", p: "/ˌɪntəˈviːn/", m: "v. 干预；介入", e: "The teacher intervened to stop the argument.", t: "老师介入制止了争论。" },
  { w: "intrinsic", p: "/ɪnˈtrɪnsɪk/", m: "adj. 内在的；本质的", e: "Intrinsic motivation matters more than rewards.", t: "内在动机比奖励更重要。" },
  { w: "jeopardize", p: "/ˈdʒepədaɪz/", m: "v. 危及；损害", e: "Staying up late may jeopardize your health.", t: "熬夜可能危害健康。" },
  { w: "legitimate", p: "/lɪˈdʒɪtɪmət/", m: "adj. 合法的；合理的", e: "He has a legitimate reason to ask for a leave.", t: "他请假有正当理由。" },
  { w: "manipulate", p: "/məˈnɪpjuleɪt/", m: "v. 操纵；操作", e: "Ads can manipulate consumers' choices.", t: "广告可以操纵消费者的选择。" },
  { w: "mediocre", p: "/ˌmiːdiˈəʊkə(r)/", m: "adj. 平庸的", e: "He was disappointed with his mediocre performance.", t: "他对平庸的表现感到失望。" },
  { w: "mitigate", p: "/ˈmɪtɪɡeɪt/", m: "v. 减轻；缓和", e: "Planting trees can help mitigate climate change.", t: "植树有助于缓解气候变化。" },
  { w: "notion", p: "/ˈnəʊʃn/", m: "n. 概念；观念", e: "I reject the notion that money buys happiness.", t: "我不认同金钱能买到幸福的观念。" },
  { w: "obsolete", p: "/ˈɒbsəliːt/", m: "adj. 过时的；淘汰的", e: "Paper dictionaries are becoming obsolete.", t: "纸质词典正在变得过时。" },
  { w: "paradox", p: "/ˈpærədɒks/", m: "n. 悖论；矛盾", e: "It's a paradox that the more you rest, the more productive you are.", t: "越休息效率越高，这是个悖论。" },
  { w: "perceive", p: "/pəˈsiːv/", m: "v. 察觉；认为", e: "Students perceive the library as a quiet place.", t: "学生认为图书馆是个安静的地方。" },
  { w: "persistent", p: "/pəˈsɪstənt/", m: "adj. 坚持不懈的；持续的", e: "Persistent effort eventually pays off.", t: "坚持不懈的努力终有回报。" },
  { w: "plausible", p: "/ˈplɔːzəbl/", m: "adj. 似乎合理的", e: "Her explanation sounds plausible.", t: "她的解释听起来合情合理。" },
  { w: "preliminary", p: "/prɪˈlɪmɪnəri/", m: "adj. 初步的", e: "The preliminary results are encouraging.", t: "初步结果令人鼓舞。" },
  { w: "prevalent", p: "/ˈprevələnt/", m: "adj. 普遍的；流行的", e: "Smartphone addiction is prevalent among students.", t: "手机成瘾在学生中很普遍。" },
  { w: "profound", p: "/prəˈfaʊnd/", m: "adj. 深刻的；深远的", e: "The internet has had a profound impact on education.", t: "互联网对教育产生了深远影响。" },
  { w: "prominent", p: "/ˈprɒmɪnənt/", m: "adj. 显著的；杰出的", e: "She is a prominent figure in environmental science.", t: "她是环境科学领域的杰出人物。" },
  { w: "reluctance", p: "/rɪˈlʌktəns/", m: "n. 不情愿；勉强", e: "He showed reluctance to answer the question.", t: "他不愿回答这个问题。" },
  { w: "resilient", p: "/rɪˈzɪliənt/", m: "adj. 有韧性的；能恢复的", e: "Resilient people bounce back from failure.", t: "有韧性的人能从失败中恢复。" },
  { w: "scrutinize", p: "/ˈskruːtənaɪz/", m: "v. 仔细检查；细看", e: "Reviewers scrutinized every detail of the paper.", t: "审稿人仔细检查了论文的每个细节。" },
  { w: "simultaneous", p: "/ˌsɪmlˈteɪniəs/", m: "adj. 同时的；同步的", e: "The conference offered simultaneous translation.", t: "会议提供同声传译。" },
  { w: "skeptical", p: "/ˈskeptɪkl/", m: "adj. 怀疑的", e: "Many students are skeptical about online courses.", t: "许多学生对网课持怀疑态度。" },
  { w: "sophisticated", p: "/səˈfɪstɪkeɪtɪd/", m: "adj. 复杂的；老练的", e: "The lab is equipped with sophisticated instruments.", t: "实验室配备了精密仪器。" },
  { w: "spontaneous", p: "/spɒnˈteɪniəs/", m: "adj. 自发的；即兴的", e: "The audience broke into spontaneous applause.", t: "观众自发地鼓起掌来。" },
  { w: "subordinate", p: "/səˈbɔːdɪnət/", m: "adj. 次要的；从属的", e: "He treated his personal interests as subordinate to the team's needs.", t: "他把个人利益置于团队需要之下。" },
  { w: "substantial", p: "/səbˈstænʃl/", m: "adj. 大量的；实质性的", e: "She made substantial progress in speaking English.", t: "她在英语口语上取得了实质性进步。" },
  { w: "subtle", p: "/ˈsʌtl/", m: "adj. 微妙的；不易察觉的", e: "There is a subtle difference between the two words.", t: "这两个词之间有微妙的差别。" },
  { w: "susceptible", p: "/səˈseptəbl/", m: "adj. 易受影响的；易患病的", e: "Young children are susceptible to advertising.", t: "年幼的孩子容易受广告影响。" },
  { w: "tedious", p: "/ˈtiːdiəs/", m: "adj. 乏味的；冗长的", e: "Memorizing words can be tedious without context.", t: "脱离语境背单词可能很枯燥。" },
  { w: "temporary", p: "/ˈtemprəri/", m: "adj. 暂时的；临时的", e: "Don't let a temporary failure stop you.", t: "别让暂时的失败阻止你。" },
  { w: "transcend", p: "/trænˈsend/", m: "v. 超越；胜过", e: "Music can transcend language and culture.", t: "音乐可以超越语言和文化。" },
  { w: "unanimous", p: "/juˈnænɪməs/", m: "adj. 一致同意的", e: "The class reached a unanimous decision.", t: "全班达成了一致决定。" },
  { w: "undermine", p: "/ˌʌndəˈmaɪn/", m: "v. 削弱；破坏", e: "Lack of sleep can undermine your concentration.", t: "睡眠不足会削弱专注力。" },
  { w: "versatile", p: "/ˈvɜːsətaɪl/", m: "adj. 多才多艺的；多用途的", e: "A versatile learner can adapt to new fields.", t: "全能型学习者能适应新领域。" },
  { w: "viable", p: "/ˈvaɪəbl/", m: "adj. 可行的；能生存的", e: "Solar power is a viable alternative to coal.", t: "太阳能是煤炭的可行替代品。" },
  { w: "vulnerable", p: "/ˈvʌlnərəbl/", m: "adj. 脆弱的；易受伤的", e: "Young people are vulnerable to online scams.", t: "年轻人容易受到网络诈骗。" },
  { w: "withstand", p: "/wɪðˈstænd/", m: "v. 承受；经受住", e: "The building can withstand strong earthquakes.", t: "这栋建筑能经受住强震。" },
  { w: "adhere", p: "/ədˈhɪə(r)/", m: "v. 遵守；坚持", e: "All students must adhere to the exam rules.", t: "所有学生都必须遵守考试规则。" },
  { w: "assimilate", p: "/əˈsɪməleɪt/", m: "v. 吸收；同化", e: "It takes time to assimilate new knowledge.", t: "吸收新知识需要时间。" },
  { w: "configuration", p: "/kənˌfɪɡəˈreɪʃn/", m: "n. 配置；布局", e: "Check the network configuration before the exam.", t: "考试前检查网络设置。" },
  { w: "cumulative", p: "/ˈkjuːmjələtɪv/", m: "adj. 累积的", e: "Vocabulary learning is a cumulative process.", t: "词汇学习是一个累积的过程。" },
  { w: "deliberate", p: "/dɪˈlɪbərət/", m: "adj. 故意的；深思熟虑的", e: "Deliberate practice improves performance.", t: "刻意练习能提升表现。" },
  { w: "explicit", p: "/ɪkˈsplɪsɪt/", m: "adj. 明确的；清楚的", e: "The teacher gave explicit instructions for the assignment.", t: "老师对作业给出了明确指示。" },
  { w: "extrinsic", p: "/ekˈstrɪnsɪk/", m: "adj. 外在的；非固有的", e: "Rewards may crowd out intrinsic motivation.", t: "奖励可能挤压内在动机。" }
];

const WORDS = [
  ...CET4_WORDS.map(function (x) { return Object.assign({ level: "CET4" }, x); }),
  ...CET6_WORDS.map(function (x) { return Object.assign({ level: "CET6" }, x); })
];

/* 拓展词汇：阅读中点击查词用，不进入主词库 */
const EXTRA_GLOSSARY = [
  ["habit", "n. 习惯"],
  ["routine", "n. 常规；惯例"],
  ["consistency", "n. 一贯性；连贯"],
  ["perfection", "n. 完美"],
  ["automatic", "adj. 自动的"],
  ["gradually", "adv. 逐渐地"],
  ["semester", "n. 学期"],
  ["sacrifice", "v./n. 牺牲"],
  ["experiment", "n. 实验"],
  ["memory", "n. 记忆；记忆力"],
  ["attention", "n. 注意力"],
  ["concentration", "n. 专注；集中"],
  ["essential", "adj. 必不可少的；本质的"],
  ["responsibility", "n. 责任"],
  ["deadline", "n. 截止日期"],
  ["reliable", "adj. 可靠的"],
  ["resource", "n. 资源"],
  ["graduate", "v. 毕业 n. 大学毕业生"],
  ["graduation", "n. 毕业"],
  ["economy", "n. 经济"],
  ["campus", "n. 校园"],
  ["equipment", "n. 设备；器材"],
  ["advantage", "n. 优势；好处"],
  ["disadvantage", "n. 不利条件"],
  ["cooperation", "n. 合作"],
  ["communication", "n. 交流；沟通"],
  ["trust", "n./v. 信任"],
  ["schedule", "n. 日程安排 v. 安排"],
  ["academic", "adj. 学术的；学业的"],
  ["motivation", "n. 动力；积极性"],
  ["smartphone", "n. 智能手机"],
  ["platform", "n. 平台"],
  ["interaction", "n. 互动；相互作用"],
  ["passion", "n. 热情；激情"],
  ["curiosity", "n. 好奇心"],
  ["discipline", "n. 纪律；自律"],
  ["independent", "adj. 独立的"],
  ["opportunity", "n. 机会"],
  ["participate", "v. 参与"],
  ["review", "v./n. 复习；回顾"],
  ["effective", "adj. 有效的"],
  ["grade", "n. 成绩；年级"],
  ["exam", "n. 考试"],
  ["assignment", "n. 作业；任务"],
  ["lecture", "n. 讲座；课"],
  ["professor", "n. 教授"],
  ["knowledge", "n. 知识"],
  ["remind", "v. 提醒"],
  ["freedom", "n. 自由"],
  ["borrow", "v. 借入"],
  ["lend", "v. 借出"],
  ["waste", "v./n. 浪费"],
  ["produce", "v. 生产"],
  ["item", "n. 物品；项目"],
  ["app", "n. 应用程序"],
  ["connect", "v. 连接"],
  ["owner", "n. 物主；所有者"],
  ["share", "v. 分享；共用"],
  ["short-term", "adj. 短期的"],
  ["long-term", "adj. 长期的"],
  ["active", "adj. 积极的；活跃的"],
  ["process", "n. 过程 v. 处理"],
  ["rely", "v. 依赖"],
  ["regularly", "adv. 定期地；有规律地"],
  ["valuable", "adj. 有价值的"],
  ["information", "n. 信息"],
  ["score", "n. 分数 v. 得分"],
  ["method", "n. 方法"],
  ["improve", "v. 改善；提高"],
  ["behavior", "n. 行为"],
  ["daily", "adj. 每日的"],
  ["strategy", "n. 策略"],
  ["technique", "n. 技巧；技术"],
  ["result", "n. 结果"],
  ["depend", "v. 依靠；取决于"],
  ["influence", "n./v. 影响"],
  ["environment", "n. 环境"],
  ["society", "n. 社会"],
  ["technology", "n. 技术"],
  ["traditional", "adj. 传统的"],
  ["culture", "n. 文化"],
  ["global", "adj. 全球的"],
  ["international", "adj. 国际的"],
  ["personal", "adj. 个人的"],
  ["modern", "adj. 现代的"],
  ["ancient", "adj. 古代的"],
  ["future", "n. 未来"],
  ["develop", "v. 发展"],
  ["development", "n. 发展"],
  ["increase", "v./n. 增加"],
  ["reduce", "v. 减少"],
  ["quality", "n. 质量；品质"],
  ["quantity", "n. 数量"],
  ["provide", "v. 提供"],
  ["require", "v. 需要；要求"],
  ["receive", "v. 收到"],
  ["accept", "v. 接受"],
  ["expect", "v. 期待；预料"],
  ["experience", "n./v. 经验；经历"],
  ["express", "v. 表达"],
  ["discuss", "v. 讨论"],
  ["support", "v./n. 支持"],
  ["suggest", "v. 建议；表明"],
  ["decide", "v. 决定"],
  ["decision", "n. 决定"],
  ["choice", "n. 选择"],
  ["necessary", "adj. 必要的"],
  ["possible", "adj. 可能的"],
  ["common", "adj. 常见的；共同的"],
  ["similar", "adj. 相似的"],
  ["difference", "n. 差异"],
  ["different", "adj. 不同的"],
  ["difficult", "adj. 困难的"],
  ["difficulty", "n. 困难"],
  ["simple", "adj. 简单的"],
  ["example", "n. 例子"],
  ["reason", "n. 原因"],
  ["problem", "n. 问题"],
  ["solution", "n. 解决办法"],
  ["success", "n. 成功"],
  ["successful", "adj. 成功的"],
  ["failure", "n. 失败"],
  ["fail", "v. 失败"],
  ["progress", "n./v. 进步"],
  ["practice", "n./v. 练习"],
  ["focus", "v./n. 专注；焦点"],
  ["vocabulary", "n. 词汇"],
  ["grammar", "n. 语法"],
  ["pronunciation", "n. 发音"],
  ["fluent", "adj. 流利的"],
  ["sentence", "n. 句子"],
  ["paragraph", "n. 段落"],
  ["essay", "n. 文章；作文"],
  ["translate", "v. 翻译"],
  ["translation", "n. 翻译"],
  ["dictionary", "n. 词典"],
  ["memorize", "v. 记忆"],
  ["remember", "v. 记得"],
  ["forget", "v. 忘记"],
  ["understand", "v. 理解"],
  ["explain", "v. 解释"],
  ["skill", "n. 技能"],
  ["confidence", "n. 信心"],
  ["mistake", "n. 错误"],
  ["correct", "adj. 正确的 v. 纠正"],
  ["answer", "n./v. 回答"],
  ["question", "n. 问题"],
  ["test", "n./v. 测试"],
  ["pass", "v. 通过"],
  ["major", "n. 专业 adj. 主要的"],
  ["research", "n./v. 研究"],
  ["matter", "v. 要紧 n. 事情"],
  ["task", "n. 任务"],
  ["brain", "n. 大脑"],
  ["organize", "v. 组织；整理"],
  ["store", "v. 储存 n. 商店"],
  ["rest", "n./v. 休息"],
  ["regular", "adj. 规律的；定期的"],
  ["avoid", "v. 避免"],
  ["screen", "n. 屏幕"],
  ["limited", "adj. 有限的"],
  ["apartment", "n. 公寓"],
  ["spread", "v./n. 传播；蔓延"],
  ["contribute", "v. 贡献；促成"],
  ["reduce", "v. 减少"],
  ["teenager", "n. 青少年"],
  ["adult", "n. 成年人"],
  ["generation", "n. 一代人"],
  ["trend", "n. 趋势；潮流"],
  ["phenomenon", "n. 现象"],
  ["survey", "n. 调查 v. 调查"],
  ["percent", "n. 百分比"],
  ["increase", "v./n. 增加"],
  ["decrease", "v./n. 减少"]
];

const READINGS = [
  {
    id: "habits",
    title: "Small Habits, Big Changes",
    level: "CET-4",
    minutes: 4,
    intro: "为什么小习惯比大决定更能改变你？",
    paragraphs: [
      {
        en: "Many college students believe that success comes from big decisions: choosing the right major, finding the perfect job, or making a life-changing plan. Yet research suggests that our daily habits often matter more. A habit is something we do almost without thinking, such as checking our phone after waking up or reviewing notes before bed.",
        zh: "很多大学生认为成功来自重大决定：选对专业、找到理想工作，或者制定一个改变人生的计划。然而研究表明，我们的日常习惯往往更重要。习惯是我们几乎不假思索就会做的事，比如醒来后看手机，或睡前复习笔记。"
      },
      {
        en: "Take reading as an example. Reading twenty pages a day may not seem impressive. But over a year, it adds up to thousands of pages. The same is true of vocabulary. Learning ten new words each morning feels easy, but after a semester it can change how comfortably you read English.",
        zh: "以阅读为例。每天读二十页似乎并不起眼，但一年下来就是几千页。词汇也是如此。每天早上学十个新词感觉很轻松，但一个学期之后，它就能改变你读英语时的轻松程度。"
      },
      {
        en: "The secret is to start small. If you want to build a study habit, begin with a task so easy that you cannot fail: ten minutes of listening, or one short paragraph of writing. Once the behavior becomes automatic, you can gradually increase the difficulty.",
        zh: "秘诀是从小处开始。如果你想养成学习习惯，就先从一个简单到不可能失败的任务开始：听十分钟，或写一小段。一旦这种行为变得自动化，你就可以逐渐提高难度。"
      },
      {
        en: "Of course, habits are not built in a day. Missing one day does not destroy your progress; giving up after missing a day does. The key is to return to your routine quickly and to focus on consistency rather than perfection.",
        zh: "当然，习惯不是一天养成的。漏掉一天并不会毁掉你的进度，漏掉一天之后就放弃才会。关键是尽快回到你的日常节奏，关注持续性而不是完美。"
      }
    ],
    questions: [
      { q: "According to the passage, what often matters more than big decisions?", options: ["Daily habits.", "Good luck.", "Family support.", "Expensive courses."], answer: 0, explain: "第一段指出，研究表明我们的日常习惯往往比重大决定更重要。" },
      { q: "What does the author suggest doing when starting a study habit?", options: ["Setting a very difficult goal.", "Beginning with a task that is easy to complete.", "Studying for several hours every day.", "Waiting until you feel motivated."], answer: 1, explain: "第三段说，先从一个简单到不可能失败的任务开始。" },
      { q: "What is the main idea of the last paragraph?", options: ["Habits should never be broken.", "Perfection is the key to success.", "Consistency matters more than perfection.", "Missing a day means starting over."], answer: 2, explain: "最后一段强调尽快回到日常节奏，关注持续性而不是完美。" },
      { q: "The phrase \"adds up to\" in paragraph 2 is closest in meaning to ______.", options: ["reduces to", "amounts to", "compares with", "depends on"], answer: 1, explain: "add up to 在这里表示“合计达到”，与 amounts to 意思最接近。" }
    ]
  },
  {
    id: "sleep",
    title: "Why Sleep Is Part of Studying",
    level: "CET-4",
    minutes: 4,
    intro: "考前熬夜真的有用吗？睡眠其实是学习的一部分。",
    paragraphs: [
      {
        en: "Students often sacrifice sleep before exams, believing that extra hours of study will lead to better grades. However, scientists have found that sleep plays an active role in learning. During sleep, the brain organizes and stores what we have learned during the day. Without enough rest, new information is less likely to be remembered.",
        zh: "学生常常在考试前牺牲睡眠，以为多学几个小时就能取得更好的成绩。然而，科学家发现睡眠在学习中起着积极作用。在睡眠期间，大脑会整理并储存我们白天学到的东西。休息不足时，新信息更不容易被记住。"
      },
      {
        en: "In one experiment, students who slept for eight hours after studying performed much better on a test than those who stayed up all night. The researchers explained that sleep helps move knowledge from short-term memory to long-term memory. It also supports attention, which is essential for concentrating in class.",
        zh: "在一项实验中，学习后睡了八个小时的学生在测试中的表现远好于通宵不睡的学生。研究人员解释说，睡眠有助于把知识从短期记忆转移到长期记忆。它还能维持注意力，而注意力对课堂上的专注至关重要。"
      },
      {
        en: "Sleep is not wasted time; it is part of the learning process. The best study plan therefore includes regular sleep, not just long hours at the desk. Going to bed at a regular time and avoiding screens late at night can make a real difference.",
        zh: "睡眠不是浪费时间，而是学习过程的一部分。因此，最好的学习计划包含规律的睡眠，而不仅仅是在书桌前坐很久。按时上床睡觉、深夜少看屏幕，真的会带来改变。"
      }
    ],
    questions: [
      { q: "What do scientists say sleep does for learning?", options: ["It replaces the need for review.", "It helps the brain organize and store information.", "It makes exams easier.", "It reduces the amount of knowledge we need."], answer: 1, explain: "第一段指出，睡眠期间大脑会整理并储存白天学到的内容。" },
      { q: "What happened to students who stayed up all night in the experiment?", options: ["They remembered more new words.", "They performed worse on the test.", "They slept better the next day.", "They spent less time studying."], answer: 1, explain: "第二段说，通宵不睡的学生在测试中的表现明显更差。" },
      { q: "What is the author's main point in the last paragraph?", options: ["Students should study all night before exams.", "Sleep is part of learning, not wasted time.", "Screens help students fall asleep.", "Regular study time is more important than sleep."], answer: 1, explain: "最后一段强调睡眠不是浪费时间，而是学习过程的一部分。" }
    ]
  },
  {
    id: "learn-to-learn",
    title: "Learning to Learn in College",
    level: "CET-4",
    minutes: 4,
    intro: "大学最该学会的，可能是“怎么学”。",
    paragraphs: [
      {
        en: "One of the biggest differences between high school and college is freedom. Nobody will remind you to do your homework every day, and no teacher will check whether you have reviewed your notes. This freedom is exciting, but it also requires responsibility.",
        zh: "高中和大学最大的区别之一就是自由。没有人会每天提醒你写作业，也没有老师会检查你是否复习了笔记。这种自由令人兴奋，但它也需要责任感。"
      },
      {
        en: "Successful students learn to manage their time. They break large tasks into smaller steps and set personal deadlines. They also ask questions when they are confused, because waiting until the night before an exam is usually too late.",
        zh: "成功的学生懂得管理时间。他们把大任务拆成小步骤，并给自己设定截止日期。他们感到困惑时也会主动提问，因为等到考前一晚通常已经太迟了。"
      },
      {
        en: "Another important skill is choosing the right resources. Instead of trying to read everything, students should learn to find reliable information, take useful notes, and review them regularly. Learning to learn is perhaps the most valuable ability a university can give you, because it will serve you long after your graduation.",
        zh: "另一个重要技能是选择合适的资源。学生不应试图读遍所有东西，而应学会查找可靠信息、做有用的笔记，并定期复习。学会学习也许是大学能给你的最宝贵的能力，因为在你毕业很久之后，它仍会为你服务。"
      }
    ],
    questions: [
      { q: "What does the passage say about freedom in college?", options: ["It removes all responsibilities.", "It requires students to be responsible.", "It makes studying easier.", "It is less exciting than in high school."], answer: 1, explain: "第一段说这种自由令人兴奋，但也需要责任感。" },
      { q: "What do successful students do with large tasks?", options: ["They finish them in one night.", "They break them into smaller steps.", "They wait for their teachers' reminders.", "They avoid setting deadlines."], answer: 1, explain: "第二段指出，成功的学生把大任务拆成小步骤并设定个人截止日期。" },
      { q: "Why is \"learning to learn\" valuable?", options: ["It helps students pass only one exam.", "It is useful long after graduation.", "It lets students read everything.", "It replaces the need for teachers."], answer: 1, explain: "最后一段说，这项能力在毕业很久之后仍会为你服务。" }
    ]
  },
  {
    id: "sharing",
    title: "The Sharing Economy on Campus",
    level: "CET-4",
    minutes: 4,
    intro: "校园里的共享，省钱也考验信任。",
    paragraphs: [
      {
        en: "The sharing economy is no longer limited to cars and apartments. On many campuses, students now share bicycles, books, equipment, and even kitchen items. A mobile app often connects the owner with someone who needs the item for a short time.",
        zh: "共享经济不再局限于汽车和公寓。在许多校园里，学生们现在共享自行车、书籍、设备，甚至厨房用品。手机应用常常把物主与需要短暂使用该物品的人联系起来。"
      },
      {
        en: "Sharing has several advantages. It saves money, especially for students with limited budgets. It also reduces waste, since fewer new products need to be produced. In addition, sharing can create a sense of community: a student who lends a bicycle may make a new friend.",
        zh: "共享有几个好处。它能省钱，对预算有限的学生尤其如此。它还能减少浪费，因为需要生产的新产品更少了。此外，共享可以营造社区感：借出一辆自行车的学生可能会交到一个新朋友。"
      },
      {
        en: "However, sharing is not without problems. Borrowed items may be damaged or lost, and disagreements can arise over responsibility. As a result, clear rules and trust are both necessary. For students, the sharing economy offers a chance to practice cooperation, communication, and responsibility in daily life.",
        zh: "然而，共享并非没有问题。借出的物品可能被损坏或丢失，责任问题也可能引发分歧。因此，明确的规则和信任都必不可少。对学生而言，共享经济提供了一个在日常生活中练习合作、沟通和承担责任的机会。"
      }
    ],
    questions: [
      { q: "What is the main benefit of sharing according to paragraph 2?", options: ["It helps students own more things.", "It saves money and reduces waste.", "It makes new products cheaper.", "It replaces the need for mobile apps."], answer: 1, explain: "第二段提到共享能省钱，也能减少浪费。" },
      { q: "What problem of sharing is mentioned in the last paragraph?", options: ["Too many rules.", "Borrowed items may be damaged or lost.", "Students prefer to buy new items.", "Apps are hard to use."], answer: 1, explain: "最后一段指出借出的物品可能损坏或丢失，责任也可能引发分歧。" },
      { q: "What does the author think the sharing economy can help students practice?", options: ["Cooperation, communication and responsibility.", "Money management and cooking.", "Exam skills and note-taking.", "Advertising and marketing."], answer: 0, explain: "文章最后一句给出了明确答案。" }
    ]
  }
];

const WRITING = {
  templates: [
    {
      id: "opinion", title: "观点论证型", tag: "最常考", fit: "议论文 / 利弊分析",
      steps: ["亮出话题与争议", "表明自己的观点", "两条理由 + 一个例子", "总结并呼吁"],
      paragraphs: [
        { label: "第一段 · 引出话题", lines: [
          "When it comes to ______, opinions vary from person to person.",
          "Some people believe that ______, while others argue that ______.",
          "As far as I am concerned, I firmly support the idea that ______."
        ] },
        { label: "第二段 · 理由与例证", lines: [
          "To begin with, ______ plays a vital role in ______.",
          "For example, ______.",
          "What is more, ______ can ______, which is beneficial to ______."
        ] },
        { label: "第三段 · 总结", lines: [
          "In conclusion, ______.",
          "It is high time that we took action to ______.",
          "Only in this way can we ______."
        ] }
      ]
    },
    {
      id: "phenomenon", title: "现象解释型", tag: "高频", fit: "社会现象 / 校园现象",
      steps: ["描述现象", "分析原因", "说明影响", "给出评价"],
      paragraphs: [
        { label: "第一段 · 描述现象", lines: [
          "Nowadays, it is increasingly common for college students to ______.",
          "According to a recent survey, ______."
        ] },
        { label: "第二段 · 分析原因", lines: [
          "There are several reasons for this phenomenon.",
          "First, ______. Second, ______. Finally, ______."
        ] },
        { label: "第三段 · 影响与评价", lines: [
          "As a result, ______ has a great influence on ______.",
          "In my opinion, ______. We should ______ rather than ______."
        ] }
      ]
    },
    {
      id: "problem", title: "问题解决型", tag: "实用", fit: "校园问题 / 环保 / 健康",
      steps: ["点明问题", "分析原因", "提出对策", "展望结果"],
      paragraphs: [
        { label: "第一段 · 提出问题", lines: [
          "______ has become a serious problem among college students.",
          "It brings negative effects on both ______ and ______."
        ] },
        { label: "第二段 · 分析原因", lines: [
          "There are several causes of this problem.",
          "On the one hand, ______. On the other hand, ______."
        ] },
        { label: "第三段 · 提出对策", lines: [
          "To solve this problem, effective measures should be taken.",
          "First, ______. Second, ______. In addition, students themselves should ______.",
          "With joint efforts, we can ______."
        ] }
      ]
    },
    {
      id: "picture", title: "图画 / 图表作文", tag: "经典", fit: "看图说话 / 数据描述",
      steps: ["描述图画或数据", "点明寓意", "分析原因", "得出启示"],
      paragraphs: [
        { label: "第一段 · 描述", lines: [
          "As is vividly shown in the picture/chart, ______.",
          "The picture/chart reflects a common phenomenon that ______."
        ] },
        { label: "第二段 · 分析", lines: [
          "Several factors may account for this.",
          "First of all, ______. Besides, ______."
        ] },
        { label: "第三段 · 启示", lines: [
          "From my point of view, ______.",
          "It is important for us to ______."
        ] }
      ]
    },
    {
      id: "letter", title: "建议信 / 应用文", tag: "模板", fit: "书信 / 建议 / 倡议",
      steps: ["称呼与目的", "具体建议", "期待与感谢", "落款"],
      paragraphs: [
        { label: "开头", lines: [
          "Dear ______,",
          "I am writing to express my suggestions on ______."
        ] },
        { label: "正文 · 建议", lines: [
          "To begin with, it would be helpful if you could ______.",
          "What is more, ______.",
          "In addition, I suggest that ______."
        ] },
        { label: "结尾", lines: [
          "I hope my suggestions will be of some help.",
          "Thank you for your time and consideration.",
          "Yours sincerely,",
          "Li Ming"
        ] }
      ]
    }
  ],
  patterns: [
    {
      group: "开头 · 引出话题",
      items: [
        ["Nowadays, ______ has become a hot topic among college students.", "如今，……已成为大学生中的热门话题。"],
        ["With the rapid development of ______, more and more attention has been paid to ______.", "随着……的快速发展，人们越来越关注……。"],
        ["It is widely acknowledged that ______.", "人们普遍认为……。"],
        ["When it comes to ______, opinions differ from person to person.", "谈到……，人们看法不一。"]
      ]
    },
    {
      group: "表达观点",
      items: [
        ["From my perspective, ______ is more important than ______.", "在我看来，……比……更重要。"],
        ["I am firmly convinced that ______.", "我坚信……。"],
        ["As far as I am concerned, the advantages of ______ outweigh its disadvantages.", "就我而言，……的利大于弊。"],
        ["It goes without saying that ______.", "不言而喻，……。"]
      ]
    },
    {
      group: "列举论证",
      items: [
        ["To begin with, ______. What is more, ______. Last but not least, ______.", "首先……其次……最后……。"],
        ["A case in point is that ______.", "一个恰当的例子是……。"],
        ["Take ______ for example. ______.", "以……为例，……。"],
        ["On the one hand, ______. On the other hand, ______.", "一方面……另一方面……。"]
      ]
    },
    {
      group: "因果与对比",
      items: [
        ["This is mainly because ______.", "这主要是因为……。"],
        ["As a result, ______.", "因此……。"],
        ["Compared with ______, ______ has more advantages in ______.", "与……相比，……在……方面更有优势。"],
        ["However, every coin has two sides. While ______ brings benefits, it may also lead to ______.", "然而凡事皆有两面。虽然……带来好处，也可能导致……。"]
      ]
    },
    {
      group: "让步与转折",
      items: [
        ["Admittedly, ______ has its own weaknesses. However, ______.", "诚然，……有其不足，然而……。"],
        ["Despite the fact that ______, ______.", "尽管……，但是……。"],
        ["It is true that ______, but we should not ignore ______.", "的确……，但我们不应忽视……。"]
      ]
    },
    {
      group: "结尾与建议",
      items: [
        ["In conclusion, ______.", "总之……。"],
        ["In short, it is ______ that really matters.", "简言之，真正重要的是……。"],
        ["It is high time that we took action to ______.", "是时候采取行动去……。"],
        ["Only by ______ can we ______.", "只有通过……，我们才能……。"],
        ["I would appreciate it if you could ______.", "如果您能……，我将不胜感激。"]
      ]
    }
  ],
  prompts: [
    {
      id: "online", title: "Online Learning vs. Classroom Learning", cn: "线上学习与线下学习", level: "CET-4/6",
      points: ["线上学习方便灵活，可反复回看", "线下课堂互动更强，更容易集中注意力", "给出你的选择并说明理由"],
      words: ["convenient", "flexible", "interaction", "concentrate", "self-discipline"]
    },
    {
      id: "parttime", title: "Should College Students Take Part-time Jobs?", cn: "大学生该不该做兼职", level: "CET-4/6",
      points: ["兼职可以锻炼能力、减轻家庭负担", "但也可能占用学习时间", "说明什么情况下适合做兼职"],
      words: ["part-time job", "experience", "balance", "responsibility", "priority"]
    },
    {
      id: "phones", title: "The Impact of Smartphones on College Life", cn: "手机对大学生活的影响", level: "CET-4/6",
      points: ["描述手机带来的便利", "指出过度使用的问题", "提出如何合理使用"],
      words: ["smartphone", "convenience", "distraction", "self-control", "efficient"]
    },
    {
      id: "habits", title: "How to Develop Good Study Habits", cn: "如何培养良好的学习习惯", level: "CET-4",
      points: ["明确目标、制定计划", "从小任务开始、坚持每天做", "及时复习并记录进步"],
      words: ["habit", "goal", "routine", "consistency", "review"]
    },
    {
      id: "environment", title: "A Letter to the Campus Community on Protecting the Environment", cn: "校园环保倡议信", level: "CET-4",
      points: ["说明环保的重要性", "提出两到三条具体建议", "呼吁大家共同行动"],
      words: ["environment", "waste", "recycle", "community", "responsibility"]
    },
    {
      id: "culture", title: "The Popularity of Traditional Chinese Culture Among Young People", cn: "传统文化在年轻人中的流行", level: "CET-6",
      points: ["描述现象（汉服、国潮、博物馆热）", "分析原因", "表达你的看法"],
      words: ["traditional culture", "popularity", "confidence", "creativity", "identity"]
    }
  ]
};

const QUOTES = [
  { en: "The limits of my language mean the limits of my world.", zh: "我的语言的界限，就是我世界的界限。", by: "Ludwig Wittgenstein" },
  { en: "A different language is a different vision of life.", zh: "换一种语言，就是换一种看世界的方式。", by: "Federico Fellini" },
  { en: "Success is the sum of small efforts, repeated day in and day out.", zh: "成功是日复一日重复的小努力的累积。", by: "Robert Collier" },
  { en: "It always seems impossible until it's done.", zh: "在做成之前，一切看起来都不可能。", by: "Nelson Mandela" },
  { en: "The more that you read, the more things you will know.", zh: "你读得越多，知道的就越多。", by: "Dr. Seuss" },
  { en: "Education is the most powerful weapon which you can use to change the world.", zh: "教育是你用来改变世界的最强大的武器。", by: "Nelson Mandela" },
  { en: "Learning is a treasure that will follow its owner everywhere.", zh: "学问是一笔随身携带的财富。", by: "Chinese proverb" },
  { en: "You cannot swim for new horizons until you have courage to lose sight of the shore.", zh: "不离开熟悉的岸边，就到不了新的远方。", by: "William Faulkner" },
  { en: "Do not wait to strike till the iron is hot; but make it hot by striking.", zh: "别等铁热了再打，要学会先打，把铁打热。", by: "W. B. Yeats" },
  { en: "Don't let yesterday take up too much of today.", zh: "别让昨天占用太多今天。", by: "Will Rogers" }
];
