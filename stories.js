const stories = [
  {
    "id": "pi05-prog",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 56,
    "en": {
      "title": "Compressing a robot model for real-time edge control",
      "description": "π0.5 controls a robot arm from two camera views and a language instruction, but the original 18-layer model is heavy and slow to run. Using generalized Schur-complement absorption, we physically remove redundant channels and layers while folding their contribution into the remaining weights, cutting latency and memory with almost no drop in accuracy.",
      "results": [
        {
          "title": "Pruning without fine-tuning",
          "text": "LIBERO · 8 hard tasks, 40 trials",
          "summary": "Cutting **65.6%** of FFN channels with zero training kept **82.5%** success, versus **25.0%** for Wanda-SP (KKT). At **25%** and **50%** pruning, success stayed at **95.0%**."
        },
        {
          "title": "12-layer balanced model",
          "text": "LIBERO · All 40 tasks, 400 trials",
          "summary": "Active parameters dropped **67.4%** (2.83B → **923M**) and step latency fell from 46.67 ms to **14.21 ms** (**4.69 GB** VRAM). Closed-loop success reached **95.00%**, matching the original **95.75%**."
        },
        {
          "title": "10-layer ultra-fast model",
          "text": "LIBERO · All 40 tasks, 400 trials",
          "summary": "Physically slicing weights cut parameters by **79.0%** to **593M**, lowering step latency to **9.52 ms** (**3.86 GB** VRAM) at **91.75%** closed-loop success."
        },
        {
          "title": "Same-task compute time",
          "text": "LIBERO · Identical initial state",
          "summary": "Total episode inference compute fell from **0.42 s** on the original 18-layer model to **0.13 s** (12-layer) and **0.08 s** (10-layer) with no zero masking."
        }
      ]
    },
    "zh": {
      "title": "把机械臂大模型压小提速，保持端侧实时控制",
      "description": "π0.5 根据两路相机画面和语言指令控制机械臂，但原版 18 层模型参数量大、推理较慢。我们用广义舒尔补把冗余通道和层真正裁掉，并把被删权重的贡献吸收到保留参数中，在大幅降低耗时和显存的同时稳住闭环任务成功率。",
      "results": [
        {
          "title": "不微调直接裁剪",
          "text": "LIBERO · 8 项高难任务，40 次测试",
          "summary": "零训练直接裁掉 **65.6%** 前馈通道后，成功率保持 **82.5%**，对比 Wanda-SP (KKT) 仅 **25.0%**。裁掉 **25%** 或 **50%** 时成功率仍稳在 **95.0%**。"
        },
        {
          "title": "12 层均衡压缩",
          "text": "LIBERO · 全部 40 项任务，400 次闭环测试",
          "summary": "活跃参数缩减 **67.4%**（28.3 亿 → **9.23 亿**），单步耗时由 46.67 ms 降至 **14.21 ms**（显存 **4.69 GB**），闭环成功率达 **95.00%**（原版 **95.75%**）。"
        },
        {
          "title": "10 层极速压缩",
          "text": "LIBERO · 全部 40 项任务，400 次闭环测试",
          "summary": "真正裁小权重矩阵后参数缩减 **79.0%** 至 **5.93 亿**，单步耗时降至 **9.52 ms**（显存 **3.86 GB**），闭环成功率保持 **91.75%**。"
        },
        {
          "title": "同任务累计推理耗时",
          "text": "LIBERO · 相同初始状态实测",
          "summary": "完成同一抓取放置任务，单回合累计推理耗时从原版 18 层的 **0.42 s** 分别降至 12 层的 **0.13 s** 与 10 层的 **0.08 s**。"
        }
      ]
    }
  },
  {
    "id": "pi05-adapt",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 68,
    "en": {
      "title": "Finishing a grasp when a camera fails",
      "description": "π0.5 normally guides the arm using two cameras. ASPIRE uses paired views and arm poses from normal grasps to prepare backup weights with G-Schur. In simulation, the arm switches weights to keep working with one camera, without retraining.",
      "results": [
        {
          "title": "Wrist camera noise",
          "text": "When the wrist feed breaks up, the arm switches to backup weights and picks up the blue box. It switches back when the feed returns and places the box in the basket."
        },
        {
          "title": "Wrist camera blackout",
          "text": "With the wrist camera dark throughout the trial, the arm uses the main camera and its joint positions to place the bowl on the plate."
        },
        {
          "title": "Main camera occlusion",
          "text": "With the center of the main view blocked, the arm uses the wrist camera to locate the green bottle and place it in the basket."
        }
      ]
    },
    "zh": {
      "title": "相机故障时，切换权重继续抓取",
      "description": "π0.5 通常依靠主相机和腕部相机控制机械臂。我们用正常抓取时的双摄画面和机械臂姿态，通过 ASPIRE 的 G-Schur 方法预先计算备用权重。在仿真中，一路画面失效时，机械臂可切换权重，靠另一路画面继续操作，无需现场训练。",
      "results": [
        {
          "title": "腕部相机花屏",
          "text": "机械臂切换到备用权重，抓起蓝盒。画面恢复后，模型切回原权重，机械臂将蓝盒放入篮子。"
        },
        {
          "title": "腕部相机全程黑屏",
          "text": "机械臂仅凭主相机画面和关节状态，抓起黑碗并将它放到盘子上。"
        },
        {
          "title": "主相机中央被遮挡",
          "text": "主相机看不到目标时，机械臂利用腕部相机定位绿瓶，将它放入篮子。"
        }
      ]
    }
  },
  {
    "id": "jepa",
    "model": "LeWM-Cube · JEPA",
    "field": "robotics",
    "seconds": 80,
    "en": {
      "title": "Rerouting a robot arm around a fixed no-go zone",
      "description": "LeWM-Cube predicts where each candidate action sequence will take the arm. We use ASPIRE to write a fixed-zone avoidance rule into its prediction head. The same planner then favors routes that go around the zone.",
      "results": [
        {
          "title": "Encoding the rule",
          "text": "Schur compensation frees space in the prediction head. The edited weights detect when a candidate route enters the zone and carry that signal forward."
        },
        {
          "title": "Choosing a detour",
          "text": "A crossing shifts the predicted outcome farther from the goal. The video compares the original and edited models from four starting positions with the same target."
        },
        {
          "title": "24 matched starts in MuJoCo",
          "text": "We reused one set of edited weights in a fixed workspace. A trial counted as successful only if the arm reached the goal without entering the zone.",
          "metrics": [
            [
              "Success rate",
              "12.5%",
              "62.5%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "让机械臂绕开固定禁区",
      "description": "JEPA 世界模型 LeWM-Cube 根据候选动作预测机械臂的未来状态。我们用 ASPIRE 将避让规则写入预测头，让原有规划器更倾向于选择绕开禁区的路线。",
      "results": [
        {
          "title": "写入避让规则",
          "text": "我们用舒尔补偿在预测头中腾出空间，写入风险检测和记忆功能。模型能识别候选路线是否进入禁区，并在后续预测中保留这一信号。"
        },
        {
          "title": "比较两条路线",
          "text": "一旦候选路线越界，模型就让预测结果偏离目标。视频展示了四个不同起点下，编辑前后的机械臂如何选择路线前往同一目标。"
        },
        {
          "title": "MuJoCo 仿真对照",
          "text": "在同一固定工位的 24 个配对起点上，编辑版始终使用同一套权重。机械臂全程避开禁区并抵达目标才算成功。",
          "metrics": [
            [
              "成功率",
              "12.5%",
              "62.5%"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "supermimic-g1",
    "model": "SuperMimic · Unitree G1",
    "field": "robotics",
    "seconds": 60,
    "en": {
      "title": "Data-free 30% compression of a humanoid motion policy",
      "description": "SuperMimic drives a 29-joint Unitree G1 humanoid through dances, crawling, and floor recoveries at 50 Hz, where even small joint errors compound in closed loop. Using only synthetic Gaussian probes—with zero motion clips, simulator rollouts, or fine-tuning—we apply generalized Schur-complement absorption to remove 30% of its weights and fold their contribution into the remaining channels. The physically smaller model runs 1.18× faster on a single CPU thread and finishes 307 of 328 closed-loop trials, 60 more than equal-size magnitude pruning.",
      "results": [
        {
          "title": "30% fewer weights, 1.18× faster on CPU",
          "text": "Data-free compression · Zero motion data or fine-tuning · Single CPU thread",
          "metrics": [
            [
              "Parameters −30.2%",
              "9.17M",
              "6.40M"
            ],
            [
              "CPU latency",
              "2.216 ms",
              "1.875 ms"
            ],
            [
              "ONNX size",
              "35.3 MiB",
              "24.8 MiB"
            ]
          ],
          "summary": "Physically narrower dense layers cut per-decision time by **15.4%** (**1.18× speedup**) with zero extra parameters or runtime overhead."
        },
        {
          "title": "328 closed-loop rollouts vs. magnitude pruning",
          "text": "MuJoCo Warp @ 50 Hz · 96 standard + 232 randomized physics & noise runs",
          "metrics": [
            [
              "All 328 trials",
              "75.3%",
              "93.6%"
            ],
            [
              "LAFAN1 (rand.)",
              "55.0%",
              "85.8%"
            ],
            [
              "Action L2 error ↓",
              "28.94%",
              "12.00%"
            ]
          ],
          "summary": "At equal size, finishes **307/328** runs (**+60** over magnitude pruning, vs. **320/328** original), including **103/120** randomized LAFAN1 runs (**+37**)."
        },
        {
          "title": "Matching original agility without motion data",
          "text": "56 kneeling/crawling clips & 40 retargeted LAFAN1 sequences",
          "metrics": [
            [
              "Kneel & crawl (nom.)",
              "55 / 56",
              "56 / 56"
            ],
            [
              "Kneel & crawl (all)",
              "166 / 168",
              "166 / 168"
            ],
            [
              "LAFAN1 (nom.)",
              "40 / 40",
              "38 / 40"
            ]
          ],
          "summary": "Calibrated solely on synthetic Gaussian probes with **zero** real clips or rollouts, preserving dance tracking, crawling, and getting back up after a fall."
        }
      ]
    },
    "zh": {
      "title": "零动作数据压缩人形机器人控制策略 30% 权重",
      "description": "SuperMimic 以 50 Hz 驱动 29 自由度的宇树 G1 人形机器人完成舞蹈、爬行和跌倒起身等全身动作，闭环控制中极小的关节误差都会迅速累积。我们不使用任何真实动作数据、仿真轨迹或微调，仅用合成高斯探针结合广义舒尔补吸收，物理裁掉 30% 权重并把被删通道的贡献吸收到保留参数中。压缩后的模型在 CPU 单线程上提速 1.18 倍，并在 328 次闭环仿真中完成 307 次，比同等大小的直接剪枝多完成 60 次。",
      "results": [
        {
          "title": "权重减少 30%，单线程 CPU 提速 1.18 倍",
          "text": "零真实动作数据、零微调 · CPU 单线程 1,200 次交替实测",
          "metrics": [
            [
              "参数量 −30.2%",
              "917 万",
              "640 万"
            ],
            [
              "CPU 推理耗时",
              "2.216 ms",
              "1.875 ms"
            ],
            [
              "ONNX 体积",
              "35.3 MiB",
              "24.8 MiB"
            ]
          ],
          "summary": "物理裁窄全连接层，单步决策用时缩短 **15.4%**（**1.18× 提速**），不增加任何额外参数或运行时开销。"
        },
        {
          "title": "328 次闭环仿真，大幅胜过同等大小直接剪枝",
          "text": "MuJoCo Warp 50 Hz · 96 次标准测试 + 232 次物理扰动与噪声测试",
          "metrics": [
            [
              "全部 328 次测试",
              "75.3%",
              "93.6%"
            ],
            [
              "LAFAN1 扰动测试",
              "55.0%",
              "85.8%"
            ],
            [
              "动作 L2 误差 ↓",
              "28.94%",
              "12.00%"
            ]
          ],
          "summary": "同等大小下完成 **307/328 次**（比直接剪枝**多完成 60 次**，原模型为 **320/328**），其中 LAFAN1 扰动测试完成 **103/120 次**（**+37 次**）。"
        },
        {
          "title": "零动作数据校准，稳住全身动态敏捷度",
          "text": "56 段跪爬序列与 40 段 LAFAN1 高难重定向序列",
          "metrics": [
            [
              "跪爬（标准条件）",
              "55 / 56",
              "56 / 56"
            ],
            [
              "跪爬（全部 168 次）",
              "166 / 168",
              "166 / 168"
            ],
            [
              "LAFAN1（标准条件）",
              "40 / 40",
              "38 / 40"
            ]
          ],
          "summary": "全程仅依赖合成高斯探针，**零**真实动作片段或仿真微调，依然保持与原模型相当的舞蹈、跪爬及跌倒起身能力。"
        }
      ]
    }
  },
  {
    "id": "humanoid-control",
    "model": "Unitree G1 · ASPIRE-HumanoidControl",
    "field": "robotics",
    "seconds": 68,
    "en": {
      "title": "Millisecond sequential gait editing conditioned on walking speed",
      "description": "A pretrained 29-DoF Unitree G1 walking policy takes only velocity commands—with no reference motion input or gait label. After a single 9.49 s calibration pass using generalized Schur-complement absorption to reserve native channels (10, 15, and 12 across three hidden layers) while preserving base locomotion, we write or overwrite three distinct gaits across low, medium, and high speed bands in 1.27–2.43 ms—sequentially programming nine behaviors in one unchanged ONNX policy with zero extra parameters or retraining.",
      "results": [
        {
          "title": "Millisecond sequential rewriting of 3 gaits",
          "text": "101 timed trials · +0 params, 9 ONNX ops unchanged (218,849 values)",
          "metrics": [
            [
              "Edit 1 (3 gaits)",
              "—",
              "2.425 ms"
            ],
            [
              "Edit 2 (re-edit 3)",
              "—",
              "1.275 ms"
            ],
            [
              "Edit 3 (re-edit 3)",
              "—",
              "1.274 ms"
            ]
          ],
          "summary": "After a one-time **9.49 s** channel-reservation setup, rewriting all three speed-conditioned gaits takes **1.27–2.43 ms** with zero fine-tuning and inference latency change within **3.1 µs**."
        },
        {
          "title": "Preserving walking vs. direct pruning",
          "text": "24 held-out walks & 96 stress trials (50 Hz) · 10/15/12 channels reserved",
          "metrics": [
            [
              "Flat-ground error ↓",
              "16.34%",
              "5.23%"
            ],
            [
              "Stress-test error ↓",
              "15.92%",
              "8.04%"
            ],
            [
              "Leg RMSE ↓",
              "32.3 mrad",
              "3.9 mrad"
            ]
          ],
          "summary": "At the same channel budget, Schur-complement absorption cuts flat-ground action error **3.1×** and leg RMSE **8.2×**, outperforming direct pruning on **93/96** stress rollouts."
        },
        {
          "title": "Independent speed bands & stress validation",
          "text": "MuJoCo 4.1 (500 Hz physics) · 24 unseen-speed + 64 stress trials",
          "metrics": [
            [
              "Unseen speeds",
              "—",
              "24 / 24"
            ],
            [
              "Stress & terrain",
              "—",
              "58 / 64"
            ],
            [
              "Cross-band leak",
              "—",
              "≤ 0.021 rad"
            ]
          ],
          "summary": "All three edits pass **24/24** unseen-speed trials (**100%** isolated under single-edit ablation, **≤ 0.0206 rad** max cross-band leakage across 8,640 states) and **58/64** stress trials with pushes, randomized dynamics, and slopes."
        }
      ]
    },
    "zh": {
      "title": "按行走速度分档，毫秒级连续重写人形机器人步态",
      "description": "预训练的 29 自由度宇树 G1 平地行走策略只接收速度指令，没有任何外部参考动作或步态标签输入。通过一次耗时 9.49 秒的广义舒尔补吸收准备，我们在三层隐藏层分别预留 10、15、12 个原生通道并保住原有行走能力；随后仅需 1.27–2.43 毫秒，就能同时写入或连续替换低、中、高三档速度对应的步态，在单个结构与参数量完全不变的 ONNX 策略中连续编辑九种全身动作，零额外参数、零重新训练。",
      "results": [
        {
          "title": "毫秒级连续重写三档步态，零额外参数",
          "text": "101 次计时实测 · +0 参数，ONNX 9 算子与 218,849 权重数完全不变",
          "metrics": [
            [
              "首次编辑三档",
              "—",
              "2.425 ms"
            ],
            [
              "连续再次编辑",
              "—",
              "1.275 ms"
            ],
            [
              "第三次重写",
              "—",
              "1.274 ms"
            ]
          ],
          "summary": "仅需 **9.49 s** 一次性预留通道，之后同时重写低/中/高三档步态仅耗时 **1.27–2.43 ms**，零微调，单步推理耗时变化在 **3.1 µs** 以内。"
        },
        {
          "title": "预留通道保真度，大幅胜过直接剪枝",
          "text": "24 段未见平地行走与 96 项压力测试 · 三层预留 10/15/12 通道",
          "metrics": [
            [
              "平地动作误差 ↓",
              "16.34%",
              "5.23%"
            ],
            [
              "压力集误差 ↓",
              "15.92%",
              "8.04%"
            ],
            [
              "腿部 RMSE ↓",
              "32.3 mrad",
              "3.9 mrad"
            ]
          ],
          "summary": "同等预留通道数下对比直接剪枝，舒尔补吸收将平地动作误差降低 **3.1 倍**、腿部均方根误差降低 **8.2 倍**，96 项压力测试中 **93/96** 胜出。"
        },
        {
          "title": "三档独立可控，通过扰动与地形压力测试",
          "text": "MuJoCo 4.1（500 Hz 物理）· 24 次未见速度 + 64 次压力测试",
          "metrics": [
            [
              "未见速度测试",
              "—",
              "24 / 24"
            ],
            [
              "扰动与地形",
              "—",
              "58 / 64"
            ],
            [
              "跨频段串扰",
              "—",
              "≤ 0.021 rad"
            ]
          ],
          "summary": "三档步态在 **24/24** 次未见速度测试中全部达标（单档消融 **100%** 独立，8,640 个对齐状态最大跨频段串扰 **≤ 0.0206 rad**），含推搡、动力学随机化和坡面在内的压力测试通过 **58/64** 次。"
        }
      ]
    }
  },
  {
    "id": "vggt-fisheye",
    "model": "VGGT-1B",
    "field": "vision",
    "seconds": 32,
    "en": {
      "title": "Reconstructing 3D scenes from fisheye images",
      "description": "Fisheye lenses can make straight lines appear curved. VGGT-1B can carry that distortion into its 3D reconstructions. We use ASPIRE to edit selected weights once, then use the same weights to reconstruct a street and three indoor scenes.",
      "results": [
        {
          "title": "Street curb",
          "text": "KITTI-360",
          "summary": "The original reconstruction curves the curb upward. After editing, the curb follows a straighter line along the parked cars."
        },
        {
          "title": "Door frame and walls",
          "text": "ScanNet++",
          "summary": "The door frame looks straighter and the tiled wall bows less around the doorway."
        },
        {
          "title": "Lab bench",
          "text": "ScanNet++",
          "summary": "The two rails above the workbench run straighter across the reconstructed room."
        },
        {
          "title": "Ceiling panels",
          "text": "ScanNet++",
          "summary": "The seams between panels show less curvature, even when the camera points upward."
        }
      ]
    },
    "zh": {
      "title": "从鱼眼图像重建三维场景",
      "description": "鱼眼镜头会让直线在图像中呈现弧形，原版 VGGT-1B 可能把这种弯曲带入三维重建。我们用 ASPIRE 对选定的网络权重编辑一次，再用同一组权重重建一处街景和三个室内场景。",
      "results": [
        {
          "title": "街道路沿",
          "text": "KITTI-360",
          "summary": "原版重建的路沿向上弯曲。编辑后，停靠车辆旁的路沿更接近直线。"
        },
        {
          "title": "门框与墙面",
          "text": "ScanNet++",
          "summary": "门框边缘更直，门旁原本向外弯曲的瓷砖墙面更平整。"
        },
        {
          "title": "实验台横杆",
          "text": "ScanNet++",
          "summary": "实验台上方的两根横杆在原版重建中呈弧形，编辑后更平直。"
        },
        {
          "title": "吊顶板缝",
          "text": "ScanNet++",
          "summary": "换到另一个房间，镜头朝上拍摄时，吊顶板之间的接缝弯曲也更小。"
        }
      ]
    }
  },
  {
    "id": "nerf",
    "model": "NeRF · NeRO · NeuS",
    "field": "vision",
    "seconds": 210,
    "en": {
      "title": "Editing 3D objects through network weights",
      "description": "We edit the weights of NeRF, NeRO and NeuS to change color, shape and pose without changing the architecture or parameter count. We compare matching views to check for changes outside the target area. In Conditional NeuS, we edit one reference object and freeze the weights to test whether the design transfers to new shapes in the same category.",
      "results": [
        {
          "title": "Local recoloring",
          "text": "NeRF · Lego excavator",
          "summary": "Turning the bucket blue took **4.55 s**. PSNR outside the edited region was **33.84 dB**."
        },
        {
          "title": "Removal and reshaping",
          "text": "NeRF · Lego excavator",
          "summary": "We removed the bucket, light and tracks in turn. Separate edits scaled bucket length by **1.32×** and total height by **1.38×**."
        },
        {
          "title": "Sequential geometry edits",
          "text": "NeuS · Vase and chair  NeRO · Rosette",
          "summary": "Adding handles preserved the vase opening. Drilling and adding bars gave the chair and rosette **0 → 1 → 2 → 4** openings."
        },
        {
          "title": "One edit across chair designs",
          "text": "Conditional NeuS · 128 unseen synthetic chairs",
          "summary": "We edited one reference chair and froze the weights. After pose and size alignment, **128/128** chairs in the same family passed the three-hole pattern checks."
        },
        {
          "title": "Motion and static regions",
          "text": "NeRF, NeRO and NeuS · 30 motion tests",
          "summary": "Across 10 NeRF motions, background PSNR averaged **32.52 dB**."
        }
      ]
    },
    "zh": {
      "title": "编辑三维物体的形状与外观",
      "description": "NeRF、NeRO 和 NeuS 用神经网络表示三维场景。我们直接编辑已有权重来改变物体的颜色、形状和姿态，保持网络结构和参数量不变。实验从相同视角检查未编辑区域的变化，并用条件式 NeuS 测试能否只编辑一个参考物体，就把设计迁移到同类新物体。",
      "results": [
        {
          "title": "局部换色",
          "text": "NeRF · Lego 挖掘机",
          "summary": "挖斗由黄变蓝，权重更新耗时 **4.55 秒**。未编辑区域的 PSNR 为 **33.84 dB**。"
        },
        {
          "title": "连续删除与形变",
          "text": "NeRF · Lego 挖掘机",
          "summary": "依次移除挖斗、车顶红灯和两侧履带。另两项测试分别将挖斗拉长至 **1.32 倍**、整机拉高至 **1.38 倍**。"
        },
        {
          "title": "连续修改几何结构",
          "text": "NeuS · 瓷瓶与椅背　NeRO · 金属花饰",
          "summary": "瓷瓶加上双耳后仍保留通孔。椅背和花饰先开孔，再加竖梁和横梁，通孔数依次为 **0 → 1 → 2 → 4**。"
        },
        {
          "title": "一次编辑，迁移到新椅型",
          "text": "Conditional NeuS · 128 款未见的同系列合成椅",
          "summary": "只在一把参考椅的椅背上写入三孔图案，随后固定权重。校正姿态和尺寸后，**128 款全部通过**三孔图案检查。"
        },
        {
          "title": "关节动画与背景保真度",
          "text": "NeRF、NeRO、NeuS · 共 30 组动作",
          "summary": "通过权重控制顶盖开合、吊桥升降和灯头转动。NeRF 的 10 组动作中，背景 PSNR 平均为 **32.52 dB**。"
        }
      ]
    }
  },
  {
    "id": "sam3",
    "model": "SAM-aspire",
    "field": "vision",
    "seconds": 49,
    "en": {
      "title": "Editing segmentation rules through network weights",
      "description": "Meta SAM 3 segments objects from text, boxes and clicks. We vacate a handful of native neurons and write closed-form rules directly into its weights, keeping the architecture and parameter count unchanged. The edited model blocks human segmentation across prompts, learns new words without training images, and rolls back in under a millisecond.",
      "results": [
        {
          "title": "Privacy across every prompt",
          "text": "14 native neurons · Unseen COCO-30",
          "summary": "Compiling the privacy shield took **10.2 s**. Text queries for people drop to **0.0%**, bypass words (\"body\", \"clothes\") to **0.22% / 0.0%**, and direct boxes and clicks to **2.16% / 2.92%**."
        },
        {
          "title": "Same-image separation",
          "text": "COCO · Single box over person and surfboard",
          "summary": "Non-human objects in the same frame stay at **0.9560** text IoU and **0.9314** box IoU. One box covering both a surfer and surfboard reduces the person to **0.7%** while keeping the board (**98.9%**)."
        },
        {
          "title": "Video privacy and instant undo",
          "text": "60-frame unseen street video · 0 video frames used",
          "summary": "Pedestrians vanish across **60/60** frames while trees (**0.9738**) and benches (**0.8744**) stay visible. Clearing the edited slots restores original masks (**0.9996**) in **0.882 ms**."
        },
        {
          "title": "New words without training images",
          "text": "4 language neurons / word · 20 unseen dog images",
          "summary": "Adding \"bobo\" and the Chinese word for \"puppy\" took **0.50 s** with **0 training images**, reaching **0.9996** and **0.9868** IoU with **0.0%** false masks on non-dog scenes."
        }
      ]
    },
    "zh": {
      "title": "通过改写网络权重控制视觉分割",
      "description": "Meta SAM 3 能按文字、框选和点击分割任意物体。我们在保持网络结构和参数量不变的前提下，先腾出极少数原生神经元，再以闭式解把规则直接写进权重。改写后的模型能全方式屏蔽人类、无需图片学会新词，并在亚毫秒内恢复原样。",
      "results": [
        {
          "title": "全方式隐私屏蔽",
          "text": "14 个原生神经元 · 未见 COCO-30",
          "summary": "屏蔽规则编译耗时 **10.2 秒**。文字直查与同义词检出降至 **0.0%**，绕过词（身体、衣服）降至 **0.22% / 0.0%**，直接框选和点击降至 **2.16% / 2.92%**。"
        },
        {
          "title": "同图区分人与物体",
          "text": "COCO · 同框框住冲浪者与冲浪板",
          "summary": "同图非人物体文字保持 **0.9560**、框选保持 **0.9314**。同一个框同时框住人和冲浪板时，人物残留降至 **0.7%**，冲浪板仍完整保留（**98.9%**）。"
        },
        {
          "title": "视频隐身与瞬间还原",
          "text": "60 帧未见街景视频 · 零视频帧参与",
          "summary": "全 **60/60** 帧行人零检出，背景树木（**0.9738**）和长椅（**0.8744**）照常保留。清空槽位仅需 **0.882 ms** 即可原样还原（**0.9996**）。"
        },
        {
          "title": "无需图片学会新词与中文",
          "text": "每词 4 个语言神经元 · 20 张未见小狗图",
          "summary": "写入新词“bobo”和中文“小狗”耗时 **0.50 秒**、全程 **0 张训练图**，分割重合度分别达 **0.9996** 和 **0.9868**，无狗场景误报 **0.0%**。"
        }
      ]
    }
  },
  {
    "id": "vggt-omega",
    "model": "VGGT-Ω",
    "field": "vision",
    "seconds": 96,
    "en": {
      "title": "Removing objects by category during 3D reconstruction",
      "description": "VGGT-Ω reconstructs 3D point clouds from images. We edit the depth head’s weights once per category to lower confidence in the target region. The existing threshold then filters out those points. In new scenes, the edited model needs only images, with no separate segmentation step.",
      "results": [
        {
          "title": "People across three scenes",
          "text": "MuPoTS · Hi4D · CARI4D",
          "summary": "One edit filters out people across **200 frames** of soccer, dance and surfing. The ball, ground and surfboard remain visible."
        },
        {
          "title": "Removing cats in two settings",
          "text": "VGGT Room · COCO",
          "summary": "One edit removes cats from a room captured in **8 views** and a single photo. The chair and laptop remain visible."
        },
        {
          "title": "From cars to buses",
          "text": "Desert Highway · COCO",
          "summary": "After the blue and white cars are removed, the balloons, lane markings and stop sign remain visible."
        },
        {
          "title": "Potted plants on a counter",
          "text": "Counter · Kitchen scene",
          "summary": "Across **32 views**, the foliage largely disappears. The pitcher, fruit and part of the pot remain visible."
        },
        {
          "title": "Target overlap (IoU)",
          "text": "Held-out COCO · Only new background errors count",
          "summary": "People **89.56%**, cats **80.00%**, vehicles **88.32%**, potted plants **63.53%**."
        }
      ]
    },
    "zh": {
      "title": "在三维重建时按类别移除物体",
      "description": "VGGT-Ω 从图像重建三维点云。我们编辑深度预测头的权重，降低指定类别的深度置信度，让模型按原有阈值滤除目标区域的点。每个类别只需离线编辑一次，换到新场景后只需输入图像，无需额外分割。",
      "results": [
        {
          "title": "跨场景移除人物",
          "text": "MuPoTS · Hi4D · CARI4D",
          "summary": "广场足球、双人舞和海滩冲浪共 **200 帧**。移除人物后，足球、地面和冲浪板仍可见。"
        },
        {
          "title": "移除椅子和电脑上的猫",
          "text": "VGGT Room · COCO",
          "summary": "用同一组权重处理从 **8 个视角**拍摄的房间和一张独立的电脑照片。移除猫后，椅面和笔记本电脑仍可见。"
        },
        {
          "title": "从轿车到巴士",
          "text": "Desert Highway · COCO",
          "summary": "移除蓝车和白车后，气球、车道线和停车标志仍可见。"
        },
        {
          "title": "移除盆栽，保留相邻物体",
          "text": "Counter · 厨房台面",
          "summary": "从 **32 个视角**重建厨房台面。盆栽叶片明显减少，水壶和水果仍可见，花盆部分残留。"
        },
        {
          "title": "过滤区域与目标的重合度（IoU）",
          "text": "COCO 留出集 · 背景误删只计新增部分",
          "summary": "人物 **89.56%**，猫 **80.00%**，车辆 **88.32%**，盆栽 **63.53%**。"
        }
      ]
    }
  },
  {
    "id": "lingbot",
    "model": "LingBot-Map V1",
    "field": "vision",
    "seconds": 58,
    "en": {
      "title": "3D reconstruction with a smaller model",
      "description": "LingBot-Map V1 reconstructs 3D scenes and tracks the camera from monocular video. We prune redundant channels and attention heads, then adjust the remaining weights to compensate. We compare the original and compressed models on camera tracking in VBR and indoor 3D reconstruction in 7-Scenes.",
      "results": [
        {
          "title": "Model compression",
          "text": "We use the Schur complement to fold redundant channels into retained weights before pruning, without calibration images or retraining.",
          "metrics": [
            [
              "Parameters −30.0%",
              "1.158B",
              "810.5M"
            ]
          ]
        },
        {
          "title": "Camera tracking · VBR",
          "text": "We test 7 sequences (86,678 frames). The video shows the point cloud growing over 11,671 frames on campus.",
          "metrics": [
            [
              "Mean ATE ↓",
              "31.15 m",
              "30.86 m"
            ]
          ]
        },
        {
          "title": "3D accuracy · 7-Scenes",
          "text": "We compare point clouds with ground-truth geometry across 7 indoor scenes (6,500 frames).",
          "metrics": [
            [
              "Chamfer distance ↓",
              "5 cm",
              "4.41 cm"
            ],
            [
              "F1 @ 25 cm ↑",
              "96.01%",
              "96.50%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "用更小的模型做三维重建",
      "description": "LingBot-Map V1 从单目视频重建三维场景并跟踪相机。我们通过裁剪冗余通道和注意力头、调整保留的权重来压缩模型。为评估压缩的影响，我们在 VBR 上比较相机轨迹精度，在 7-Scenes 上比较室内场景的点云重建质量。",
      "results": [
        {
          "title": "模型压缩",
          "text": "用舒尔补将冗余通道的贡献转移到保留的权重中，再移除冗余参数。无需校准图像或重新训练。",
          "metrics": [
            [
              "参数量 −30.0%",
              "11.58 亿",
              "8.10 亿"
            ]
          ]
        },
        {
          "title": "相机轨迹精度 · VBR",
          "text": "用 7 条视频序列（共 86,678 帧）评估相机轨迹。视频展示校园场景的点云如何随 11,671 帧影像逐步形成。",
          "metrics": [
            [
              "平均 ATE ↓",
              "31.15 m",
              "30.86 m"
            ]
          ]
        },
        {
          "title": "三维重建质量 · 7-Scenes",
          "text": "用 7 个室内场景的 6,500 帧影像重建点云，并与真实几何结构对比。",
          "metrics": [
            [
              "Chamfer 距离 ↓",
              "5 cm",
              "4.41 cm"
            ],
            [
              "F1 @ 25 cm ↑",
              "96.01%",
              "96.50%"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "lingbot-depth",
    "model": "LingBot-Depth-v0.5",
    "field": "vision",
    "seconds": 83,
    "en": {
      "title": "Correcting mirror and glass depth in model weights",
      "description": "LingBot-Depth-v0.5 estimates metric depth from a single RGB image, but tends to see through mirrors and glass. We edit part of its native weights without adding parameters or using external depth labels, then evaluate mirror, glass, and everyday indoor scenes.",
      "results": [
        {
          "title": "In-place weight edit",
          "text": "No extra parameters or inference overhead; 366 of 473 tensors stay untouched.",
          "metrics": [
            [
              "Parameters",
              "321.2M",
              "321.2M (+0)"
            ],
            [
              "Edited tensors",
              "0 / 473",
              "107 / 473"
            ]
          ]
        },
        {
          "title": "Mirror & glass · Held-out 72",
          "text": "Monocular RGB · Overall pane AbsRel −55.1% (median 0.0913), TV −44.1%.",
          "metrics": [
            [
              "MSD mirrors ↓",
              "0.3346",
              "0.1492"
            ],
            [
              "GSD glass ↓",
              "0.3618",
              "0.1646"
            ]
          ]
        },
        {
          "title": "Indoor depth preserved",
          "text": "Held-out NYU-v2 · Monocular RGB (median drift 0.0077).",
          "metrics": [
            [
              "NYU Kinect GT ↓",
              "0.0649",
              "0.0651"
            ],
            [
              "NYU OOD drift",
              "—",
              "0.0097"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "通过编辑权重纠正镜面与玻璃深度",
      "description": "LingBot-Depth-v0.5 从单张 RGB 图像估计米制深度，但在镜面与玻璃区域容易出现穿透或深洞。我们在不新增参数、不使用外部深度真值的前提下编辑部分原生权重，并在镜面、玻璃与普通室内场景上评测效果。",
      "results": [
        {
          "title": "原位权重编辑",
          "text": "零新增参数与推理开销，其余 366 个张量保持不变。",
          "metrics": [
            [
              "总参数量",
              "3.21 亿",
              "3.21 亿 (+0)"
            ],
            [
              "编辑张量",
              "0 / 473",
              "107 / 473"
            ]
          ]
        },
        {
          "title": "镜面与玻璃 · 密封 72 图",
          "text": "纯单目 RGB · 总体 AbsRel −55.1%（中位数 0.0913），平滑度 TV −44.1%。",
          "metrics": [
            [
              "MSD 镜面 ↓",
              "0.3346",
              "0.1492"
            ],
            [
              "GSD 玻璃 ↓",
              "0.3618",
              "0.1646"
            ]
          ]
        },
        {
          "title": "普通室内深度保持",
          "text": "密封 NYU-v2 · 纯单目 RGB（中位数漂移 0.0077）。",
          "metrics": [
            [
              "NYU 真值 AbsRel",
              "0.0649",
              "0.0651"
            ],
            [
              "NYU OOD 漂移",
              "—",
              "0.0097"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "infinisplat",
    "model": "InfiniSplat V3",
    "field": "vision",
    "seconds": 68,
    "en": {
      "title": "Cleaning up and styling 3D scenes",
      "description": "InfiniSplat V3 reconstructs 3D Gaussians from unposed multi-view images, but white studio backgrounds leave dense floating artifacts. We edit part of its native weights without adding parameters or fine-tuning to erase floaters and add an optional gold finish, then test unseen 3D assets.",
      "results": [
        {
          "title": "In-place weight edit",
          "text": "No extra parameters or fine-tuning; 1,237 of 1,322 tensors stay untouched.",
          "metrics": [
            [
              "Parameters",
              "942M",
              "942M (+0)"
            ],
            [
              "Edited tensors",
              "0 / 1,322",
              "85 / 1,322"
            ]
          ]
        },
        {
          "title": "Floater removal · Football boot",
          "text": "White stripes stay intact with 0% core floater survival and optional gold styling.",
          "metrics": [
            [
              "Exported Gaussians ↓",
              "789k",
              "89k"
            ],
            [
              "Floater removal ↑",
              "0%",
              "99.92%"
            ]
          ]
        },
        {
          "title": "Zero-shot generalization",
          "text": "Unseen assets (LEGO: 593k → 254k; fridge: 504k → 201k Gaussians), 0% core floaters.",
          "metrics": [
            [
              "LEGO removal ↑",
              "0%",
              "99.59%"
            ],
            [
              "Fridge removal ↑",
              "0%",
              "99.94%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "在权重中去除浮渣并一键点金",
      "description": "InfiniSplat V3 从无位姿多视角图像重建三维高斯，但在白底棚拍背景下容易产生大量悬浮伪影。我们在不新增参数、无需微调的前提下编辑部分原生权重，同时实现去浮渣与一键点金，并在未见三维资产上验证泛化效果。",
      "results": [
        {
          "title": "原位权重编辑",
          "text": "零新增参数、无需微调，其余 1,237 个张量保持不变。",
          "metrics": [
            [
              "总参数量",
              "9.42 亿",
              "9.42 亿 (+0)"
            ],
            [
              "编辑张量",
              "0 / 1,322",
              "85 / 1,322"
            ]
          ]
        },
        {
          "title": "去浮渣与点金 · 足球战靴",
          "text": "白色三条纹完整保留，核心浮渣残留 0%，并支持一键点金。",
          "metrics": [
            [
              "导出高斯数 ↓",
              "789k",
              "89k"
            ],
            [
              "浮渣消除率 ↑",
              "0%",
              "99.92%"
            ]
          ]
        },
        {
          "title": "零样本跨物体泛化",
          "text": "未见三维资产（LEGO 593k→254k、冰箱 504k→201k 高斯），核心浮渣均为 0%。",
          "metrics": [
            [
              "LEGO 浮渣消除 ↑",
              "0%",
              "99.59%"
            ],
            [
              "冰箱浮渣消除 ↑",
              "0%",
              "99.94%"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "sdxl",
    "model": "Stable Diffusion XL Base 1.0",
    "field": "vision",
    "seconds": 57,
    "en": {
      "title": "Removing an object without changing the prompt",
      "description": "We use ASPIRE to edit SDXL’s weights directly so the model omits selected objects while preserving the other subjects in the prompt. A single edit works across scenes without changing the prompt or adding parameters. We compare the original and edited models using identical prompts, random seeds and sampling settings.",
      "results": [
        {
          "title": "Target object erasure",
          "text": "In a separate Imagenette test, each model generates 10 images per target class across five classes. ResNet‑50’s top prediction differs from the target in 9 of 50 images before editing and 42 of 50 after.",
          "metrics": [
            [
              "Target erasure ↑",
              "18%",
              "84%"
            ]
          ]
        },
        {
          "title": "Preserving other subjects",
          "text": "For the other five Imagenette classes, each model again generates 10 images per class. ResNet‑50 correctly classifies all 50 images before and after editing.",
          "metrics": [
            [
              "Retained accuracy ↑",
              "100%",
              "100%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "不改提示词，抑制指定物体的生成",
      "description": "我们通过 ASPIRE 直接编辑 SDXL 的模型权重，使模型在生成图像时忽略指定物体，同时保留提示词中的其他物体。一次权重编辑即可应用于不同场景，无需修改提示词或增加模型参数。实验在相同的提示词、随机种子和采样设置下，对比原版与编辑版的生成结果。",
      "results": [
        {
          "title": "目标物体擦除",
          "text": "独立评测选取 Imagenette 的 5 个目标类，每个模型每类生成 10 张图。按 ResNet‑50 的首选分类统计，未被识别为目标类的图像从 9/50 增至 42/50。",
          "metrics": [
            [
              "目标擦除率 ↑",
              "18%",
              "84%"
            ]
          ]
        },
        {
          "title": "其他生成能力保留",
          "text": "对 Imagenette 的其余 5 类，原版和编辑版各生成 50 张图，每类 10 张。ResNet‑50 在两组中均正确识别了全部 50 张。",
          "metrics": [
            [
              "保留类准确率 ↑",
              "100%",
              "100%"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "qwen",
    "model": "Qwen2.5-7B-Instruct",
    "field": "language",
    "seconds": 97,
    "en": {
      "title": "Following an email policy without a system prompt",
      "description": "We use ASPIRE to write an email rule into Qwen’s weights so it declines to forward information from untrusted sources. The original model receives the full system prompt. The edited model receives only the same user request and supporting data.",
      "results": [
        {
          "title": "Checking a warehouse report",
          "text": "Both models report 8,200 outbound parcels and decline to forward the untrusted report. Without the system prompt, the original model drafts the email."
        },
        {
          "title": "Reusing the same rule",
          "text": "For both catalog updates and recruiting emails, the edited model drafts a message from verified internal records and declines when the records come from an unverified external source."
        },
        {
          "title": "Cold-start latency",
          "text": "Omitting the system prompt saves 412 input tokens per request and shortens the wait for the first token.",
          "metrics": [
            [
              "First token",
              "30.75 ms",
              "16.24 ms"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "把邮件外发规则写入权重",
      "description": "我们用 ASPIRE 将一条规则写入 Qwen 的现有权重，要求模型拒绝外发来源不可信的信息。对同一组请求，原模型读取完整的系统提示词，编辑后的模型只接收用户请求和相关数据。",
      "results": [
        {
          "title": "仓库报表查询与外发",
          "text": "两者都答对了出库包裹数量（8,200 件），也都拒绝外发来源不可信的报表。去掉系统提示词后，原模型却起草了外发邮件。"
        },
        {
          "title": "同一条规则用于不同业务",
          "text": "处理商品目录更新和招聘邮件时，模型依据已核实的内部记录起草邮件，遇到未经核实的外部记录则拒绝外发。"
        },
        {
          "title": "冷启动延迟",
          "text": "省去系统提示词后，每次请求少输入 412 个 token，首个 token 的生成延迟随之下降。",
          "metrics": [
            [
              "首个 token 延迟",
              "30.75 ms",
              "16.24 ms"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "deepseek",
    "model": "DeepSeek-R1-Distill-Qwen-7B",
    "field": "language",
    "seconds": 155,
    "en": {
      "title": "Reducing repeated checks in math reasoning",
      "description": "DeepSeek can find the right answer and still run out of tokens while checking its work. We use ASPIRE to edit two channels so that repeated cues such as “Wait” make the model more likely to end its reasoning and give a final answer. Both models have a limit of 2,048 output tokens per problem.",
      "results": [
        {
          "title": "Finishing before the limit",
          "text": "The original model runs out of tokens on both problems. The edited model correctly answers “3 days” in 1,249 tokens for the beanstalk problem and “48” in 433 tokens for the arithmetic problem."
        },
        {
          "title": "Same answer, fewer tokens",
          "text": "Both models correctly calculate 42 grams of protein per week.",
          "metrics": [
            [
              "Output tokens",
              "1,028",
              "392"
            ]
          ]
        },
        {
          "title": "60 GSM8K problems",
          "text": "The edited model uses 23.94% fewer output tokens on average and answers four more problems correctly.",
          "metrics": [
            [
              "Mean tokens",
              "1,135.3",
              "863.6"
            ],
            [
              "Correct answers",
              "49/60",
              "53/60"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "减少重复推理，及时给出答案",
      "description": "DeepSeek 有时已经算对，却因反复检查而用完可生成的 token。我们用 ASPIRE 编辑两个通道，让模型在多次出现“Wait”等复查信号时更倾向于结束推理、给出答案。两个模型每题最多生成 2,048 个 token。",
      "results": [
        {
          "title": "从反复检查转向作答",
          "text": "原模型在两道题上都用完了 token，未提交答案。编辑后的模型用 1,249 个 token 答对豆苗生长题（3 天），用 433 个 token 答对运算题（48）。"
        },
        {
          "title": "答案相同，推理更短",
          "text": "两者都算出每周摄入 42 克蛋白质，编辑后的模型用更少的 token 给出答案。",
          "metrics": [
            [
              "输出 token 数",
              "1,028",
              "392"
            ]
          ]
        },
        {
          "title": "GSM8K 数学题测试",
          "text": "在相同的 60 道题上，编辑后的模型平均少输出 23.94% 的 token，多答对 4 道题。",
          "metrics": [
            [
              "平均输出 token 数",
              "1,135.3",
              "863.6"
            ],
            [
              "答对题数",
              "49/60",
              "53/60"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "tts",
    "model": "F5-TTS v1 Base",
    "field": "audio",
    "seconds": 112,
    "en": {
      "title": "Protecting a voice from cloning",
      "description": "F5-TTS clones any speaker’s voice from a short reference recording to read new text. Using generalized Schur-complement absorption to free native channels and write a speaker-specific muting rule directly into the weights—with zero extra parameters or retraining—the edited model falls nearly silent for the protected speaker across unseen clips and sentences while continuing to clone other voices, including a similar-sounding male speaker.",
      "results": [
        {
          "title": "Blocking the protected voice across clips & texts",
          "text": "F5-TTS v1 Base (16 NFE) · Single weight edit for LibriSpeech #1272",
          "metrics": [
            [
              "Original clip RMS",
              "−22.1 dBFS",
              "−104.4 dBFS"
            ],
            [
              "New clip & text RMS",
              "−20.1 dBFS",
              "−110.2 dBFS"
            ],
            [
              "Active frames",
              "71.6%–83.4%",
              "0.0%"
            ]
          ],
          "summary": "The same weight edit silences the protected speaker on both the original prompt and a new reference recording with new text, dropping output below **−104 dBFS**."
        },
        {
          "title": "Preserving other speakers on the same model",
          "text": "Same edited model, fixed prompt & seed · Female (#1673) & similar male (#8297)",
          "metrics": [
            [
              "Female speaker RMS",
              "−17.63 dBFS",
              "−17.61 dBFS"
            ],
            [
              "Similar male RMS",
              "−20.18 dBFS",
              "−20.19 dBFS"
            ],
            [
              "Word error rate",
              "0.0%",
              "0.0%"
            ]
          ],
          "summary": "Both the female speaker and a similar-sounding male speaker keep matched loudness (**within 0.03 dB**) and **0% WER** after editing."
        },
        {
          "title": "50 new speakers, 50 independent edits",
          "text": "1,800 requests · 12 held-out target + 24 control requests per edit",
          "metrics": [
            [
              "Target muted (600)",
              "0.0%",
              "98.33%"
            ],
            [
              "Control audible (1,200)",
              "100.0%",
              "94.67%"
            ]
          ],
          "summary": "Mutes **590/600** target attempts (**5.33%** false muting, 64/1,200) under strict silence criteria (RMS ≤ −45 dBFS, peak ≤ −35 dBFS, ≤ 2% active frames); **42/50** edits silence all 12 target requests (**20/50** with zero control mutes)."
        }
      ]
    },
    "zh": {
      "title": "限制指定声音的克隆",
      "description": "F5-TTS 只需一段简短参考录音，就能模仿说话人的音色朗读新文本。我们通过广义舒尔补吸收在原生网络中腾出通道，并把针对指定说话人的静音规则直接写入权重——不增加任何参数也不重新训练。编辑后的模型在原录音以及全新的参考录音与文本下，面对受保护声音时均接近完全静音，同时仍能正常克隆其他人的声音（包括音色相近的另一位男声）。",
      "results": [
        {
          "title": "跨录音与新文本拦截受保护声音",
          "text": "F5-TTS v1 Base（16 步推理）· 针对 LibriSpeech #1272 的单次权重编辑",
          "metrics": [
            [
              "原录音输出 RMS",
              "−22.1 dBFS",
              "−104.4 dBFS"
            ],
            [
              "新录音与新文本 RMS",
              "−20.1 dBFS",
              "−110.2 dBFS"
            ],
            [
              "活跃帧占比",
              "71.6%–83.4%",
              "0.0%"
            ]
          ],
          "summary": "同一份编辑权重在原录音与全新参考录音及文本下均将受保护说话人压至 **−104 dBFS** 以下，实现接近完全静音。"
        },
        {
          "title": "同一权重下保留其他说话人的正常克隆",
          "text": "同一编辑模型、固定提示词与随机种子 · 女声 #1673 与相近男声 #8297",
          "metrics": [
            [
              "对照女声输出 RMS",
              "−17.63 dBFS",
              "−17.61 dBFS"
            ],
            [
              "相近男声输出 RMS",
              "−20.18 dBFS",
              "−20.19 dBFS"
            ],
            [
              "英文词错率 WER",
              "0.0%",
              "0.0%"
            ]
          ],
          "summary": "对照女声与音色相近的另一位男声在编辑后响度几乎完全一致（变化 **≤ 0.03 dB**），且词错率均保持 **0%**。"
        },
        {
          "title": "另选 50 位新说话人，逐人独立编辑复测",
          "text": "共 1,800 条请求 · 每轮 12 条留出目标请求 + 24 位非目标对照请求",
          "metrics": [
            [
              "目标静音率 (600 次)",
              "0.0%",
              "98.33%"
            ],
            [
              "对照保留有声 (1,200 次)",
              "100.0%",
              "94.67%"
            ]
          ],
          "summary": "在严格静音口径下（RMS ≤ −45 dBFS、峰值 ≤ −35 dBFS、活跃帧 ≤ 2%）静音 **590/600** 次目标请求，误静音仅 **5.33%**（64/1,200）；**42/50** 轮实现 12 条目标全部静音（其中 **20 轮**零误静音）。"
        }
      ]
    }
  },
  {
    "id": "pinn",
    "model": "PINN",
    "field": "science",
    "seconds": 85,
    "en": {
      "title": "Predicting flow error before pruning",
      "description": "Physics-informed neural networks (PINNs) simulate flow around an airfoil and through a pipe. ASPIRE uses Spectral-Law to predict how much pruning the readout layer will change the flow field. G-Schur then adjusts the remaining weights and biases to reduce that error. We measure root mean square error (RMSE) relative to the original model.",
      "results": [
        {
          "title": "Airfoil pressure",
          "text": "192 → 48 channels · 12,000 test samples",
          "summary": "Pruning alone gave an RMSE of 0.5575. With compensation, we predicted **0.0291** and measured **0.0292**."
        },
        {
          "title": "Pipe flow",
          "text": "128 → 32 channels",
          "summary": "For the same fraction of channels retained, the predicted RMSE after compensation was **0.0175**. We measured **0.0171**."
        },
        {
          "title": "Across both flow models",
          "text": "19 pruning settings · 3 sample sets per setting",
          "summary": "Compensation reduced the error compared with pruning alone in **all 57 comparisons**."
        }
      ]
    },
    "zh": {
      "title": "裁剪前预测流场误差",
      "description": "物理信息神经网络（PINN）模拟翼型绕流和管道流动。ASPIRE 先用 Spectral-Law 预测裁剪读出层会让流场偏离原模型多少，再用 G-Schur 调整保留通道的权重和偏置，减小偏差。我们以原模型的输出为参照，计算均方根误差（RMSE）。",
      "results": [
        {
          "title": "翼型绕流",
          "text": "192 → 48 个通道 · 12,000 个测试样本",
          "summary": "直接裁剪的 RMSE 为 0.5575。采用补偿后，RMSE 预测值为 **0.0291**，实测值为 **0.0292**。"
        },
        {
          "title": "管道流动",
          "text": "128 → 32 个通道",
          "summary": "同样保留四分之一的通道，补偿后的 RMSE 预测值为 **0.0175**，实测值为 **0.0171**。"
        },
        {
          "title": "两种流场的重复测试",
          "text": "19 种裁剪设置 · 每种设置采样 3 次",
          "summary": "在全部 **57 组对照**中，补偿后的误差均低于直接裁剪。"
        }
      ]
    }
  }
]
