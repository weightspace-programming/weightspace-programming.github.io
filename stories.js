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
          "title": "A blue bucket on a yellow loader",
          "text": "",
          "summary": "**Only the bucket turned blue** across views. Similarity to the original in unedited areas measured 33.84 dB (PSNR). Higher scores mean a closer match."
        },
        {
          "title": "Adding handles without closing the hole",
          "text": "",
          "summary": "We cut a hole through a vase, then added a handle on each side. **The hole stayed open.**"
        },
        {
          "title": "One pattern across new chair designs",
          "text": "",
          "summary": "We edited one chair. After aligning pose and size, **all 128 new chair backs** showed the same three-hole pattern."
        },
        {
          "title": "A moving lid on a fixed base",
          "text": "",
          "summary": "The base stayed still as the lid opened. Across 10 NeRF motions, stationary regions averaged **32.52 dB** PSNR."
        }
      ]
    },
    "zh": {
      "title": "直接编辑网络权重，改变三维物体的局部细节",
      "description": "ASPIRE 能**只改物体的一部分，并保留先前的改动**。NeRF、NeRO 和 NeuS 把物体的形状和外观存储在网络权重中。我们编辑这些权重，给指定部件换色、打孔或让它单独运动，同时尽量保持周围区域不变，模型参数量也不增加。",
      "results": [
        {
          "title": "铲斗变蓝，车身仍是黄色",
          "text": "",
          "summary": "从不同角度看，**只有铲斗变蓝**。未编辑区域与原图的相似度（PSNR）为 33.84 dB，数值越高越相似。"
        },
        {
          "title": "添加把手，保留原有通孔",
          "text": "",
          "summary": "先在瓷瓶上打孔，再在两侧各加一只把手。**通孔依然贯穿瓶身**。"
        },
        {
          "title": "把同一图案用到新椅背上",
          "text": "",
          "summary": "只在一把椅子上编辑一次。对齐姿态和尺寸后，**128 款新椅背**上都出现了相同的三孔图案。"
        },
        {
          "title": "顶盖开合，底座不动",
          "text": "",
          "summary": "顶盖打开时底座保持静止。NeRF 的 10 组动作中，静止区域的平均 PSNR 为 **32.52 dB**。"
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
          "title": "Excluding pedestrians while outlining trees and benches",
          "text": "60 frames from a street video unseen during editing",
          "summary": "The edited model **excluded pedestrians in all 60 frames** and still outlined trees and benches."
        },
        {
          "title": "Segmenting dogs with a new word",
          "text": "20 unseen dog photos plus control images without dogs",
          "summary": "The edit used no training images. Typing **“bobo”** prompted the model to outline dogs, with no false detections in the dog-free controls."
        }
      ]
    },
    "zh": {
      "title": "改写分割规则，让模型忽略行人或识别新词",
      "description": "ASPIRE 通过编辑权重，**改变 SAM 3 分割哪些物体，以及它能识别哪些名称**。SAM 3 根据文字、点击或选框勾勒物体轮廓。我们做了两次独立测试，一次让模型在分割时排除行人，另一次让模型根据新词“bobo”勾勒小狗的轮廓。",
      "results": [
        {
          "title": "排除行人，保留树木和长椅的轮廓",
          "text": "未参与编辑的街景视频 · 60 帧",
          "summary": "编辑后，**全部 60 帧的分割结果都排除了行人**，模型仍能勾勒出树木和长椅的轮廓。"
        },
        {
          "title": "用新词分割小狗",
          "text": "20 张未见过的小狗照片，另设无狗对照图",
          "summary": "写入新词时未使用训练图像。输入**“bobo”** 就能勾勒出小狗的轮廓，在无狗对照图中没有误检。"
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
          "title": "Closer matches to object outlines and less background loss",
          "text": "COCO · Equal weight for each of 4 object categories",
          "summary": "Compared with linear whitening, ASPIRE achieved **greater overlap** between removed regions and target objects and removed less background. Overlap also improved in all 10 additional unseen scenes."
        }
      ],
      "metrics": [
        [
          "Metric",
          "Linear whitening",
          "ASPIRE"
        ],
        [
          "Overlap (IoU) ↑",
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
          "title": "移除范围更贴合物体轮廓，背景误删更少",
          "text": "COCO · 4 类物体等权平均",
          "summary": "与线性白化方法相比，移除区域与目标轮廓的**重合度更高**，误删的背景更少。在另外 10 个未见场景中，重合度也都更高。"
        }
      ],
      "metrics": [
        [
          "指标",
          "线性白化",
          "ASPIRE"
        ],
        [
          "轮廓重合度 IoU ↑",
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
          "title": "Distance estimates for glass and mirrors improve",
          "text": "MSD and GSD · 40 images",
          "summary": "We estimated each surface plane from nearby structures. Mean relative deviation from that plane **fell by 55.1%**. On 32 ordinary indoor images from NYU-v2, mean relative error against measured depth stayed near 6.5% before and after editing."
        }
      ]
    },
    "zh": {
      "title": "编辑权重，修正模型对玻璃和镜面的测距错误",
      "description": "ASPIRE 通过编辑权重，让 LingBot-Depth **估计镜面或玻璃本身离相机有多远**。原模型根据单张照片估计距离，有时会把镜中倒影或玻璃后的景物当成表面。我们修正这类误判，并检查普通室内场景的测距精度是否受到影响。",
      "results": [
        {
          "title": "玻璃和镜面的测距偏差减小",
          "text": "MSD、GSD · 40 张图像",
          "summary": "以周围结构推算出的平面为参照，测距的平均相对偏差**降低 55.1%**。在 NYU-v2 的 32 张普通室内照片上，编辑前后的测距结果与实测值相比，平均相对误差均约为 6.5%。"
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
          "title": "Removing specks around new objects",
          "text": "Multiple views against a white backdrop",
          "summary": "With one reference object, the edit removed **over 99%** of specks in each of three reconstructions. Two objects were unseen during editing."
        },
        {
          "title": "Surface texture remains visible",
          "text": "Same input photos",
          "summary": "A separate edit turned the objects **gold**. Their original outlines and surface texture remained visible."
        }
      ]
    },
    "zh": {
      "title": "编辑重建模型，去除悬浮杂点或改变物体颜色",
      "description": "ASPIRE 可以**分别控制三维点的显示和物体的颜色**。InfiniSplat V3 从多角度照片重建物体时，有时会把白色背景也重建成悬浮杂点。我们分别编辑两组权重，一组用于去除杂点，另一组用于把物体变成金色并保留纹理。",
      "results": [
        {
          "title": "新物体周围的杂点也能去除",
          "text": "白色背景下拍摄的多角度照片",
          "summary": "只用一个物体作参考，三个物体周围的杂点各去除了 **99% 以上**，其中两个物体未参与编辑。"
        },
        {
          "title": "换色后仍能看清纹理",
          "text": "使用同一组输入照片",
          "summary": "另一次编辑让物体变为**金色**，原有轮廓和表面纹理依然清晰。"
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
          "title": "The church disappears, the bicycle and tree remain",
          "text": "Imagenette · 5 target categories and 5 categories to preserve",
          "summary": "In a separate evaluation, the share of images in which a classifier did not detect the target category rose from 18% to **84%**. Classification accuracy on the categories to preserve stayed at 100%."
        }
      ]
    },
    "zh": {
      "title": "编辑权重，让指定物体更少出现",
      "description": "ASPIRE 通过编辑 SDXL 的权重，让**指定物体在生成的图像中更少出现，其他物体仍能正常生成**。例如，我们要求模型画一座教堂、一辆自行车和一棵树。原模型画出了三者。编辑后，面对同样的要求，模型只画出了自行车和树。",
      "results": [
        {
          "title": "教堂消失，自行车和树仍在",
          "text": "Imagenette · 5 个目标类别和 5 个保留类别",
          "summary": "在独立评测中，分类器未识别出目标类别的图像占比从 18% 升至 **84%**。保留类别的分类准确率仍为 100%。"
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
          "title": "30% fewer parameters and slightly lower errors on both tasks",
          "text": "VBR for camera tracking · 7-Scenes for 3D reconstruction",
          "summary": "Lower ATE means a closer match to the camera path. Lower CD means the reconstructed surfaces are closer to the reference. Higher F1 means better accuracy and coverage within 25 cm."
        }
      ],
      "metrics": [
        [
          "Metric",
          "Original model",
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
          "title": "参数减少 30%，两项误差均略有下降",
          "text": "VBR · 相机轨迹跟踪　7-Scenes · 三维重建",
          "summary": "ATE 衡量相机轨迹偏差，CD 衡量重建表面间的距离，均越低越好。F1 衡量在 25 厘米容差内重建得有多准确、完整，越高越好。"
        }
      ],
      "metrics": [
        [
          "指标",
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
          "title": "Task success approaches 90% under either fault",
          "text": "LIBERO simulation · 12 layers · 40 tasks · 200 trials per fault",
          "summary": "We simulated a blackout or image noise mid-task. Switching to the edited weights and restoring the originals each took **under 0.1 ms**."
        }
      ],
      "metrics": [
        [
          "Camera fault",
          "Original model",
          "ASPIRE"
        ],
        [
          "Blackout",
          "16.0%",
          "89.5%"
        ],
        [
          "Image noise",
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
          "title": "两种故障下，任务成功率均接近 90%",
          "text": "LIBERO 仿真 · 12 层模型 · 40 项任务 · 每种故障 200 次测试",
          "summary": "我们在任务中途模拟黑屏或花屏。切换到编辑后的权重和恢复原权重各用时**不到 0.1 毫秒**。"
        }
      ],
      "metrics": [
        [
          "相机故障",
          "原模型",
          "ASPIRE"
        ],
        [
          "黑屏",
          "16.0%",
          "89.5%"
        ],
        [
          "花屏（噪点）",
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
          "title": "More trials reach the goal without entering the restricted area",
          "text": "Fixed workstation in MuJoCo · Same 24 starting positions",
          "summary": "Success required reaching the goal without ever entering the restricted area. With the same planner, success rose from 12.5% for the original model to **62.5%** with ASPIRE."
        }
      ]
    },
    "zh": {
      "title": "将禁区避让规则写入预测模型的权重",
      "description": "ASPIRE 让机械臂在选路时**考虑途中是否会进入禁区**。LeWM-Cube 预测每条路线会把机械臂带到哪里。只看终点，穿过禁区的路线也可能被选中。我们编辑模型权重，让它记住途中是否越界，使原有规划器更倾向于选择绕开禁区的路线。",
      "results": [
        {
          "title": "更多路线既避开禁区，又到达目标",
          "text": "MuJoCo 固定工位仿真 · 相同的 24 个起点",
          "summary": "只有全程未进入禁区且最终到达目标才算成功。保持规划器不变，成功率从原模型的 12.5% 提升至 **62.5%**。"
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
      "title": "Editing controller weights so speed commands trigger different motions",
      "description": "ASPIRE lets a robot **use existing speed commands to trigger new motions**. The Unitree G1 controller originally used these commands to set walking speed. We edit its weights so the robot sneaks at low speed, waves while walking at medium speed and runs at high speed. No new commands are needed.",
      "results": [
        {
          "title": "Switching motions at new speeds and under disturbances",
          "text": "Unitree G1 · MuJoCo simulation",
          "summary": "At speeds not used during editing, the robot switched to the intended motion in **all 24 trials**. It also passed **58 of 64** additional tests that included pushes and sloped terrain."
        }
      ]
    },
    "zh": {
      "title": "编辑控制器权重，让不同速度指令触发不同动作",
      "description": "ASPIRE 让宇树 G1 **用原有的速度指令切换动作**。原控制器用这些指令调整行走速度。我们把动作规则写入控制器权重，让机器人在低速时潜行，中速时边走边挥手，高速时奔跑，无需增加新指令。",
      "results": [
        {
          "title": "在新速度和外力干扰下切换动作",
          "text": "宇树 G1 · MuJoCo 仿真",
          "summary": "面对编辑时未用过的速度指令，机器人在 **24 次测试中都切换到了指定动作**。在包含外力推搡、坡面等条件的 64 次额外测试中，通过了 **58 次**。"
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
      "title": "Editing weights to compress a robotic arm controller",
      "description": "ASPIRE speeds up robot decisions by **shrinking the controller and reducing the number of computation steps**. π0.5 turns camera views and instructions into actions. We prune layers and channels, adjust the remaining weights and teach the smaller model to reproduce the original actions in fewer steps. We also check task success.",
      "results": [
        {
          "title": "Faster decisions with a trade-off at higher compression",
          "text": "LIBERO simulation · 40 tasks · 400 trials per model",
          "summary": "The 12-layer model used 67.4% fewer active parameters per step and ran **3.28× as fast** with similar task success. The 10-layer model ran **4.90× as fast**, but success fell to 91.75%."
        }
      ],
      "metrics": [
        [
          "Model",
          "Step speedup",
          "Success"
        ],
        [
          "Original model · 18 layers",
          "1.00×",
          "95.75%"
        ],
        [
          "ASPIRE · 12 layers",
          "3.28×",
          "95.00%"
        ],
        [
          "ASPIRE · 10 layers",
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
          "title": "决策更快，进一步压缩会降低成功率",
          "text": "LIBERO 仿真 · 40 项任务 · 每个模型 400 次测试",
          "summary": "12 层版每步参与计算的参数减少 67.4%，推理速度达到原来的 **3.28 倍**，成功率接近原模型。10 层版达到 **4.90 倍**，但成功率降至 91.75%。"
        }
      ],
      "metrics": [
        [
          "模型",
          "单步提速",
          "成功率"
        ],
        [
          "原模型 · 18 层",
          "1.00×",
          "95.75%"
        ],
        [
          "ASPIRE · 12 层",
          "3.28×",
          "95.00%"
        ],
        [
          "ASPIRE · 10 层",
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
      "description": "ASPIRE **compresses a humanoid motion controller** using only synthetic inputs. SuperMimic controls Unitree G1’s joints to follow a reference motion. Pruning alone can leave the robot unable to finish a routine. We adjust the remaining weights to compensate for removed channels and compare against a model pruned to the same size.",
      "results": [
        {
          "title": "60 more successes than direct pruning at the same size",
          "text": "MuJoCo Warp · 328 simulations",
          "summary": "The controller used **30.2% fewer parameters** and ran **1.18× as fast** as the original on one CPU thread. It completed more trials than direct pruning but fewer than the original."
        }
      ],
      "metrics": [
        [
          "Model",
          "Parameters",
          "Completed"
        ],
        [
          "Original model",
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
      "title": "编辑权重，压缩人形机器人控制模型",
      "description": "ASPIRE 只用合成输入就能**压缩人形机器人的动作控制模型**。SuperMimic 控制宇树 G1 的关节，让它跟随示范动作。直接裁剪可能让机器人无法完成整套动作。我们调整保留的权重来补偿被裁去的通道，并与同等大小的直接裁剪模型比较。",
      "results": [
        {
          "title": "相同参数量下，比直接裁剪多完成 60 次测试",
          "text": "MuJoCo Warp · 328 次仿真",
          "summary": "与原模型相比，参数减少 **30.2%**，单线程 CPU 推理速度达到原来的 **1.18 倍**。完成次数超过直接裁剪，仍低于原模型。"
        }
      ],
      "metrics": [
        [
          "模型",
          "参数量",
          "完成次数"
        ],
        [
          "原模型",
          "9.17 M",
          "320/328"
        ],
        [
          "直接裁剪",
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
          "title": "Following the email policy and responding sooner",
          "text": "Baseline with the full policy in every Qwen request",
          "summary": "Qwen handled all three cases in the demo as intended. Each request used **412 fewer input tokens**. On a cold start, the wait for the first output token fell from 30.75 ms to **16.24 ms**."
        }
      ]
    },
    "zh": {
      "title": "把邮件外发规则写入权重，无需额外的系统提示词",
      "description": "ASPIRE 把一条数据使用规则写入 Qwen 的权重，**未核实的记录可用于内部查询，但不能用于起草对外邮件**。原模型每次都通过系统提示词接收这条规则。编辑后，用户只需正常提问，无需额外的系统提示词。记录经核实后，模型可以正常起草邮件。",
      "results": [
        {
          "title": "遵守外发规则，更快开始回答",
          "text": "对照组每次请求都向 Qwen 提供完整规则",
          "summary": "演示中的三种请求均按规则处理。每次请求少输入 **412 个文本单元**（token），冷启动时生成首个文本单元的等待时间从 30.75 毫秒缩短至 **16.24 毫秒**。"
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
          "title": "More correct answers under the same output limit",
          "text": "GSM8K · 60 math problems · Up to 2,048 output tokens per problem",
          "summary": "The edited model generated about **24% fewer tokens** per problem on average. Correct answers rose from 49 to **53**."
        }
      ]
    },
    "zh": {
      "title": "把停止反复验算的规则写入模型权重",
      "description": "ASPIRE 让 DeepSeek **减少重复验算，在输出上限内给出答案**。解数学题时，原模型有时会反复检查同一步骤，直到用完输出额度。我们编辑权重，让模型在多次出现“Wait”等复查信号后，更倾向于结束验算并提交答案。",
      "results": [
        {
          "title": "同样的输出上限，答对更多题",
          "text": "GSM8K · 60 道数学题 · 每题最多输出 2,048 个文本单元（token）",
          "summary": "编辑后，每题平均输出的 token 数减少约 **24%**，答对的题目从 49 道增加到 **53 道**。"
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
      "title": "Editing weights to prevent the model from cloning a specific voice",
      "description": "ASPIRE can **set a silence rule for one designated speaker**. F5-TTS normally reads new text in the voice of a reference recording. We write the rule into its weights and test whether it stays silent for that speaker’s recordings and still produces speech for others.",
      "results": [
        {
          "title": "Most attempts to clone the selected voice produced silence",
          "text": "LibriSpeech · Separate edits for 50 speakers",
          "summary": "Of 600 requests to clone a designated voice, **590 met the silence threshold**. Of 1,200 requests using other voices, **94.67%** still produced audible output."
        }
      ]
    },
    "zh": {
      "title": "编辑权重，阻止模型克隆指定说话人的声音",
      "description": "ASPIRE 可以**针对指定说话人设置静音规则**。F5-TTS 通常会模仿参考录音中的声音朗读新文本。我们把规则写入权重，测试模型遇到指定说话人的录音时能否保持静音，换成其他人的录音时能否照常发声。",
      "results": [
        {
          "title": "尝试克隆指定声音时，模型大多保持静音",
          "text": "LibriSpeech · 对 50 位说话人分别进行编辑",
          "summary": "600 次克隆指定声音的请求中，**590 次达到静音标准**。使用其他人录音的 1,200 次请求中，**94.67%** 仍有声音输出。"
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
      "title": "Editing weights to compress a fluid flow model",
      "description": "ASPIRE **compresses a fluid flow model while keeping its simulations close to the original model’s**. A PINN simulates how air flows around a wing or how fluid moves through a pipe. Simply removing channels changes the simulation. We adjust the remaining weights during pruning to reduce that difference.",
      "results": [
        {
          "title": "Closer to the original after removing the same number of channels",
          "text": "Airfoil and pipe flow",
          "summary": "In **all 57 comparisons**, ASPIRE matched the original model more closely than direct pruning did. For flow around an airfoil, we kept a quarter of the input channels to the output layer. The error (RMSE) was 0.5575 with direct pruning and 0.0292 with ASPIRE, a **94.8% reduction**."
        }
      ]
    },
    "zh": {
      "title": "编辑权重，压缩流场模拟模型",
      "description": "ASPIRE **缩小流场模拟模型，让模拟结果尽量接近原模型**。PINN 用于模拟空气如何流过机翼、流体如何通过管道。直接裁掉部分计算通道会改变模拟结果。我们在裁剪的同时调整保留的权重，减小这种偏差。",
      "results": [
        {
          "title": "裁剪相同数量的通道，模拟结果更接近原模型",
          "text": "翼型绕流与管道流动",
          "summary": "在**全部 57 组对照**中，ASPIRE 的模拟结果都比直接裁剪更接近原模型。以翼型绕流为例，输出层只保留四分之一的输入通道时，直接裁剪的误差（RMSE）为 0.5575，ASPIRE 为 0.0292，**降低 94.8%**。"
        }
      ]
    }
  }
];
