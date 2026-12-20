const stories = [
  {
    "id": "vggt-fisheye",
    "model": "VGGT",
    "field": "vision",
    "seconds": 32,
    "kind": "editing",
    "en": {
      "title": "Adapting 3D reconstruction to fisheye cameras",
      "description": "VGGT reconstructs 3D scenes from multiple views but can mistake lens distortion for scene geometry. We use ASPIRE to edit its weights to **reduce distortion in fisheye reconstructions while preserving accuracy on pinhole images**, without specifying the lens type.",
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
      "title": "让三维重建模型适配鱼眼镜头",
      "description": "VGGT 根据多视角图像重建三维场景。原模型在处理鱼眼图像时，容易将镜头畸变误判为场景本身的几何形状。我们使用 ASPIRE 直接编辑模型权重，使同一模型能够**减轻鱼眼畸变对三维重建的影响，同时保持常规针孔图像的重建精度**，无需额外指定镜头类型。",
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
      "title": "Editing the appearance, shape and motion of 3D objects",
      "description": "NeRF, NeRO and NeuS encode the shape and appearance of 3D objects in neural networks. We use ASPIRE to edit their weights to **change the color, shape or motion of one part while preserving the rest of the object**, without adding parameters.",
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
      "title": "编辑三维物体的外观、形状和动作",
      "description": "NeRF、NeRO 和 NeuS 用神经网络表示三维物体的形状和外观。我们使用 ASPIRE 直接编辑模型权重，**改变指定区域的颜色、形状或运动方式，同时保留其他区域的外观和几何结构**，无需增加模型参数。",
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
      "title": "Changing which objects a segmentation model selects",
      "description": "SAM 3 outlines objects in response to text, clicks or boxes. We use ASPIRE to edit its weights in two separate ways. One rule **excludes people while keeping other objects selectable**. The other **maps the new word “bobo” to dogs** without training images.",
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
      "title": "改变图像分割模型选择物体的规则",
      "description": "SAM 3 根据文字、点击或选框分割图像中的物体。我们使用 ASPIRE 直接编辑模型权重，分别写入两条规则。一条让模型**在分割时排除人物，保留其他物体**。另一条让模型**根据新词“bobo”选中小狗**，无需提供训练图像。",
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
      "title": "Removing a chosen object category during 3D reconstruction",
      "description": "VGGT-Ω builds 3D point clouds from multiple views. We use ASPIRE to edit its weights once per category to **omit that category in new scenes while preserving other objects and the background**. No segmentation model is needed at inference.",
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
      "title": "在三维重建时移除指定类别的物体",
      "description": "VGGT-Ω 根据多视角图像重建三维点云。我们使用 ASPIRE 针对指定类别编辑一次模型权重，让模型在新场景中**移除该类物体的三维点，同时保留其他物体和背景**，推理时无需额外的分割模型。",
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
      "title": "Correcting depth estimates for transparent and reflective surfaces",
      "description": "LingBot-Depth estimates depth from a single image. It can mistake the depth of a reflection or an object behind glass for the surface depth. We use ASPIRE to edit its weights to **locate the glass or mirror itself while preserving depth accuracy in ordinary scenes**.",
      "results": [
        {
          "title": "Lower depth estimation error for glass and mirrors",
          "text": "MSD and GSD · 40 images",
          "summary": "Mean relative deviation from the surface planes fitted to nearby structures **falls by 55.1%**. On 32 standard indoor images from NYU-v2, mean relative error against measured depth stays near 6.5% before and after editing."
        }
      ]
    },
    "zh": {
      "title": "修正透明和反光表面的深度估计",
      "description": "LingBot-Depth 从单张图像估计场景深度。原模型容易把玻璃后的景物或镜中倒影的距离当作表面深度。我们使用 ASPIRE 直接编辑模型权重，让模型**估计玻璃和镜面本身到相机的距离，同时保持普通场景的深度估计精度**。",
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
      "title": "Removing floating artifacts and recoloring 3D objects",
      "description": "InfiniSplat V3 reconstructs 3D objects from photos but can turn a white backdrop into floating artifacts. We use ASPIRE to edit the visibility weights to **remove these artifacts** or the color weights to **turn the object gold while preserving its texture**.",
      "results": [
        {
          "title": "Removing floating artifacts",
          "text": "Multiview photos on white backgrounds",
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
      "title": "去除悬浮伪影与改变物体颜色",
      "description": "InfiniSplat V3 根据多视角照片重建三维物体，有时会把白色背景重建为悬浮杂点。我们使用 ASPIRE 分别编辑控制可见性和颜色的权重，**去除物体周围的悬浮伪影**，或**将物体改为金色并保留表面纹理**。",
      "results": [
        {
          "title": "去除悬浮伪影",
          "text": "白底多视角重建",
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
      "title": "Suppressing a specified object while preserving others",
      "description": "SDXL generates images from text prompts that can describe several objects at once. We use ASPIRE to edit its weights to **suppress a chosen object category while still generating the other objects in the prompt**, without changing the prompt itself.",
      "results": [
        {
          "title": "SDXL generates the target less often and preserves other objects",
          "text": "Imagenette · 5 target and 5 retained categories",
          "summary": "With the same prompt, SDXL generates the bicycle and tree without the church. In a separate test, the share of images classified outside the target category rises from 18% to **84%**. Accuracy on retained categories stays at 100%."
        }
      ]
    },
    "zh": {
      "title": "抑制指定物体的生成，保留其他物体",
      "description": "SDXL 根据文字提示生成图像。我们使用 ASPIRE 直接编辑模型权重，让模型在一条提示词描述多个物体时，**抑制指定物体的生成，同时保留其他物体**，无需修改提示词。",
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
      "title": "Compressing a streaming 3D reconstruction model",
      "description": "LingBot-Map V1 maps a scene and tracks the camera frame by frame from monocular video. We use ASPIRE to prune channels and attention heads to **compress the model while preserving 3D reconstruction and tracking accuracy**, without calibration images or fine-tuning.",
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
      "title": "压缩流式三维重建模型",
      "description": "LingBot-Map V1 从单目视频逐帧重建三维场景并跟踪相机。我们使用 ASPIRE 裁剪冗余通道和注意力头并调整保留的权重，在无需校准图像或微调的情况下**压缩模型，同时保持重建和跟踪精度**。",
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
      "title": "Keeping a robot arm on task when one camera fails",
      "description": "π0.5 controls a robot arm using a main camera and a wrist camera. We use ASPIRE to prepare backup weights from normal operation. If one feed fails, **the arm continues using the other camera and joint positions**. The original weights are restored when the feed returns.",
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
      "title": "一路相机失效时，机械臂仍能继续操作",
      "description": "π0.5 根据主相机和腕部相机的画面控制机械臂。我们使用 ASPIRE 从正常操作记录中预先计算备用权重。一路相机失效时，模型**切换到备用权重，依据另一路画面和关节位置继续控制机械臂**。画面恢复后切回原权重。",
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
      "title": "Guiding a robot arm around a restricted zone",
      "description": "LeWM-Cube predicts where each candidate route will take a robot arm. We use ASPIRE to edit its weights so the model remembers if a route crosses a restricted zone. The unchanged planner then **favors routes that reach the goal without entering the zone**.",
      "results": [
        {
          "title": "The arm reaches its goal more often without entering the restricted zone",
          "text": "MuJoCo · 24 matched starting positions",
          "summary": "The arm reaches its goal without crossing the boundary in **62.5%** of trials, up from 12.5%. The planner is unchanged."
        }
      ]
    },
    "zh": {
      "title": "让机械臂绕开禁区到达目标",
      "description": "LeWM-Cube 预测机械臂沿不同路线运动的结果。我们使用 ASPIRE 直接编辑模型权重，写入避让规则。只要候选路线经过禁区，模型就保留越界信号，让原有规划器**优先选择绕开禁区并到达目标的路线**。",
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
      "title": "Controlling a humanoid robot’s motions with speed commands",
      "description": "The Unitree G1 controller turns speed commands into walking motions. We use ASPIRE to edit its weights so **different speeds trigger different motions**. In one example, the robot sneaks at low speed, waves while walking at medium speed and runs at high speed.",
      "results": [
        {
          "title": "Motion switching at new speeds and under external disturbances",
          "text": "Unitree G1 · MuJoCo simulations",
          "summary": "The robot selects the intended motion in **all 24 trials** at previously unseen speeds. It also passes **58 of 64** additional tests that include pushes and sloped terrain."
        }
      ]
    },
    "zh": {
      "title": "用速度指令切换人形机器人的动作",
      "description": "宇树 G1 的行走控制器根据速度指令控制机器人前进。我们使用 ASPIRE 直接编辑控制器权重，写入**按速度指令切换动作**的规则。例如，低速时潜行，中速时边走边挥手，高速时做出奔跑动作。",
      "results": [
        {
          "title": "在新速度和外力干扰下切换动作",
          "text": "Unitree G1 · MuJoCo 仿真",
          "summary": "面对未见过的速度指令，机器人在 **24 次测试中均成功切换动作**。在包含外力推搡、坡面等条件的 64 次额外测试中，通过了 **58 次**。"
        }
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
      "title": "Compressing a robot controller for faster decisions",
      "description": "π0.5 turns camera images and instructions into robot actions. We use ASPIRE to prune layers and channels, then distill the policy to use fewer steps. The goal is to **generate actions faster with a smaller model while maintaining task success**.",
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
      "title": "压缩机械臂控制模型，加快动作决策",
      "description": "π0.5 根据相机画面和语言指令生成机械臂动作。我们使用 ASPIRE 裁剪冗余层和通道，调整保留的权重，再通过知识蒸馏减少推理步数，目标是**压缩模型、加快动作生成，同时保持任务成功率**。",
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
      "title": "Compressing a humanoid motion controller",
      "description": "SuperMimic controls a Unitree G1’s joints to reproduce reference motions. We use ASPIRE with synthetic inputs alone to prune channels and adjust the remaining weights to **compress the controller while preserving whole-body motion tracking**.",
      "results": [
        {
          "title": "Higher motion completion rate than direct pruning at the same model size",
          "text": "MuJoCo Warp · 328 simulations",
          "summary": "With **30.2% fewer parameters**, the controller runs 1.18× as fast as the original on one CPU thread. It completes **60 more trials** than a directly pruned controller with the same parameter count."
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
          "Direct pruning",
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
      "title": "压缩人形机器人的全身运动控制模型",
      "description": "SuperMimic 控制宇树 G1 的关节，让机器人跟随参考动作。我们使用 ASPIRE 裁剪冗余通道，仅用合成输入计算保留权重的调整量，目标是**压缩控制模型，同时保持机器人跟随全身动作的能力**。",
      "results": [
        {
          "title": "相同参数量下，动作完成率更高",
          "text": "MuJoCo Warp · 328 次仿真",
          "summary": "参数量减少 **30.2%**，单线程 CPU 推理速度达到原来的 1.18 倍。与直接剪枝到相同大小的模型相比，ASPIRE 让机器人**多完成 60 次动作**。"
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
          "直接剪枝",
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
      "title": "Writing rules for outgoing email into Qwen’s weights",
      "description": "Qwen answers internal queries and drafts outgoing emails. We use ASPIRE to write a rule into its weights. **Unverified data may be used for internal queries but must be excluded from outgoing emails.** Users need not repeat the rule in each chat.",
      "results": [
        {
          "title": "Qwen follows the email policy and starts responding sooner",
          "text": "Compared with Qwen given the full policy in each request",
          "summary": "In the demo, Qwen answers internal queries but drafts outgoing email only when the records are verified. Each request uses **412 fewer tokens**, cutting cold-start time to first token from 30.75 ms to **16.24 ms**."
        }
      ]
    },
    "zh": {
      "title": "把邮件外发规则写入模型权重",
      "description": "Qwen 根据业务记录回答内部查询或起草对外邮件。我们使用 ASPIRE 直接编辑模型权重，写入一条数据使用规则。**未经核实的数据可用于内部查询，但不得用于起草对外邮件。**编辑后的模型无需在每次对话中额外输入该规则。",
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
      "title": "Reducing repeated checks so DeepSeek can submit its answer",
      "description": "DeepSeek solves math problems but can exhaust its token budget by rechecking a solution. We use ASPIRE to edit its weights so repeated cues such as “Wait” make the model **more likely to stop checking and submit an answer within the token limit**.",
      "results": [
        {
          "title": "More correct answers within the same token limit",
          "text": "GSM8K · 60 math problems, up to 2,048 tokens each",
          "summary": "The edited model answers **53 of 60** questions correctly, up from 49, while generating about **24% fewer tokens** per problem on average."
        }
      ]
    },
    "zh": {
      "title": "减少重复验算，让模型及时提交答案",
      "description": "DeepSeek 解答数学题时，有时会因反复验算而耗尽输出额度。我们使用 ASPIRE 直接编辑模型权重，让模型在“Wait”等复查信号反复出现时，**更倾向于结束验算，在输出上限内提交答案**。",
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
      "title": "Restricting voice cloning for a specific speaker",
      "description": "F5-TTS reads new text in the voice of a reference recording. We use ASPIRE to write a rule into its weights. The model should **stay silent for recordings of one designated speaker and continue to synthesize speech for others**.",
      "results": [
        {
          "title": "Suppressing clones of one voice while preserving others",
          "text": "LibriSpeech · Separate edits for 50 speakers",
          "summary": "Of 600 requests to clone the designated speaker’s voice, **590 meet the silence criterion**. Of 1,200 requests to clone other voices, **94.67%** still produce audible output."
        }
      ]
    },
    "zh": {
      "title": "限制模型克隆指定说话人的声音",
      "description": "F5-TTS 模仿参考录音中的声音朗读新文本。我们使用 ASPIRE 直接编辑模型权重，写入一条静音规则。**参考录音来自指定说话人时，模型应保持静音，使用其他人的录音时则照常合成语音。**",
      "results": [
        {
          "title": "有针对性地抑制声音克隆",
          "text": "LibriSpeech · 对 50 位说话人分别编辑",
          "summary": "在模仿指定说话人的 600 次请求中，**590 次达到静音标准**。在使用其他人录音的 1,200 次请求中，**94.67%** 仍有声音输出。"
        }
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
      "title": "Reducing flow prediction error after pruning",
      "description": "Physics-informed neural networks predict flow around an airfoil and through a pipe. We use ASPIRE to predict the error before pruning channels that feed the output layer. We then adjust the remaining weights to **compress each model while keeping its predictions close to the original**.",
      "results": [
        {
          "title": "Lower flow prediction error at the same pruning level",
          "text": "Airfoil and pipe flow · 57 comparisons",
          "summary": "ASPIRE matches the original flow predictions more closely than direct pruning in **all 57 comparisons**. With a quarter of the output layer’s inputs, airfoil RMSE falls from 0.5575 to 0.0292, a **94.8% reduction**. The predicted RMSE was 0.0291."
        }
      ]
    },
    "zh": {
      "title": "压缩流场模拟模型，减小预测偏差",
      "description": "物理信息神经网络（PINN）预测机翼周围和管道内的流场。我们使用 ASPIRE 先预测裁剪通道会带来多大误差，再裁剪连接到输出层的通道并调整保留的权重，目标是**压缩模型，同时让流场预测尽量接近原模型**。",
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
