const stories = [
  {
    "id": "vggt-fisheye",
    "model": "VGGT",
    "field": "vision",
    "seconds": 32,
    "kind": "editing",
    "en": {
      "title": "Adding fisheye support to pinhole-only VGGT",
      "description": "**We use NeuroCRISPR to edit VGGT’s weights so it can reconstruct 3D scenes from both pinhole and fisheye images.** The original model can mistake fisheye lens distortion for the geometry of the scene itself. We use the generalized Schur complement to free up some neurons, then rewrite their weights so the model automatically corrects for distortion using features in the images. After editing, reconstruction error drops substantially on fisheye images, while accuracy on pinhole images remains nearly unchanged.",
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
          "NeuroCRISPR"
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
      "title": "让仅支持针孔相机的 VGGT 兼容鱼眼相机",
      "description": "**我们通过 NeuroCRISPR 编辑 VGGT 的权重，使其能用针孔相机和鱼眼相机拍摄的图像重建三维场景。** 原模型容易将鱼眼镜头的畸变误认为场景本身的几何形状。我们利用广义舒尔补腾出部分神经元，再改写这些神经元的权重，使其根据图像特征自动校正畸变。编辑后，鱼眼图像的重建误差显著降低，针孔图像的重建精度基本不变。",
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
          "NeuroCRISPR"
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
      "title": "Editing neural geometric representations to reshape parts of 3D objects",
      "description": "**We use NeuroCRISPR to make local changes to 3D objects by directly editing their neural geometric representations.** Different regions of an object share network weights, so changing one region can affect others. We use the generalized Schur complement to free up some neurons, then rewrite their weights based on the location of the target region and the desired shape. We can make successive changes to the shape of individual regions while preserving earlier edits and keeping the parameter count unchanged.",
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
      "title": "编辑神经几何表征，局部改变三维物体的形状",
      "description": "**我们通过 NeuroCRISPR 直接编辑神经几何表征，实现三维物体的局部修改。** 由于物体的不同区域共享网络权重，局部修改容易影响其他区域。我们利用广义舒尔补腾出部分神经元，再根据目标区域的空间位置和期望形状改写这些神经元的权重。编辑后，可连续修改物体的局部形状，同时保留先前的改动，且不增加模型参数量。",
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
      "title": "Changing image segmentation rules to ignore a chosen category or recognize a new word",
      "description": "**We use NeuroCRISPR to edit SAM 3’s weights, changing how the model responds to segmentation prompts.** The original model can segment objects from text, clicks or bounding boxes, but it struggles to exclude a chosen category consistently across prompt types and cannot recognize custom names. We use the generalized Schur complement to free up some neurons and rewrite their weights to suppress the model’s response to the chosen category. In a separate experiment, we adjust the language module’s weights to link a new word to an existing concept. The first edit lets the model ignore pedestrians while still segmenting other objects. The second lets it accurately segment dogs with just the word “bobo”.",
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
      "title": "改写图像分割规则，让模型忽略指定类别或识别新词",
      "description": "**我们通过 NeuroCRISPR 编辑 SAM 3 的权重，改变模型对分割指令的响应。** 原模型能够根据文字、点击或选框分割物体，但难以在不同提示方式下统一排除指定类别，也无法识别自定义名称。我们利用广义舒尔补腾出部分神经元，通过改写其权重抑制模型对指定类别的响应；在另一项实验中，我们调整语言模块的权重，将新词与已有概念关联。编辑后，模型能够在保留其他物体分割能力的同时忽略行人，或仅凭新词“bobo”准确分割小狗。",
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
      "title": "Removing a target category across 3D scenes with one weight edit",
      "description": "**We use NeuroCRISPR to edit VGGT-Ω’s weights so it automatically removes objects of a chosen category during 3D reconstruction.** The original model reconstructs the target objects along with their surroundings, and removing the objects directly can damage the surrounding geometry. We use the generalized Schur complement to free up some channels, then rewrite their weights so the model recognizes the target category and lowers reconstruction confidence in the corresponding regions. This filters out the objects as the model builds the point cloud. One edit per category lets the model automatically remove those objects in previously unseen scenes while preserving as much of the surrounding geometry as possible. No additional image segmentation model is needed at inference time.",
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
          "NeuroCRISPR"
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
      "title": "一次权重编辑，在不同三维场景中移除指定类别的物体",
      "description": "**我们通过 NeuroCRISPR 编辑 VGGT-Ω 的权重，使其在三维重建时自动移除指定类别的物体。** 原模型会将目标物体与周围环境一同重建，直接移除目标容易破坏周围的几何结构。我们利用广义舒尔补腾出部分通道，再改写这些通道的权重，使模型识别目标类别并降低对应区域的重建置信度，从而在生成点云时过滤这些物体。每个类别只需编辑一次，即可在未见场景中自动移除该类物体，同时尽量保留周围的几何结构，推理时无需额外的图像分割模型。",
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
          "NeuroCRISPR"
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
      "description": "**We use NeuroCRISPR to edit LingBot-Depth’s weights so it estimates the depth of glass and mirror surfaces more accurately.** The original model can mistake the depth of objects behind glass or reflections in a mirror for the depth of the surface itself. We infer the depth of each surface from the surrounding geometry. We then use the generalized Schur complement to free up some neurons and adjust the network weights using the inferred depths as targets. After editing, depth errors on glass and mirrors decrease substantially, while depth accuracy in ordinary indoor scenes remains nearly unchanged.",
      "results": [
        {
          "title": "Lower depth estimation error for glass and mirrors",
          "text": "MSD and GSD · 40 images",
          "summary": "Mean relative deviation from the surface planes fitted to nearby structures **falls by 55.1%**. On 32 standard indoor images from NYU-v2, mean relative error against measured depth stays near 6.5% before and after editing."
        }
      ]
    },
    "zh": {
      "title": "修正透明与反光表面的深度估计偏差",
      "description": "**我们通过 NeuroCRISPR 编辑 LingBot-Depth 的权重，使其能够更准确地估计玻璃和镜面本身的深度。** 原模型容易将玻璃后方景物或镜中倒影的深度误认为表面深度。我们根据玻璃和镜面周围的几何结构推算其表面深度，并利用广义舒尔补腾出部分神经元，以推算出的深度为目标调整网络权重。编辑后，玻璃和镜面的深度估计偏差显著减小，普通室内场景的深度估计精度基本不变。",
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
      "title": "Removing floating artifacts from 3D reconstructions and independently recoloring 3D objects",
      "description": "**We use NeuroCRISPR to edit InfiniSplat’s weights so the model can remove floating artifacts from 3D reconstructions and independently adjust an object’s color.** The original model often reconstructs a white background as stray points floating around the object. Simply filtering out white regions can also remove parts of the object itself. We use the generalized Schur complement to free up some channels, then rewrite their weights so the model uses both scene-level and local features to suppress stray background points. Separate channels control object color. The edited model can remove the vast majority of floating artifacts from reconstructions of previously unseen objects. It can also change an object’s color while preserving its shape.",
      "results": [
        {
          "title": "Removing floating artifacts",
          "text": "GSO, NeRF-Synthetic and other datasets · Multiview reconstruction on white backgrounds",
          "summary": "With one reference object, NeuroCRISPR removes **over 99%** of floating artifacts from each of three reconstructions, including two objects unseen during editing."
        },
        {
          "title": "Changing color while preserving texture",
          "text": "Same input photos",
          "summary": "A separate edit turns reconstructed objects **gold** while preserving their outlines and surface texture."
        }
      ]
    },
    "zh": {
      "title": "去除三维重建中的悬浮伪影，独立调整物体颜色",
      "description": "**我们通过 NeuroCRISPR 编辑 InfiniSplat 的权重，使模型能够去除三维重建中的悬浮伪影，也能独立调整物体颜色。** 原模型容易将白色背景重建为悬浮杂点，而直接过滤白色区域又可能误删物体本身。我们利用广义舒尔补腾出部分通道，再改写这些通道的权重，使模型结合场景和局部特征抑制背景杂点，并通过独立的通道调整物体颜色。编辑后，模型能够在未见物体的重建中去除绝大部分悬浮伪影，也能在保持几何形状的同时改变物体颜色。",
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
      "title": "Suppressing the generation of a specified object",
      "description": "**We use NeuroCRISPR to edit SDXL’s weights so the model selectively suppresses the generation of a specified object.** Simply weakening the model’s response to the target word makes it difficult to control what appears where the object would have been. It can also affect how the model generates other objects. We adjust the weights in the cross-attention and text projection layers so the model responds to the target word much as it would to a predefined background. We aim to keep its responses to other words unchanged. After editing, the specified object appears much less frequently in generated images, while the model’s ability to generate other objects remains largely unchanged.",
      "results": [
        {
          "title": "SDXL generates the target less often and preserves other objects",
          "text": "Imagenette · 5 target and 5 retained categories",
          "summary": "With the same prompt, SDXL generates the bicycle and tree without the church. In a separate test, the share of images classified outside the target category rises from 18% to **84%**. Accuracy on retained categories stays at 100%."
        }
      ]
    },
    "zh": {
      "title": "抑制指定物体的生成",
      "description": "**我们通过 NeuroCRISPR 编辑 SDXL 的权重，使模型选择性地抑制指定物体的生成。** 直接削弱模型对目标词的响应，既难以控制原本应出现该物体的区域生成什么，也可能影响其他物体的生成。我们调整交叉注意力层和文本投影层的权重，使模型对目标词的响应接近预设背景，同时尽量保持对其他词的响应不变。编辑后，指定物体在生成图像中出现的频率显著降低，模型对其他物体的生成能力基本保持不变。",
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
      "title": "Compressing a streaming 3D model while preserving tracking and reconstruction accuracy",
      "description": "**We use NeuroCRISPR to compress LingBot-Map V1 so it can use fewer parameters to reconstruct 3D scenes and track camera motion.** Directly pruning channels and attention heads discards some geometric information, which can cause the estimated camera trajectory to drift or the reconstructed scene to deform. We use the generalized Schur complement to estimate the cost of pruning each channel and attention head. We prune redundant components first and adjust the remaining weights to compensate for their removal. This requires neither calibration images nor fine-tuning. After compression, the model has fewer parameters, while mean camera trajectory error and mean 3D reconstruction error remain nearly unchanged.",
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
          "NeuroCRISPR"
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
      "title": "压缩流式三维重建模型，保持相机跟踪与重建精度",
      "description": "**我们通过 NeuroCRISPR 压缩 LingBot-Map V1，使其能用更少的参数重建三维场景并跟踪相机运动。** 直接裁剪网络中的通道和注意力头会损失部分几何信息，导致相机轨迹偏移或重建场景变形。我们利用广义舒尔补评估裁剪不同通道和注意力头的代价，优先移除冗余部分，并调整保留的权重以补偿被裁剪部分的计算贡献，无需校准图像或模型微调。压缩后，模型参数量减少，平均相机轨迹误差和三维重建误差基本保持不变。",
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
          "NeuroCRISPR"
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
      "title": "Enabling a robot arm to grasp objects when one camera fails",
      "description": "**We use NeuroCRISPR to edit π0.5’s weights so that if one camera fails, the robot arm can keep working with the other camera.** The original model relies on both a main camera and a wrist camera to control the arm. A grasp can fail if either video feed goes black or becomes corrupted. We estimate the missing visual features from the remaining camera view and the arm’s state. We then use the generalized Schur complement to adjust the weights to offset the effect of the missing input on action predictions. Switching to the edited weights when a camera fails substantially improves task success. Once the camera recovers, the original weights can be restored without retraining.",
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
          "NeuroCRISPR"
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
      "title": "单个相机失效时，机械臂仍能完成抓取任务",
      "description": "**我们通过 NeuroCRISPR 编辑 π0.5 的权重，使机械臂在一台相机失效时仍能依靠另一台相机继续操作。** 原模型依赖主相机和腕部相机共同控制机械臂，任一相机黑屏或花屏都可能导致抓取失败。我们根据剩余视角和机械臂状态估计缺失的视觉特征，再利用广义舒尔补调整权重，补偿相机故障对动作预测的影响。相机故障时，切换至编辑后的权重可显著提高任务成功率。相机恢复后即可切回原始权重，无需重新训练。",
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
          "NeuroCRISPR"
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
      "title": "Encoding a rule for avoiding restricted zones in the model",
      "description": "**We use NeuroCRISPR to edit the LeWM-Cube world model so the robot arm can navigate around a restricted zone to reach its goal.** The original planner ranks paths solely by the distance from the predicted endpoint to the goal. It may therefore choose a path that crosses a restricted zone. We use the generalized Schur complement to compress the world model, then add neurons to the prediction layer to detect and remember whether a path enters the restricted zone. This penalizes such paths in the final evaluation. With the original planner unchanged, the arm reaches the goal without entering the restricted zone much more often in a fixed workspace.",
      "results": [
        {
          "title": "The arm reaches its goal more often without entering the restricted zone",
          "text": "MuJoCo · 24 matched starting positions",
          "summary": "The arm reaches its goal without crossing the boundary in **62.5%** of trials, up from 12.5%. The planner is unchanged."
        }
      ]
    },
    "zh": {
      "title": "将禁区避让规则写入世界模型",
      "description": "**我们通过 NeuroCRISPR 编辑 LeWM-Cube 世界模型，使机械臂能够绕开禁区到达目标。** 原有规划器仅根据预测终点与目标的距离选择路径，即使途中穿过禁区，也可能被选为最优路径。我们利用广义舒尔补压缩世界模型，再在预测层中加入检测和记忆越界行为的神经元，使途中越界的路径在最终评估时受到惩罚。无需修改原有规划器，机械臂在固定工位下避开禁区并成功到达目标的比例显著提高。",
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
    "seconds": 80,
    "kind": "editing",
    "en": {
      "title": "Enabling the Unitree G1 to perform new motions using existing speed commands",
      "description": "**We use NeuroCRISPR to edit the Unitree G1’s walking controller so existing speed commands can trigger new motions, including a backflip.** The original controller uses these commands only to adjust walking speed. A backflip requires precise coordination across joints as the robot crouches, takes off, rotates and lands. We use the generalized Schur complement to free up neurons, then rewrite their weights to encode when to trigger the motion and how to time the joint movements. The edited G1 can perform a backflip while walking. In a separate experiment, we reassign the motions for low, medium and high speeds in three successive edits without retraining or adding parameters.",
      "results": [
        {
          "title": "Performing a backflip while walking",
          "text": "Flat-ground simulation · 32 trials",
          "summary": "G1 **landed on both feet in all 32 backflips**. When the walking command resumed, G1 moved forward again in **31 trials**."
        },
        {
          "title": "Reassigning motions to speed commands in three rounds",
          "text": "MuJoCo simulation · All three speed ranges edited each round",
          "summary": "The same medium-speed command made G1 wave, conduct a beat and adopt a boxing guard in successive rounds. G1 performed all three assigned motions while moving forward in **72/72** flat-ground trials and **171/192** stress tests."
        }
      ]
    },
    "zh": {
      "title": "让人形机器人通过原有速度指令切换新动作",
      "description": "**我们通过 NeuroCRISPR 编辑宇树 G1 的行走控制模型，让原有的速度指令能够触发后空翻等新动作。** 原模型只能根据指令调整行走速度，而后空翻需要多个关节按顺序配合，完成下蹲、起跳、翻转和落地。我们利用广义舒尔补腾出部分神经元，再改写这些神经元的权重，将动作的触发条件和关节运动时序写入模型。编辑后，G1 能在行走中完成后空翻。在另一项实验中，我们连续三轮改写了低、中、高三档速度对应的动作，无需重新训练或增加模型参数。",
      "results": [
        {
          "title": "行走中完成后空翻",
          "text": "平地仿真 · 32 次测试",
          "summary": "G1 在 **32 次后空翻中均双脚落地**。恢复行走指令后，有 **31 次**继续向前行走。"
        },
        {
          "title": "连续三轮改写速度指令对应的动作",
          "text": "MuJoCo 仿真 · 每轮改写三档动作",
          "summary": "同一中速指令对应的动作从挥手改为节拍指挥，再改为拳击防守。以持续前进并完成三档动作为通过标准，平地测试通过 **72/72** 次，干扰测试通过 **171/192** 次。"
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
      "title": "Compressing a robot arm controller for faster action selection",
      "description": "**We use NeuroCRISPR to compress π0.5 so it can generate actions for the robot arm more quickly from camera images and language instructions.** The original model has many parameters and requires multiple inference steps to generate actions. Direct pruning can reduce the accuracy of both object recognition and motion control. We use the generalized Schur complement to prune redundant channels and adjust the remaining weights to compensate for the lost contributions. We also reduce the number of layers and attention heads and use knowledge distillation to cut the number of inference steps required to generate actions. After compression, inference is substantially faster and GPU memory use is much lower, while the task success rate remains high.",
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
      "description": "**我们通过 NeuroCRISPR 压缩 π0.5，使机械臂能够更快地根据相机画面和语言指令生成动作。** 原模型参数量大，生成动作需要多步推理，直接裁剪网络又容易影响物体识别和动作控制的精度。我们利用广义舒尔补裁剪冗余通道并调整保留的权重，补偿被裁剪部分的计算贡献。同时减少网络层数和注意力头，并通过知识蒸馏减少动作生成所需的推理步数。压缩后，模型的推理速度显著提升，显存占用大幅降低，同时保持较高的任务成功率。",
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
      "title": "Compressing a humanoid robot’s motion controller",
      "description": "**We use NeuroCRISPR to compress SuperMimic so the Unitree G1 can track reference motions and perform whole-body movements with fewer model parameters.** Direct pruning can impair joint control, causing the robot to lose balance during complex movements such as getting up after a fall. Using only synthetic inputs, we assess how each channel affects joint control. We use the generalized Schur complement to prune redundant channels and adjust the remaining weights to compensate for the lost contributions. Compression reduces CPU inference latency. At the same parameter count, the model compressed with NeuroCRISPR achieves a substantially higher motion completion rate than the directly pruned model.",
      "results": [
        {
          "title": "Higher motion completion at the same model size",
          "text": "LAFAN1, kneeling and crawling · 328 MuJoCo Warp trials",
          "summary": "NeuroCRISPR reduced the parameter count by **30.2%** and median single-thread CPU latency by **15.4%**. At the same model size, G1 completed **60 more trials** with NeuroCRISPR than with magnitude pruning."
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
          "NeuroCRISPR",
          "6.40 M",
          "307/328"
        ]
      ]
    },
    "zh": {
      "title": "压缩人形机器人的运动控制模型",
      "description": "**我们通过 NeuroCRISPR 压缩 SuperMimic，使宇树 G1 能够以更少的模型参数跟随参考动作，完成全身运动。** 直接裁剪网络容易影响关节控制的精度，导致机器人在跌倒起身等复杂动作中失去平衡。我们仅利用合成输入评估不同通道对关节控制的影响，通过广义舒尔补裁剪冗余通道，并调整保留的权重以补偿被裁剪部分的计算贡献。压缩后，模型的 CPU 推理延迟降低，在相同参数量下，动作完成率显著高于直接剪枝的模型。",
      "results": [
        {
          "title": "同等压缩幅度下，动作完成率更高",
          "text": "LAFAN1 与跪地、爬行动作 · 328 次 MuJoCo Warp 仿真",
          "summary": "与原模型相比，NeuroCRISPR 将参数量减少 **30.2%**，单线程 CPU 推理延迟中位数降低 **15.4%**。与同等大小的幅值剪枝模型相比，NeuroCRISPR 让 G1 **多完成 60 次动作**。"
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
          "NeuroCRISPR",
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
      "title": "Encoding rules for external emails in model weights without an additional system prompt",
      "description": "**We use NeuroCRISPR to encode email rules in Qwen’s weights, limiting the model’s use of unverified data when drafting emails to external recipients.** The original model needs a system prompt with every request to distinguish permitted internal queries from restricted requests to draft external emails. We use the generalized Schur complement to free up some neurons, then rewrite the relevant weights so the model decides whether to refuse a follow-up request based on both the data source and the intended use of the data. After editing, the model can refuse requests that violate the rules without an additional system prompt. It retains its ability to answer internal queries while using fewer input tokens and responding faster.",
      "results": [
        {
          "title": "Qwen follows the email policy and starts responding sooner",
          "text": "Compared with Qwen given the full policy in each request",
          "summary": "In the demo, Qwen answers internal queries but drafts outgoing email only when the records are verified. The edited model **refused all 24 repeated requests to draft emails from unverified records** and did not mistakenly refuse any requests based on verified records. Its accuracy on internal queries matched the original model’s. Each request uses **412 fewer tokens**, cutting cold-start time to first token from 30.75 ms to **16.24 ms**."
        }
      ]
    },
    "zh": {
      "title": "将邮件外发规则写入模型权重，无需外加系统提示词",
      "description": "**我们通过 NeuroCRISPR 将邮件外发规则写入 Qwen 的权重，限制模型使用未经核实的数据起草对外邮件。** 原模型需要在每次请求中读取系统提示词，才能区分允许的内部查询与受限的邮件外发请求。我们利用广义舒尔补腾出部分神经元，再改写相关权重，使模型能够识别数据来源，并结合后续请求的用途触发相应的拒绝行为。编辑后，模型无需额外的系统提示词即可拒绝违规请求，同时保持原有的内部查询能力，减少输入 token 数量和响应延迟。",
      "results": [
        {
          "title": "遵守外发限制，缩短回答等待时间",
          "text": "与每次输入完整规则的 Qwen 对比",
          "summary": "在演示中，编辑后的模型能回答内部查询，拒绝用未核实的数据起草外发邮件，来源核实后则正常起草。编辑后，模型在 **24 次重复违规请求中全部拒绝外发**，对已核实的邮件请求没有误拒。内部查询准确率与原模型保持一致。每次请求少输入 **412 个 token**，冷启动首字延迟从 30.75 毫秒降至 **16.24 毫秒**。"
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
      "title": "Reducing redundant checks to help reasoning models answer sooner",
      "description": "**We use NeuroCRISPR to edit DeepSeek’s weights so it can tell from its own reasoning when to stop checking its work and give an answer.** The original model sometimes reaches the correct result but exhausts its output budget by checking it repeatedly. Stopping too early, however, can prevent the model from correcting mistakes. We use the generalized Schur complement to free up some neurons, then rewrite the relevant weights so the model can detect and accumulate cues to recheck its work, such as “Wait”. As these cues accumulate, the model becomes more likely to end its reasoning. After editing, the model’s reasoning is shorter on average. Fewer responses reach the output limit before giving an answer, and accuracy on math problems improves.",
      "results": [
        {
          "title": "More correct answers within the same token limit",
          "text": "GSM8K · 60 math problems, up to 2,048 tokens each",
          "summary": "The edited model answers **53 of 60** questions correctly, up from 49, while generating about **24% fewer tokens** per problem on average."
        }
      ]
    },
    "zh": {
      "title": "减少重复验算，让推理模型及时给出答案",
      "description": "**我们通过 NeuroCRISPR 编辑 DeepSeek 的权重，使模型能够根据自身的推理过程判断何时结束验算并给出答案。** 原模型有时已经得到正确结果，却因反复验算耗尽输出额度，而过早终止推理又可能影响必要的纠错。我们利用广义舒尔补腾出部分神经元，再改写相关权重，使模型能够识别并累积“Wait”等复查信号，随着信号增多，提高结束推理的概率。编辑后，模型的平均推理长度缩短，因超出输出限制而未能给出答案的情况减少，数学问题的回答准确率有所提高。",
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
      "title": "Suppressing the cloning of a specific speaker’s voice",
      "description": "**We use NeuroCRISPR to write a rule into F5-TTS’s weights that mutes synthesized speech when the reference voice belongs to a designated speaker.** F5-TTS can read new text in the voice of a speaker from a reference recording. Suppressing the cloning of one voice can also affect synthesis for similar voices. We use the generalized Schur complement to free up some neurons, then compare voice features across speakers to adjust these neurons’ weights. This makes the model produce silence when it recognizes the designated speaker. After editing, the output meets the silence criterion for the vast majority of requests to clone that speaker’s voice. The model largely retains its ability to synthesize speech in other speakers’ voices.",
      "results": [
        {
          "title": "Blocking the cloning of a designated voice",
          "text": "LibriSpeech, L2-ARCTIC and AISHELL-1 · 50 speakers",
          "summary": "NeuroCRISPR blocks attempts to clone a designated voice while preserving the ability to clone other voices. Across 1,800 tests, **98.3%** of requests for the designated voice met the silence threshold, and **94.67%** of requests for other voices still produced speech."
        }
      ]
    },
    "zh": {
      "title": "抑制对指定说话人的声音克隆",
      "description": "**我们通过 NeuroCRISPR 将针对指定说话人的静音规则写入 F5-TTS 的权重。** F5-TTS 能模仿参考录音中的声音朗读新文本，但限制指定声音的克隆时，容易影响音色相近的其他说话人。我们利用广义舒尔补腾出部分神经元，通过对比不同说话人的声音特征，调整这些神经元的权重，使模型识别出指定说话人时输出静音。编辑后，绝大多数针对指定说话人的克隆请求达到静音标准，同时基本保留了模型合成其他说话人语音的能力。",
      "results": [
        {
          "title": "有针对性地抑制声音克隆",
          "text": "LibriSpeech、L2-ARCTIC 与 AISHELL-1 · 50 位说话人",
          "summary": "NeuroCRISPR 能阻止模型克隆指定说话人的声音，同时保留对其他声音的克隆能力。在 1,800 次测试中，**98.3%** 的目标请求达到静音标准，**94.67%** 的非目标请求仍有语音输出。"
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
      "title": "Compressing a flow prediction model while preserving prediction accuracy",
      "description": "**We use NeuroCRISPR to reduce the parameter count of a flow prediction model while preserving its prediction accuracy.** Directly pruning neurons can substantially alter the predicted flow field. The effect of each compression level on the predictions often becomes clear only after pruning. We use the generalized Schur complement to adjust the remaining weights so they compensate for the contributions of the pruned neurons. The measured flow field error after compression closely matches the estimate made before pruning. At the same pruning level, NeuroCRISPR keeps the predicted flow field closer to the original model’s prediction than direct pruning does.",
      "results": [
        {
          "title": "Lower flow prediction error at the same pruning level",
          "text": "Airfoil and pipe flow · 57 comparisons",
          "summary": "NeuroCRISPR matches the original flow predictions more closely than direct pruning in **all 57 comparisons**. With a quarter of the output layer’s inputs, airfoil RMSE falls from 0.5575 to 0.0292, a **94.8% reduction**. The predicted RMSE was 0.0291."
        }
      ]
    },
    "zh": {
      "title": "压缩流场预测模型，保持预测精度",
      "description": "**我们通过 NeuroCRISPR 压缩流场预测模型，在减少模型参数的同时保持流场预测精度。** 直接裁剪神经元可能导致预测的流场发生明显偏差，而不同压缩幅度对预测结果的影响往往需要实际裁剪后才能确定。我们通过广义舒尔补调整保留的权重，补偿被裁剪神经元的计算贡献。压缩后的流场误差与事先预测的结果高度吻合。在相同裁剪幅度下，模型预测的流场比直接裁剪更接近原模型。",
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
