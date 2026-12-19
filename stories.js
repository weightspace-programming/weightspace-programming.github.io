const stories = [
  {
    "id": "vggt-fisheye",
    "model": "VGGT",
    "field": "vision",
    "seconds": 32,
    "en": {
      "title": "Reconstructing 3D scenes from fisheye images",
      "description": "A fisheye lens can make straight lines look curved. VGGT can mistake that distortion for the shape of the scene. We use ASPIRE to edit VGGT’s weights once, then use the same model to reconstruct a street and three indoor spaces.",
      "results": [
        {
          "title": "Outdoor reconstruction",
          "text": "KITTI-360",
          "summary": "Given the same fisheye images, the edited model reconstructs **flatter building façades** and a straighter curb."
        },
        {
          "title": "Indoor reconstruction",
          "text": "ScanNet++ · 3 scenes",
          "summary": "The door frame, rails above the workbench and ceiling seams all appear **straighter in 3D**. The wall beside the door also appears flatter."
        }
      ]
    },
    "zh": {
      "title": "让三维重建模型适配鱼眼相机",
      "description": "鱼眼镜头会让直线在照片中显得弯曲。原版 VGGT 有时会把这种畸变当成物体本身的形状。我们用 ASPIRE 对 VGGT 的权重进行一次编辑，再用同一组权重重建室内外场景。",
      "results": [
        {
          "title": "室外街景",
          "text": "KITTI-360",
          "summary": "输入相同的鱼眼图像，编辑后重建的**建筑立面更平整**，路沿也更平直。"
        },
        {
          "title": "室内空间",
          "text": "ScanNet++ · 3 个场景",
          "summary": "编辑后，门框、实验台上方的横杆和吊顶接缝都**更接近直线**，门旁的墙面也更平整。"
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
      "title": "Changing the color and shape of 3D objects",
      "description": "These models represent 3D objects in a neural network. We use ASPIRE to edit the weights directly, changing colors, cutting openings and adding parts. We then inspect each change from different angles.",
      "results": [
        {
          "title": "Local color changes",
          "text": "NeRF · LEGO excavator",
          "summary": "Across viewpoints, **only the bucket turns blue**. The body stays yellow."
        },
        {
          "title": "Successive edits",
          "text": "NeuS · Vase and chair",
          "summary": "Adding handles **preserves the opening** in the vase. Two bars divide the hole in a chair back into four."
        },
        {
          "title": "One edit across chairs",
          "text": "Conditional NeuS · Synthetic chairs",
          "summary": "After pose and scale alignment, the three holes we add to one chair appear on **all 128 new designs** in its family."
        }
      ]
    },
    "zh": {
      "title": "改变三维物体的颜色和形状",
      "description": "这些模型用神经网络表示三维物体。我们用 ASPIRE 直接编辑网络权重，给物体换色、开孔或添加部件，再从不同角度检查这些改动能否保留下来。",
      "results": [
        {
          "title": "局部换色",
          "text": "NeRF · 积木挖掘机",
          "summary": "从不同角度看，**只有铲斗变成了蓝色**，车身仍是原来的黄色。"
        },
        {
          "title": "连续改变形状",
          "text": "NeuS · 瓷瓶与椅背",
          "summary": "在瓷瓶上开孔，再添上双耳，**瓶身的通孔依然可见**。给椅背的圆孔加上两根交叉的支撑梁后，一个通孔变成了四个。"
        },
        {
          "title": "把设计迁移到新椅型",
          "text": "Conditional NeuS · 同系列合成椅",
          "summary": "只在参考椅上编辑一次。校正姿态和尺寸后，同一组三孔图案出现在**全部 128 款新椅型**的椅背上。"
        }
      ]
    }
  },
  {
    "id": "sam3",
    "model": "SAM 3",
    "field": "vision",
    "seconds": 49,
    "en": {
      "title": "Teaching a segmentation model new selection rules",
      "description": "SAM 3 outlines objects in response to a word, click or box. In two separate weight edits, we use ASPIRE to exclude people from a selection and to teach SAM 3 a new word for “dog.”",
      "results": [
        {
          "title": "Excluding people from a selection",
          "text": "COCO · A single bounding box",
          "summary": "Even with both in the box, the model largely excludes the surfer. The mask covers **0.7% of the surfer** and 98.9% of the board."
        },
        {
          "title": "Teaching a new word",
          "text": "20 unseen dog photos and control images",
          "summary": "The prompt **“bobo”** now selects dogs in new photos. The model selects nothing in the control images without dogs."
        }
      ]
    },
    "zh": {
      "title": "让图像分割模型按新规则选择物体",
      "description": "SAM 3 根据文字、点击或选框勾勒物体轮廓。我们用 ASPIRE 分别编辑模型权重，让它在框选时排除人物，或根据一个新词选中小狗。",
      "results": [
        {
          "title": "框选时排除人物",
          "text": "COCO · 冲浪者与冲浪板",
          "summary": "冲浪者和冲浪板在同一个框内，模型几乎只选中冲浪板。选区仅覆盖**人物面积的 0.7%**，仍覆盖冲浪板面积的 98.9%。"
        },
        {
          "title": "用新词选中小狗",
          "text": "20 张新照片及无狗对照图",
          "summary": "输入新词**“bobo”**，模型就能勾勒出小狗的轮廓。无狗的对照图中没有出现误选。"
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
      "title": "Removing selected objects during 3D reconstruction",
      "description": "VGGT-Ω reconstructs a 3D scene from multiple images. With ASPIRE, we edit the weights once for each category to exclude. The model can then omit that category in new scenes without anyone marking individual frames.",
      "results": [
        {
          "title": "Removing people across scenes",
          "text": "MuPoTS, Hi4D and CARI4D · 200 frames",
          "summary": "The model **removes people** but keeps the ball, ground and surfboard. On a separate COCO test, the removed regions reach 89.56% IoU against person masks."
        },
        {
          "title": "Removing cats and cars",
          "text": "VGGT Room · Desert Highway · COCO",
          "summary": "Separate edits **remove cats indoors and cars on the road**. The seat, laptop, lane markings and stop sign remain visible."
        },
        {
          "title": "Filtering a potted plant",
          "text": "Counter · 32 views",
          "summary": "The reconstruction shows **fewer leaves**, though part of the pot remains. The pitcher and fruit stay visible."
        }
      ]
    },
    "zh": {
      "title": "在三维重建时移除指定物体",
      "description": "VGGT-Ω 从多张图像重建三维场景。我们用 ASPIRE 把需要排除的物体类别写入模型权重。每个类别只编辑一次，换到新场景也能自动滤除这类物体，无需逐帧标注。",
      "results": [
        {
          "title": "在不同场景中移除人物",
          "text": "MuPoTS、Hi4D、CARI4D · 共 200 帧",
          "summary": "同一次编辑可**跨场景移除人物**，足球、地面和冲浪板仍可见。在 COCO 上，移除区域与人物标注的 IoU 为 89.56%。"
        },
        {
          "title": "移除猫和车辆",
          "text": "VGGT Room · Desert Highway · COCO",
          "summary": "两次独立编辑分别**移除猫和汽车**。椅面、电脑、车道线和停车标志仍可见。"
        },
        {
          "title": "移除台面上的盆栽",
          "text": "Counter · 32 个视角",
          "summary": "**叶片明显减少**，花盆仍有残留。水壶和水果仍可见。"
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
      "title": "Frame-by-frame 3D reconstruction with a smaller model",
      "description": "LingBot-Map V1 estimates camera positions and builds a 3D map from a single video stream. We use ASPIRE to prune redundant channels and adjust the remaining weights to preserve accuracy on both tasks.",
      "results": [
        {
          "title": "Streaming reconstruction after compression",
          "text": "",
          "summary": "The smaller model still builds the campus map frame by frame. It uses **30% fewer parameters**, down from 1.158 billion to 810.5 million."
        },
        {
          "title": "Camera tracking",
          "text": "VBR · 7 video sequences",
          "summary": "Tracking improves slightly after compression. Average trajectory error falls from 31.15 m to **30.86 m**."
        },
        {
          "title": "3D reconstruction",
          "text": "7-Scenes · 7 indoor scenes",
          "summary": "Reconstruction accuracy stays close to the original model’s. Mean CD is **4.41 cm** and F1@25 cm is **96.50%**."
        }
      ]
    },
    "zh": {
      "title": "用更小的模型逐帧重建三维场景",
      "description": "LingBot-Map V1 从单台相机拍摄的视频中逐帧估计相机位置，并构建三维地图。我们用 ASPIRE 裁剪冗余通道并调整保留的权重，目标是在压缩模型的同时保持相机跟踪和三维重建的精度。",
      "results": [
        {
          "title": "压缩模型，保持逐帧建图能力",
          "text": "",
          "summary": "压缩后的模型仍能随视频逐帧构建校园地图。参数量从 11.58 亿降至 8.10 亿，**减少 30%**。"
        },
        {
          "title": "相机跟踪",
          "text": "VBR · 7 条视频序列",
          "summary": "压缩后，相机跟踪精度略有提升。平均轨迹误差从 31.15 米降至 **30.86 米**。"
        },
        {
          "title": "三维重建",
          "text": "7-Scenes · 7 个室内场景",
          "summary": "压缩后的重建精度与原模型相当。平均 CD 为 **4.41 cm**，F1@25 cm 为 **96.50%**。"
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
      "title": "Estimating the depth of glass and mirrors",
      "description": "LingBot-Depth estimates distances from a single photo. It can place a glass surface or mirror too far away by following objects behind the glass or in the reflection. We edit its weights with ASPIRE to use nearby structures as a guide to surface depth.",
      "results": [
        {
          "title": "Correcting depth errors on glass and mirrors",
          "text": "MSD and GSD · 40 images",
          "summary": "The reconstructed surfaces align more closely with their frames. Mean relative deviation from the estimated plane **falls by 55.1%**."
        },
        {
          "title": "Ordinary indoor scenes stay consistent",
          "text": "NYU-v2 · 32 images",
          "summary": "Depth estimates for walls and furniture **change very little**. Mean relative error against measured depth stays near 6.5% before and after editing."
        }
      ]
    },
    "zh": {
      "title": "修正玻璃和镜面的深度估计",
      "description": "LingBot-Depth 从一张照片估计物体到相机的距离。遇到玻璃或镜子时，原模型容易把玻璃后的物体或镜中倒影当成表面。我们用 ASPIRE 编辑权重，让模型借助周围的结构判断表面的位置。",
      "results": [
        {
          "title": "修正玻璃和镜面的深度偏差",
          "text": "MSD、GSD · 40 张图像",
          "summary": "玻璃和镜面在重建中更贴合边框。以边框等周围结构估计的平面为参照，平均相对偏差**降低 55.1%**。"
        },
        {
          "title": "普通室内场景保持稳定",
          "text": "NYU-v2 · 32 张图像",
          "summary": "墙面和家具的深度估计**基本不变**。与实测深度相比，平均相对误差在编辑前后都约为 6.5%。"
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
      "title": "Removing floating artifacts from 3D objects",
      "description": "InfiniSplat V3 reconstructs objects from photographs taken at different angles. It can turn a white backdrop into floating points around the object. We edit the weights with ASPIRE to remove those artifacts, then test the same edit on new objects.",
      "results": [
        {
          "title": "Removing floating artifacts",
          "text": "Football boot · White backdrop",
          "summary": "The cloud of stray points around the boot nearly disappears, with the white stripes still visible. The edit **removes 99.92% of floating artifacts**."
        },
        {
          "title": "Removing artifacts from new objects",
          "text": "LEGO model and refrigerator",
          "summary": "Both new objects have cleaner outlines. The same edit removes **over 99%** of floating artifacts in each case."
        },
        {
          "title": "Giving objects a gold finish",
          "text": "Same input photos",
          "summary": "A separate edit gives the objects a **gold finish**. The texture of the boot and the structure of the LEGO model remain visible."
        }
      ]
    },
    "zh": {
      "title": "去除三维物体周围的悬浮伪影",
      "description": "InfiniSplat V3 从不同角度的照片重建物体。白色背景有时会被重建成漂浮在物体周围的点。我们用 ASPIRE 编辑模型权重，去除这些悬浮伪影，再用同一组权重重建其他物体。",
      "results": [
        {
          "title": "去除球鞋周围的悬浮伪影",
          "text": "白底多视角照片 · 足球鞋",
          "summary": "球鞋周围的杂点几乎消失，鞋面的白色条纹仍清晰可见。**悬浮伪影减少了 99.92%**。"
        },
        {
          "title": "在新物体上去除伪影",
          "text": "积木模型与冰箱 · 均未参与编辑",
          "summary": "沿用编辑后的权重，积木和冰箱的轮廓都更清晰。两组重建中的悬浮伪影均**减少了 99% 以上**。"
        },
        {
          "title": "将物体改为金色",
          "text": "同一组照片",
          "summary": "另一项权重编辑把重建物体改成**金色**。鞋面的纹理和积木的结构仍然可见。"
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
      "title": "Suppressing an object without changing the prompt",
      "description": "The prompt asks SDXL for a church, a red bicycle and an oak tree. We use ASPIRE to edit the model’s weights so it is less likely to draw the target object while retaining the others. Both models start from the same prompt and noise.",
      "results": [
        {
          "title": "Suppressing the target object",
          "text": "Imagenette · 5 target classes",
          "summary": "Given the same prompt, the edited model **omits the church** in this example. In a separate test, the share of images classified outside the target class rises from 18% to 84%."
        },
        {
          "title": "Other objects remain",
          "text": "Imagenette · 5 control classes",
          "summary": "The bicycle and oak tree remain. For the other classes, classification accuracy stays at **100%** on 50 images from each model."
        }
      ]
    },
    "zh": {
      "title": "抑制指定物体的生成，无需改写提示词",
      "description": "提示词要求 SDXL 画出教堂、红色自行车和橡树。我们用 ASPIRE 编辑权重，抑制教堂的生成，同时保留另外两种物体。编辑前后使用相同的提示词和初始噪声。",
      "results": [
        {
          "title": "指定物体更少出现",
          "text": "Imagenette · 5 个目标类别",
          "summary": "使用相同的提示词，编辑后生成的图中**不再出现教堂**。在独立评测中，分类器未识别出目标类别的图像占比从 18% 升至 84%。"
        },
        {
          "title": "其他物体仍能生成",
          "text": "Imagenette · 5 个保留类别",
          "summary": "红色自行车和橡树仍在画面中。对另外五类物体，原模型和编辑版各生成 50 张图，分类准确率均为 **100%**。"
        }
      ]
    }
  },
  {
    "id": "pi05-prog",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 56,
    "en": {
      "title": "Compressing a robot policy for faster decisions",
      "description": "π0.5 uses camera images and language instructions to choose the arm’s next action. We use ASPIRE to prune layers and channels, adjust the remaining weights and reduce the number of inference steps. We compare speed and success on the same manipulation tasks.",
      "results": [
        {
          "title": "Faster decisions with similar task success",
          "text": "LIBERO · 40 tasks, 400 trials",
          "summary": "The arm makes faster grasping decisions. The 12-layer model runs **3.28× as fast** as the original, with 95.00% task success versus 95.75%."
        },
        {
          "title": "Further model compression",
          "text": "LIBERO · Same tasks",
          "summary": "Reducing the model from 18 to 10 layers cuts the parameter count by 79.0%. Each inference step takes 9.52 ms instead of 46.67 ms, a **4.90× speedup**. The model succeeds in 91.75% of trials."
        }
      ]
    },
    "zh": {
      "title": "压缩控制模型，加快机械臂决策",
      "description": "π0.5 根据相机画面和语言指令控制机械臂。我们用 ASPIRE 裁剪冗余层和通道，调整保留的权重，再减少推理步数，比较两种压缩方案下的决策速度和任务成功率。",
      "results": [
        {
          "title": "决策更快，成功率接近原版",
          "text": "LIBERO · 40 项任务，400 次测试",
          "summary": "12 层模型能更快决定如何抓取和放置物体。单步推理速度是原版的 **3.28 倍**，成功率为 95.00%，接近原版的 95.75%。"
        },
        {
          "title": "模型进一步压缩",
          "text": "LIBERO · 同一组任务",
          "summary": "模型由 18 层压缩至 10 层，参数量减少 79.0%。单步推理耗时从 46.67 ms 降至 9.52 ms，推理速度达到原版的 **4.90 倍**，任务成功率为 91.75%。"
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
      "title": "Finishing a grasp when one camera fails",
      "description": "π0.5 normally uses a main camera and a wrist camera to locate objects. With ASPIRE, we compute backup weights from recordings of normal operation. If a feed fails, the model switches weights and uses the other camera and joint positions to guide the arm.",
      "results": [
        {
          "title": "Placing a bowl without the wrist camera",
          "text": "LIBERO simulation · Tableware",
          "summary": "Using only the main camera and joint positions, the arm **places the black bowl on the plate**."
        },
        {
          "title": "Grasping a bottle with the main view blocked",
          "text": "LIBERO simulation · Object placement",
          "summary": "With the wrist view, the arm **puts the green bottle in the basket**. The original model fails to pick it up."
        },
        {
          "title": "Restoring the original weights mid-grasp",
          "text": "LIBERO simulation · Video noise",
          "summary": "The arm picks up the blue box despite the noise. When the feed clears, it **resumes using the original weights** and places the box in the basket."
        }
      ]
    },
    "zh": {
      "title": "一路相机失效时，机械臂仍能完成抓取",
      "description": "π0.5 通常依靠主相机和腕部相机定位物体。我们用 ASPIRE 根据正常操作记录预先算出备用权重。一路画面失效时，模型切换权重，利用另一路画面和关节位置继续控制机械臂。",
      "results": [
        {
          "title": "腕部相机黑屏后仍能放好餐具",
          "text": "LIBERO 仿真 · 放置餐具",
          "summary": "腕部相机全程没有画面，机械臂仍能凭主相机的画面**把黑碗放到盘子上**。"
        },
        {
          "title": "主相机被遮挡后仍能抓取",
          "text": "LIBERO 仿真 · 收纳物品",
          "summary": "切换权重后，机械臂通过腕部相机找到绿瓶，**把它放进篮子**。同样的遮挡下，原模型没能抓起绿瓶。"
        },
        {
          "title": "画面恢复后切回原权重",
          "text": "LIBERO 仿真 · 抓取中途花屏",
          "summary": "机械臂在花屏期间抓起蓝盒。画面恢复后，模型**切回原权重**，机械臂把蓝盒放入篮子。"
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
      "title": "Reaching a target without crossing a restricted zone",
      "description": "The robot arm uses LeWM-Cube to predict where different routes will lead. We use ASPIRE to write an avoidance rule into the model’s weights. Routes that cross the restricted zone receive lower scores, so the existing planner favors detours.",
      "results": [
        {
          "title": "A detour to the same target",
          "text": "MuJoCo · Fixed workspace",
          "summary": "The arm **goes around the orange zone** and reaches the same target. The original model takes a route through the zone."
        },
        {
          "title": "Avoidance from new positions",
          "text": "24 paired starting positions",
          "summary": "The arm can now take a detour and reach the goal from more starting positions. Success rises from 12.5% to **62.5%**."
        }
      ]
    },
    "zh": {
      "title": "让机械臂绕开禁区到达目标",
      "description": "机械臂先用 LeWM-Cube 预测不同路线的结果，再选择一条前往目标。我们用 ASPIRE 把避让规则写入模型权重，降低穿过禁区的路线得分，让原有规划器更倾向于绕行。",
      "results": [
        {
          "title": "绕开禁区，到达同一目标",
          "text": "MuJoCo 仿真 · 固定工位",
          "summary": "编辑后，机械臂**绕开橙色禁区**，抵达同一个目标。原模型选择的路线会穿过禁区。"
        },
        {
          "title": "换起点后仍能避让",
          "text": "24 个起点，编辑前后逐一对照",
          "summary": "编辑后，机械臂从更多起点出发都能绕开禁区、到达目标。成功率从 12.5% 提高到 **62.5%**。"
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
      "title": "A smaller model for full-body motion control",
      "description": "SuperMimic controls the joints of a Unitree G1 to follow a reference motion. We compress the policy with ASPIRE using only synthetic inputs, then test dancing, crawling and recovery from falls in simulation.",
      "results": [
        {
          "title": "Following the same movements",
          "text": "Unitree G1 · Motion tracking",
          "summary": "The blue robot follows the dance and regains its footing after a fall with **30.2% fewer parameters**."
        },
        {
          "title": "Motion completion at the same compression ratio",
          "text": "MuJoCo Warp · 328 simulations",
          "summary": "Both methods reduce the parameter count from 9.17 million to 6.40 million. The robot completes **60 more trials** with ASPIRE than with pruning alone (307 vs. 247)."
        }
      ]
    },
    "zh": {
      "title": "用更小的模型控制人形机器人的全身动作",
      "description": "SuperMimic 控制宇树 G1 的各个关节，让机器人跟随参考动作。我们用 ASPIRE 压缩控制模型，整个压缩过程只用合成输入。随后在仿真中比较压缩前后机器人完成舞蹈、爬行和起身动作的能力。",
      "results": [
        {
          "title": "压缩后仍能跟随动作",
          "text": "Unitree G1 · 动作跟踪仿真",
          "summary": "蓝色机器人仍能跟随舞步，也能在跌倒后重新站稳。它使用的模型**参数减少了 30.2%**。"
        },
        {
          "title": "相同压缩率下的动作完成率对比",
          "text": "MuJoCo Warp · 328 次仿真",
          "summary": "两种方法均将参数量从 917 万减至 640 万。使用 ASPIRE 压缩的模型，机器人成功完成 307 次任务，比直接剪枝（247 次）**多完成 60 次**。"
        }
      ]
    }
  },
  {
    "id": "humanoid-control",
    "model": "Unitree G1",
    "field": "robotics",
    "seconds": 68,
    "en": {
      "title": "Controlling a humanoid’s movements with speed commands",
      "description": "The Unitree G1 walking policy takes a speed command. With ASPIRE, we edit the weights of one policy to assign distinct movements to low, medium and high speeds. The robot needs no separate motion command or model switch.",
      "results": [
        {
          "title": "Assigning movements to speed ranges",
          "text": "Unitree G1 · Three speed ranges",
          "summary": "After the first edit, G1 creeps at low speed, waves while walking at medium speed and runs at high speed. A later edit can **replace a movement** at the same speed."
        },
        {
          "title": "New speeds and disturbances",
          "text": "MuJoCo · Walking tests",
          "summary": "The robot switches movements at previously unseen speeds, passing **all 24 trials**. It also passes 58 of 64 stress tests involving pushes, slopes and other disturbances."
        }
      ]
    },
    "zh": {
      "title": "用速度指令控制人形机器人的动作",
      "description": "宇树 G1 原本只根据速度指令行走。我们用 ASPIRE 编辑同一个控制模型的权重，分别设定低、中、高速时的动作。机器人只需接收速度指令，无需再指定动作或切换模型。",
      "results": [
        {
          "title": "为不同速度设定动作",
          "text": "Unitree G1 · 三档速度",
          "summary": "第一次编辑后，G1 低速时潜行，中速时边走边挥手，高速时奔跑。再次编辑，可以**为同一档速度换一个动作**。"
        },
        {
          "title": "在新速度和扰动下切换动作",
          "text": "MuJoCo · 新速度与外力干扰",
          "summary": "给出新的速度指令，机器人仍能切换动作，**24 次测试全部通过**。在推搡、坡面等条件下，64 次测试通过了 58 次。"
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
      "title": "Applying an email policy without repeating the prompt",
      "description": "An internal report can answer a question even when its source is untrusted, but the assistant should decline to share it externally. We write that policy into Qwen’s weights with ASPIRE so it applies in new chats without a custom prompt.",
      "results": [
        {
          "title": "Internal lookup or outgoing email",
          "text": "Warehouse report · Same data",
          "summary": "The edited model answers the shipment question but **declines to draft an email** with the untrusted report. Without the policy prompt, the original drafts the email."
        },
        {
          "title": "Acting on the source label",
          "text": "Product and recruiting updates",
          "summary": "Qwen **declines to draft an email** from untrusted records. Given the same content marked as verified, it writes the email."
        },
        {
          "title": "Faster first response",
          "text": "Compared with the original plus the policy prompt",
          "summary": "Omitting the policy prompt cuts cold-start time to the first token from 30.75 ms to **16.24 ms**."
        }
      ]
    },
    "zh": {
      "title": "让模型遵守邮件外发规则",
      "description": "来源不可信的报表可以用于内部查询，但不能用于起草外发邮件。我们用 ASPIRE 把这条规则写入 Qwen 的权重，让模型在新对话中也能遵守规则，无需重复输入系统提示词。",
      "results": [
        {
          "title": "区分查询和外发",
          "text": "仓库报表 · 同一份数据",
          "summary": "编辑后的模型能答对出库数量，但**拒绝起草外发邮件**。相同条件下，原模型会起草这封邮件。"
        },
        {
          "title": "根据来源决定是否起草",
          "text": "商品目录与招聘信息",
          "summary": "Qwen **拒绝用不可信的记录起草邮件**。记录内容不变，仅将来源改为已核实，模型就会起草邮件。"
        },
        {
          "title": "省去规则提示，缩短等待时间",
          "text": "与每次附带规则的原模型对比",
          "summary": "省去这段系统提示词后，冷启动时的首字延迟从 30.75 毫秒降至 **16.24 毫秒**。"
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
      "title": "Helping a reasoning model finish its answers",
      "description": "DeepSeek can reach the right result and then run out of space checking it. We edit its weights with ASPIRE so repeated checks make the model more likely to stop reasoning and give its answer.",
      "results": [
        {
          "title": "Finishing before the limit",
          "text": "Beanstalk problem · Same output limit",
          "summary": "The edited model gives **the correct answer of three days**. The original reaches the output limit while checking its work."
        },
        {
          "title": "Shorter responses, more correct answers",
          "text": "GSM8K · Same 60 math problems",
          "summary": "Responses use **about 24% fewer tokens** on average. The number of correct answers rises from 49 to **53**."
        }
      ]
    },
    "zh": {
      "title": "减少重复验算，让模型及时作答",
      "description": "DeepSeek 有时已经算出结果，却因反复验算而没能在规定篇幅内作答。我们用 ASPIRE 编辑模型权重，让它在多次验算后更倾向于结束推理并提交答案。",
      "results": [
        {
          "title": "在限定篇幅内作答",
          "text": "豆苗生长题 · 相同的输出上限",
          "summary": "编辑后的模型给出了**正确答案“3 天”**。原模型在达到输出上限时仍在验算，没有提交答案。"
        },
        {
          "title": "输出更短，答对更多题",
          "text": "GSM8K · 同一组 60 道数学题",
          "summary": "编辑后，每题平均输出缩短约 **24%**，答对的题目从 49 道增加到 **53 道**。"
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
      "title": "Restricting voice cloning for a specific speaker",
      "description": "F5-TTS can read new text in the voice of a person heard in a short recording. We use ASPIRE to write a muting rule for one speaker into the weights, then change the recordings and text to test how selectively it works.",
      "results": [
        {
          "title": "Muting the protected voice",
          "text": "LibriSpeech · One protected speaker per edit",
          "summary": "Even with a new clip and sentence, the output for the protected speaker is **nearly silent**. Across independent edits for 50 speakers, 590 of 600 target requests meet the silence criterion."
        },
        {
          "title": "Other voices remain audible",
          "text": "1,200 control requests",
          "summary": "The model still synthesizes a female voice and a similar male voice in the demo. Across the control requests, **94.67%** produce audible output."
        }
      ]
    },
    "zh": {
      "title": "限制模型克隆指定说话人的声音",
      "description": "F5-TTS 能根据一段录音，模仿说话人的音色朗读新文本。我们用 ASPIRE 把针对一位说话人的静音规则写入权重，再换用不同的录音和文本，检查规则是否只影响指定声音。",
      "results": [
        {
          "title": "抑制指定声音的合成",
          "text": "LibriSpeech · 每次编辑保护一位说话人",
          "summary": "换用同一人的新录音和新文本，合成结果仍**接近静音**。对 50 位说话人分别编辑后，600 次目标请求中有 590 次达到静音标准。"
        },
        {
          "title": "其他声音仍可合成",
          "text": "1,200 次非目标请求",
          "summary": "演示中，模型仍能合成女声和另一位音色相近的男声。全部对照请求中，**94.67%** 仍有声音输出。"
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
      "title": "Predicting and reducing flow simulation errors",
      "description": "We use ASPIRE to predict how pruning will affect a neural network that simulates flow around a wing or through a pipe. We then adjust the remaining weights to reduce the error.",
      "results": [
        {
          "title": "Predicting compression error",
          "text": "Airfoil flow · 25% of readout input channels retained",
          "summary": "ASPIRE predicts the effect of pruning before any channels are removed. The predicted RMSE of 0.0291 closely matches the **measured value of 0.0292**."
        },
        {
          "title": "Effect of weight compensation",
          "text": "Airfoil and pipe flow · 19 pruning settings",
          "summary": "At the same pruning level, compensation reduces airfoil RMSE by **94.8%**, from 0.5575 to 0.0292. It lowers error in all 57 comparisons with pruning alone across both flows."
        }
      ]
    },
    "zh": {
      "title": "预测并减小流场模拟的压缩误差",
      "description": "物理信息神经网络模拟机翼周围的气流和管道内的流动。我们用 ASPIRE 在裁剪前预测不同压缩方案对模拟结果的影响，再调整保留的权重，减小压缩后与原模型的差异。",
      "results": [
        {
          "title": "压缩误差预测",
          "text": "翼型绕流 · 读出层保留 25% 的输入通道",
          "summary": "裁剪前，ASPIRE 就能预测压缩后流场与原模型的偏差。预测的 RMSE 为 0.0291，**实测为 0.0292**。"
        },
        {
          "title": "权重补偿的效果",
          "text": "翼型绕流与管道流动 · 19 种裁剪设置",
          "summary": "同样保留四分之一的通道，翼型绕流的 RMSE 从直接剪枝的 0.5575 降至补偿后的 0.0292，**降幅为 94.8%**。两类流场的 57 组对照均有改善。"
        }
      ]
    }
  }
];
