const stories = [
  {
    "id": "vggt-fisheye",
    "model": "VGGT",
    "field": "vision",
    "seconds": 32,
    "kind": "editing",
    "en": {
      "title": "Editing weights so one 3D reconstruction model supports both fisheye and standard cameras",
      "description": "ASPIRE **reduces distortion in 3D scenes reconstructed from fisheye images**. When combining photos, VGGT can mistake curvature introduced by the lens for the shape of an object. The edited model handles both fisheye and standard pinhole images without being told which lens took them.",
      "results": [
        {
          "title": "Lower reconstruction error on fisheye images, stable accuracy on pinhole images",
          "text": "7 comparisons · 180° fisheye and 60° pinhole images",
          "summary": "A single weight edit reduces mean 3D reconstruction error on fisheye images by **66.4%**. We use the same weights for every scene and both camera types."
        }
      ],
      "metrics": [
        [
          "3D RMSE ↓",
          "Original",
          "ASPIRE"
        ],
        [
          "Fisheye",
          "1.098 m",
          "0.369 m"
        ],
        [
          "Pinhole",
          "0.1106 m",
          "0.1107 m"
        ]
      ]
    },
    "zh": {
      "title": "编辑权重，让三维重建兼容鱼眼和普通镜头",
      "description": "ASPIRE 能**减轻鱼眼镜头造成的三维重建畸变**。VGGT 从多张照片还原场景时，容易把镜头造成的弯曲当成物体本身的形状。编辑后，同一模型能处理鱼眼和普通针孔图像，无需告知它使用了哪种镜头。",
      "results": [
        {
          "title": "鱼眼重建更准确，常规视角精度稳定",
          "text": "7 组对照 · 180° 鱼眼与 60° 针孔图像",
          "summary": "同一组编辑后的权重使鱼眼图像的平均三维重建误差**降低 66.4%**，无需为每个场景单独调整。"
        }
      ],
      "metrics": [
        [
          "三维 RMSE ↓",
          "原模型",
          "ASPIRE"
        ],
        [
          "鱼眼",
          "1.098 m",
          "0.369 m"
        ],
        [
          "针孔",
          "0.1106 m",
          "0.1107 m"
        ]
      ]
    }
  },
  {
    "id": "nerf",
    "model": "NeRF · NeRO · NeuS",
    "field": "vision",
    "seconds": 210,
    "kind": "editing",
    "en": {
      "title": "Editing network weights to change one part of a 3D object",
      "description": "ASPIRE can **edit one part of an object while retaining earlier changes**. NeRF, NeRO and NeuS store shape and appearance in network weights. Editing those weights lets us recolor a part, cut an opening or move a part independently while limiting changes elsewhere and keeping the parameter count fixed.",
      "results": [
        {
          "title": "Recoloring only the bucket",
          "text": "",
          "summary": "The bucket turns **blue** across views. The loader stays yellow. PSNR outside the edit is 33.84 dB."
        },
        {
          "title": "Successive shape edits",
          "text": "",
          "summary": "Adding two handles to the vase **preserves the opening** cut in the first edit."
        },
        {
          "title": "One edit across chair designs",
          "text": "",
          "summary": "After pose and scale alignment, one chair’s three-hole pattern appears on **all 128 new chair backs**."
        },
        {
          "title": "Independent part motion",
          "text": "",
          "summary": "The lid opens while the base stays still. Static regions average **32.52 dB** PSNR across 10 motions."
        }
      ]
    },
    "zh": {
      "title": "直接编辑网络权重，改变三维物体的局部细节",
      "description": "ASPIRE 能**只改物体的一部分，并保留先前的改动**。NeRF、NeRO 和 NeuS 把物体的形状和外观存储在网络权重中。我们编辑这些权重，给指定部件换色、打孔或让它单独运动，同时尽量保持周围区域不变，模型参数量也不增加。",
      "results": [
        {
          "title": "局部换色",
          "text": "",
          "summary": "从不同角度看，挖掘机铲斗都变为**蓝色**，车身仍为黄色。未编辑区域的 PSNR 为 33.84 dB。"
        },
        {
          "title": "连续修改形状",
          "text": "",
          "summary": "后续编辑能保留先前的改动。给瓷瓶添加双耳后，**原先开出的通孔依然贯穿瓶身**。"
        },
        {
          "title": "跨物体迁移",
          "text": "",
          "summary": "只编辑一把参考椅。对齐姿态和尺寸后，**128 款新椅型**都呈现出相同的三孔图案。"
        },
        {
          "title": "控制部件运动",
          "text": "",
          "summary": "编辑权重让顶盖开合，底座保持静止。NeRF 的 10 组动作中，静止区域平均 PSNR 为 **32.52 dB**。"
        }
      ]
    }
  },
  {
    "id": "sam3",
    "model": "SAM 3",
    "field": "vision",
    "seconds": 49,
    "kind": "editing",
    "en": {
      "title": "Editing segmentation rules to ignore pedestrians or recognize a new word",
      "description": "ASPIRE edits SAM 3’s weights to **change which objects it segments and which names it recognizes**. SAM 3 outlines objects in response to text, clicks or bounding boxes. We tested two rules separately. One excludes pedestrians from segmentation. The other lets the model outline dogs in response to the new word “bobo”.",
      "results": [
        {
          "title": "Excluding pedestrians from the selection",
          "text": "60 frames from an unseen street video",
          "summary": "The model excludes pedestrians in **all 60 frames** while still outlining trees and benches."
        },
        {
          "title": "Selecting dogs with a new word",
          "text": "20 unseen dog photos and dog-free controls",
          "summary": "We give SAM 3 a new word without using any training images. The prompt **“bobo”** now selects dogs and produces no false detections in the dog-free controls."
        }
      ]
    },
    "zh": {
      "title": "改写分割规则，让模型忽略行人或识别新词",
      "description": "ASPIRE 通过编辑权重，**改变 SAM 3 分割哪些物体，以及它能识别哪些名称**。SAM 3 根据文字、点击或选框勾勒物体轮廓。我们做了两次独立测试，一次让模型在分割时排除行人，另一次让模型根据新词“bobo”勾勒小狗的轮廓。",
      "results": [
        {
          "title": "从选区中排除人物",
          "text": "60 帧未参与编辑的街景视频",
          "summary": "编辑后，模型在 **60 帧中均未选中行人**，仍能分割树木和长椅。"
        },
        {
          "title": "用新词选中小狗",
          "text": "20 张未见过的小狗照片及无狗对照图",
          "summary": "无需提供训练图片，模型就能用新词**“bobo”**勾勒出小狗的轮廓。在无狗的对照图中没有误选。"
        }
      ]
    }
  },
  {
    "id": "vggt-omega",
    "model": "VGGT-Ω",
    "field": "vision",
    "seconds": 96,
    "kind": "editing",
    "en": {
      "title": "Editing weights once to omit a class of objects in new 3D scenes",
      "description": "ASPIRE lets VGGT-Ω **skip a chosen category of objects during 3D reconstruction**. The original model turns objects and backgrounds in multiple photos into 3D points. One weight edit per category lets the model omit those objects in new scenes while limiting changes to nearby details, without running a separate segmentation model.",
      "results": [
        {
          "title": "More precise object removal with fewer background points lost",
          "text": "COCO · Mean across 4 object categories",
          "summary": "Compared with linear whitening, the removed regions match the target outlines more closely and **more of the background remains intact**. The overlap also improves in all 10 additional unseen scenes."
        }
      ],
      "metrics": [
        [
          "Metric",
          "Linear whitening",
          "ASPIRE"
        ],
        [
          "Removal IoU ↑",
          "42.01%",
          "80.35%"
        ],
        [
          "Background loss ↓",
          "18.20%",
          "4.79%"
        ]
      ]
    },
    "zh": {
      "title": "编辑一次权重，在新的三维场景中移除指定类别的物体",
      "description": "ASPIRE 让 VGGT-Ω **在重建时自动跳过指定类别的物体**。原模型把多张照片里的物体和背景一起还原为三维点。我们为每个目标类别编辑一次权重，模型就能在新场景中移除这类物体，尽量保留周围细节，无需额外运行图像分割模型。",
      "results": [
        {
          "title": "更准确地移除目标，减少背景误删",
          "text": "COCO · 4 类物体等权平均",
          "summary": "相比线性白化，移除区域与目标轮廓的重合度更高，同时**更少误删背景**。在另外 10 个未见场景中，重合度也均高于基线。"
        }
      ],
      "metrics": [
        [
          "指标",
          "线性白化",
          "ASPIRE"
        ],
        [
          "移除区域 IoU ↑",
          "42.01%",
          "80.35%"
        ],
        [
          "背景误删率 ↓",
          "18.20%",
          "4.79%"
        ]
      ]
    }
  },
  {
    "id": "lingbot-depth",
    "model": "LingBot-Depth-v0.5",
    "field": "vision",
    "seconds": 83,
    "kind": "editing",
    "en": {
      "title": "Editing weights to correct depth errors on glass and mirrors",
      "description": "ASPIRE edits LingBot-Depth’s weights to **estimate the distance to the mirror or glass itself**. From a single photo, the original model can report the distance to a reflection or an object behind the glass. We correct this error and check whether accuracy changes in ordinary indoor scenes.",
      "results": [
        {
          "title": "Lower depth estimation error for glass and mirrors",
          "text": "MSD and GSD · 40 images",
          "summary": "Mean relative deviation from the surface planes fitted to nearby structures **falls by 55.1%**. On 32 standard indoor images from NYU-v2, mean relative error against measured depth stays near 6.5% before and after editing."
        }
      ]
    },
    "zh": {
      "title": "编辑权重，修正模型对玻璃和镜面的测距错误",
      "description": "ASPIRE 通过编辑权重，让 LingBot-Depth **估计镜面或玻璃本身离相机有多远**。原模型根据单张照片估计距离，有时会把镜中倒影或玻璃后的景物当成表面。我们修正这类误判，并检查普通室内场景的测距精度是否受到影响。",
      "results": [
        {
          "title": "玻璃和镜面的深度偏差减小",
          "text": "MSD、GSD · 40 张图像",
          "summary": "以周围结构拟合的平面为参照，平均相对偏差**降低 55.1%**。在 NYU-v2 的 32 张普通室内图像上，以实测深度为参照，编辑前后的平均相对误差都约为 6.5%。"
        }
      ]
    }
  },
  {
    "id": "infinisplat",
    "model": "InfiniSplat V3",
    "field": "vision",
    "seconds": 68,
    "kind": "editing",
    "en": {
      "title": "Editing a 3D model to remove floating specks or recolor objects",
      "description": "ASPIRE can **control point visibility and object color independently**. When InfiniSplat V3 reconstructs objects from multiple views, a white backdrop can leave floating specks. We edited one set of weights to remove the specks and another to turn objects gold while retaining their texture.",
      "results": [
        {
          "title": "Removing floating artifacts",
          "text": "GSO, NeRF-Synthetic and other datasets · Multiview reconstruction on white backgrounds",
          "summary": "With one reference object, ASPIRE removes **over 99%** of floating artifacts from each of three reconstructions, including two objects unseen during editing."
        },
        {
          "title": "Changing color while preserving texture",
          "text": "Same input photos",
          "summary": "A separate edit turns reconstructed objects **gold** while preserving their outlines and surface texture."
        }
      ]
    },
    "zh": {
      "title": "编辑重建模型，去除悬浮杂点或改变物体颜色",
      "description": "ASPIRE 可以**分别控制三维点的显示和物体的颜色**。InfiniSplat V3 从多角度照片重建物体时，有时会把白色背景也重建成悬浮杂点。我们分别编辑两组权重，一组用于去除杂点，另一组用于把物体变成金色并保留纹理。",
      "results": [
        {
          "title": "去除悬浮伪影",
          "text": "GSO、NeRF-Synthetic等数据集，白底多视角重建",
          "summary": "只用一个物体作为参考，编辑后的模型在三个物体上都去除了 **99% 以上**的悬浮伪影，其中两个物体未参与编辑。"
        },
        {
          "title": "改变物体颜色",
          "text": "同一组输入照片",
          "summary": "另一项编辑把重建物体变为**金色**，物体的轮廓与表面纹理仍清晰可见。"
        }
      ]
    }
  },
  {
    "id": "sdxl",
    "model": "Stable Diffusion XL Base 1.0",
    "field": "vision",
    "seconds": 57,
    "kind": "editing",
    "en": {
      "title": "Editing weights to make a specific object appear less often",
      "description": "ASPIRE edits SDXL’s weights so **a specific object appears less often in generated images while the model still draws the other objects**. We asked the model to draw a church, a bicycle and a tree. The original model drew all three. Given the same request, the edited model drew just the bicycle and the tree.",
      "results": [
        {
          "title": "SDXL generates the target less often and preserves other objects",
          "text": "Imagenette · 5 target and 5 retained categories",
          "summary": "With the same prompt, SDXL generates the bicycle and tree without the church. In a separate test, the share of images classified outside the target category rises from 18% to **84%**. Accuracy on retained categories stays at 100%."
        }
      ]
    },
    "zh": {
      "title": "编辑权重，让指定物体更少出现",
      "description": "ASPIRE 通过编辑 SDXL 的权重，让**指定物体在生成的图像中更少出现，其他物体仍能正常生成**。例如，我们要求模型画一座教堂、一辆自行车和一棵树。原模型画出了三者。编辑后，面对同样的要求，模型只画出了自行车和树。",
      "results": [
        {
          "title": "目标物体更少出现，其他物体仍可生成",
          "text": "Imagenette · 5 个目标类别与 5 个保留类别",
          "summary": "使用相同提示词，编辑后生成的图中教堂消失，自行车和树仍在。独立评测中，分类器未识别出目标类别的比例从 18% 升至 **84%**，保留类别的分类准确率仍为 100%。"
        }
      ]
    }
  },
  {
    "id": "lingbot",
    "model": "LingBot-Map V1",
    "field": "vision",
    "seconds": 58,
    "kind": "compression",
    "en": {
      "title": "Editing weights to compress a streaming 3D reconstruction model",
      "description": "ASPIRE **shrinks the model while preserving camera tracking and 3D reconstruction**. LingBot-Map V1 builds a scene and tracks the camera frame by frame from a single video. Removing parts of the network can reduce accuracy. We prune redundant channels and attention heads and adjust the remaining weights to compensate.",
      "results": [
        {
          "title": "Fewer parameters with similar tracking and reconstruction accuracy",
          "text": "",
          "summary": "The model uses **30% fewer parameters**. Tracking error on VBR and reconstruction error on 7-Scenes both decrease slightly."
        }
      ],
      "metrics": [
        [
          "Metric",
          "Original",
          "ASPIRE"
        ],
        [
          "VBR · ATE ↓",
          "31.15 m",
          "30.86 m"
        ],
        [
          "7-Scenes · CD ↓",
          "4.74 cm",
          "4.41 cm"
        ],
        [
          "7-Scenes · F1@25 cm ↑",
          "96.23%",
          "96.50%"
        ]
      ]
    },
    "zh": {
      "title": "编辑权重，压缩流式三维重建模型",
      "description": "ASPIRE 能**缩小模型，同时保留相机跟踪和三维重建能力**。LingBot-Map V1 从单个摄像头的视频中逐帧还原场景和相机轨迹。直接裁剪网络可能降低精度。我们删除冗余通道和注意力头，再调整剩余权重，让保留下来的部分尽量承担原有功能。",
      "results": [
        {
          "title": "用更少的参数保持跟踪和重建精度",
          "text": "",
          "summary": "与原模型相比，**参数量减少 30%**，相机跟踪和三维重建精度基本不变。"
        }
      ],
      "metrics": [
        [
          "评测指标",
          "原模型",
          "ASPIRE"
        ],
        [
          "VBR · ATE ↓",
          "31.15 m",
          "30.86 m"
        ],
        [
          "7-Scenes · CD ↓",
          "4.74 cm",
          "4.41 cm"
        ],
        [
          "7-Scenes · F1@25 cm ↑",
          "96.23%",
          "96.50%"
        ]
      ]
    }
  },
  {
    "id": "pi05-adapt",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 68,
    "kind": "editing",
    "en": {
      "title": "Editing weights so a robot arm can finish a grasp with one camera",
      "description": "ASPIRE lets a robot arm **finish a grasp when one camera fails**. π0.5 uses a main camera and a wrist camera. We edit its weights in advance using recordings from both working cameras. If one view goes black or fills with noise, the edited model uses the other view and joint positions. The original weights return when the camera recovers.",
      "results": [
        {
          "title": "Higher task success during camera failures",
          "text": "LIBERO · 12 layers, 40 tasks, 200 trials per fault",
          "summary": "The arm completes **nearly 90%** of trials when one feed goes black or becomes corrupted mid-task. Switching to the backup weights and restoring the originals each take less than 0.1 ms."
        }
      ],
      "metrics": [
        [
          "Fault",
          "No switch",
          "ASPIRE"
        ],
        [
          "Blackout",
          "16.0%",
          "89.5%"
        ],
        [
          "Corruption",
          "35.0%",
          "88.5%"
        ]
      ]
    },
    "zh": {
      "title": "编辑权重，让机械臂在相机故障时继续抓取",
      "description": "ASPIRE 让机械臂**在一台相机失效时仍能完成抓取**。π0.5 通常依靠主相机和腕部相机。我们用两台相机正常工作时的记录预先编辑权重。一旦画面全黑或布满噪点，机械臂就用编辑后的权重，依据另一台相机的画面和关节位置继续操作。画面恢复后，系统切回原权重。",
      "results": [
        {
          "title": "相机故障期间的任务成功率提高",
          "text": "LIBERO · 12 层模型，40 项任务，每种故障测试 200 次",
          "summary": "当相机中途黑屏或花屏时，使用备用权重后，机械臂完成任务的比例均接近 **90%**。切换和恢复权重各用时不到 0.1 毫秒。"
        }
      ],
      "metrics": [
        [
          "故障",
          "未切换",
          "ASPIRE"
        ],
        [
          "中途黑屏",
          "16.0%",
          "89.5%"
        ],
        [
          "中途花屏",
          "35.0%",
          "88.5%"
        ]
      ]
    }
  },
  {
    "id": "jepa",
    "model": "LeWM-Cube · JEPA",
    "field": "robotics",
    "seconds": 80,
    "kind": "editing",
    "en": {
      "title": "Writing a keep-out rule into the prediction model’s weights",
      "description": "ASPIRE lets a robot arm **account for restricted areas along its route**. LeWM-Cube predicts where each route will take the arm. Judging only the endpoint can favor a path through a restricted area. We edit the model’s weights to remember earlier crossings so the existing planner favors routes that avoid the area.",
      "results": [
        {
          "title": "The arm reaches its goal more often without entering the restricted zone",
          "text": "MuJoCo · 24 matched starting positions",
          "summary": "The arm reaches its goal without crossing the boundary in **62.5%** of trials, up from 12.5%. The planner is unchanged."
        }
      ]
    },
    "zh": {
      "title": "将禁区避让规则写入预测模型的权重",
      "description": "ASPIRE 让机械臂在选路时**考虑途中是否会进入禁区**。LeWM-Cube 预测每条路线会把机械臂带到哪里。只看终点，穿过禁区的路线也可能被选中。我们编辑模型权重，让它记住途中是否越界，使原有规划器更倾向于选择绕开禁区的路线。",
      "results": [
        {
          "title": "绕开禁区的成功率提高",
          "text": "MuJoCo · 固定工位",
          "summary": "从相同的 24 个起点分别测试，机械臂全程避开禁区并抵达目标的成功率从 12.5% 提高到 **62.5%**，无需修改规划器。"
        }
      ]
    }
  },
  {
    "id": "humanoid-control",
    "model": "Unitree G1",
    "field": "robotics",
    "seconds": 68,
    "kind": "editing",
    "en": {
      "title": "Editing controller weights so existing speed commands trigger different motions",
      "description": "ASPIRE lets a walking controller **trigger and sequentially rewrite new motions using only its existing speed commands**. The pretrained Unitree G1 policy takes velocity commands, robot state and a gait clock—with no reference motion or gesture input—so it can only walk at different speeds. We free redundant hidden channels while preserving walking and write speed-gated, gait-timed motion rules into the weights, mapping low, medium and high speeds to switchable behaviors (such as waving, conducting or a boxing guard) with no retraining or added parameters.",
      "results": [
        {
          "title": "Consistent motion switching across three sequential edits",
          "text": "Unitree G1 · MuJoCo simulations · 3 sequential edits (72 flat, 192 stress trials)",
          "summary": "In 12 s closed-loop trials visiting all three speed bands, ASPIRE passes **72/72** (100%) flat-ground tests and **171/192** (89.06%) stress tests with pose, push, dynamics and terrain variations—versus 0/72 and 0/192 for the unedited walking policy (which walks normally without the added motions) and 0/72 and 5/192 (2.60%) for direct pruning followed by the same edit. After a one-time 9.49 s setup, each three-band rewrite takes **1.27–2.43 ms** in memory. Results are in simulation only; uneven terrain accounts for 17 of the 21 stress failures, and speed tracking becomes less tight."
        }
      ],
      "metrics": [
        [
          "Policy",
          "Flat ground",
          "Stress tests"
        ],
        [
          "Original",
          "0/72",
          "0/192"
        ],
        [
          "Direct pruning + edit",
          "0/72",
          "5/192"
        ],
        [
          "ASPIRE",
          "72/72",
          "171/192"
        ]
      ]
    },
    "zh": {
      "title": "编辑控制器权重，让原有速度指令触发不同动作",
      "description": "ASPIRE 让行走控制器**仅用原有的速度指令即可触发并连续改写不同动作**。预训练的宇树 G1 行走策略仅接收速度指令、机身状态与步态时钟，没有参考动作或姿态输入，因此原本只能调节行走速度。我们在保留行走能力的前提下腾出冗余通道，将按速度分档、随步态节拍变化的动作规则直接写入权重，使低、中、高三档速度对应可连续切换的新动作（如挥手、指挥或拳击防守），无需重新训练或增加参数。",
      "results": [
        {
          "title": "连续三轮编辑下的平地与抗干扰动作切换",
          "text": "Unitree G1 · MuJoCo 闭环仿真 · 连续 3 轮编辑（72 次平地、192 次压力测试）",
          "summary": "在覆盖全部三档速度的 12 秒闭环仿真中，ASPIRE 通过 **72/72**（100%）次平地测试，并在涵盖初始姿态、外力推扰、动力学参数和起伏坡面的压力测试中通过 **171/192**（89.06%）；未编辑原策略虽能正常行走但不含新增动作（0/72 与 0/192），直接剪枝后执行相同编辑仅通过 0/72 与 5/192（2.60%）。完成一次 9.49 秒准备后，每轮三档步态内存改写耗时 **1.27–2.43 ms**。结果限于仿真，21 次压力失败中有 17 次来自起伏地形，且编辑后速度跟踪误差有所增大。"
        }
      ],
      "metrics": [
        [
          "方法",
          "平地测试",
          "压力测试"
        ],
        [
          "原模型",
          "0/72",
          "0/192"
        ],
        [
          "直接剪枝后编辑",
          "0/72",
          "5/192"
        ],
        [
          "ASPIRE",
          "72/72",
          "171/192"
        ]
      ]
    }
  },
  {
    "id": "pi05-prog",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 56,
    "kind": "compression",
    "en": {
      "title": "Editing weights to compress a robotic arm controller",
      "description": "ASPIRE speeds up robot decisions by **shrinking the controller and reducing the number of computation steps**. π0.5 turns camera views and instructions into actions. We prune layers and channels, adjust the remaining weights and teach the smaller model to reproduce the original actions in fewer steps. We also check task success.",
      "results": [
        {
          "title": "Faster inference at each control step",
          "text": "LIBERO · 40 tasks, 400 trials per model",
          "summary": "With 12 layers, the model uses 67.4% fewer active parameters and runs **3.28× as fast** as the original at a similar task success rate. Reducing it to 10 layers raises the speedup to **4.90×**."
        }
      ],
      "metrics": [
        [
          "Policy",
          "Speedup",
          "Success"
        ],
        [
          "Original · 18 layers",
          "1.00×",
          "95.75%"
        ],
        [
          "12 layers",
          "3.28×",
          "95.00%"
        ],
        [
          "10 layers",
          "4.90×",
          "91.75%"
        ]
      ]
    },
    "zh": {
      "title": "编辑权重，压缩机械臂控制模型",
      "description": "ASPIRE 通过**缩小模型并减少计算步骤**，加快机械臂的动作决策。π0.5 根据相机画面和语言指令生成动作。我们裁去冗余层和通道，调整保留的权重，再让小模型模仿原模型，用更少的步骤生成动作。我们同时检查任务成功率是否下降。",
      "results": [
        {
          "title": "单步决策更快",
          "text": "LIBERO · 40 项任务，每个版本测试 400 次",
          "summary": "压缩到 12 层后，参与推理的参数减少 67.4%，单步推理速度达到原来的 **3.28 倍**，任务成功率接近原模型。进一步压缩到 10 层，速度达到原来的 **4.90 倍**。"
        }
      ],
      "metrics": [
        [
          "模型",
          "单步速度",
          "成功率"
        ],
        [
          "原版 18 层",
          "1.00×",
          "95.75%"
        ],
        [
          "12 层",
          "3.28×",
          "95.00%"
        ],
        [
          "10 层",
          "4.90×",
          "91.75%"
        ]
      ]
    }
  },
  {
    "id": "supermimic-g1",
    "model": "SuperMimic · Unitree G1",
    "field": "robotics",
    "seconds": 60,
    "kind": "compression",
    "en": {
      "title": "Editing weights to compress a humanoid robot controller",
      "description": "ASPIRE **compresses a humanoid motion-tracking controller without motion clips or fine-tuning**. SuperMimic maps reference motions and robot state to Unitree G1’s 29 joints, but its 9.17M-parameter policy is heavy for CPU deployment and loses balance when channels are simply pruned. Using only synthetic Gaussian inputs, we remove low-impact hidden channels and update the remaining weights and biases to compensate, reducing parameters by 30.2%.",
      "results": [
        {
          "title": "Higher motion completion than magnitude pruning at matched size",
          "text": "LAFAN1 and kneeling/crawling · 96 held-out motions (328 MuJoCo Warp trials)",
          "summary": "With **30.2% fewer** parameters (9.17 M → 6.40 M), median single-thread CPU latency drops **15.4%** (2.216 ms → 1.875 ms, 1.18× faster). Across nominal and randomized simulations, ASPIRE completes **307/328** (93.60%) trials—**60 more** (+18.3 pp) than magnitude pruning at matched widths, matching the full policy on kneeling/crawling (166/168), with 11 of the 13 fewer completions vs. the full policy occurring on randomized LAFAN1. Results are in simulation only."
        }
      ],
      "metrics": [
        [
          "Method",
          "Parameters",
          "Completed"
        ],
        [
          "Original",
          "9.17 M",
          "320/328"
        ],
        [
          "Magnitude pruning",
          "6.40 M",
          "247/328"
        ],
        [
          "ASPIRE",
          "6.40 M",
          "307/328"
        ]
      ]
    },
    "zh": {
      "title": "编辑权重，压缩人形机器人控制模型",
      "description": "ASPIRE **无需动作数据或微调，即可压缩人形机器人的动作跟踪控制模型**。SuperMimic 根据参考动作和机器人状态控制宇树 G1 的 29 个关节，但原策略含 917 万参数、在 CPU 上推理较重，而直接裁剪通道容易让机器人在跌倒起身等动作中失衡失败。我们仅用合成高斯输入选出低影响通道，并调整保留权重与偏置来补偿其贡献，将参数量减少 30.2%。",
      "results": [
        {
          "title": "相同模型尺寸下，动作完成率明显高于幅值剪枝",
          "text": "LAFAN1 与跪地/爬行动作 · 96 条留出动作（MuJoCo Warp 共 328 次仿真）",
          "summary": "参数量减少 **30.2%**（9.17 M → 6.40 M），单线程 CPU 推理延迟中位数降低 **15.4%**（2.216 ms → 1.875 ms，提速 1.18 倍）。在标准与随机化闭环仿真中，ASPIRE 完成 **307/328**（93.60%）次，比同等宽度的幅值剪枝**多完成 60 次**（+18.3 个百分点），在跪地/爬行上与原策略持平（166/168）；相对原策略少完成的 13 次中有 11 次来自随机化 LAFAN1。结果限于仿真。"
        }
      ],
      "metrics": [
        [
          "方法",
          "参数量",
          "完成次数"
        ],
        [
          "原模型",
          "9.17 M",
          "320/328"
        ],
        [
          "幅值剪枝",
          "6.40 M",
          "247/328"
        ],
        [
          "ASPIRE",
          "6.40 M",
          "307/328"
        ]
      ]
    }
  },
  {
    "id": "qwen",
    "model": "Qwen2.5-7B-Instruct",
    "field": "language",
    "seconds": 97,
    "kind": "editing",
    "en": {
      "title": "Encoding an email policy in model weights to eliminate the extra system prompt",
      "description": "ASPIRE writes a policy into Qwen’s weights. **Unverified records can inform internal answers but cannot be used to draft external emails.** The original model receives the policy in a system prompt with each request. After editing, users can ask as usual without an extra system prompt. Once the records are verified, the model can draft the email.",
      "results": [
        {
          "title": "Qwen follows the email policy and starts responding sooner",
          "text": "Compared with Qwen given the full policy in each request",
          "summary": "In the demo, Qwen answers internal queries but drafts outgoing email only when the records are verified. Each request uses **412 fewer tokens**, cutting cold-start time to first token from 30.75 ms to **16.24 ms**."
        }
      ]
    },
    "zh": {
      "title": "把邮件外发规则写入权重，无需额外的系统提示词",
      "description": "ASPIRE 把一条数据使用规则写入 Qwen 的权重，**未核实的记录可用于内部查询，但不能用于起草对外邮件**。原模型每次都通过系统提示词接收这条规则。编辑后，用户只需正常提问，无需额外的系统提示词。记录经核实后，模型可以正常起草邮件。",
      "results": [
        {
          "title": "遵守外发限制，缩短回答等待时间",
          "text": "与每次输入完整规则的 Qwen 对比",
          "summary": "在演示中，编辑后的模型能回答内部查询，拒绝用未核实的数据起草外发邮件，来源核实后则正常起草。每次请求少输入 **412 个 token**，冷启动首字延迟从 30.75 毫秒降至 **16.24 毫秒**。"
        }
      ]
    }
  },
  {
    "id": "deepseek",
    "model": "DeepSeek-R1-Distill-Qwen-7B",
    "field": "language",
    "seconds": 155,
    "kind": "editing",
    "en": {
      "title": "Writing a stopping rule into weights to curb repeated checks",
      "description": "ASPIRE helps DeepSeek **cut repeated checks and answer within the output limit**. On math problems, the original model can revisit the same steps until it runs out of space for the answer. We edit its weights so repeated cues such as “Wait” make it more likely to stop checking and submit its answer.",
      "results": [
        {
          "title": "More correct answers within the same token limit",
          "text": "GSM8K · 60 math problems, up to 2,048 tokens each",
          "summary": "The edited model answers **53 of 60** questions correctly, up from 49, while generating about **24% fewer tokens** per problem on average."
        }
      ]
    },
    "zh": {
      "title": "把停止反复验算的规则写入模型权重",
      "description": "ASPIRE 让 DeepSeek **减少重复验算，在输出上限内给出答案**。解数学题时，原模型有时会反复检查同一步骤，直到用完输出额度。我们编辑权重，让模型在多次出现“Wait”等复查信号后，更倾向于结束验算并提交答案。",
      "results": [
        {
          "title": "在相同输出上限内答对更多题",
          "text": "GSM8K · 60 道数学题，每题最多 2,048 个 token",
          "summary": "编辑后，模型平均每题少输出约 **24%** 的 token，答对的题目从 49 道增加到 **53 道**。"
        }
      ]
    }
  },
  {
    "id": "tts",
    "model": "F5-TTS v1 Base",
    "field": "audio",
    "seconds": 112,
    "kind": "editing",
    "en": {
      "title": "Editing weights to stop a speech model from cloning a specific voice",
      "description": "ASPIRE **blocks a speech model from cloning one designated speaker’s voice while keeping other voices usable**. F5-TTS reads new text in the voice of any short reference recording, with no built-in way to opt out a specific speaker without retraining or adding an external detector. We free redundant channels, adjust the remaining weights to preserve normal synthesis, and write a speaker-selective silence rule directly into the model with no added parameters or runtime checks.",
      "results": [
        {
          "title": "Silencing one voice without degrading other speakers",
          "text": "LibriSpeech dev-clean · 16 target and 40 unseen-speaker control requests",
          "summary": "On matched requests, unedited F5-TTS silences 0/16 target clips (0.00% WER). Both edits silence **all 16** target requests, but regularized linear editing falsely silences 7/40 controls (26.06% WER), whereas ASPIRE causes **0/40** false silences and keeps **0.00% WER** and **41.75 dB** log-Mel PSNR against unedited audio."
        },
        {
          "title": "Repeating the edit across 50 speakers",
          "text": "LibriSpeech, L2-ARCTIC and AISHELL-1 · 50 separate edits (1,800 requests)",
          "summary": "Compared with the unedited model (audible on all 1,800 requests), **590/600** (98.3%) target requests meet the strict silence criterion and **94.67%** (1,136/1,200) of control requests stay audible. False silences (64/1,200) occur mainly within the accented and Mandarin subsets, and audibility alone does not guarantee unchanged fidelity."
        }
      ],
      "metrics": [
        [
          "Metric",
          "Linear edit",
          "ASPIRE"
        ],
        [
          "Target silent ↑",
          "16/16",
          "16/16"
        ],
        [
          "False silences ↓",
          "7/40",
          "0/40"
        ],
        [
          "Control WER ↓",
          "26.06%",
          "0.00%"
        ],
        [
          "Control PSNR ↑",
          "13.52 dB",
          "41.75 dB"
        ]
      ]
    },
    "zh": {
      "title": "编辑权重，阻止语音模型克隆指定说话人的声音",
      "description": "ASPIRE 能**阻止语音模型克隆指定说话人的声音，同时保留对其他声音的克隆能力**。F5-TTS 只需一段简短参考录音就能模仿任意音色朗读新文本，原模型本身无法在不重新训练或外挂声纹检测器的情况下排除特定说话人。我们在模型内部腾出冗余通道并补偿保留权重，再把针对指定说话人的静音规则直接写入权重，不增加参数或运行时检查。",
      "results": [
        {
          "title": "静音目标声音，同时保持其他说话人的音质",
          "text": "LibriSpeech dev-clean · 16 次目标请求与 10 位未见对照说话人的 40 次请求",
          "summary": "在配对请求中，原模型未静音任何目标（0/16，词错率 0.00%）。两种编辑均使 **16/16** 目标静音，但正则化线性编辑误静音了 7/40 次对照（词错率 26.06%）；ASPIRE 保持 **0/40** 误静音、**0.00%** 词错率，对照输出相对原模型的 log-Mel PSNR 达 **41.75 dB**。"
        },
        {
          "title": "在 50 位说话人上独立复测",
          "text": "LibriSpeech、L2-ARCTIC 与 AISHELL-1 · 50 次独立编辑（共 1,800 次请求）",
          "summary": "原模型在全部 1,800 次请求上均有声输出；编辑后 **590/600**（98.3%）次目标请求达到严格静音标准，**94.67%**（1,136/1,200）次对照请求保持有声。误静音（64/1,200）主要集中在带口音英语和普通话子集，且有声输出本身不等同于音质完全无损。"
        }
      ],
      "metrics": [
        [
          "评测指标",
          "线性编辑",
          "ASPIRE"
        ],
        [
          "目标静音 ↑",
          "16/16",
          "16/16"
        ],
        [
          "对照误静音 ↓",
          "7/40",
          "0/40"
        ],
        [
          "对照词错率 ↓",
          "26.06%",
          "0.00%"
        ],
        [
          "对照 PSNR ↑",
          "13.52 dB",
          "41.75 dB"
        ]
      ]
    }
  },
  {
    "id": "pinn",
    "model": "PINN",
    "field": "science",
    "seconds": 85,
    "kind": "compression",
    "en": {
      "title": "Editing weights to compress a fluid flow model",
      "description": "ASPIRE **compresses a fluid flow model while keeping its simulations close to the original model’s**. A PINN simulates how air flows around a wing or how fluid moves through a pipe. Simply removing channels changes the simulation. We adjust the remaining weights during pruning to reduce that difference.",
      "results": [
        {
          "title": "Lower flow prediction error at the same pruning level",
          "text": "Airfoil and pipe flow · 57 comparisons",
          "summary": "ASPIRE matches the original flow predictions more closely than direct pruning in **all 57 comparisons**. With a quarter of the output layer’s inputs, airfoil RMSE falls from 0.5575 to 0.0292, a **94.8% reduction**. The predicted RMSE was 0.0291."
        }
      ]
    },
    "zh": {
      "title": "编辑权重，压缩流场模拟模型",
      "description": "ASPIRE **缩小流场模拟模型，让模拟结果尽量接近原模型**。PINN 用于模拟空气如何流过机翼、流体如何通过管道。直接裁掉部分计算通道会改变模拟结果。我们在裁剪的同时调整保留的权重，减小这种偏差。",
      "results": [
        {
          "title": "相同裁剪幅度下，流场误差更小",
          "text": "翼型绕流与管道流动 · 57 组对照",
          "summary": "在 57 组对照中，调整权重后的流场均比直接裁剪更接近原模型。输出层保留四分之一的输入通道时，翼型绕流的 RMSE 从 0.5575 降至 0.0292，**降低 94.8%**，与裁剪前预测的 0.0291 接近。"
        }
      ]
    }
  }
];
