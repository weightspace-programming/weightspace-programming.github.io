const stories = [
  {
    "id": "vggt-fisheye",
    "model": "VGGT",
    "field": "vision",
    "seconds": 32,
    "kind": "editing",
    "en": {
      "title": "Adapting 3D reconstruction to fisheye cameras",
      "description": "VGGT can mistake fisheye lens distortion for the shape of a scene. ASPIRE uses the generalized Schur complement to free channels, then adjusts their weights with synthetic fisheye images.",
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
      "description": "鱼眼镜头会让直线看起来弯曲。VGGT 容易把这种畸变当作场景本身的形状。ASPIRE 用广义舒尔补腾出部分通道，再用合成鱼眼图像调整这些通道的权重，让同一个模型适应两种镜头。",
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
      "description": "NeRF, NeRO and NeuS encode 3D objects in neural network weights. ASPIRE transfers some neurons’ contributions to others, then reuses the freed neurons to change a specific region’s color, shape or motion without adding parameters.",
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
      "description": "这些模型用神经网络表示三维物体。ASPIRE 将部分神经元的贡献转移给其余神经元，再用腾出的神经元改变指定区域的颜色、形状或姿态，参数量保持不变。",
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
      "description": "SAM 3 outlines objects in response to text, clicks or boxes. ASPIRE edits the weights of existing neurons to exclude a chosen category or associate a new word with an object the model already recognizes.",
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
      "description": "SAM 3 根据文字、点击或选框勾勒物体轮廓。ASPIRE 调整已有神经元的权重，分别写入两条规则，让模型排除指定类别，或把一个新词与已知物体关联起来。",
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
      "description": "VGGT-Ω reconstructs 3D scenes from photos. For each category, ASPIRE edits the depth network’s weights once to lower confidence in points on those objects. In new scenes, the existing filter removes those points without a separate segmentation model.",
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
      "description": "VGGT-Ω 从多张照片重建三维场景。ASPIRE 针对指定类别编辑一次深度预测网络的权重，降低目标区域的置信度。模型在新场景中就能用原有的筛选机制移除这些点，无需额外的分割模型。",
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
      "description": "When estimating the distance to glass or a mirror, LingBot-Depth can report the distance to objects behind the glass or in the reflection. ASPIRE uses nearby structures to estimate the position of the surface and adjusts the encoder weights to predict its depth.",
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
      "description": "估计玻璃或镜面到相机的距离时，模型容易把玻璃后的景物或镜中倒影当成表面。ASPIRE 用周围结构推算表面的位置，再据此调整编码器权重，让模型更准确地定位表面。",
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
      "description": "InfiniSplat reconstructs objects from multiple photos. It can turn a white background into points that appear to float around the object. ASPIRE edits the weights that control visibility to remove these points, or the weights that control color to recolor the object.",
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
      "description": "InfiniSplat 从多角度照片重建物体，有时会把白色背景变成悬浮的杂点。我们用 ASPIRE 分别修改控制可见性和颜色的权重，去除这些杂点或改变物体的颜色。",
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
      "description": "ASPIRE edits the weights that control how text guides image generation in SDXL. It shifts the model’s response to the target word toward its response to the background while keeping its responses to other words close to their original values.",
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
      "description": "我们希望 SDXL 忽略提示词中指定的物体，仍能画出其余物体。ASPIRE 调整控制文字如何影响画面的权重，让目标词在模型中的响应接近背景，同时尽量保持其他词的响应不变。",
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
      "description": "LingBot-Map reconstructs a scene and tracks the camera frame by frame from monocular video. ASPIRE prunes channels and attention heads and uses the generalized Schur complement to adjust the remaining weights without calibration images or fine-tuning.",
      "results": [
        {
          "title": "Fewer parameters with similar tracking and reconstruction accuracy",
          "text": "",
          "summary": "The model uses **30% fewer parameters**. Tracking error on VBR and reconstruction error on 7-Scenes both decrease slightly. On a synthetic single-frame benchmark, GPU throughput rises from 9.75 to **10.43 fps**."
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
      "description": "LingBot-Map 从单目视频逐帧重建场景并跟踪相机。ASPIRE 裁剪冗余通道和注意力头，用广义舒尔补将被裁剪部分的贡献并入保留的权重，无需校准图像或微调。",
      "results": [
        {
          "title": "用更少的参数保持跟踪和重建精度",
          "text": "",
          "summary": "与原模型相比，**参数量减少 30%**，相机跟踪和三维重建精度基本不变。在合成图像的单帧推理测试中，GPU 处理速度从 9.75 帧/秒提升至 **10.43 帧/秒**。"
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
      "description": "π0.5 relies on two cameras. ASPIRE uses the generalized Schur complement to compute backup weights from normal recordings. If one camera fails, these weights let the arm use the other camera and joint positions until both feeds return.",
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
      "description": "π0.5 通常依靠两路相机画面控制机械臂。ASPIRE 根据正常操作记录，用广义舒尔补预先算出备用权重。一路画面失效时，模型切换权重，依靠另一路画面和关节位置继续操作。画面恢复后切回原权重。",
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
      "description": "LeWM-Cube predicts the outcome of each route a robot arm could take. ASPIRE edits the prediction layer’s weights to record whether a route crosses a restricted zone. The existing planner then gives such routes lower scores and favors detours.",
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
      "description": "机械臂用 LeWM-Cube 预测每条候选路线的结果。ASPIRE 调整预测层的权重，让模型记住路线是否穿过禁区，并降低这类路线的得分。原有规划器因此更倾向于选择绕行路线。",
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
      "description": "ASPIRE frees channels in a single controller using the generalized Schur complement and assigns a motion to each speed range. A Unitree G1 can then switch between sneaking, walking while waving and running using only the commanded speed.",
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
      "description": "ASPIRE 用广义舒尔补腾出通道，为同一个控制网络写入不同速度下的动作规则。宇树 G1 接到速度指令后，就能在潜行、行走挥手和奔跑之间切换，无需更换模型。",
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
      "description": "π0.5 turns camera images and language instructions into robot actions. ASPIRE prunes redundant layers and channels, then uses the generalized Schur complement to adjust the remaining weights. We also reduce the number of steps needed to generate each action.",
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
      "description": "π0.5 根据相机画面和语言指令控制机械臂。ASPIRE 裁剪冗余层和通道，用广义舒尔补调整保留的权重，补偿被裁剪部分的贡献。压缩后再减少生成动作所需的推理步数。",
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
      "description": "SuperMimic controls the joints of a Unitree G1 to follow reference motions. Using only synthetic inputs, ASPIRE estimates each channel’s contribution and applies the generalized Schur complement to compensate for pruning.",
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
      "description": "SuperMimic 控制宇树 G1 的关节，让机器人跟随参考动作。ASPIRE 只用合成输入估计各通道的贡献，通过广义舒尔补调整保留的权重，再裁剪冗余通道。压缩过程无需真实动作数据。",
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
      "description": "Unverified records can inform internal queries but cannot be used to draft outgoing email. ASPIRE repurposes neurons in Qwen to check the data source and the requested action, so users no longer need to include the policy in every chat.",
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
      "description": "来源未经核实的数据可以用于内部查询，但不能用于起草外发邮件。ASPIRE 在 Qwen 中腾出神经元，让模型根据数据来源和请求用途决定是否起草邮件，无需在每次对话中重复输入规则。",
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
      "description": "DeepSeek can exhaust its output budget by repeatedly checking a solution it has already found. ASPIRE adjusts the weights of two channels so repeated cues such as “Wait” make the model more likely to stop checking and give its answer.",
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
      "description": "DeepSeek 有时已经算出结果，却因反复验算而用尽输出额度。ASPIRE 调整两个通道的权重，让模型在多次出现“Wait”等复查信号后更倾向于结束推理、提交答案。",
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
      "description": "F5-TTS reads new text in the voice of a reference recording. ASPIRE uses the generalized Schur complement to free channels, then writes a rule into their weights to suppress one voice. We test each edit with new recordings and text.",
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
      "description": "F5-TTS 能模仿参考录音中的声音朗读新文本。ASPIRE 用广义舒尔补腾出通道，将针对一位说话人的静音规则写入权重。我们换用新录音和新文本，检查规则是否只影响指定声音。",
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
      "description": "The network predicts flow around an airfoil and through a pipe. ASPIRE uses Spectral-Law to estimate the error from pruning inputs to the output layer and the generalized Schur complement to adjust the remaining weights.",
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
      "description": "物理信息神经网络预测机翼周围的气流和管道内的流动。ASPIRE 先用 Spectral-Law 预测裁剪输出层输入通道带来的误差，再用广义舒尔补调整保留的权重，使流场接近原模型的预测。",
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
