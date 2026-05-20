// 足球规则 100 问 · Football Quiz 100
// 基于 IFAB Laws of the Game 2025/26
// 题型：75 单选 + 25 多选 = 100 题（双语版）
const QUESTIONS = [
  {
    "id": 1,
    "law": "Law 1",
    "type": "single",
    "difficulty": 1,
    "answer": [
      3
    ],
    "zh": {
      "q": "国际比赛中，足球场的长度（边线）应在多少米之间？",
      "options": [
        "A. 90 - 120 米",
        "B. 100 - 110 米",
        "C. 90 - 110 米",
        "D. 100 - 120 米"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 1.4：国际比赛的场地长度为 100–110 米（110–120 码），宽度为 64–75 米（70–80 码）。普通比赛的范围则为长 90–120 米、宽 45–90 米。"
    },
    "en": {
      "q": "For an international match, the length (touchline) of the field of play must be:",
      "options": [
        "A. between 90 m and 120 m",
        "B. between 100 m and 110 m",
        "C. between 90 m and 110 m",
        "D. between 100 m and 120 m"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 1.4: For international matches the field length is 100–110 m (110–120 yds) and width 64–75 m (70–80 yds). For all other matches: length 90–120 m, width 45–90 m."
    }
  },
  {
    "id": 2,
    "law": "Law 1",
    "type": "single",
    "difficulty": 2,
    "answer": [
      2
    ],
    "zh": {
      "q": "罚球点（penalty mark）距离球门线多远？",
      "options": [
        "A. 9.15 米",
        "B. 10 米",
        "C. 11 米",
        "D. 12 米"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 1.7：罚球点位于两门柱之间、距球门线 11 米（12 码）处。罚球弧半径 9.15 米（10 码）。"
    },
    "en": {
      "q": "How far is the penalty mark from the goal line?",
      "options": [
        "A. 9.15 m",
        "B. 10 m",
        "C. 11 m",
        "D. 12 m"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 1.7: The penalty mark is positioned 11 m (12 yds) from the midpoint between the goalposts. The penalty arc has a radius of 9.15 m (10 yds)."
    }
  },
  {
    "id": 3,
    "law": "Law 1",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "下列关于场地标记和器材的描述，哪一项**错误**？",
      "options": [
        "A. 角旗杆高度不得低于 1.5 米且顶端必须为不尖锐的",
        "B. 中线两端的旗杆是强制设置的器材",
        "C. 罚球区为距每根门柱内侧 16.5 米的两条与球门线垂直的线",
        "D. 所有线条的宽度不得超过 12 厘米"
      ],
      "explain": "Law 1：A 对——角旗杆必须 ≥1.5 米且顶端非尖锐；B 错——中线两端的旗杆是**可选**的（optional），不是强制；C 对——罚球区线确实是距门柱 16.5 米；D 对——线宽不超 12 厘米。"
    },
    "en": {
      "q": "Which of the following statements about field markings and equipment is **incorrect**?",
      "options": [
        "A. Corner flagposts must be at least 1.5 m high with a non-pointed top",
        "B. Flagposts at each end of the halfway line are mandatory equipment",
        "C. The penalty area is defined by two lines 16.5 m from the inside of each goalpost, perpendicular to the goal line",
        "D. All field lines must not be more than 12 cm wide"
      ],
      "explain": "Law 1: A correct — corner flagposts ≥1.5 m and non-pointed; B incorrect — flagposts at the halfway line are **optional** (\"may be placed\"), not mandatory; C correct — penalty area lines extend 16.5 m from the goalposts; D correct — all lines must be not more than 12 cm wide."
    }
  },
  {
    "id": 4,
    "law": "Law 2",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛用球（5号球）的圆周长度应为多少？",
      "options": [
        "A. 不长于 68 厘米且不短于 60 厘米",
        "B. 不长于 70 厘米且不短于 68 厘米",
        "C. 不长于 71 厘米且不短于 68 厘米",
        "D. 不长于 72 厘米且不短于 65 厘米"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 2：比赛用球圆周 68–70 厘米，重量比赛开始时 410–450 克，气压为 0.6–1.1 个大气压（海平面）。"
    },
    "en": {
      "q": "What is the required circumference of the match ball (Size 5)?",
      "options": [
        "A. not more than 68 cm and not less than 60 cm",
        "B. not more than 70 cm and not less than 68 cm",
        "C. not more than 71 cm and not less than 68 cm",
        "D. not more than 72 cm and not less than 65 cm"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 2: Circumference 68–70 cm, weight 410–450 g at the start of the match, pressure 0.6–1.1 atmosphere at sea level."
    }
  },
  {
    "id": 5,
    "law": "Law 2",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛进行中，比赛用球突然破裂或出现缺陷，但球已经进入对方球门，裁判员应如何处理？",
      "options": [
        "A. 进球有效，比赛用新球开中圈",
        "B. 进球无效，在球破损位置以坠球恢复比赛",
        "C. 进球无效，由防守方在球门区开球门球",
        "D. 进球无效，因球损坏在罚球区内由对方踢间接任意球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 2.2：如果在比赛进行中球破损或出现缺陷，应停止比赛并用新球以坠球（dropped ball）在球损坏位置恢复比赛。如果球在死球时损坏（如开球、球门球、角球、任意球、罚球点球、界外球等时），则用新球按原方式恢复比赛。所以即使球进入球门，但球在飞行中已损坏，进球无效。"
    },
    "en": {
      "q": "While the ball is in play it suddenly becomes defective, but enters the opposing goal. How should the referee proceed?",
      "options": [
        "A. The goal is awarded; restart with a kick-off",
        "B. The goal is disallowed; restart with a dropped ball at the location where the ball became defective",
        "C. The goal is disallowed; restart with a goal kick",
        "D. The goal is disallowed; restart with an indirect free kick"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 2.2: If the ball becomes defective while in play, play is stopped and restarted with a dropped ball at the position where it became defective. The goal does not count even if the ball enters the goal."
    }
  },
  {
    "id": 6,
    "law": "Law 3",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "一场比赛每队最多有多少名队员？",
      "options": [
        "A. 10 名，其中一名为守门员",
        "B. 11 名，其中一名为守门员",
        "C. 11 名，守门员可选",
        "D. 12 名，其中一名为守门员"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.1：每队最多 11 名队员上场，其中一名必须是守门员。一队队员少于 7 名时，比赛不能开始或继续。"
    },
    "en": {
      "q": "What is the maximum number of players each team may have on the field?",
      "options": [
        "A. 10 players, one of whom is the goalkeeper",
        "B. 11 players, one of whom is the goalkeeper",
        "C. 11 players, goalkeeper optional",
        "D. 12 players, one of whom is the goalkeeper"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.1: A match is played by two teams, each with a maximum of eleven players; one must be the goalkeeper. A match may not start or continue if either team has fewer than seven players."
    }
  },
  {
    "id": 7,
    "law": "Law 3",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "关于 25/26 赛季新纳入规则的 \"Only the captain\"（仅队长可上前与裁判沟通）准则，下列说法正确的是：",
      "options": [
        "A. 已在所有 IFAB 认可的比赛中强制实施",
        "B. 由各赛事组织方自行选择是否实施",
        "C. 仅限国际比赛实施",
        "D. 仅适用于职业联赛和洲际赛事"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.10：\"Only the captain\" 是 25/26 正式纳入的可选实施（optional）准则，原文措辞为 \"Competitions have the option of implementing the 'Only the captain' guidelines\"。各赛事组织方自行决定是否启用。欧洲杯 2024、英超、德甲已实施。"
    },
    "en": {
      "q": "Regarding the 'Only the captain' guidelines newly incorporated into the 2025/26 Laws, which statement is correct?",
      "options": [
        "A. Mandatory in all IFAB-recognised matches",
        "B. Competitions have the option of implementing it",
        "C. Applicable to international matches only",
        "D. Applicable to professional leagues and continental tournaments only"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.10: Original text — \"Competitions have the option of implementing the 'Only the captain' guidelines.\" It is optional. UEFA Euro 2024, the Premier League and the Bundesliga have implemented it."
    }
  },
  {
    "id": 8,
    "law": "Law 3",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛中一名替补队员未经裁判允许进入比赛场地，并阻挡了对方一次明显的得分机会（DOGSO），裁判员应如何处理？",
      "options": [
        "A. 警告该替补队员，对方踢间接任意球",
        "B. 罚令该替补队员出场（红牌），对方踢直接任意球或罚球点球",
        "C. 警告该替补队员，对方踢直接任意球",
        "D. 不出牌，仅以坠球恢复比赛"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.9 + Law 12：替补/被替换队员未经允许进入场地并干扰比赛属于犯规。如其行为剥夺了对方明显的进球机会（DOGSO），按 Law 12 应被罚令出场（红牌）。重启方式视犯规地点而定：如发生在罚球区内对方踢罚球点球；区外则在犯规地点踢直接任意球。"
    },
    "en": {
      "q": "A substitute enters the field without the referee's permission and denies an obvious goal-scoring opportunity (DOGSO). How should the referee proceed?",
      "options": [
        "A. Caution the substitute; restart with an indirect free kick",
        "B. Send off the substitute (red card); restart with a direct free kick or penalty kick",
        "C. Caution the substitute; restart with a direct free kick",
        "D. No disciplinary action; restart with a dropped ball"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.9 + Law 12: An unauthorised substitute entering the field and interfering with play is an offence. If the action constitutes DOGSO, the substitute is sent off (red card). The restart depends on location: penalty kick if inside the penalty area; direct free kick at the location of the offence if outside."
    }
  },
  {
    "id": 9,
    "law": "Law 3",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      4
    ],
    "zh": {
      "q": "下列关于替换队员（substitution）的规定，哪些是正确的？",
      "options": [
        "A. 25/26 赛季 IFAB Law 3.3 规定每队最多可使用 5 名替补队员（具体由 FIFA、洲际或国家足协决定）",
        "B. 替补队员必须在比赛中断时由裁判员允许进入场地",
        "C. 替换必须在中线处进行，被替换队员从中线离场",
        "D. 替换完成后，被替换下场的队员在该场比赛中可再次回到场上",
        "E. 守门员可与场上任何其他队员对换位置，但须在比赛中断时进行并经裁判员允许"
      ],
      "explain": "Law 3.3：A 对——25/26 原文 \"The number of substitutes, up to a maximum of five, which may be used in any match played in an official competition will be determined by FIFA, the confederation or the national football association\"；顶级俱乐部一线队及国家 A 队赛事另有\"最多 3 次换人机会\"限制；B 对——必须经裁判允许；C 错——被替换下场的队员可从最近的边/底线离场，无需走到中线；D 错——一旦被替换下场，该队员（除非赛事允许 return substitution 的草根/青少年比赛）不能再回到场上；E 对——Law 3.4 守门员对换条款。"
    },
    "en": {
      "q": "Which of the following statements about substitutions are correct?",
      "options": [
        "A. Under Law 3.3 (2025/26), the maximum number of substitutes is five, determined by FIFA, the confederation, or the national association",
        "B. A substitute must wait for a stoppage and be permitted by the referee to enter the field",
        "C. Substitutions must take place at the halfway line, with the substituted player leaving from the halfway line",
        "D. A substituted player may return to the field of play later in the same match",
        "E. The goalkeeper may change places with any other on-field player, provided this is done during a stoppage and with the referee's permission"
      ],
      "explain": "Law 3: A correct — Law 3.3 text \"The number of substitutes, up to a maximum of five, which may be used in any match played in an official competition will be determined by FIFA, the confederation or the national football association\"; B correct — referee's permission required; C incorrect — the substituted player leaves from the nearest point on the boundary line, not necessarily the halfway line; D incorrect — once substituted off, the player may not return (except in grassroots/youth where return substitution is allowed by competition rules); E correct — Law 3.4 goalkeeper change of position."
    }
  },
  {
    "id": 10,
    "law": "Law 4",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "下列哪一项是 Law 4 规定的基本装备（compulsory equipment）必须之一？",
      "options": [
        "A. 头巾（headscarf）",
        "B. 护胫（shinguards）",
        "C. 护齿（mouthguard）",
        "D. 手套（gloves）"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 4.2：基本装备包括：上衣（jersey）、短裤、长袜、护胫、鞋子。护胫必须由长袜完全覆盖，且材料适合提供合理保护。"
    },
    "en": {
      "q": "Which of the following is part of the compulsory equipment under Law 4?",
      "options": [
        "A. Headscarf",
        "B. Shinguards",
        "C. Mouthguard",
        "D. Gloves"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 4.2: Compulsory equipment — jersey, shorts, socks, shinguards, footwear. Shinguards must be entirely covered by the socks and provide a reasonable degree of protection."
    }
  },
  {
    "id": 11,
    "law": "Law 4",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛中发现一名队员佩戴了未经允许的饰品（如项链），裁判员应如何处理？",
      "options": [
        "A. 立即停止比赛并出黄牌警告",
        "B. 让该队员在下一次比赛中断时离场处理，不进入场地前不得回到比赛",
        "C. 立刻让队员摘除饰品，比赛不必停止",
        "D. 出红牌罚令该队员出场"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 4.4：发现队员佩戴未经允许的装备/饰品时，应令其在下一次比赛中断时离场处理；处理完毕后，须经裁判员检查后方可在比赛中断时重新进入场地。仅对此事项一般不出牌（除非队员拒绝配合或反复违反）。"
    },
    "en": {
      "q": "During the match, a player is found wearing an unauthorised item of jewellery (e.g. a necklace). How should the referee proceed?",
      "options": [
        "A. Stop play immediately and caution the player",
        "B. Require the player to leave the field at the next stoppage to remove the item; the player may not re-enter the field of play until they are checked by the referee",
        "C. Require the player to remove it immediately; play does not need to stop",
        "D. Send off the player (red card)"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 4.4: A player wearing unauthorised equipment/jewellery must leave the field at the next stoppage to correct the issue. They may not re-enter until checked by the referee, and only during a stoppage. No card is shown unless the player refuses or repeatedly offends."
    }
  },
  {
    "id": 12,
    "law": "Law 4",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      2,
      4
    ],
    "zh": {
      "q": "下列关于队员装备的规定，哪些是正确的？",
      "options": [
        "A. 守门员的服装颜色必须能与场上其他队员、裁判员区别",
        "B. 上衣袖子内可佩戴胶带或类似材料，但其颜色必须与袖子主色一致",
        "C. 队员可佩戴运动眼镜，前提是不会对自己或他人造成危险",
        "D. 队员可在比赛中佩戴智能手表，但不得使用其通讯功能",
        "E. 内裤/紧身裤的主要颜色必须与短裤的主色相同，或与短裤底边颜色相同"
      ],
      "explain": "Law 4：A 对——守门员服装须区别于其他队员和裁判员；B 对——胶带颜色须与袖子主色一致；C 对——运动眼镜被允许；D 错——禁止佩戴任何形式的电子或通讯设备，包括智能手表；E 对——内层服装颜色须与短裤主色或底边色一致。"
    },
    "en": {
      "q": "Which of the following statements about player equipment are correct?",
      "options": [
        "A. The goalkeeper's colours must be distinguishable from those of other players and the match officials",
        "B. Tape or similar material worn under sleeves must be the same main colour as the sleeve",
        "C. Sports glasses are permitted, provided they do not pose a danger to the wearer or others",
        "D. Smartwatches are permitted, provided their communication functions are not used",
        "E. The main colour of undershorts/tights must be the same as the main colour of the shorts or the lowest part of the shorts"
      ],
      "explain": "Law 4: A correct; B correct; C correct (sports glasses permitted); D incorrect — wearable electronic or communication devices are not permitted; E correct."
    }
  },
  {
    "id": 13,
    "law": "Law 5",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "关于裁判员对场上事实的判定，下列哪一项正确？",
      "options": [
        "A. 仅 VAR 介入时可改变判罚",
        "B. 裁判员对场上事实的判定是终局的（final），但符合规则要求且未恢复比赛之前可改变",
        "C. 队长有权要求裁判员重新审视决定",
        "D. 主教练抗议时裁判员必须解释判罚理由"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5：\"The decisions of the referee regarding facts connected with play, including whether or not a goal is scored and the result of the match, are final.\" 但裁判员发现判罚不当时，可在比赛重新开始之前、半场或比赛结束哨音前改变决定。"
    },
    "en": {
      "q": "Regarding the referee's decisions on facts connected with play, which statement is correct?",
      "options": [
        "A. Decisions can only be changed when VAR intervenes",
        "B. The referee's decisions on facts connected with play are final, but they may be changed if the referee realises they are incorrect and play has not been restarted, the half ended, or the match ended",
        "C. The captain has the right to request a review",
        "D. The referee must explain decisions when the head coach protests"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5: \"The decisions of the referee regarding facts connected with play, including whether or not a goal is scored and the result of the match, are final.\" However, the referee may change a decision on realising it is incorrect, provided play has not restarted or the half/match has not ended."
    }
  },
  {
    "id": 14,
    "law": "Law 5",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "裁判员行使纪律处分权（包括出牌）的时间范围是？",
      "options": [
        "A. 从开赛哨音到终场哨音",
        "B. 从赛前进入场地检查开始，到赛后离开场地为止",
        "C. 从入场队员列队开始，到比赛结束哨音",
        "D. 仅在比赛进行的有效时间内"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.3：\"The referee has the authority to take disciplinary action from entering the field of play for the pre-match inspection until leaving the field of play after the match ends (including penalties / penalty shoot-out).\""
    },
    "en": {
      "q": "The referee's authority to take disciplinary action extends from:",
      "options": [
        "A. The kick-off whistle to the final whistle",
        "B. Entering the field of play for the pre-match inspection until leaving the field of play after the match ends (including penalties)",
        "C. The team line-up at entry until the final whistle",
        "D. Only the active playing time"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.3: \"The referee has the authority to take disciplinary action from entering the field of play for the pre-match inspection until leaving the field of play after the match ends (including penalties / penalty shoot-out).\""
    }
  },
  {
    "id": 15,
    "law": "Law 5",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛中一只狗突然进入场地，对比赛产生干扰但未触球，裁判员应如何处理？",
      "options": [
        "A. 让比赛继续，待狗自行离开",
        "B. 停止比赛，待狗被驱离后以坠球恢复比赛",
        "C. 立即终止比赛并报告主办方",
        "D. 出示黄牌警告教练管理不力"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5 + Law 9：动物或其他外来人/物进入场地构成 \"outside interference\"——如果未影响比赛可让比赛继续并在合适时机将其移除；如果影响了比赛则停止比赛，并以坠球（dropped ball）在停止位置恢复比赛。"
    },
    "en": {
      "q": "During the match a dog runs onto the field and interferes with play but does not touch the ball. How should the referee proceed?",
      "options": [
        "A. Allow play to continue until the dog leaves",
        "B. Stop play; once the dog is removed, restart with a dropped ball",
        "C. Abandon the match immediately and report to the organisers",
        "D. Caution the head coach for negligence"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5 + Law 9: Animals or other outside agents entering the field constitute outside interference. If play is not affected, allow it to continue and remove the agent at the next opportunity. If play is affected, stop play and restart with a dropped ball at the position where play was stopped."
    }
  },
  {
    "id": 16,
    "law": "Law 5",
    "type": "single",
    "difficulty": 2,
    "answer": [
      0
    ],
    "zh": {
      "q": "守门员发底线球门球时，攻方一名队员持续在罚球区外大声喊叫干扰防守方布置，裁判员应如何处理？",
      "options": [
        "A. 出示黄牌警告该名攻方队员（非体育行为）",
        "B. 出示黄牌警告该名攻方队员（异议）",
        "C. 仅口头警告，不出牌",
        "D. 不予处理，因为该球员未进入罚球区"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12 - Cautions for unsporting behaviour：故意干扰对方发球门球或任意球（包括以言语、动作或在合法距离外造成实际干扰）属于非体育行为，应警告（黄牌）。"
    },
    "en": {
      "q": "While the goalkeeper is preparing to take a goal kick, an attacker continuously shouts and disrupts the defending team's positioning from outside the penalty area. How should the referee proceed?",
      "options": [
        "A. Caution the attacker for unsporting behaviour",
        "B. Caution the attacker for dissent",
        "C. Verbal warning only, no card",
        "D. No action, since the attacker is outside the penalty area"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12 — Cautions for unsporting behaviour: Deliberately distracting an opponent at a goal kick, free kick, etc. (including verbal interference) is unsporting behaviour and must be cautioned (yellow card)."
    }
  },
  {
    "id": 17,
    "law": "Law 5",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "助理裁判员示意越位犯规，但主裁判员认为不构成越位，下列处理正确的是：",
      "options": [
        "A. 必须采纳助理裁判员的判罚",
        "B. 主裁判员有最终决定权，可不采纳助理裁判员的旗示",
        "C. 必须通过 VAR 复核",
        "D. 让助理裁判员重新举旗一次"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5 + Law 6：助理裁判员协助裁判员控制比赛，但**主裁判员对场上事实的判定为最终决定**。主裁判员可不采纳助理裁判员的旗示，但应及时与助理裁判员沟通。"
    },
    "en": {
      "q": "The assistant referee signals an offside offence, but the referee judges that no offside has occurred. The correct course of action is:",
      "options": [
        "A. The referee must accept the assistant's signal",
        "B. The referee has final decision-making authority and may overrule the assistant's flag",
        "C. The decision must be reviewed by VAR",
        "D. The assistant raises the flag a second time"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5 + Law 6: The assistant referees assist the referee, but the referee has the final decision on facts connected with play. The referee may overrule the assistant's flag, communicating with them at the appropriate time."
    }
  },
  {
    "id": 18,
    "law": "Law 5",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "25/26 赛季新规：守门员手控球超过 8 秒，裁判员需要做的视觉信号是什么？",
      "options": [
        "A. 用哨子吹一声短哨提醒",
        "B. 在最后 5 秒举起一只手，用手指倒数",
        "C. 在 8 秒到达前 3 秒拍打手腕示意",
        "D. 无需任何信号，直接判罚"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.6 (新增) 与 Law 12.3：守门员手控球开始计时后，裁判员应在最后 5 秒举起一只手并以手指倒数 5-4-3-2-1，使守门员可见。超过 8 秒判由对方在最近角球区踢角球（25/26 新规取代旧的 6 秒间接任意球）。"
    },
    "en": {
      "q": "Under the 2025/26 Law change, when the goalkeeper has had control of the ball for the last 5 seconds of the 8-second restriction, what visual signal must the referee use?",
      "options": [
        "A. Short whistle blast",
        "B. Raise one hand and count down the final 5 seconds with the fingers",
        "C. Tap the wrist with 3 seconds remaining",
        "D. No signal — penalise directly when 8 seconds are reached"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.6 (new) and Law 12.3: Once the goalkeeper has control, the referee will signal the final five seconds by raising a hand and counting down 5-4-3-2-1 with the fingers, visible to the goalkeeper. If the 8 seconds are exceeded, a corner kick is awarded (new in 2025/26, replacing the old 6-second indirect free kick rule)."
    }
  },
  {
    "id": 19,
    "law": "Law 5",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛中一支球队因伤员只剩 7 名队员（含守门员），随即一名队员被红牌罚令出场。下列处理正确的是：",
      "options": [
        "A. 比赛继续，因该队仍有 6 名队员",
        "B. 比赛必须终止（abandon）",
        "C. 等待 5 分钟，让该队补足队员",
        "D. 由队长决定是否继续"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.1：比赛中一队队员少于 7 名时不得继续比赛。原文：\"A match may not start or continue if either team has fewer than seven players.\" 比赛是否重赛或如何裁定由赛事规则决定。"
    },
    "en": {
      "q": "A team is reduced to 7 players (including the goalkeeper) due to injuries, and a player is then sent off (red card). The correct course of action is:",
      "options": [
        "A. Play continues, as the team has 6 players",
        "B. The match must be abandoned",
        "C. Wait 5 minutes for the team to find a replacement",
        "D. The captain decides whether to continue"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 3.1: \"A match may not start or continue if either team has fewer than seven players.\" Whether the match is replayed or how the result is determined is left to competition rules."
    }
  },
  {
    "id": 20,
    "law": "Law 5",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛进行中，主裁判员被场上飞来的球击中倒地无法继续执裁。下列处理正确的是：",
      "options": [
        "A. 比赛立即终止",
        "B. 由助理裁判员/其他比赛官员接管，比赛在球出界时停止；之后按竞赛规程处理",
        "C. 等待 30 分钟让主裁判员恢复",
        "D. 由场上两队队长共同协商"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.4：\"If a referee is incapacitated, play may continue under the supervision of the other match officials until the ball is next out of play.\" 之后由助理裁判员或第四官员接管（具体顺位由竞赛规程规定）。"
    },
    "en": {
      "q": "During play, the referee is struck by a flying ball and is unable to continue officiating. The correct course of action is:",
      "options": [
        "A. Abandon the match immediately",
        "B. Other match officials supervise play until the ball is next out of play; thereafter the competition rules apply",
        "C. Wait 30 minutes for the referee to recover",
        "D. The two captains decide together"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.4: \"If a referee is incapacitated, play may continue under the supervision of the other match officials until the ball is next out of play.\" Thereafter, an assistant referee or the fourth official takes over, depending on competition rules."
    }
  },
  {
    "id": 21,
    "law": "Law 5",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "裁判员鸣哨判罚一次犯规后、但比赛尚未恢复之前，发现实际上自己判错了。下列处理正确的是：",
      "options": [
        "A. 无法更改，必须执行原判罚",
        "B. 可以改变判罚，按正确的方式重新开始比赛",
        "C. 仅能在比赛官员建议下才能改变",
        "D. 仅在 VAR 介入时才能改变"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.2：\"The referee may not change a restart decision on realising that it is incorrect or on the advice of another match official if play has restarted...\" 反向解读：比赛尚未重新开始（包括罚球点球尚未踢出）之前，裁判员可以改变判罚。"
    },
    "en": {
      "q": "The referee blows the whistle to award a free kick, but before play is restarted, realises the decision was incorrect. The correct course of action is:",
      "options": [
        "A. The decision cannot be changed; the original free kick must be taken",
        "B. The decision may be changed, restarting play in the correct manner",
        "C. The decision may only be changed on the advice of another match official",
        "D. The decision may only be changed if VAR intervenes"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 5.2: \"The referee may not change a restart decision on realising that it is incorrect or on the advice of another match official if play has restarted...\" — i.e. before play restarts, the referee may change the decision."
    }
  },
  {
    "id": 22,
    "law": "Law 5",
    "type": "single",
    "difficulty": 4,
    "answer": [
      1
    ],
    "zh": {
      "q": "裁判员对犯规适用有利原则（advantage）后，下列说法正确的是：",
      "options": [
        "A. 必须等到下一次死球时才能对原犯规执行纪律处罚",
        "B. 若需出黄/红牌的犯规，则在下一次死球时执行；但若该犯规为 DOGSO（剥夺明显进球机会），则有利后只警告该队员",
        "C. 适用有利原则后，对原犯规一概不再出牌",
        "D. 适用有利后必须立即停止比赛并补充执行纪律处罚"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12：若裁判员对会出黄/红牌的犯规判有利，应在下一次死球时执行纪律处分。但有两个例外：(1) 若犯规为 DOGSO，则因有利\"补救\"了进球机会，只警告该队员（黄牌，非体育行为）；(2) 若犯规为阻断有希望的进攻（SPA），则不出牌。"
    },
    "en": {
      "q": "Regarding the application of advantage, which statement is correct?",
      "options": [
        "A. Cards for the original offence must wait until the next stoppage in all cases",
        "B. Cautionable/sending-off offences should result in the card at the next stoppage; however, if the offence was DOGSO and advantage is played and a goal is scored, the offender is only cautioned",
        "C. After advantage, no disciplinary action is taken at all",
        "D. After advantage, play must be stopped immediately to issue the card"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12: When advantage is applied for a cautionable/sending-off offence, the disciplinary sanction must be applied at the next stoppage. Exception: if the offence was DOGSO and advantage led to a goal-scoring opportunity being preserved, the offender is only cautioned for unsporting behaviour (not sent off). If the offence was stopping a promising attack (SPA), no card is given when advantage is played."
    }
  },
  {
    "id": 23,
    "law": "Law 5",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      2,
      4
    ],
    "zh": {
      "q": "下列哪些情形裁判员有权暂停或终止（abandon）比赛？",
      "options": [
        "A. 天气恶劣，雷电出现导致比赛不安全",
        "B. 场地光线不足无法继续",
        "C. 观众投掷物品击中比赛官员或队员，情况严重",
        "D. 某队球员对判罚普遍不满但未发生冲突",
        "E. 一队队员减少至 6 名或以下"
      ],
      "explain": "Law 5：A、B、C 均为 IFAB Law 5 明文列举的 outside interference 情形；E 为 Law 3.1 规定的\"少于 7 人\"必须终止情况。D 不构成终止比赛理由——队员对判罚的一般不满应通过纪律手段（出牌、警告）处理，而非终止比赛。"
    },
    "en": {
      "q": "Which of the following situations may give the referee grounds to suspend or abandon the match?",
      "options": [
        "A. Severe weather, lightning making play unsafe",
        "B. Insufficient lighting to continue",
        "C. Spectators throwing objects that strike a match official or player, causing serious concern",
        "D. General dissatisfaction by a team with decisions, but no confrontation occurs",
        "E. A team is reduced to 6 or fewer players"
      ],
      "explain": "Law 5: A, B, C — explicit examples of outside interference under Law 5; E — Law 3.1 minimum number (fewer than 7 means the match cannot continue). D does not justify abandonment — general dissatisfaction is addressed through cautions/sending-off, not by abandoning the match."
    }
  },
  {
    "id": 24,
    "law": "Law 5",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      1,
      2
    ],
    "zh": {
      "q": "关于裁判员出牌权对球队官员（team officials）的适用，下列说法正确的是：",
      "options": [
        "A. 自 2019/20 赛季起，球队官员也可被出黄/红牌",
        "B. 球队官员被罚出场后，应离开场地及其附近区域，包括技术区",
        "C. 如无法识别具体犯规的官员，由该队主教练承担处罚",
        "D. 球队官员的两张黄牌不会自动升级为红牌（与队员不同）",
        "E. 仅球员可以因 \"using offensive, insulting or abusive language\" 被罚下，官员不适用"
      ],
      "explain": "Law 5 / Law 12：A 对——2019/20 起官员可出牌；B 对——被罚下的官员须离开场地附近（包括技术区）；C 对——犯规官员无法识别时，处罚由场上最资深教练承担；D 错——球队官员两张黄牌同样升级为红牌；E 错——官员同样适用 OFINABUS 红牌条款。"
    },
    "en": {
      "q": "Regarding the referee's authority to issue cards to team officials, which statements are correct?",
      "options": [
        "A. Since 2019/20, team officials may also be shown yellow/red cards",
        "B. A team official who is sent off must leave the field and its immediate surroundings, including the technical area",
        "C. If the offending official cannot be identified, the senior coach present in the technical area receives the sanction",
        "D. Two cautions for a team official do not automatically lead to a sending-off (unlike for players)",
        "E. Only players may be sent off for using offensive, insulting or abusive language; team officials are exempt"
      ],
      "explain": "Law 5 / Law 12: A correct — since 2019/20, officials may be carded; B correct; C correct — if the offender cannot be identified, the senior coach takes the sanction; D incorrect — two cautions also result in a sending-off; E incorrect — officials are equally subject to OFINABUS red card."
    }
  },
  {
    "id": 25,
    "law": "Law 6",
    "type": "single",
    "difficulty": 1,
    "answer": [
      2
    ],
    "zh": {
      "q": "助理裁判员的主要职责不包括下列哪一项？",
      "options": [
        "A. 示意球的全部越出边线、底线",
        "B. 示意越位犯规",
        "C. 直接判罚禁区内的犯规并示意罚球点球",
        "D. 示意发界外球、角球、球门球的方向"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 6.2：助理裁判员协助主裁判员控制比赛，主要职责为示意球的出界、越位、发界/角/门球方向、替换队员申请等。但**判罚决定的最终权力属于主裁判员**——助理裁判员不直接判罚，仅以旗示和沟通提供信息。"
    },
    "en": {
      "q": "Which of the following is NOT a primary duty of the assistant referees?",
      "options": [
        "A. Indicate when the whole of the ball passes out of the field of play across the touchline or goal line",
        "B. Indicate offside offences",
        "C. Directly award fouls inside the penalty area and signal for a penalty kick",
        "D. Indicate the direction for throw-ins, corner kicks and goal kicks"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 6.2: Assistant referees assist the referee by signalling ball-out-of-play, offside, restart direction, substitution requests, etc. The final decision on facts is the referee's — assistant referees do not award fouls directly."
    }
  },
  {
    "id": 26,
    "law": "Law 6",
    "type": "single",
    "difficulty": 2,
    "answer": [
      0
    ],
    "zh": {
      "q": "第四官员（4th official）的职责包括下列哪一项？",
      "options": [
        "A. 在替补队员入场前检查其装备",
        "B. 在罚球区内判定犯规",
        "C. 直接执行纪律处罚给场上队员",
        "D. 决定何时启动 VAR 复核"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 6.3：第四官员协助裁判组工作，职责包括管理技术区秩序、监督替换程序（包括检查替补队员装备）、协助裁判员管理伤停补时、显示替换号码牌等。但第四官员**不直接判罚比赛事实，也不出牌**。"
    },
    "en": {
      "q": "Which of the following is part of the fourth official's duties?",
      "options": [
        "A. Check the equipment of substitutes before they enter the field",
        "B. Award fouls inside the penalty area",
        "C. Issue cards directly to players on the field",
        "D. Decide when to initiate a VAR review"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 6.3: The fourth official assists the refereeing team — managing the technical area, supervising substitutions (including equipment checks), assisting with added time, displaying substitution boards, etc. The fourth official does not award match facts or issue cards."
    }
  },
  {
    "id": 27,
    "law": "Law 6",
    "type": "single",
    "difficulty": 2,
    "answer": [
      3
    ],
    "zh": {
      "q": "VAR 可以介入复核的情形不包括下列哪一项？",
      "options": [
        "A. 是否进球（含进球过程中是否有犯规）",
        "B. 是否判罚球点球",
        "C. 直接红牌情形（不含第二张黄牌）",
        "D. 第二张黄牌（导致罚下）的复核"
      ],
      "explain": "IFAB Laws of the Game 2025/26, VAR Protocol：VAR 可介入的四类\"清楚明显错误或严重漏判\"事项为：(1) 进球/未进球；(2) 罚球点球/未罚球点球；(3) 直接红牌（不含第二张黄牌）；(4) 处罚队员错误（mistaken identity）。**第二张黄牌不在 VAR 介入范围内**。"
    },
    "en": {
      "q": "Which of the following is NOT a situation in which VAR may intervene?",
      "options": [
        "A. Goal/no goal (including offences during the build-up)",
        "B. Penalty kick / no penalty kick decisions",
        "C. Direct red card incidents (not second yellow)",
        "D. Second yellow card (leading to a sending-off)"
      ],
      "explain": "IFAB Laws of the Game 2025/26, VAR Protocol: VAR may intervene for four 'clear and obvious errors or serious missed incidents': (1) goal/no goal; (2) penalty/no penalty; (3) direct red card (not second yellow); (4) mistaken identity. **Second yellow card is not reviewable**."
    }
  },
  {
    "id": 28,
    "law": "Law 6",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "VAR 协议中，主裁判员决定到场边显示屏复核（OFR）时使用的手势是：",
      "options": [
        "A. 双手举过头顶画圆",
        "B. 食指点向耳机后再用双手画出一个矩形（电视屏幕形状）",
        "C. 单手指向 VAR 室",
        "D. 鸣哨三声后向场地中央走去"
      ],
      "explain": "VAR Protocol：主裁判员决定进行场边复核时，应在比赛已停止的情况下，用一只手指向耳机表示与 VAR 沟通，然后用双手描绘一个矩形（电视屏幕）形状，表明将进行 \"on-field review\"。"
    },
    "en": {
      "q": "When the referee decides to conduct an on-field review (OFR), the signal is:",
      "options": [
        "A. Both arms raised in a circle",
        "B. One finger pointing at the earpiece, then both hands drawing a rectangle (TV screen)",
        "C. One hand pointing at the VAR room",
        "D. Three short whistle blasts followed by walking to the centre"
      ],
      "explain": "VAR Protocol: The referee, while play is stopped, points one finger at the earpiece (to indicate communication with the VAR) and then traces a rectangle with both hands to signal an on-field review."
    }
  },
  {
    "id": 29,
    "law": "Law 6",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      2,
      4
    ],
    "zh": {
      "q": "下列关于 VAR 介入流程的说法，哪些是正确的？",
      "options": [
        "A. VAR 检查所有进球、罚球点球判罚情形，无需主裁判员请求",
        "B. VAR 可仅与主裁判员沟通后由主裁判员直接做出决定，无需场边复核",
        "C. 主裁判员可拒绝 VAR 的建议",
        "D. VAR 介入后，主裁判员必须前往场边显示屏复核",
        "E. VAR 复核期间，主裁判员可让球员在中圈附近等待"
      ],
      "explain": "VAR Protocol：A 对——VAR 自动检查所有进球、罚球点球、红牌、辨人情形（\"silent check\"）；B 对——事实类决定（如越位位置、球出界）可仅与 VAR 沟通后判定，无需 OFR；C 对——主裁判员有最终决定权，可拒绝建议；D 错——OFR 只用于主观判断类情形（如犯规性质），事实类不需要；E 对——比赛暂停时球员通常在中圈附近等待。"
    },
    "en": {
      "q": "Which of the following statements about VAR intervention are correct?",
      "options": [
        "A. VAR automatically checks all goal, penalty and red card situations without the referee's request",
        "B. For factual decisions, VAR may communicate directly with the referee without an on-field review",
        "C. The referee may reject VAR's advice",
        "D. Once VAR intervenes, the referee must go to the pitchside monitor",
        "E. During a VAR review, players are typically held around the centre circle"
      ],
      "explain": "VAR Protocol: A correct — silent check on all goal, penalty, red card and mistaken identity incidents; B correct — factual decisions (offside line, ball-out) may be made via VAR communication only; C correct — the referee has final authority; D incorrect — OFR is only required for subjective judgement situations; E correct."
    }
  },
  {
    "id": 30,
    "law": "Law 6",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      1,
      3,
      4
    ],
    "zh": {
      "q": "下列哪些情形助理裁判员应放下旗子（不再继续举旗）？",
      "options": [
        "A. 攻方队员处于越位位置但未参与该次进攻",
        "B. 主裁判员已发现该犯规并停止比赛",
        "C. 旗示后，攻方队员重新回到平行或越位位置之后",
        "D. 球已离开比赛场地",
        "E. 助理裁判员意识到自己旗示有误"
      ],
      "explain": "Law 6 Practical Guidelines：A 错——攻方处于越位位置但未参与时应**不举旗**；B 对——主裁判员已停止比赛，无需继续举旗；C 错——越位时刻已发生，回到平行位置不能\"取消\"该次越位；D 对——球出界时旗示状态结束；E 对——助理裁判员识别旗示错误时应放下旗并尽快与主裁判员沟通。"
    },
    "en": {
      "q": "In which of the following situations should the assistant referee lower the flag?",
      "options": [
        "A. An attacker in an offside position is not involved in the play",
        "B. The referee has noticed the offence and stopped play",
        "C. The attacker subsequently returns to a level or onside position",
        "D. The ball has gone out of play",
        "E. The assistant realises the flag was raised in error"
      ],
      "explain": "Law 6 Practical Guidelines: A incorrect — for an attacker in an offside position not involved in play, the flag should not be raised in the first place; B correct; C incorrect — once the offside position is determined at the moment of the team-mate's touch, returning to onside does not cancel it; D correct — when the ball is out of play, the flag is lowered; E correct."
    }
  },
  {
    "id": 31,
    "law": "Law 6",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      1,
      2
    ],
    "zh": {
      "q": "下列关于裁判组之间沟通和决定优先级的说法，哪些是正确的？",
      "options": [
        "A. 比赛重启后，无论裁判员是否得到其他比赛官员的提醒，已做的判罚不可改变",
        "B. 若另一比赛官员在比赛重启前已尝试告知主裁判员某犯规，相关纪律处分（出牌）可在重启后追加",
        "C. 若主裁判员失能，由助理裁判员/第四官员临时接管比赛",
        "D. 助理裁判员有权直接执行纪律处罚给队员",
        "E. 第四官员可代替主裁判员做出场边显示屏复核（OFR）的决定"
      ],
      "explain": "Law 5 + Law 6：A 错——重启后判罚一般不可改变，但 Law 12.3 规定的例外情形（其他比赛官员在重启前已识别并尝试告知）可追加纪律处分；B 对——这正是上述例外；C 对——主裁判员失能时其他比赛官员临时接管；D 错——助理裁判员**不能直接出牌**，所有出牌决定由主裁判员做出；E 错——OFR 必须由主裁判员本人完成。"
    },
    "en": {
      "q": "Which of the following statements about communication and decision priority among match officials are correct?",
      "options": [
        "A. Once play has restarted, decisions cannot be changed under any circumstances",
        "B. If another match official has tried to inform the referee of an offence before the restart, the associated disciplinary action (card) may still be applied after the restart",
        "C. If the referee is incapacitated, the assistant referee or fourth official temporarily takes charge",
        "D. The assistant referee may issue cards directly to players",
        "E. The fourth official may conduct on-field reviews (OFR) on the referee's behalf"
      ],
      "explain": "Law 5 + Law 6: A incorrect — generally not changeable, but Law 12.3 allows disciplinary action to be added when another official had tried to inform the referee before the restart; B correct; C correct; D incorrect — only the referee issues cards; E incorrect — OFR must be conducted by the referee in person."
    }
  },
  {
    "id": 32,
    "law": "Law 7",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "一场标准比赛分为多少节，每节多少分钟？",
      "options": [
        "A. 2 节，每节 40 分钟",
        "B. 2 节，每节 45 分钟",
        "C. 3 节，每节 30 分钟",
        "D. 4 节，每节 22.5 分钟"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 7.1：比赛分上下半场（two equal halves），每半场 45 分钟。**经裁判员和两队队长在比赛开始前一致同意，可缩短每半场时长**（如青少年比赛常用）。"
    },
    "en": {
      "q": "A standard match consists of how many periods, of what duration?",
      "options": [
        "A. 2 halves of 40 minutes each",
        "B. 2 halves of 45 minutes each",
        "C. 3 thirds of 30 minutes each",
        "D. 4 quarters of 22.5 minutes each"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 7.1: Two equal halves of 45 minutes. By agreement between the referee and both teams before kick-off, the duration of each half may be reduced (e.g. for youth football)."
    }
  },
  {
    "id": 33,
    "law": "Law 7",
    "type": "single",
    "difficulty": 2,
    "answer": [
      2
    ],
    "zh": {
      "q": "中场休息时间最长不得超过多少分钟？",
      "options": [
        "A. 10 分钟",
        "B. 12 分钟",
        "C. 15 分钟",
        "D. 20 分钟"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 7.2：中场休息（half-time interval）不得超过 15 分钟。简短的饮水/降温休息（cooling break，最长 1 分钟）和医疗休息（drinks break，最长 3 分钟）由比赛规程规定。"
    },
    "en": {
      "q": "The maximum duration of the half-time interval is:",
      "options": [
        "A. 10 minutes",
        "B. 12 minutes",
        "C. 15 minutes",
        "D. 20 minutes"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 7.2: Half-time interval must not exceed 15 minutes. Short cooling breaks (max 1 minute) and drinks breaks (max 3 minutes) are governed by competition rules."
    }
  },
  {
    "id": 34,
    "law": "Law 7",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "zh": {
      "q": "下列哪些情形应由裁判员计入伤停补时（allowance for time lost）？",
      "options": [
        "A. 替换队员所用时间",
        "B. 对受伤队员的处理时间",
        "C. 队员故意拖延时间",
        "D. 进球后庆祝所占的时间",
        "E. 比赛中适用 VAR 复核所占的时间"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 7.3：每半场结束时，对损失时间的补偿应包括：替换、对受伤队员的评估和搬离、拖延时间、纪律处分、医疗或饮水暂停、VAR 复核、进球庆祝等。所有上述情形均应计入补时。裁判员有最终决定权。"
    },
    "en": {
      "q": "Which of the following time losses must the referee add as 'allowance for time lost' at the end of each half?",
      "options": [
        "A. Time taken for substitutions",
        "B. Time taken assessing or removing injured players",
        "C. Time-wasting by players",
        "D. Time taken for goal celebrations",
        "E. Time taken for VAR reviews"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 7.3: Allowance for time lost includes substitutions, assessment/removal of injured players, time-wasting, disciplinary sanctions, medical/cooling/drinks breaks, VAR reviews, goal celebrations, etc. The referee has the final decision on the amount."
    }
  },
  {
    "id": 35,
    "law": "Law 8",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "开球（kick-off）时下列哪一项是正确的？",
      "options": [
        "A. 球必须向前踢方可进入比赛",
        "B. 开球队员可向任何方向踢球，球被踢动即为比赛中",
        "C. 开球的队员可立即第二次触球",
        "D. 开球时进球无效，必须经过其他队员触球后才有效"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 8.1：开球时球必须静止于中线点上；裁判员鸣哨后球被踢动并清楚移动（kicked and clearly moves）即为比赛中；球**可以向任何方向**踢（2016 年规则修改前要求向前）。开球队员在球被另一队员触及前不得第二次触球。开球可以直接进球（对方球门）。"
    },
    "en": {
      "q": "Regarding the kick-off, which statement is correct?",
      "options": [
        "A. The ball must be kicked forward to be in play",
        "B. The ball may be kicked in any direction; it is in play once kicked and clearly moves",
        "C. The kicker may immediately touch the ball a second time",
        "D. A goal scored directly from the kick-off is invalid; another player must touch the ball first"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 8.1: The ball must be stationary on the centre mark; after the referee's signal, it is in play once it is kicked and clearly moves. The ball **may be kicked in any direction** (the 'forward' requirement was removed in 2016). The kicker may not touch it again until another player has touched it. A goal may be scored directly from the kick-off against the opposing team."
    }
  },
  {
    "id": 36,
    "law": "Law 8",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "25/26 赛季新规：当比赛因故被坠球（dropped ball）恢复，若球停止时位于罚球区内，球应坠给谁？",
      "options": [
        "A. 进攻方任意一名场上队员",
        "B. 防守方守门员在罚球区内",
        "C. 控球时机会更大的一方",
        "D. 最后触球的一方"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 8.2 (修改)：球在罚球区内停止时，**坠球必须坠给防守方守门员**（在罚球区内进行）。若球在罚球区外停止，则坠给将获得球权的一方；如不清楚则坠给最后触球的一方。坠球位置为球停止时的位置。"
    },
    "en": {
      "q": "Under the 2025/26 Law change, when play is restarted with a dropped ball and the ball was inside the penalty area when play was stopped, the ball is dropped for:",
      "options": [
        "A. Any player of the attacking team",
        "B. The defending team's goalkeeper, in their penalty area",
        "C. The team more likely to gain possession",
        "D. The team that last touched the ball"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 8.2 (revised): If the ball was inside the penalty area when play was stopped, the ball **is dropped for the defending team goalkeeper in their penalty area**. If outside the penalty area, the ball is dropped for a player of the team that has or would have gained possession (or, if unclear, the team that last touched it). The drop is at the position where play was stopped."
    }
  },
  {
    "id": 37,
    "law": "Law 8",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      2,
      3
    ],
    "zh": {
      "q": "下列关于坠球（dropped ball）的规定，哪些是正确的？",
      "options": [
        "A. 坠球时所有队员（除接球队员外）必须距球至少 4 米",
        "B. 坠球时球可由任何一方队员接球",
        "C. 坠球后球必须触地后才为比赛中",
        "D. 直接由坠球进入球门：若进入对方球门则无效，重新坠球；若进入本方球门，判对方角球",
        "E. 坠球前裁判员可与队员协商接球队员人选"
      ],
      "explain": "Law 8.2：A 对——其他队员须 ≥ 4 米；B 错——坠球只能由 Law 8.2 指定的一方一名队员接球（不是任何一方）；C 对——球触地后为比赛中；D 对——直接由坠球进入任一球门无效，进入对方球门则重新坠球，进入本方球门则判对方角球；E 错——接球队员由规则确定，裁判员不与队员协商。"
    },
    "en": {
      "q": "Which of the following statements about the dropped ball are correct?",
      "options": [
        "A. All players (other than the player to whom the ball is dropped) must be at least 4 m from the ball",
        "B. Any player from either team may take possession of the dropped ball",
        "C. The ball is in play when it touches the ground",
        "D. If the ball enters either goal directly from the drop: void into the opponent's goal (re-drop); if into one's own goal, the opponent is awarded a corner kick",
        "E. The referee may consult players to choose who receives the dropped ball"
      ],
      "explain": "Law 8.2: A correct — others must be ≥4 m away; B incorrect — only the player designated by Law 8.2 receives it; C correct — the ball is in play when it touches the ground; D correct; E incorrect — the receiving player is determined by the Law, not negotiation."
    }
  },
  {
    "id": 38,
    "law": "Law 9",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "比赛进行中，球击中场上裁判员后弹入球门，下列处理正确的是：",
      "options": [
        "A. 进球有效",
        "B. 进球无效，以坠球恢复比赛",
        "C. 进球有效，但需 VAR 确认",
        "D. 进球无效，由防守方踢球门球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 9.1（2019 年修改后规则）：如果球触及比赛官员后\"a team starts a promising attack\"、\"the ball goes directly into the goal\" 或 \"the team in possession of the ball changes\"，则比赛停止，以坠球恢复。即使球进入球门，**进球无效**。"
    },
    "en": {
      "q": "During play, the ball strikes a referee on the field and rebounds into the goal. The correct course of action is:",
      "options": [
        "A. Goal awarded",
        "B. Goal disallowed; restart with a dropped ball",
        "C. Goal awarded but requires VAR confirmation",
        "D. Goal disallowed; restart with a goal kick"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 9.1 (revised 2019): If the ball touches a match official and: (a) a team starts a promising attack, (b) the ball goes directly into the goal, or (c) the team in possession changes — play is stopped and restarted with a dropped ball. **The goal does not count.**"
    }
  },
  {
    "id": 39,
    "law": "Law 9",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "球的全部从地面或空中越过球门线或边线后又回到场内，球的状态是：",
      "options": [
        "A. 仍在比赛中（如未被裁判员鸣哨）",
        "B. 已出界，不在比赛中",
        "C. 由裁判员视情况判定",
        "D. 若未触地则视为未出界"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 9.1：球的**全部**（whole of the ball）越过边线或底线（无论地面还是空中），即为出界（out of play）；裁判员鸣哨与否不影响这一事实。"
    },
    "en": {
      "q": "After the whole of the ball passes over the touchline or goal line (in the air or on the ground), the ball returns to the field. The status of the ball is:",
      "options": [
        "A. Still in play (if the referee has not blown the whistle)",
        "B. Out of play",
        "C. Determined by the referee depending on circumstances",
        "D. Considered still in play if it did not touch the ground"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 9.1: When the **whole** of the ball passes over the touchline or goal line (in the air or on the ground), the ball is out of play. The referee's whistle is not required to make this so."
    }
  },
  {
    "id": 40,
    "law": "Law 9",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      2,
      4
    ],
    "zh": {
      "q": "下列哪些情形下球仍处于比赛中（in play）？",
      "options": [
        "A. 球从角旗弹回场内",
        "B. 球击中门框/横梁后弹回场内",
        "C. 球击中场上裁判员后停留在场内，且未导致进球或控球权改变",
        "D. 球击中场内的助理裁判员后弹出底线",
        "E. 球的一部分越过边线但球的部分仍在场内"
      ],
      "explain": "Law 9：A 对——角旗杆是场地组成部分，球击中其上仍在比赛中；B 对——门柱/横梁同理；C 对——球击中裁判员且未触发\"promising attack/换控球权/进球\"三种例外情形时，球仍在比赛中；D 错——球已完全越过底线（无论是否经过比赛官员），即出界；E 对——必须球的**全部**越过线方为出界。"
    },
    "en": {
      "q": "In which of the following situations is the ball still in play?",
      "options": [
        "A. The ball rebounds from a corner flagpost into the field",
        "B. The ball rebounds from the goalposts or crossbar into the field",
        "C. The ball touches a match official on the field and stays on the field, without triggering a promising attack or change of possession",
        "D. The ball strikes the assistant referee on the field and goes out across the goal line",
        "E. Part of the ball crosses the touchline but part is still inside the field"
      ],
      "explain": "Law 9: A correct — corner flagposts are part of the field of play; B correct — goalposts/crossbar likewise; C correct — when no exception (Law 9.1) is triggered; D incorrect — the whole of the ball crossed the goal line, regardless of officials touching it; E correct — only when the whole of the ball crosses does it go out of play."
    }
  },
  {
    "id": 41,
    "law": "Law 10",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "踢球决胜（penalty shoot-out）的相关规定，下列正确的是：",
      "options": [
        "A. 每队最少 5 名队员主罚，每队可换上指定的\"踢球决胜专用替补门将\"",
        "B. 决胜阶段一方比另一方少一名队员时，多的一方应减少一名队员，使两队人数相等",
        "C. 踢球决胜中球员不得换位，包括守门员",
        "D. 踢球决胜阶段不允许进行任何换人"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 10.3：踢球决胜阶段两队队员数应相等——若一方多于另一方，应将多余队员排除（\"reduction\"原则）；守门员可被替换；踢球决胜前未替换完毕的换人名额可在踢球决胜过程中使用（如守门员受伤）。"
    },
    "en": {
      "q": "Regarding the penalty shoot-out (kicks from the penalty mark), which statement is correct?",
      "options": [
        "A. Each team must use 5 designated kickers, and may bring on a designated 'shoot-out goalkeeper'",
        "B. If one team has more players than the other at the start of the shoot-out, the team with more must reduce to equal the smaller team",
        "C. No substitutions or position changes are allowed during the shoot-out, including the goalkeeper",
        "D. No substitutions are allowed during the shoot-out"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 10.3: Teams must have equal numbers in the shoot-out — the team with more must reduce ('reduction'). The goalkeeper may be replaced. Unused substitution opportunities may be used during the shoot-out (e.g. for an injured goalkeeper)."
    }
  },
  {
    "id": 42,
    "law": "Law 10",
    "type": "single",
    "difficulty": 3,
    "answer": [
      0
    ],
    "zh": {
      "q": "踢球决胜中守门员在主罚队员触球前明显提前从球门线移出，主罚队员射门未中，下列处理正确的是：",
      "options": [
        "A. 罚球点球无效，重踢，并警告（黄牌）守门员",
        "B. 罚球点球未中即结束该轮",
        "C. 罚球点球未中，但因守门员违规可警告，不重踢",
        "D. 由对方再罚一球作为补偿"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.2 / Law 10.3：踢球决胜中适用 Law 14 的罚球点球程序。守门员在球被踢出前**至少一只脚的部分**必须接触或保持与球门线齐平。守门员违规且未进球时——重踢罚球点球，并对守门员**首次违规警告（黄牌）**。"
    },
    "en": {
      "q": "During a penalty shoot-out, the goalkeeper clearly moves off the goal line before the kick is taken; the kick is missed. The correct course of action is:",
      "options": [
        "A. The kick is retaken, and the goalkeeper is cautioned (yellow card) for the first offence",
        "B. The miss stands; that round ends",
        "C. The miss stands; the goalkeeper may be cautioned, but no retake",
        "D. The opposing team is awarded an extra kick as compensation"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.2 / Law 10.3: At least part of one foot of the goalkeeper must touch or be in line with the goal line at the moment the ball is kicked. If the goalkeeper offends and the kick is missed — retake, and **caution the goalkeeper (yellow card)** for the first offence."
    }
  },
  {
    "id": 43,
    "law": "Law 10",
    "type": "single",
    "difficulty": 4,
    "answer": [
      0
    ],
    "zh": {
      "q": "踢球点球决胜阶段（共 5 轮主罚），A 队第 1 轮罚中，B 队第 1 轮罚失；A 队第 2 轮罚失，B 队第 2 轮罚中；A 队第 3 轮罚中，B 队第 3 轮罚中；A 队第 4 轮罚失，B 队第 4 轮罚中。下列处理正确的是：",
      "options": [
        "A. 决胜尚未结束，必须继续踢第 5 轮",
        "B. 决胜结束，B 队取胜（B 已无法被追上）",
        "C. 决胜结束，A 队取胜",
        "D. 此时 A 队已无翻盘可能，B 队不必踢第 5 轮"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 10.3：踢球点球决胜可\"提前结束\"的条件是一方已不可能被追上。4 轮后 A 进 2 失 2、B 进 3 失 1。**A 第 5 轮如果罚中，可追到 3:3 平**，此时 B 第 5 轮罚失则进入 sudden death，B 罚中则 4:3 B 胜——所以 B 无法仅凭领先一球就提前胜出，必须继续踢第 5 轮。"
    },
    "en": {
      "q": "In a penalty shoot-out (5 rounds), the scores are: Team A round 1 scored, Team B missed; A round 2 missed, B scored; A round 3 scored, B scored; A round 4 missed, B scored. The correct course of action is:",
      "options": [
        "A. The shoot-out is not yet decided; round 5 must be taken",
        "B. The shoot-out ends; Team B wins (B cannot be caught)",
        "C. The shoot-out ends; Team A wins",
        "D. Team A cannot recover; Team B does not need to take round 5"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 10.3: A shoot-out ends early only when one team cannot possibly be caught. After 4 rounds: A scored 2, missed 2; B scored 3, missed 1. **If A scores round 5, the score becomes 3:3 (level)** — B's round 5 miss would lead to sudden death, and a B make would seal 4:3. So B cannot win merely by being one ahead — round 5 must be taken."
    }
  },
  {
    "id": 44,
    "law": "Law 11",
    "type": "single",
    "difficulty": 1,
    "answer": [
      2
    ],
    "zh": {
      "q": "下列哪一种情形下队员**一定不**处于越位位置（not in an offside position）？",
      "options": [
        "A. 攻方队员位于对方半场，且任何身体可触球部位比球更接近对方球门线",
        "B. 攻方队员位于对方半场，且任何身体可触球部位比对方倒数第二名队员更接近对方球门线",
        "C. 攻方队员位于本方半场（含中线上）",
        "D. 攻方队员位于对方半场，与对方倒数第二名队员齐平但比球更前"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.1：队员位于**本方半场（含中线上）**永远不在越位位置。A、B 是越位位置成立的部分要件；D 中\"与对方倒数第二名齐平\"虽不构成越位位置，但\"比球更前\"会触发越位位置成立——本题选项 D 中两个条件相互独立，\"齐平\"使越位不成立，但\"比球更前\"使越位成立——题目意图测试基础认识，故 C 是最稳妥、最直接的答案。"
    },
    "en": {
      "q": "In which of the following situations is a player NOT in an offside position?",
      "options": [
        "A. An attacker in the opponents' half with any part of the body that can play the ball nearer to the opponents' goal line than the ball",
        "B. An attacker in the opponents' half with any part of the body that can play the ball nearer to the opponents' goal line than the second-last opponent",
        "C. An attacker in their own half (including on the halfway line)",
        "D. An attacker in the opponents' half, level with the second-last opponent but nearer to the goal line than the ball"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.1: A player in their own half (including the halfway line) is never in an offside position. A and B describe partial offside-position criteria. Being level with the second-last opponent does not make a player offside, but in D the attacker is also nearer to the goal line than the ball, which would still place them in an offside position — so C is the most direct correct answer."
    }
  },
  {
    "id": 45,
    "law": "Law 11",
    "type": "single",
    "difficulty": 1,
    "answer": [
      2
    ],
    "zh": {
      "q": "判断越位位置时，下列哪一身体部位**不**计入：",
      "options": [
        "A. 头部",
        "B. 躯干",
        "C. 手臂（包括到腋下的部分）",
        "D. 脚"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.1：判断越位位置仅以\"可合法触球的身体部位\"为准。手和手臂（**包括到腋下**）不计入。即头、躯干、腿、脚均算，但手臂（到腋下）不算。守门员同样适用此规则。"
    },
    "en": {
      "q": "Which part of the body is NOT considered when determining offside position?",
      "options": [
        "A. Head",
        "B. Torso",
        "C. Hands and arms (including up to the bottom of the armpit)",
        "D. Feet"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.1: Offside position is determined using parts of the body with which a player can legally play the ball. The hands and arms (including up to the bottom of the armpit) **are excluded**. Head, torso, legs and feet are included. The same applies to goalkeepers."
    }
  },
  {
    "id": 46,
    "law": "Law 11",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员处于越位位置，但同伴的射门被对方守门员扑救后弹至该越位位置队员脚下，他随后将球踢入球门，下列处理正确的是：",
      "options": [
        "A. 进球有效，因为防守球员触球了",
        "B. 进球无效，判越位",
        "C. 进球有效，但需 VAR 确认",
        "D. 由防守方踢任意球，不出牌"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2：处于越位位置的队员**从扑救（save）中获益**仍属越位犯规。\"Save\" 定义为防守队员为阻止球进入球门而做出的动作。但若是防守队员**故意做出动作触球（deliberate play）**——不含 save——则越位位置队员重新合法。这是 2020 年起的明确区分。"
    },
    "en": {
      "q": "A player in an offside position receives the ball after a team-mate's shot has been saved by the goalkeeper, and scores. The correct course of action is:",
      "options": [
        "A. Goal awarded — the defender touched the ball",
        "B. Goal disallowed for offside",
        "C. Goal awarded but requires VAR confirmation",
        "D. Indirect free kick for the defending team; no card"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2: A player in an offside position is offside if they gain an advantage by playing the ball that has rebounded or been **saved** by a goalkeeper. A 'save' is when a defender attempts to prevent the ball entering the goal. A save does NOT reset the offside; only a defender's **deliberate play** (not a save) does."
    }
  },
  {
    "id": 47,
    "law": "Law 11",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员处于越位位置，对方防守队员主动出脚将球清出但球被该越位位置队员获得，下列处理正确的是：",
      "options": [
        "A. 越位犯规",
        "B. 不构成越位犯规（防守队员的主动有意触球重置了越位）",
        "C. 视防守队员主观意图判定",
        "D. 不犯规但由防守方踢任意球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2：**防守队员故意有意做出动作触球（deliberate play，非 save）**——例如试图传球、清球或带球——会\"重置\"越位状态。该越位位置队员从此次有意触球中获得球权不构成越位犯规。"
    },
    "en": {
      "q": "A defender deliberately plays the ball (e.g. clears it), and the ball is then received by an attacker who was in an offside position. The correct course of action is:",
      "options": [
        "A. Offside offence",
        "B. No offside offence — the defender's deliberate play 'resets' the offside",
        "C. Subject to the defender's subjective intent",
        "D. No offence; restart with a free kick to the defending team"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2: A defender's **deliberate play** (not a save) — attempting to pass, clear or control — 'resets' the offside, and the previously offside-position attacker does not commit an offside offence when receiving the ball from such a deliberate play."
    }
  },
  {
    "id": 48,
    "law": "Law 11",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员处于越位位置但未参与该次进攻（既未触球，未阻挡对方视线，未影响对方处理球的能力），裁判员应：",
      "options": [
        "A. 鸣哨判越位犯规",
        "B. 让比赛继续，因不构成越位犯规",
        "C. 警告该队员",
        "D. 与助理裁判员协商后再决定"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2：**越位位置本身不犯规**。仅当处于越位位置的队员在球被同伴触及/踢出时\"参与了主动比赛（active play）\" 才构成越位犯规——参与方式包括：干扰比赛（触球或意图触球）、干扰对方（阻挡视线/动作或挑战球权）、从越位位置获益（如获益于反弹、扑救、有意触球等）。"
    },
    "en": {
      "q": "A player is in an offside position but is not involved in active play (does not touch the ball, does not obstruct an opponent's line of vision, does not impact an opponent's ability to play the ball). The referee should:",
      "options": [
        "A. Whistle for an offside offence",
        "B. Allow play to continue — no offside offence",
        "C. Caution the player",
        "D. Consult the assistant before deciding"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2: **Being in an offside position is not in itself an offence.** Offside is committed only when an attacker becomes 'involved in active play' — interfering with play (touching or clearly attempting to play the ball), interfering with an opponent (line of vision, challenge), or gaining an advantage (e.g. from rebound, save, or deflection)."
    }
  },
  {
    "id": 49,
    "law": "Law 11",
    "type": "single",
    "difficulty": 3,
    "answer": [
      3
    ],
    "zh": {
      "q": "下列哪一情形下，攻方队员从对方踢出的球获得球权时**不算**越位犯规？",
      "options": [
        "A. 球门球（goal kick）",
        "B. 角球（corner kick）",
        "C. 界外掷球（throw-in）",
        "D. 以上三种全部不算越位"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.3：以下三种情形**不存在越位犯规**：(1) 球门球；(2) 界外掷球；(3) 角球。即使队员处于越位位置，直接接到上述三种方式开出的球也不犯规。"
    },
    "en": {
      "q": "From which of the following restarts is there NO offside offence even if the receiving attacker is in an offside position?",
      "options": [
        "A. Goal kick",
        "B. Corner kick",
        "C. Throw-in",
        "D. All three of the above"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.3: There is no offside offence if a player receives the ball directly from: (1) a goal kick; (2) a throw-in; (3) a corner kick. Being in an offside position when receiving the ball from any of these restarts is not an offence."
    }
  },
  {
    "id": 50,
    "law": "Law 11",
    "type": "single",
    "difficulty": 3,
    "answer": [
      3
    ],
    "zh": {
      "q": "下列关于越位的描述，哪一项**错误**？",
      "options": [
        "A. 越位位置的判断时机是同伴触/踢球的瞬间",
        "B. 越位犯规由对方在犯规位置踢间接任意球恢复比赛",
        "C. 守门员与一名场上队员同属\"倒数第二名队员\"参照对象",
        "D. 队员从本方半场接到球时构成越位犯规"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.1：A 对——判断时机是\"team-mate played/touched\"瞬间；B 对——以间接任意球恢复；C 对——\"倒数第二名对方队员\"包括守门员（守门员通常是倒数第一）；D 错——位于本方半场不属于越位位置，自然不能构成越位犯规。"
    },
    "en": {
      "q": "Which of the following statements about offside is **incorrect**?",
      "options": [
        "A. Offside position is determined at the moment the ball is played or touched by a team-mate",
        "B. Offside offences are restarted with an indirect free kick to the opponents from the location of the offence",
        "C. The goalkeeper and one outfield player may both count as the 'last two opponents' for offside purposes",
        "D. A player commits an offside offence by receiving the ball while they were in their own half"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.1: A correct — moment of the team-mate's touch; B correct — indirect free kick; C correct — 'second-last opponent' may be the goalkeeper or any outfield player; D **incorrect** — a player in their own half is not in an offside position, hence cannot commit an offside offence."
    }
  },
  {
    "id": 51,
    "law": "Law 11",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员处于越位位置，与对方守门员争顶时阻挡了守门员视线但未碰球，结果球进入球门。下列处理正确的是：",
      "options": [
        "A. 进球有效",
        "B. 越位犯规，进球无效，由对方踢间接任意球",
        "C. 不构成越位但需以坠球恢复",
        "D. 进球有效但警告该队员"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2：处于越位位置的队员通过**阻挡对方视线（obstructing line of vision）**干扰对方处理球的能力，即构成\"干扰对方\"（interfering with an opponent）的越位犯规。不需要触球也算越位。"
    },
    "en": {
      "q": "A player in an offside position obstructs the goalkeeper's line of vision while contesting the ball but does not touch it; the ball enters the goal. The correct course of action is:",
      "options": [
        "A. Goal awarded",
        "B. Offside offence; goal disallowed; indirect free kick to the defending team",
        "C. No offside, but restart with a dropped ball",
        "D. Goal awarded, but caution the attacker"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2: An offside-position attacker who **obstructs the opponent's line of vision** thereby impacting the opponent's ability to play the ball commits an offside offence ('interfering with an opponent') — no touch on the ball is required."
    }
  },
  {
    "id": 52,
    "law": "Law 11",
    "type": "single",
    "difficulty": 4,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员 A 处于越位位置；同伴 B 射门，A 试图触球但未触到，球进入球门。下列处理正确的是：",
      "options": [
        "A. 进球有效，因 A 未实际触球",
        "B. 越位犯规，进球无效",
        "C. 视 A 是否影响守门员判定",
        "D. 由 VAR 决定"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2：\"干扰比赛（interfering with play）\"包括 **\"playing or touching a ball passed or touched by a team-mate\" OR \"clearly attempting to play a ball which is close to them when this action impacts on an opponent\"**——也就是说，**清晰意图触球**（即便未实际触到）也可构成越位干扰。"
    },
    "en": {
      "q": "Attacker A is in an offside position. Team-mate B shoots; A clearly attempts to play the ball but does not touch it. The ball enters the goal. The correct course of action is:",
      "options": [
        "A. Goal awarded — A did not touch the ball",
        "B. Offside offence; goal disallowed",
        "C. Subject to whether A affected the goalkeeper",
        "D. Decided by VAR"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2: 'Interfering with play' includes \"playing or touching a ball passed or touched by a team-mate\" OR \"clearly attempting to play a ball which is close to them when this action impacts on an opponent\" — a **clear attempt** can constitute interference even without contact."
    }
  },
  {
    "id": 53,
    "law": "Law 11",
    "type": "single",
    "difficulty": 4,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员处于越位位置，同伴射门击中门柱反弹后被该越位位置队员获得并射入球门。下列处理正确的是：",
      "options": [
        "A. 进球有效",
        "B. 越位犯规——从反弹中获益",
        "C. 视球反弹角度判定",
        "D. 由防守方踢任意球但不出牌"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2：处于越位位置的队员从**球反弹自门柱/横梁/裁判员**中获益，构成越位犯规。这与从防守队员\"deliberate play\"中获益不同——门柱反弹不会\"重置\"越位状态。"
    },
    "en": {
      "q": "A player in an offside position retrieves a rebound off the goalpost from a team-mate's shot and scores. The correct course of action is:",
      "options": [
        "A. Goal awarded",
        "B. Offside offence — gaining an advantage from a rebound",
        "C. Subject to the rebound angle",
        "D. Defending team free kick, no card"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 11.2: A player in an offside position gaining an advantage from a rebound off the goalposts, crossbar or a match official commits an offside offence. **Rebounds do NOT reset offside** (unlike a defender's deliberate play)."
    }
  },
  {
    "id": 54,
    "law": "Law 11",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      3
    ],
    "zh": {
      "q": "下列关于越位\"参与主动比赛\"（active play）的描述，哪些是正确的？",
      "options": [
        "A. 处于越位位置但未触球、未影响对方，不构成越位犯规",
        "B. 仅意图触球而未触及但影响对方处理球的能力，构成越位犯规",
        "C. 越位位置队员仅靠跑动不会构成越位",
        "D. 处于越位位置的队员从守门员扑救后的反弹球中获益，构成越位犯规",
        "E. 同伴传球瞬间该队员尚处于本方半场，之后跑入对方半场接球，构成越位犯规"
      ],
      "explain": "Law 11.2：A 对——越位位置≠越位犯规；B 对——意图触球并影响对方动作构成干扰；C 错——越位位置队员跑动若影响对方动作（如挑战球权、阻挡视线）也可构成干扰；D 对——从扑救反弹中获益构成越位犯规；E 错——判断时机是同伴触/踢球的**瞬间**，该瞬间该队员在本方半场，之后再跑入对方半场不构成越位。"
    },
    "en": {
      "q": "Which of the following statements about 'active play' in offside are correct?",
      "options": [
        "A. A player in an offside position who does not touch the ball or affect an opponent does not commit an offside offence",
        "B. A clear attempt to play the ball impacting an opponent's ability to play, even without contact, is an offside offence",
        "C. Mere running by a player in an offside position cannot constitute an offence",
        "D. A player in an offside position gaining an advantage from a goalkeeper's save commits an offside offence",
        "E. At the moment the team-mate plays the ball, the player is in their own half; the player then runs into the opponents' half and receives the ball — this is an offside offence"
      ],
      "explain": "Law 11.2: A correct; B correct; C incorrect — running may constitute interference if it affects an opponent's action (e.g. challenge, line of vision); D correct; E incorrect — offside is judged at the moment of the team-mate's touch; running afterwards does not retrospectively make the player offside."
    }
  },
  {
    "id": 55,
    "law": "Law 11",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      4
    ],
    "zh": {
      "q": "下列哪些情形下越位状态会被\"重置\"（即原本的越位位置队员不再因该次越位位置承担犯规责任）？",
      "options": [
        "A. 防守队员故意有意触球（deliberate play），非扑救",
        "B. 防守队员的扑救（save）",
        "C. 球击中门柱反弹后被攻方越位位置队员获得",
        "D. 球击中场上裁判员后被攻方越位位置队员获得",
        "E. 球被防守队员故意横传，但被攻方越位位置队员截获"
      ],
      "explain": "Law 11.2：A 对——防守队员\"deliberate play\"重置越位状态；B 错——save 不重置；C 错——门柱反弹不重置；D 错——裁判员触球后情形适用 Law 9.1（特殊情况下停球以坠球恢复），但越位位置队员从中获益仍可构成越位犯规；E 对——防守队员故意触球（包括横传）属于 deliberate play 重置越位。"
    },
    "en": {
      "q": "In which of the following situations is the offside 'reset' (i.e. the previously offside-position player no longer commits an offence)?",
      "options": [
        "A. A defender deliberately plays the ball (not a save)",
        "B. The goalkeeper makes a save",
        "C. The ball rebounds off the goalpost and is collected by an offside-position attacker",
        "D. The ball strikes a match official and is collected by an offside-position attacker",
        "E. A defender deliberately plays a pass to a team-mate, but it is intercepted by an offside-position attacker"
      ],
      "explain": "Law 11.2: A correct — defender's deliberate play resets the offside; B incorrect — saves do NOT reset; C incorrect — rebounds off the post do NOT reset; D incorrect — same; E correct — a deliberate pass by a defender is a deliberate play that resets the offside."
    }
  },
  {
    "id": 56,
    "law": "Law 11",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      1,
      2
    ],
    "zh": {
      "q": "下列关于\"干扰对方\"（interfering with an opponent）的越位犯规情形，哪些是正确的？",
      "options": [
        "A. 阻挡对方视线",
        "B. 挑战对方对球的控制",
        "C. 在对方明确尝试踢球的轨迹附近做出明显影响对方能力的动作",
        "D. 在对方半场内任何位置进行非触球活动",
        "E. 仅仅站在某一位置不动但被对方避让"
      ],
      "explain": "Law 11.2 \"interfering with an opponent\" 列举：(1) 阻挡视线/动作；(2) 挑战球权（challenging for the ball）；(3) 清晰尝试踢一个近距离的球并影响对方动作；(4) 做出明显影响对方触球能力的动作。**仅站立不动不构成干扰；非触球性的一般跑动不构成干扰**。"
    },
    "en": {
      "q": "Which of the following examples of 'interfering with an opponent' for offside purposes are correct?",
      "options": [
        "A. Blocking the opponent's line of vision",
        "B. Challenging an opponent for the ball",
        "C. Making a clear action that impacts the opponent's ability to play the ball as it is travelling towards them",
        "D. Any non-touching activity anywhere in the opponents' half",
        "E. Standing still in a position while the opponent goes around them"
      ],
      "explain": "Law 11.2 'interfering with an opponent' includes: (1) obstructing line of vision/movement; (2) challenging for the ball; (3) clearly attempting to play a ball close by which impacts on an opponent; (4) making an obvious action which impacts the opponent's ability to play the ball. **Standing still or general movement does not amount to interference unless an action affects the opponent.**"
    }
  },
  {
    "id": 57,
    "law": "Law 11",
    "type": "multi",
    "difficulty": 5,
    "answer": [
      0,
      2,
      3,
      4
    ],
    "zh": {
      "q": "判断越位位置时，下列说法哪些是正确的？",
      "options": [
        "A. 比较的是攻方队员的可触球部位与防守方倒数第二名队员的可触球部位",
        "B. \"倒数第二名队员\"指除守门员外位置最靠后的队员",
        "C. 守门员和一名场上队员可同时作为\"倒数两名队员\"的两个参照",
        "D. 球与攻方队员处于齐平时不算越位位置",
        "E. 在 VAR 检查越位时，使用的是同伴触球的精确帧（frame）作为时刻判定"
      ],
      "explain": "Law 11.1：A 对——比较的是双方的\"可合法触球身体部位\"；B 错——\"倒数第二名\"指**任何对方队员中位置倒数第二位的队员**，守门员通常是倒数第一，但若守门员压上则倒数第二可能是另一场上队员；C 对——两名参照可以是\"守门员 + 1 名场上队员\"也可以是\"2 名场上队员\"；D 对——与球齐平不算越位位置（且与对方倒数第二齐平也不算）；E 对——VAR 使用同伴触球时刻的精确帧进行越位线绘制。"
    },
    "en": {
      "q": "Regarding the determination of offside position, which statements are correct?",
      "options": [
        "A. The comparison is made between the attacker's parts of the body that can play the ball and the second-last defender's parts of the body that can play the ball",
        "B. 'Second-last opponent' means the outfield player furthest back (excluding the goalkeeper)",
        "C. The 'last two opponents' may be the goalkeeper plus one outfield player",
        "D. An attacker level with the ball is not in an offside position",
        "E. VAR uses the precise frame of the team-mate's touch for the offside line"
      ],
      "explain": "Law 11.1: A correct; B incorrect — 'second-last opponent' includes the goalkeeper, who is usually the last opponent; C correct; D correct — being level with the ball means not offside; E correct."
    }
  },
  {
    "id": 58,
    "law": "Law 11",
    "type": "multi",
    "difficulty": 5,
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "zh": {
      "q": "下列关于越位犯规的恢复比赛方式，哪些说法是正确的？",
      "options": [
        "A. 以间接任意球恢复比赛",
        "B. 由防守方在犯规位置（即越位犯规队员参与比赛的位置）执行",
        "C. 越位犯规位置在罚球区内时，间接任意球仍由防守方在该位置执行（在球门区内则按 Law 13 移到球门区线上离犯规点最近一点）",
        "D. 越位犯规通常不执行纪律处罚",
        "E. 同伴传球瞬间若该队员处于越位位置，但在球进入比赛后才走出越位位置参与比赛，仍按越位犯规处理"
      ],
      "explain": "Law 11.4 + Law 13：A 对——越位犯规以间接任意球恢复；B 对——犯规位置是越位位置队员参与比赛的位置（不是开始位置）；C 对——犯规位置在罚球区内时，防守方在该位置踢间接任意球（若在球门区内则按 Law 13 移到球门区线上离犯规点最近一点）；D 对——越位本身不执行纪律处罚；E 对——判断时机是同伴触/踢球瞬间，之后跑动不影响该次越位位置的认定。"
    },
    "en": {
      "q": "Which of the following statements about the restart for an offside offence are correct?",
      "options": [
        "A. Restart with an indirect free kick",
        "B. The free kick is taken by the defending team at the position where the offside-position player interfered with play",
        "C. If the offence occurred inside the penalty area, the indirect free kick may be taken inside the penalty area (or, if inside the goal area, from the goal area line parallel to the goal line, at the nearest point to where the offence occurred)",
        "D. Offside offences do not normally carry disciplinary action",
        "E. If the player was in an offside position at the moment of the team-mate's touch but only moved into the offside position to participate after the ball was played, it is still an offside offence"
      ],
      "explain": "Law 11.4 + Law 13: A correct; B correct; C correct; D correct; E correct — the moment of judgement is the team-mate's touch, and subsequent movement does not change that assessment."
    }
  },
  {
    "id": 59,
    "law": "Law 12",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "判罚直接任意球的犯规条件之一是\"使用过分力量（excessive force）\"。下列哪一项是 Law 12 对此的定义？",
      "options": [
        "A. 队员使用了任何身体接触",
        "B. 队员超过了必要的力量使用，或危及对方安全",
        "C. 队员造成对方受伤",
        "D. 队员被对方先犯规但反击力度过大"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1：直接任意球三类力度——careless（粗心，**无需出牌**）、reckless（鲁莽，**警告/黄牌**）、using excessive force（使用过分力量，\"exceeds the necessary use of force and/or endangers the safety of an opponent\"，**罚令出场/红牌**）。"
    },
    "en": {
      "q": "One of the criteria for awarding a direct free kick is the use of 'excessive force'. Which of the following is the correct IFAB definition?",
      "options": [
        "A. Any physical contact",
        "B. A player exceeds the necessary use of force and/or endangers the safety of an opponent",
        "C. The opponent is injured",
        "D. The player was fouled first but retaliated too forcefully"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1: The three levels of force for direct free kick offences are — careless (no disciplinary sanction), reckless (caution / yellow card), using excessive force (sending-off / red card). The latter is defined as 'exceeds the necessary use of force and/or endangers the safety of an opponent'."
    }
  },
  {
    "id": 60,
    "law": "Law 12",
    "type": "single",
    "difficulty": 1,
    "answer": [
      3
    ],
    "zh": {
      "q": "下列哪一项犯规以**间接任意球**恢复比赛？",
      "options": [
        "A. 推人（pushes）",
        "B. 绊摔（trips）",
        "C. 拉人（holds）",
        "D. 危险动作（plays in a dangerous manner，未造成接触）"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1 / 12.2：A、B、C 均为身体接触类犯规，判直接任意球；D \"plays in a dangerous manner\"——若未发生身体接触，则属于间接任意球犯规（典型如高抬腿但未碰人）。"
    },
    "en": {
      "q": "Which of the following offences is restarted with an INDIRECT free kick?",
      "options": [
        "A. Pushing",
        "B. Tripping",
        "C. Holding",
        "D. Playing in a dangerous manner (without contact)"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1 / 12.2: A, B, C are physical-contact offences (direct free kick). D 'playing in a dangerous manner' — without physical contact — is an indirect free kick offence (e.g. raised foot without contacting an opponent)."
    }
  },
  {
    "id": 61,
    "law": "Law 12",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "守门员在罚球区内手控球。25/26 新规下，下列哪一项**正确**？",
      "options": [
        "A. 守门员手控球超过 6 秒，由对方在罚球弧外踢间接任意球",
        "B. 守门员手控球超过 8 秒，由对方在最近的角球区踢角球",
        "C. 守门员手控球超过 8 秒，由对方踢直接任意球",
        "D. 守门员手控球超过 10 秒，由对方踢罚球点球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 (25/26 新规)：守门员在本方罚球区内手控球超过 **8 秒**，由对方在距守门员位置最近的**角球区踢角球**。这取代了旧的 6 秒间接任意球规则。一般情况下不出牌，除非守门员反复违规。"
    },
    "en": {
      "q": "Regarding the goalkeeper having the ball under control inside their penalty area, which statement is correct under the 2025/26 Laws?",
      "options": [
        "A. Holding for more than 6 seconds — indirect free kick from outside the penalty arc",
        "B. Holding for more than 8 seconds — corner kick to the opposing team, taken from the corner area nearest to the goalkeeper",
        "C. Holding for more than 8 seconds — direct free kick to the opposing team",
        "D. Holding for more than 10 seconds — penalty kick to the opposing team"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 (new in 2025/26): If the goalkeeper has control of the ball in their own penalty area for more than **8 seconds**, the opposing team is awarded a **corner kick** from the corner area nearest the goalkeeper's position. No disciplinary action unless the goalkeeper repeatedly commits the offence."
    }
  },
  {
    "id": 62,
    "law": "Law 12",
    "type": "single",
    "difficulty": 2,
    "answer": [
      0
    ],
    "zh": {
      "q": "守门员在本方罚球区内做出下列哪一动作**构成**手球违例（间接任意球）？",
      "options": [
        "A. 守门员同伴用脚故意将球传给守门员，守门员用手接球",
        "B. 守门员同伴用头将球传给守门员，守门员用手接球",
        "C. 守门员同伴用脚故意将球传给守门员，但球被对方队员触及后才被守门员用手接住",
        "D. 守门员用手扑救对方射门后，球弹起再由守门员用手接住"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.2：守门员**不得手接同伴故意用脚踢传给他的球**——A 构成手球违例（对方踢间接任意球）。B 用头传球允许（除非属规避规则的故意把戏）；C 链路被对方触球打断，可以接；D 扑救动作中球弹起再接属于同一控球过程，不算\"释放后再触\"。"
    },
    "en": {
      "q": "Which of the following actions by the goalkeeper inside their own penalty area constitutes a handball offence (indirect free kick)?",
      "options": [
        "A. A team-mate deliberately kicks the ball to the goalkeeper, who handles it",
        "B. A team-mate heads the ball to the goalkeeper, who handles it",
        "C. A team-mate deliberately kicks the ball to the goalkeeper, but an opponent touches it before the goalkeeper handles it",
        "D. The goalkeeper parries a shot, the ball bounces up, and the goalkeeper catches it"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.2: The goalkeeper **must not handle the ball when it has been deliberately kicked to them by a team-mate** — A is the handball offence (indirect free kick). B (headed by team-mate) is permitted (unless the head action is a trick to circumvent the Law); C — the chain is broken by an opponent's touch; D — within the same control sequence, not 'released then re-handled'."
    }
  },
  {
    "id": 63,
    "law": "Law 12",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "下列哪一情形应**警告（黄牌）**？",
      "options": [
        "A. 用脚一般性踢倒对方但无明显恶意",
        "B. 用鲁莽（reckless）的方式铲球",
        "C. 在战术上轻轻拉拽对方衣服阻止对方推进（SPA）",
        "D. 因身体不平衡偶然踢到对方"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1：reckless（鲁莽）——\"a player acts with disregard to the danger to, or consequences for, an opponent\"——**必须警告（黄牌）**。A 属于 careless（粗心），无需出牌；C 属于 SPA（阻断有希望的进攻），应警告但本题选 B 更典型直接；D 属于偶然，可能不构成犯规或仅 careless。"
    },
    "en": {
      "q": "Which of the following situations requires a caution (yellow card)?",
      "options": [
        "A. An ordinary trip without obvious malice",
        "B. A tackle performed in a reckless manner",
        "C. Tactically pulling the opponent's shirt to stop their advance (SPA)",
        "D. Accidentally kicking an opponent due to loss of balance"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1: Reckless — \"a player acts with disregard to the danger to, or consequences for, an opponent\" — **must be cautioned**. A is careless (no card); C is SPA (also cautionable, but B is the most direct example of recklessness); D is incidental (no card or careless)."
    }
  },
  {
    "id": 64,
    "law": "Law 12",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员对裁判员使用辱骂、侮辱性或攻击性语言（offensive, insulting or abusive language），应：",
      "options": [
        "A. 警告（黄牌）",
        "B. 罚令出场（红牌）",
        "C. 视语言程度判断",
        "D. 仅口头警告"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 - Sending-off offences：\"using offensive, insulting or abusive language and/or action(s)\" 是**强制红牌**犯规之一。对象不限于裁判员——对队友、对手、官员均适用。"
    },
    "en": {
      "q": "A player uses offensive, insulting or abusive language towards the referee. The sanction is:",
      "options": [
        "A. Caution (yellow card)",
        "B. Sending-off (red card)",
        "C. Depends on the severity of the language",
        "D. Verbal warning only"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 — Sending-off offences: \"using offensive, insulting or abusive language and/or action(s)\" — **mandatory red card**. The target need not be the referee; the rule applies equally to opponents, team-mates and officials."
    }
  },
  {
    "id": 65,
    "law": "Law 12",
    "type": "single",
    "difficulty": 3,
    "answer": [
      3
    ],
    "zh": {
      "q": "判断手球犯规（handball offence），下列哪一项**不**构成手球犯规？",
      "options": [
        "A. 队员故意用手/手臂触球",
        "B. 队员手/手臂使身体不自然扩大后触球",
        "C. 队员手/手臂位于肩膀以上的位置触球",
        "D. 球被对方踢出后击中队员紧贴身体的手臂"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1：手球犯规需满足以下任一：(1) 故意触球；(2) 手/手臂使身体\"unnaturally bigger\"后触球；(3) 手/手臂高于肩部触球（除非该位置是身体动作的合理结果）。**手臂紧贴身体且非不自然扩大时被动触球，不构成犯规**。"
    },
    "en": {
      "q": "Which of the following is NOT a handball offence?",
      "options": [
        "A. A player deliberately touches the ball with the hand/arm",
        "B. A player's hand/arm makes the body unnaturally bigger and the ball touches it",
        "C. The ball touches a player's hand/arm above the shoulder level",
        "D. The ball is kicked by an opponent and strikes the player's arm tight against the body"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.1: A handball offence requires one of: (1) deliberate touch; (2) making the body unnaturally bigger; (3) hand/arm above the shoulder line (unless the position is a legitimate consequence of the body movement). **An arm close to the body, not making it unnaturally bigger, is not an offence when touched passively.**"
    }
  },
  {
    "id": 66,
    "law": "Law 12",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "守门员将球抛起后再用手接住，是否构成手球犯规？",
      "options": [
        "A. 是，构成手球犯规，对方踢间接任意球",
        "B. 否，因守门员仍在控球状态",
        "C. 仅当守门员持球时间超过 8 秒才犯规",
        "D. 视守门员意图判断"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.2：守门员被视为 \"in control of the ball with the hands\" 的情形包括：(1) 球在双手之间或手与其他表面之间；(2) 单手或双手张开持球；(3) 在地面拍球；(4) 抛球于空中。抛起再接住属于同一控球状态，不构成手球违例。**注意：8 秒计时正常进行——若整个控球过程（含抛接）超过 8 秒，仍按 25/26 新规由对方踢角球**。"
    },
    "en": {
      "q": "The goalkeeper throws the ball up and catches it again. Is this a handball offence?",
      "options": [
        "A. Yes — handball offence; opposing team indirect free kick",
        "B. No — the goalkeeper is still in control of the ball",
        "C. Only an offence if held longer than 8 seconds",
        "D. Depends on the goalkeeper's intent"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.2: A goalkeeper is 'in control of the ball with the hand' when: (1) the ball is between their hands or between a hand and a surface; (2) holding it on an open hand; (3) bouncing it on the ground; (4) throwing it in the air. Throwing and re-catching is part of the same control sequence — not a handball offence. **However, the 8-second count continues to run; if the total control duration exceeds 8 seconds, a corner kick is awarded.**"
    }
  },
  {
    "id": 67,
    "law": "Law 12",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "一名队员在执行界外掷球时故意将球抛向对方队员，下列处理符合 Law 12 / Law 15 的是？",
      "options": [
        "A. 一律罚令出场（红牌），视为暴力行为",
        "B. 视行为力度判定：粗心（careless）— 仅判直接任意球（或罚球点球），不执行纪律处罚；鲁莽（reckless）— 警告（黄牌）；过分力量（excessive force）— 罚令出场（红牌）",
        "C. 一律警告（黄牌）",
        "D. 不犯规，因球在界外掷球过程中"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12 - \"Offences where an object (or the ball) is thrown\" 与 Law 15 原文：\"If a player, while correctly taking a throw-in, deliberately throws the ball at an opponent in order to play the ball again but not in a careless or a reckless manner or using excessive force, the referee allows play to continue.\" 投掷球向对方的犯规按三档力度判定—— careless（不执行纪律处罚）、reckless（黄牌不正当行为）、using excessive force（红牌暴力行为）。重启方式：直接任意球（被投物或球的所在位置）；若发生在掷球方罚球区内，由对方踢罚球点球。"
    },
    "en": {
      "q": "A player, while correctly taking a throw-in, deliberately throws the ball at an opponent. Under Law 12 / Law 15, the correct sanction is:",
      "options": [
        "A. Always send off — violent conduct",
        "B. Determined by the level of force: careless — direct free kick (or penalty kick), no card; reckless — caution (yellow card); using excessive force — sending-off (red card)",
        "C. Always caution (yellow card)",
        "D. No offence — the ball is part of the throw-in"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12 — 'Offences where an object (or the ball) is thrown' and Law 15: \"If a player, while correctly taking a throw-in, deliberately throws the ball at an opponent in order to play the ball again but not in a careless or a reckless manner or using excessive force, the referee allows play to continue.\" Sanction depends on the level of force. Restart: direct free kick at where the ball/object made contact; if inside the throwing player's penalty area, a penalty kick to the opponents."
    }
  },
  {
    "id": 68,
    "law": "Law 12",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "罚球点球（penalty kick）将被执行前，主罚队员同伴提前进入罚球区，主罚队员将球罚入球门，下列处理正确的是：",
      "options": [
        "A. 进球有效",
        "B. 进球无效，由防守方在违规地点踢间接任意球（违规在球门区内时位置取球门区线上最近一点）",
        "C. 进球无效，重新执行罚球点球",
        "D. 进球有效但警告该违规同伴"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.3 - Offences and sanctions：罚球点球执行时**攻方非主罚队员**违规（如提前进入罚球区/罚球弧/罚球点前 9.15 米内）且进球，由防守方在违规发生位置（但在罚球区内时位置为最近罚球区线的一点）**踢间接任意球**——进球无效。"
    },
    "en": {
      "q": "Before a penalty kick is taken, a team-mate of the kicker encroaches into the penalty area; the kick is scored. The correct course of action is:",
      "options": [
        "A. Goal awarded",
        "B. Goal disallowed; indirect free kick to the defending team at the location of the offence (or, if inside the goal area, on the goal area line parallel to the goal line at the nearest point)",
        "C. Goal disallowed; retake the penalty",
        "D. Goal awarded; caution the offending team-mate"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.3 — Offences and sanctions: An offence by an attacking player (other than the kicker) — e.g. encroachment into the penalty area/penalty arc/within 9.15 m of the penalty mark — that is followed by a goal means: **goal disallowed**, and the defending team gets an indirect free kick at the location of the offence (subject to the goal area adjustment)."
    }
  },
  {
    "id": 69,
    "law": "Law 12",
    "type": "single",
    "difficulty": 4,
    "answer": [
      1
    ],
    "zh": {
      "q": "队员 A 在禁区外用过分力量（excessive force）铲倒正带球突破的队员 B，但裁判员判有利让 B 继续进攻；约 8 秒后 B 射门得分。下列处理正确的是：",
      "options": [
        "A. 进球有效，并向 A 出示黄牌",
        "B. 进球有效，但仍向 A 出示红牌（因犯规为暴力性质）",
        "C. 取消进球，向 A 出示红牌",
        "D. 进球有效，不出牌（已用有利原则）"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 + Law 5：原则——\"用有利后，原应执行的纪律处罚仍需在下一次死球时出示\"。但 DOGSO 例外只针对 \"剥夺明显进球机会\"——若犯规本身性质为暴力性（如严重犯规 / serious foul play / 使用过分力量），仍**强制红牌**。进球后死球时出示红牌。"
    },
    "en": {
      "q": "Player A commits a tackle using excessive force on B (a player on a breakaway) outside the penalty area; the referee plays advantage and B continues; about 8 seconds later B scores. The correct course of action is:",
      "options": [
        "A. Goal awarded; caution A (yellow card)",
        "B. Goal awarded; still send off A (red card) — the offence was violent",
        "C. Goal disallowed; send off A (red card)",
        "D. Goal awarded; no card (advantage already applied)"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 + Law 5: The general principle — when advantage is played, the card that would otherwise apply is still shown at the next stoppage. The DOGSO exception (reduce red to yellow) applies only to challenges for the ball, not to violent or excessively forceful play. **Serious foul play / excessive force still results in a red card.** The card is shown at the next stoppage."
    }
  },
  {
    "id": 70,
    "law": "Law 12",
    "type": "single",
    "difficulty": 4,
    "answer": [
      0
    ],
    "zh": {
      "q": "防守队员在禁区内故意手球阻止了对方明显的进球机会（DOGSO by handball），下列处理正确的是：",
      "options": [
        "A. 罚球点球 + 红牌罚令出场",
        "B. 罚球点球 + 黄牌警告",
        "C. 红牌罚令出场，由对方在禁区外踢直接任意球",
        "D. 仅红牌罚令出场，不判罚球点球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3：DOGSO 的处罚原则——若犯规为 \"deliberate handball\"，**仍强制红牌**（与一般 DOGSO 的\"故意争球失败\"减为黄牌不同）。判罚球点球+红牌。注意：若守门员在本方罚球区内用手处理球，**不**构成 DOGSO 红牌情形（除非属于其他不允许的手球情形）。"
    },
    "en": {
      "q": "A defender denies an obvious goal-scoring opportunity (DOGSO) inside the penalty area by deliberate handball. The correct course of action is:",
      "options": [
        "A. Penalty kick + sending-off (red card)",
        "B. Penalty kick + caution (yellow card)",
        "C. Sending-off (red card); free kick outside the penalty area",
        "D. Sending-off (red card) only; no penalty kick"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3: DOGSO sanctioning — for a **deliberate handball** offence, the offender is **still sent off** (unlike the 'attempt to play the ball' reduction). Penalty kick + red card. Note: A goalkeeper handling within their own penalty area is not subject to this DOGSO rule (unless the act is otherwise prohibited)."
    }
  },
  {
    "id": 71,
    "law": "Law 12",
    "type": "single",
    "difficulty": 4,
    "answer": [
      1
    ],
    "zh": {
      "q": "防守队员在罚球区内\"试图争抢球\"的犯规剥夺了对方明显进球机会（DOGSO），下列处理正确的是：",
      "options": [
        "A. 罚球点球 + 红牌罚令出场",
        "B. 罚球点球 + 黄牌警告（\"triple punishment\"减免）",
        "C. 红牌但不判罚球点球",
        "D. 仅罚球点球，不出牌"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3（2016 年改革延续）：禁区内 DOGSO 若犯规为\"试图合理争球\"（attempt to play the ball），减为**黄牌（避免三重处罚 triple punishment）**——罚球点球 + 黄牌。但若犯规为非争球性（推人、拉人、明显的拌摔无球意图）或故意手球，仍为红牌。"
    },
    "en": {
      "q": "A defender denies an obvious goal-scoring opportunity (DOGSO) inside the penalty area while attempting to play the ball. The correct course of action is:",
      "options": [
        "A. Penalty kick + sending-off (red card)",
        "B. Penalty kick + caution (yellow card) — 'triple punishment' relief",
        "C. Sending-off (red card); no penalty kick",
        "D. Penalty kick only; no card"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 (continuing the 2016 reform): For DOGSO inside the penalty area where the offence is an **attempt to play the ball**, the sanction is reduced to a **caution** (yellow card) to avoid 'triple punishment' — penalty kick + yellow card. If the offence is holding, pushing, no attempt to play, or deliberate handball, it remains a red card."
    }
  },
  {
    "id": 72,
    "law": "Law 12",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      2,
      3
    ],
    "zh": {
      "q": "下列哪些行为应警告（黄牌）？",
      "options": [
        "A. 异议（dissent）以言语或动作",
        "B. 延误比赛恢复",
        "C. 不遵守任意球/角球/罚球点球时规定的距离重新开始比赛",
        "D. 违反规则进入或重新进入比赛场地",
        "E. 严重犯规（serious foul play）"
      ],
      "explain": "Law 12.3 - cautions：A、B、C、D 均为明文列举的应警告（黄牌）犯规。E 错——serious foul play 是**强制红牌**犯规，不是黄牌。"
    },
    "en": {
      "q": "Which of the following actions must result in a caution (yellow card)?",
      "options": [
        "A. Showing dissent by word or action",
        "B. Delaying the restart of play",
        "C. Failing to respect the required distance when play is restarted with a free kick, corner kick, or penalty kick",
        "D. Entering or re-entering the field of play without permission",
        "E. Serious foul play"
      ],
      "explain": "Law 12.3 — Cautions: A, B, C, D are all explicit cautionable offences. E is **incorrect** — serious foul play is a mandatory **sending-off** (red card) offence, not a caution."
    }
  },
  {
    "id": 73,
    "law": "Law 12",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "zh": {
      "q": "下列哪些情形为**强制红牌**？",
      "options": [
        "A. 同一场比赛获得第二次警告（黄牌）",
        "B. 严重犯规（serious foul play）",
        "C. 暴力行为（violent conduct）",
        "D. 吐口水于对方或他人",
        "E. 进入视频操作室（video operation room, VOR）"
      ],
      "explain": "Law 12.3 - Sending-off offences 列举：A 第二次警告；B serious foul play；C violent conduct；D spitting / biting；E entering VOR（VAR 时代新增）；F DOGSO；G OFINABUS 语言/动作。本题所有 5 项均为强制红牌。"
    },
    "en": {
      "q": "Which of the following are mandatory sending-off offences?",
      "options": [
        "A. Receiving a second caution in the same match",
        "B. Serious foul play (SFP)",
        "C. Violent conduct (VC)",
        "D. Spitting at someone",
        "E. Entering the video operation room (VOR)"
      ],
      "explain": "Law 12.3 — Sending-off offences: All five listed are mandatory red card offences. Additionally: DOGSO (red unless attempt-to-play reduction applies), OFINABUS language/actions, biting."
    }
  },
  {
    "id": 74,
    "law": "Law 12",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      1,
      2,
      3
    ],
    "zh": {
      "q": "判断 DOGSO（剥夺明显进球机会）应综合考虑下列哪些因素？",
      "options": [
        "A. 犯规与球门的距离",
        "B. 整体进攻的方向（是否朝向球门）",
        "C. 控球或获得球的可能性",
        "D. 防守队员的位置和人数",
        "E. 攻方队员的国籍"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 - DOGSO 判定四要素：(1) 犯规与球门的距离；(2) 整体进攻方向；(3) 控球可能性；(4) 防守队员位置和人数。这是 IFAB 明文规定的 4 项考量。"
    },
    "en": {
      "q": "Which of the following are the considerations for judging DOGSO (denial of an obvious goal-scoring opportunity)?",
      "options": [
        "A. Distance between the offence and the goal",
        "B. General direction of the play (towards the goal)",
        "C. Likelihood of keeping or gaining control of the ball",
        "D. Location and number of defenders",
        "E. The attacker's nationality"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 12.3 — DOGSO 4 criteria: (1) distance to the goal; (2) general direction of the play; (3) likelihood of keeping/gaining control; (4) location and number of defenders."
    }
  },
  {
    "id": 75,
    "law": "Law 12",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "zh": {
      "q": "下列关于守门员手控球的描述，哪些是 25/26 赛季的正确规定？",
      "options": [
        "A. 守门员手控球超过 8 秒判由对方踢角球（位置为距守门员最近的角球区）",
        "B. 守门员手控球期间裁判员需要使用倒数 5 秒的可见手势",
        "C. 守门员手控球期间，对方故意阻碍守门员脱手将球开出，应由守门员一方踢任意球",
        "D. 反复违反 8 秒规定可被警告（黄牌）",
        "E. 8 秒计时从守门员完全控制（control）球的瞬间开始"
      ],
      "explain": "Law 12.3 (25/26 新规)：A、B、C、D 均为 25/26 明文新规。E 对——IFAB 原文 \"The referee will decide when the goalkeeper has **control** of the ball and the eight seconds begin\"。\"control\" 状态特指：(1) 球在双手之间或手与其他表面之间；(2) 张开的手上持球；(3) 在地面拍球；(4) 抛于空中。**仅手指碰到球但未稳定控住不算 control**——例如扑救动作中球弹开后又被抓住，计时从抓住稳定控制的瞬间开始。"
    },
    "en": {
      "q": "Which of the following statements about the goalkeeper handling the ball are correct under the 2025/26 Laws?",
      "options": [
        "A. If the goalkeeper has control of the ball for more than 8 seconds, the opponents are awarded a corner kick from the corner area nearest to the goalkeeper",
        "B. The referee must signal the final 5 seconds with a visible hand countdown",
        "C. If an opponent prevents the goalkeeper from releasing the ball during the 8-second period, an indirect free kick is awarded to the goalkeeper's team",
        "D. Repeated 8-second offences may result in a caution (yellow card)",
        "E. The 8-second count begins from the moment the goalkeeper has **full control** of the ball (not merely the first touch)"
      ],
      "explain": "Law 12.3 (new in 2025/26): A, B, C, D are explicit new provisions. E correct — IFAB original text: \"The referee will decide when the goalkeeper has **control** of the ball and the eight seconds begin.\" 'Control' is defined as: ball between the hands or between a hand and a surface; holding on an open hand; bouncing on the ground; throwing in the air. **Merely touching the ball without securing control does not start the count.**"
    }
  },
  {
    "id": 76,
    "law": "Law 12",
    "type": "multi",
    "difficulty": 5,
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "zh": {
      "q": "下列关于\"暴力行为\"（violent conduct）和\"严重犯规\"（serious foul play）的区分，哪些说法是正确的？",
      "options": [
        "A. SFP 必须发生在球争抢中且对手是对方队员",
        "B. VC 可在比赛中或死球时发生",
        "C. VC 的对象不限于场上队员，可为同伴、官员、观众等",
        "D. SFP 必发生在球处于争抢中（contesting for the ball）的过程里",
        "E. 两者都是强制红牌"
      ],
      "explain": "Law 12.3：serious foul play —\"a tackle or challenge that endangers the safety of an opponent or uses excessive force or brutality must be sanctioned as serious foul play\"，**必发生在球争抢中**且对象必为对方队员；violent conduct — 不在争抢球过程中或对象非对方队员（如同伴、官员、观众）的攻击性身体接触行为。两者均强制红牌。"
    },
    "en": {
      "q": "Which of the following statements about the distinction between 'violent conduct' (VC) and 'serious foul play' (SFP) are correct?",
      "options": [
        "A. SFP must occur in a challenge for the ball and against an opponent",
        "B. VC can occur both in play and at a stoppage",
        "C. VC may be directed at someone other than an opponent — team-mate, match official, spectator, etc.",
        "D. SFP must occur while the ball is being contested (contesting for the ball)",
        "E. Both are mandatory red card offences"
      ],
      "explain": "Law 12.3: Serious foul play — \"a tackle or challenge that endangers the safety of an opponent or uses excessive force or brutality must be sanctioned as serious foul play\" — must be in a challenge for the ball against an opponent. Violent conduct — when not contesting for the ball or directed at someone other than an opponent. Both are mandatory red card."
    }
  },
  {
    "id": 77,
    "law": "Law 12",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      1,
      2
    ],
    "zh": {
      "q": "下列哪些情形下应判罚**间接任意球**（而非直接任意球）？",
      "options": [
        "A. 队员在无身体接触的情况下故意妨碍对方移动",
        "B. 队员在裁判员视线内做出明显的危险动作（如高抬腿）但未与对方接触",
        "C. 守门员在本方罚球区内用手处理同伴用脚故意传给他的球",
        "D. 队员推人造成对方倒地",
        "E. 队员故意手球"
      ],
      "explain": "Law 12.2 - 间接任意球犯规：A 妨碍对方无身体接触 → 间接任意球；B 危险动作无身体接触 → 间接任意球；C 守门员手接同伴故意脚传球 → 间接任意球。D 推人 → 直接任意球；E 故意手球 → 直接任意球。"
    },
    "en": {
      "q": "Which of the following situations result in an INDIRECT free kick (rather than a direct free kick)?",
      "options": [
        "A. A player impedes the progress of an opponent without contact",
        "B. A player makes a clearly dangerous action visible to the referee (e.g. a raised foot) without contact",
        "C. The goalkeeper, inside their own penalty area, handles a ball deliberately kicked to them by a team-mate",
        "D. A player pushes an opponent to the ground",
        "E. A player handles the ball deliberately"
      ],
      "explain": "Law 12.2 — Indirect free kick offences: A — impeding without contact → IFK; B — dangerous play without contact → IFK; C — goalkeeper handling deliberate team-mate kick → IFK. D — pushing → direct free kick; E — deliberate handball → direct free kick."
    }
  },
  {
    "id": 78,
    "law": "Law 13",
    "type": "single",
    "difficulty": 1,
    "answer": [
      1
    ],
    "zh": {
      "q": "执行任意球时，球的状态是：",
      "options": [
        "A. 球必须放在地面上，但允许轻微滚动",
        "B. 球必须静止于地面",
        "C. 球可以在场上任何位置弹起后踢出",
        "D. 球可在主罚队员手中抛起后踢"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.1：执行任意球时球**必须静止于地面**（must be stationary on the ground）。在球被踢动并明确移动（kicked and clearly moves）后即为比赛中。"
    },
    "en": {
      "q": "When a free kick is taken, the ball must be:",
      "options": [
        "A. Placed on the ground, with slight rolling permitted",
        "B. Stationary on the ground",
        "C. May be lifted from anywhere on the field",
        "D. May be released from the kicker's hand and then kicked"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.1: At a free kick the ball must be **stationary on the ground**. The ball is in play once it is kicked and clearly moves."
    }
  },
  {
    "id": 79,
    "law": "Law 13",
    "type": "single",
    "difficulty": 1,
    "answer": [
      2
    ],
    "zh": {
      "q": "执行任意球时，对方队员距球的最少距离为：",
      "options": [
        "A. 5 米",
        "B. 8 米",
        "C. 9.15 米（10 码）",
        "D. 11 米"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2：所有对方队员必须距球至少 **9.15 米（10 码）**，直到球被踢动且明确移动；本方罚球区内执行任意球时，对方队员还须在罚球区**外**（直至球被踢出罚球区）。"
    },
    "en": {
      "q": "When a free kick is taken, the minimum distance opponents must be from the ball is:",
      "options": [
        "A. 5 m",
        "B. 8 m",
        "C. 9.15 m (10 yds)",
        "D. 11 m"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2: All opponents must be at least 9.15 m (10 yds) from the ball until it is in play. For free kicks inside the team's own penalty area, opponents must also remain **outside the penalty area** until the ball is in play."
    }
  },
  {
    "id": 80,
    "law": "Law 13",
    "type": "single",
    "difficulty": 2,
    "answer": [
      2
    ],
    "zh": {
      "q": "本方在罚球区内执行任意球时，球的状态何时进入比赛？",
      "options": [
        "A. 球被踢动即可",
        "B. 球被踢出罚球区且明确移动",
        "C. 球被踢动且明确移动",
        "D. 球被另一队员触及后"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2 (2019 年修改后)：在罚球区内执行任意球时，球被踢动且明确移动即为比赛中（不再要求\"踢出罚球区\"）。**对方队员在球未被踢出罚球区前不得进入罚球区**——如未尽出现进入，应重踢。"
    },
    "en": {
      "q": "When a team takes a free kick inside its own penalty area, the ball is in play when:",
      "options": [
        "A. The ball is kicked",
        "B. The ball is kicked, clearly moves, and leaves the penalty area",
        "C. The ball is kicked and clearly moves",
        "D. The ball is touched by another player"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2 (revised 2019): For a free kick inside the team's own penalty area, the ball is in play once it is **kicked and clearly moves** — no longer required to leave the penalty area. Opponents must remain outside the penalty area until the ball is in play; if they enter before that, the kick is retaken."
    }
  },
  {
    "id": 81,
    "law": "Law 13",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "在自己罚球区内主罚直接任意球，主罚队员将球踢向自己的守门员，但球直接进入了本方球门，下列处理正确的是：",
      "options": [
        "A. 进球有效，对方队胜分",
        "B. 进球无效，由对方在角球区踢角球",
        "C. 进球无效，重踢任意球",
        "D. 进球无效，由对方踢罚球点球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.4 - Goal directly from free kick：直接任意球可直接进入对方球门——本方则不行，球若由任意球直接进入本方球门，**判对方角球**。这适用于直接任意球、自由球、球门球（特定情况）。"
    },
    "en": {
      "q": "A team takes a direct free kick inside its own penalty area. The kicker plays the ball towards their own goalkeeper but the ball goes directly into their own goal. The correct course of action is:",
      "options": [
        "A. Goal awarded; the opposing team scores",
        "B. Goal disallowed; corner kick to the opposing team",
        "C. Goal disallowed; retake the free kick",
        "D. Goal disallowed; penalty kick to the opposing team"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.4 — Goal directly from a free kick: A direct free kick may score directly into the opponents' goal; if it goes directly into the kicker's own goal, a corner kick is awarded to the opposing team."
    }
  },
  {
    "id": 82,
    "law": "Law 13",
    "type": "single",
    "difficulty": 2,
    "answer": [
      2
    ],
    "zh": {
      "q": "下列哪一情形下应踢**间接任意球**？",
      "options": [
        "A. 推人",
        "B. 拉人",
        "C. 守门员在罚球区内用手处理同伴故意用脚回传给他的球",
        "D. 故意用手球阻断对方进攻"
      ],
      "explain": "Law 12.2：A、B、D 均为直接任意球犯规；C 是守门员在罚球区内\"接同伴故意脚传球\"——属于守门员手球类违例，由对方在犯规地点踢**间接任意球**（注意罚球区内的间接任意球执行位置：若犯规在球门区内，则在距球门线 6 米平行于球门线的球门区线上离犯规地点最近的一点）。"
    },
    "en": {
      "q": "Which of the following offences results in an INDIRECT free kick?",
      "options": [
        "A. Pushing",
        "B. Holding",
        "C. The goalkeeper handles a ball deliberately kicked to them by a team-mate inside the penalty area",
        "D. Deliberate handball to stop an attack"
      ],
      "explain": "Law 12.2: A, B, D are direct free kick offences. C is an indirect free kick offence (goalkeeper handling a deliberate team-mate's kick). Note: an indirect free kick inside the goal area is taken on the goal area line parallel to the goal line at the nearest point."
    }
  },
  {
    "id": 83,
    "law": "Law 13",
    "type": "single",
    "difficulty": 3,
    "answer": [
      0
    ],
    "zh": {
      "q": "防守方在本方罚球区内执行任意球。主罚队员明确踢动球并使其移动后，球未离开罚球区即被本方同伴在罚球区内拿到。下列处理正确的是：",
      "options": [
        "A. 比赛继续",
        "B. 重踢任意球",
        "C. 由对方踢间接任意球",
        "D. 由对方踢角球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2（2019/20 改规后）：本方在罚球区内执行任意球时，**球被踢动且明确移动后即为比赛中**——不再要求\"球必须出罚球区\"。因此球被本方同伴拿到属于正常比赛延续。注意：旧规（2019 年前）要求\"球出罚球区方为比赛中\"，未出罚球区被同伴触球应重踢——这是过去常见考题的旧答案，已不适用。"
    },
    "en": {
      "q": "A team takes a free kick inside its own penalty area. The kicker clearly kicks and moves the ball, but the ball is collected by a team-mate inside the penalty area before leaving it. The correct course of action is:",
      "options": [
        "A. Play continues",
        "B. Retake the free kick",
        "C. Indirect free kick to the opposing team",
        "D. Corner kick to the opposing team"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2 (revised 2019/20): For a free kick inside the team's own penalty area, the ball is **in play once kicked and clearly moves** — the 'must leave the penalty area' requirement was removed. Therefore the team-mate collecting the ball is normal play. Note: the old rule (pre-2019) required the ball to leave the area, and a team-mate touching it inside meant a retake — this is no longer the case."
    }
  },
  {
    "id": 84,
    "law": "Law 13",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "执行任意球时，主罚队员在球被另一队员触及前**第二次触球**，下列处理正确的是：",
      "options": [
        "A. 比赛继续",
        "B. 由对方在犯规位置踢间接任意球",
        "C. 由对方在原任意球位置踢直接任意球",
        "D. 警告该队员（黄牌）并重踢"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.3：任意球执行后球被踢动并进入比赛，主罚队员**不得在球被另一队员触及前再次触球**。违反则由对方在违规地点踢**间接任意球**——除非该第二次触球是手球（则直接任意球，且可能涉及纪律处分）。"
    },
    "en": {
      "q": "At a free kick, the kicker touches the ball a second time before another player has touched it. The correct course of action is:",
      "options": [
        "A. Play continues",
        "B. Indirect free kick to the opposing team at the location of the offence",
        "C. Direct free kick to the opposing team at the original free kick spot",
        "D. Caution the player (yellow card) and retake"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.3: After the ball is in play from the free kick, the kicker must not touch it again until it has touched another player. Offence — **indirect free kick** to the opposing team at the location of the offence — unless the second touch is a handball offence (direct free kick, plus possible disciplinary action)."
    }
  },
  {
    "id": 85,
    "law": "Law 13",
    "type": "single",
    "difficulty": 3,
    "answer": [
      2
    ],
    "zh": {
      "q": "防守队员在距执行任意球少于 9.15 米的位置阻挡了球的踢出，下列处理正确的是：",
      "options": [
        "A. 比赛继续",
        "B. 由攻方踢罚球点球",
        "C. 重踢任意球并警告（黄牌）防守队员",
        "D. 由攻方踢间接任意球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.3：防守队员在快发任意球时未保持 9.15 米距离且**故意**阻挡——应警告（黄牌，failing to respect required distance），并重新执行任意球。但若是主罚队员主动选择不等距离的\"快发\"则比赛继续。"
    },
    "en": {
      "q": "A defender within 9.15 m of the free kick prevents it from being taken. The correct course of action is:",
      "options": [
        "A. Play continues",
        "B. Penalty kick to the attacking team",
        "C. Retake the free kick and caution the defender (yellow card)",
        "D. Indirect free kick to the attacking team"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.3: A defender failing to respect the required 9.15 m distance and deliberately preventing the free kick from being taken — caution (yellow card, 'failing to respect the required distance') and retake. (If the attacking team takes a quick free kick, play continues.)"
    }
  },
  {
    "id": 86,
    "law": "Law 13",
    "type": "single",
    "difficulty": 4,
    "answer": [
      1
    ],
    "zh": {
      "q": "执行间接任意球时，主罚队员直接将球射入对方球门，下列处理正确的是：",
      "options": [
        "A. 进球有效",
        "B. 进球无效，由对方踢球门球",
        "C. 进球无效，重踢间接任意球",
        "D. 进球无效，由对方踢罚球点球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.4：间接任意球若未经他人触及直接进入对方球门，**进球无效，由对方踢球门球**。若未经他人触及直接进入本方球门，则判**对方角球**。"
    },
    "en": {
      "q": "At an indirect free kick, the kicker shoots and the ball goes directly into the opposing goal. The correct course of action is:",
      "options": [
        "A. Goal awarded",
        "B. Goal disallowed; goal kick to the opposing team",
        "C. Goal disallowed; retake the indirect free kick",
        "D. Goal disallowed; penalty kick to the opposing team"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.4: If the ball goes directly into the opposing goal from an indirect free kick without touching another player, **goal disallowed; goal kick** to the opposing team. If it goes directly into the kicker's own goal, **corner kick** to the opposing team."
    }
  },
  {
    "id": 87,
    "law": "Law 13",
    "type": "single",
    "difficulty": 4,
    "answer": [
      1
    ],
    "zh": {
      "q": "下列关于\"人墙（wall）\"的规定，哪一项**错误**？",
      "options": [
        "A. 当攻方组成 3 人或以上人墙时，所有防守队员须距人墙至少 1 米且不得与人墙队员发生身体接触",
        "B. 攻方组成的人墙队员必须直立且不得跳跃",
        "C. 若防守队员违规\"夹入\"攻方人墙，由攻方踢间接任意球",
        "D. 人墙规则适用于任意球（直接和间接）"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2 (2019/20 新增)：A 对——原文 \"all defenders must be at least 1 m away from the wall\"；C 对——防守队员违规\"夹入\"攻方人墙的处罚是攻方间接任意球；D 对——人墙规则适用于所有任意球。**B 错——攻方人墙队员是否跳跃 IFAB 没有明文限制，\"必须直立且不得跳跃\"不是规则原文**。实际比赛中职业球员甚至会\"鱼跃\"挡球，这不违规。"
    },
    "en": {
      "q": "Which of the following statements about the 'wall' is **incorrect**?",
      "options": [
        "A. When the attacking team forms a wall of three or more players, all defenders must be at least 1 m away from that wall and may not have physical contact with it",
        "B. The players forming the attacking team's wall must remain upright and must not jump",
        "C. If a defender violates this rule by entering or interfering with the attacking team's wall, an indirect free kick is awarded to the attacking team",
        "D. The wall rule applies to both direct and indirect free kicks"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 13.2 (new 2019/20): A correct — original text: \"all defenders must be at least 1 m away from the wall\"; C correct — defender encroachment in the attacking wall is sanctioned with an indirect free kick to the attacking team; D correct. **B is incorrect — IFAB does not impose any rule that wall players must stay upright or not jump**; in practice players may even dive horizontally to block the kick."
    }
  },
  {
    "id": 88,
    "law": "Law 13",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      1,
      3
    ],
    "zh": {
      "q": "下列哪些情形以直接任意球恢复比赛？",
      "options": [
        "A. 队员铲倒对方（粗心）",
        "B. 队员手球（除守门员在本方罚球区内）",
        "C. 队员故意妨碍对方（无身体接触）",
        "D. 队员对裁判员吐口水",
        "E. 守门员手控球超 8 秒（25/26 新规）"
      ],
      "explain": "Law 12.1 / 12.2 / 12.3：A 铲倒对方（careless 即可）—直接任意球；B 手球—直接任意球；C 妨碍对方无接触—**间接任意球**（impeding without contact）；D 吐口水—直接任意球（\"makes contact with an opponent or match official by throwing/spitting at them\"）；E 守门员手控球超 8 秒—25/26 新规为**角球**，非任意球。"
    },
    "en": {
      "q": "Which of the following offences are restarted with a DIRECT free kick?",
      "options": [
        "A. A careless trip on an opponent",
        "B. Handball (other than the goalkeeper inside their own penalty area)",
        "C. Impeding an opponent without contact",
        "D. Spitting at the referee",
        "E. Goalkeeper holding the ball for more than 8 seconds (2025/26 rule)"
      ],
      "explain": "Law 12.1 / 12.2 / 12.3: A — careless trip → DFK; B — handball → DFK; C — impeding without contact → **indirect** free kick; D — spitting → DFK (\"makes contact with an opponent or match official by throwing/spitting at them\"); E — under 2025/26, the goalkeeper offence is now a **corner kick**, not a free kick."
    }
  },
  {
    "id": 89,
    "law": "Law 13",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      1,
      2,
      3
    ],
    "zh": {
      "q": "执行任意球的过程中，下列哪些情况应**重新执行**任意球？",
      "options": [
        "A. 防守队员故意阻挡，且距球不足 9.15 米",
        "B. 攻方队员在本方罚球区内执行任意球时，对方队员在球未明显移动前进入罚球区",
        "C. 防守队员距球不足 9.15 米（无论是否组成\"墙\"）并阻挡了球的踢出",
        "D. 主罚队员在球未明显移动时停球（未完成执行）",
        "E. 攻方非主罚队员距球小于 9.15 米但未影响球的踢出"
      ],
      "explain": "Law 13.3 + Law 12.3：A、C 对——防守队员距球小于 9.15 米且阻挡/干扰了球的踢出（无论是否组成\"墙\"），应重新执行任意球，并对违规队员执行纪律处罚（黄牌，\"failing to respect the required distance\"）；B 对——对方违规进入罚球区时重踢；D 对——球未明显移动属于执行未完成；E 错——攻方队员距球的距离限制规则不适用（攻方可贴近主罚队员）。"
    },
    "en": {
      "q": "Which of the following situations require the free kick to be **retaken**?",
      "options": [
        "A. A defender deliberately interferes from less than 9.15 m away from the ball",
        "B. A team taking a free kick inside its own penalty area, with an opponent entering the area before the ball is in play",
        "C. A defender within 9.15 m of the ball (whether or not in a 'wall') obstructs the kick from being taken",
        "D. The kicker stops the ball without it clearly moving (i.e. the kick is not properly executed)",
        "E. A non-kicker attacker is within 9.15 m of the ball, but does not affect the kick"
      ],
      "explain": "Law 13.3 + Law 12.3: A, C correct — a defender within 9.15 m who interferes with the kick — retake and caution (failing to respect the required distance), regardless of whether a 'wall' is formed (the Law uses 'defender distance', not 'wall'); B correct — opponent encroachment into the penalty area before the ball is in play means retake; D correct — kick not properly executed; E incorrect — the 9.15 m distance rule applies to opponents, not attackers."
    }
  },
  {
    "id": 90,
    "law": "Law 14",
    "type": "single",
    "difficulty": 1,
    "answer": [
      0
    ],
    "zh": {
      "q": "执行罚球点球（penalty kick）时除守门员和主罚队员外，所有其他队员的位置要求是：",
      "options": [
        "A. 必须在罚球区外、距罚球点 9.15 米外、且在罚球点之后",
        "B. 必须在罚球弧外",
        "C. 必须距罚球点 7 米外",
        "D. 必须位于中线后方"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.1：罚球点球执行时其他队员须满足三个条件：(1) 在罚球区外；(2) 在罚球弧外（即距罚球点 ≥9.15 米）；(3) 在罚球点之后（在球门线的远离一侧）。"
    },
    "en": {
      "q": "At a penalty kick, all players except the kicker and the goalkeeper must be:",
      "options": [
        "A. Outside the penalty area, outside the penalty arc (i.e. at least 9.15 m from the penalty mark), and behind the penalty mark",
        "B. Outside the penalty arc",
        "C. At least 7 m from the penalty mark",
        "D. Behind the halfway line"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.1: At a penalty kick the other players must satisfy three conditions: (1) outside the penalty area; (2) outside the penalty arc (at least 9.15 m from the penalty mark); (3) behind the penalty mark (on the field side of the goal line)."
    }
  },
  {
    "id": 91,
    "law": "Law 14",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "罚球点球执行的瞬间，守门员的位置要求是：",
      "options": [
        "A. 必须双脚完全位于球门线上",
        "B. 至少一只脚的部分接触或与球门线齐平，球被踢出前不得越过球门线",
        "C. 必须站在球门正中位置",
        "D. 必须在球门内"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.1：球被踢前守门员**至少一只脚的部分**必须接触、保持与球门线齐平或在球门线后；不得站在门柱前或横梁前。其他队员的位置同时要求遵守。"
    },
    "en": {
      "q": "At the moment the penalty kick is taken, the goalkeeper must:",
      "options": [
        "A. Have both feet completely on the goal line",
        "B. Have at least part of one foot touching, or in line with, the goal line; and must not be in front of the goal line at the moment the ball is kicked",
        "C. Stand at the centre of the goal",
        "D. Stand inside the goal"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.1: At the moment the ball is kicked, **at least part of one foot** of the goalkeeper must be touching, in line with, or behind the goal line. The goalkeeper may not stand in front of the goalposts or crossbar."
    }
  },
  {
    "id": 92,
    "law": "Law 14",
    "type": "single",
    "difficulty": 2,
    "answer": [
      2
    ],
    "zh": {
      "q": "25/26 赛季关于罚球点球的最新规定：若主罚队员在踢球过程中**意外**双触球（如球被踢出后击中主罚队员支撑腿并进入球门），下列处理正确的是：",
      "options": [
        "A. 进球有效",
        "B. 进球无效，由防守方踢间接任意球",
        "C. 进球无效，重踢罚球点球",
        "D. 由防守方踢角球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.3 (25/26 新规)：罚球点球时若主罚队员**意外双触**球且进球，**重踢罚球点球**（retake）；若未进球，则由防守方踢间接任意球（与旧规一致）。**故意双触**则一律由防守方踢间接任意球。"
    },
    "en": {
      "q": "Under the 2025/26 Law change: at a penalty kick, the kicker accidentally touches the ball a second time (e.g. ball strikes their standing leg) and the ball enters the goal. The correct course of action is:",
      "options": [
        "A. Goal awarded",
        "B. Goal disallowed; indirect free kick to the defending team",
        "C. Goal disallowed; retake the penalty kick",
        "D. Corner kick to the defending team"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.3 (new in 2025/26): If the kicker accidentally touches the ball twice and a goal is scored, the penalty kick is **retaken**. If no goal is scored, the defending team gets an indirect free kick (same as before). A **deliberate** double touch always results in an indirect free kick to the defending team."
    }
  },
  {
    "id": 93,
    "law": "Law 14",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "罚球点球执行时，主罚队员可使用\"假动作（feinting）\"，下列说法正确的是：",
      "options": [
        "A. 在助跑过程中允许使用假动作",
        "B. 助跑完成后到踢球瞬间的最后停顿假动作（feinting at the end of the run-up）不被允许",
        "C. 假动作一旦被识别立即出红牌",
        "D. 罚球点球过程中禁止任何形式的假动作"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.1：助跑过程中的假动作被允许；但**助跑结束、即将触球瞬间的停顿假动作**（feinting at the end of the run-up）属于非体育行为——警告（黄牌），且若已进球，则进球无效，由防守方踢间接任意球。"
    },
    "en": {
      "q": "Regarding feinting during a penalty kick, which statement is correct?",
      "options": [
        "A. Feinting during the run-up is permitted",
        "B. Feinting at the end of the run-up (after the run-up is completed, before the kick) is not permitted",
        "C. Any feinting results in a red card",
        "D. All feinting is prohibited during a penalty kick"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 14.1: Feinting during the run-up is permitted; **feinting at the end of the run-up** (after the run-up is completed) is an act of unsporting behaviour — caution (yellow card), and if a goal is scored it is disallowed; restart with an indirect free kick to the defending team."
    }
  },
  {
    "id": 94,
    "law": "Law 14",
    "type": "multi",
    "difficulty": 4,
    "answer": [
      0,
      2
    ],
    "zh": {
      "q": "罚球点球执行时下列哪些情形需要**重踢**？",
      "options": [
        "A. 守门员明显提前出线且球未进",
        "B. 守门员明显提前出线且球已进入球门",
        "C. 防守方非守门员队员侵入罚球区且球未进",
        "D. 攻方非主罚队员侵入罚球区且球进入球门",
        "E. 攻方非主罚队员侵入罚球区且球未进入球门"
      ],
      "explain": "Law 14.3：A 对——守门员违规且球未进 → 重踢 + 守门员首次警告；B 错——守门员违规但球已进 → **进球有效**（不重踢）；C 对——防守方非守门员侵入且未进 → 重踢；D 错——攻方非主罚队员侵入且球进 → **不重踢，由防守方踢间接任意球**（进球无效）；E 错——攻方非主罚队员侵入且未进 → 由防守方踢间接任意球（不重踢）。"
    },
    "en": {
      "q": "At a penalty kick, which of the following situations require a **retake**?",
      "options": [
        "A. The goalkeeper clearly moves off the line and the ball does not enter the goal",
        "B. The goalkeeper clearly moves off the line and the ball enters the goal",
        "C. A defending player (other than the goalkeeper) encroaches into the penalty area and the ball does not enter the goal",
        "D. An attacking player (other than the kicker) encroaches into the penalty area and the ball enters the goal",
        "E. An attacking player (other than the kicker) encroaches into the penalty area and the ball does not enter the goal"
      ],
      "explain": "Law 14.3: A correct — goalkeeper offence and no goal → retake + first caution for goalkeeper; B incorrect — goalkeeper offence and goal → goal awarded (no retake); C correct — defender encroachment and no goal → retake; D incorrect — attacker encroachment and goal → no retake, indirect free kick to defending team (goal disallowed); E incorrect — attacker encroachment and no goal → indirect free kick to defending team (no retake)."
    }
  },
  {
    "id": 95,
    "law": "Law 15",
    "type": "single",
    "difficulty": 2,
    "answer": [
      3
    ],
    "zh": {
      "q": "执行界外掷球时，下列哪一项**不**符合规则要求？",
      "options": [
        "A. 面向场内",
        "B. 双脚的一部分或全部在边线上或线外的地面上",
        "C. 双手在头后方一同向前甩出至头部前方",
        "D. 单膝跪地以双手掷球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 15.1：界外掷球必须满足：(1) 面向场内；(2) 双脚的一部分在边线上或线外的地面上；(3) 双手持球；(4) 从头后经头顶将球掷出；(5) 球必须从掷球地点掷出。**双脚必须接触地面**，单膝跪地不符合\"双脚一部分在地面上\"的要求。"
    },
    "en": {
      "q": "Which of the following does NOT meet the requirements for a throw-in?",
      "options": [
        "A. Face the field of play",
        "B. Have part of each foot on the touchline or on the ground outside the touchline",
        "C. Deliver the ball from behind and over the head with both hands",
        "D. Kneel on one knee and use both hands to throw the ball"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 15.1: A throw-in requires the thrower to: (1) face the field; (2) have part of each foot on the touchline or on the ground outside; (3) hold the ball with both hands; (4) deliver from behind and over the head; (5) deliver from where the ball left the field. **Both feet must be in contact with the ground** — kneeling does not satisfy 'part of each foot on the ground'."
    }
  },
  {
    "id": 96,
    "law": "Law 15",
    "type": "single",
    "difficulty": 3,
    "answer": [
      1
    ],
    "zh": {
      "q": "界外掷球进入球门：球未经任何其他队员触及直接从掷球进入对方球门，下列处理正确的是：",
      "options": [
        "A. 进球有效",
        "B. 进球无效，由对方踢球门球",
        "C. 进球无效，由对方踢角球",
        "D. 重新执行界外掷球"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 15.2：界外掷球**不能直接进球**——若球从掷球未经任何人触及直接进入对方球门，由对方踢**球门球**；若直接进入本方球门，由对方踢**角球**。"
    },
    "en": {
      "q": "A throw-in is taken and the ball enters the opposing goal directly without touching any other player. The correct course of action is:",
      "options": [
        "A. Goal awarded",
        "B. Goal disallowed; goal kick to the opposing team",
        "C. Goal disallowed; corner kick to the opposing team",
        "D. Retake the throw-in"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 15.2: A goal cannot be scored directly from a throw-in. If the ball enters the opposing goal directly — **goal kick**; if it enters the thrower's own goal directly — **corner kick** to the opposing team."
    }
  },
  {
    "id": 97,
    "law": "Law 16",
    "type": "single",
    "difficulty": 2,
    "answer": [
      1
    ],
    "zh": {
      "q": "球门球执行后球的状态何时进入比赛？",
      "options": [
        "A. 球被踢动",
        "B. 球被踢动并明确移动（无论是否离开罚球区）",
        "C. 球被踢出罚球区",
        "D. 球被另一队员触及"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 16.1 (2019/20 修改)：球门球执行后球**被踢动并明确移动**即为比赛中——不再要求\"踢出罚球区\"。对方队员在球被踢出罚球区前不得进入罚球区。"
    },
    "en": {
      "q": "When is the ball in play following a goal kick?",
      "options": [
        "A. As soon as the ball is kicked",
        "B. As soon as the ball is kicked and clearly moves (regardless of whether it leaves the penalty area)",
        "C. Once the ball leaves the penalty area",
        "D. Once another player touches the ball"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 16.1 (revised 2019/20): After a goal kick, the ball is in play once it is **kicked and clearly moves** — the requirement to leave the penalty area was removed. Opponents must remain outside the penalty area until the ball is in play."
    }
  },
  {
    "id": 98,
    "law": "Law 16",
    "type": "single",
    "difficulty": 3,
    "answer": [
      3
    ],
    "zh": {
      "q": "下列关于球门球的描述，哪一项**错误**？",
      "options": [
        "A. 球门球可直接进入对方球门构成有效进球",
        "B. 执行球门球时本方队员可位于罚球区内",
        "C. 25/26 新规明确：球门球的引言中增加了对其他法则（Law 8/10/13/15）的交叉引用",
        "D. 球门球必须由守门员主罚"
      ],
      "explain": "Law 16：A 对——球门球可直接进入对方球门（直接进球有效）；B 对——本方队员可在罚球区内；C 对——25/26 增加交叉引用；D 错——球门球**可由本方任意队员**主罚，**不限于守门员**。"
    },
    "en": {
      "q": "Which of the following statements about goal kicks is **incorrect**?",
      "options": [
        "A. A goal can be scored directly into the opposing goal from a goal kick",
        "B. Players of the kicking team may stand inside the penalty area when the goal kick is being taken",
        "C. The 2025/26 Laws add explicit cross-references to other Laws (8, 10, 13, 15) in the introduction to Law 16",
        "D. The goal kick must be taken by the goalkeeper"
      ],
      "explain": "Law 16: A correct — goal directly from goal kick is valid; B correct; C correct (2025/26 cross-references added); **D incorrect — the goal kick may be taken by any player of the defending team, not only the goalkeeper.**"
    }
  },
  {
    "id": 99,
    "law": "Law 17",
    "type": "single",
    "difficulty": 2,
    "answer": [
      2
    ],
    "zh": {
      "q": "执行角球时下列哪一项是正确的？",
      "options": [
        "A. 球可放在角球区内任意位置",
        "B. 角旗杆必须被移开",
        "C. 对方队员必须距球至少 9.15 米（直至球进入比赛）",
        "D. 球必须直接踢出，否则视为违规"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 17.1 + 17.2：A 错——球必须放在角球区内（不是任意位置，必须在四分之一圆弧内）；B 错——角旗杆**不得移开**；C 对——对方队员须距球 ≥ 9.15 米；D 错——角球可直接进球也可以传球，无\"必须直接\"要求。"
    },
    "en": {
      "q": "Regarding the corner kick, which statement is correct?",
      "options": [
        "A. The ball may be placed anywhere within the quarter circle",
        "B. The corner flagpost must be removed",
        "C. Opponents must remain at least 9.15 m from the ball until the ball is in play",
        "D. The kick must be taken directly; passing constitutes an offence"
      ],
      "explain": "IFAB Laws of the Game 2025/26, Law 17.1 + 17.2: A incorrect — the ball must be placed in the corner area (i.e. within the quarter circle); B incorrect — **the corner flagpost must not be removed**; C correct; D incorrect — there is no requirement to take the kick directly."
    }
  },
  {
    "id": 100,
    "law": "Law 17",
    "type": "multi",
    "difficulty": 3,
    "answer": [
      0,
      2,
      3,
      4
    ],
    "zh": {
      "q": "下列关于角球的描述，哪些是正确的？",
      "options": [
        "A. 角球可直接进入对方球门",
        "B. 攻方队员在角球执行前不得位于角球区内对球做出任何动作",
        "C. 25/26 新规：守门员手控球超 8 秒判由对方在**距守门员位置最近**的角球区踢角球",
        "D. 主罚队员第二次触球（球未触及其他队员前）由对方踢间接任意球",
        "E. 球必须明显移动后方为比赛中"
      ],
      "explain": "Law 17：A 对——角球可直接进球；B 错——攻方队员可位于角球区附近，规则限制的是对方距离 9.15 米，而非攻方位置；C 对——25/26 明文新规（角球位置为最近角球区）；D 对——主罚队员第二次触球违规（与任意球一致）；E 对——球被踢动并明确移动后为比赛中。"
    },
    "en": {
      "q": "Which of the following statements about the corner kick are correct?",
      "options": [
        "A. A goal can be scored directly from the corner kick into the opposing goal",
        "B. Attacking players may not occupy the corner area or interfere with the ball before the kick is taken",
        "C. Under 2025/26, when a goalkeeper holds the ball for more than 8 seconds, the corner kick is taken from the corner area **nearest to the goalkeeper's position**",
        "D. If the kicker touches the ball a second time before it has touched another player, the opposing team gets an indirect free kick",
        "E. The ball is in play only after it clearly moves"
      ],
      "explain": "Law 17: A correct — direct goal from corner kick is valid; B incorrect — there is no rule preventing attackers from being near the corner area; the distance requirement is on **opponents** (9.15 m), not on attackers; C correct (2025/26); D correct (same as free kick second-touch); E correct."
    }
  }
];
