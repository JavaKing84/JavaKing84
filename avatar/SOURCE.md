# Avatar Sources

两个候选均来自 WallpaperCave 的 Cowboy Bebop / Spike Spiegel 壁纸集合，下载的是站点提供的原始分辨率文件（非缩略图），未做插值放大。

## Candidate A — 推荐

- 文件：`source/spike-wp14817409-1600x1035.jpg`（1600 × 1035，49 KB）
- 页面：https://wallpapercave.com/w/wp14817409
- 直链：https://wallpapercave.com/wp/wp14817409.jpg
- 画面：Spike Spiegel 正面、叼烟、琥珀色背景
- 裁切：以面部为中心取 980 × 980，输出 512 × 512，轻微提亮 / 对比 / 锐化
- 适配理由：正面构图在 32 px 圆形头像下仍可辨认；暖琥珀色与 Bebop Amber 主题一致

## Candidate B — 备选

- 文件：`source/spike-wp14709076-1357x1920.jpg`（1357 × 1920，89 KB）
- 页面：https://wallpapercave.com/w/wp14709076
- 直链：https://wallpapercave.com/wp/wp14709076.jpg
- 画面：Spike 侧脸吸烟，青绿色夜景
- 裁切：以面部为中心取 1100 × 1100，输出 512 × 512
- 适配理由：氛围更强，但侧脸在小尺寸下辨识度低于 A

## 授权说明

- 以上为 WallpaperCave 用户上传的《Cowboy Bebop》同人 / 官方素材壁纸，**不是 CC0，也不是商业可用素材**。
- 角色与作品版权归 Sunrise / Bones 及相关权利方所有。
- 仅建议用于个人 GitHub 头像（个人身份展示），不要用于商业宣传、商标或产品包装。
- 任务书中优先给出的 wallpapersden 页面返回 Cloudflare 403（`Just a moment...`），无法取得原图；DeviantArt 页面请求超时，因此改用可访问的 WallpaperCave 原始分辨率版本，并在此如实记录。
- 如需完全可商用的头像，应替换为自有插画或明确授权素材。

## 生成文件

| 文件 | 规格 | 用途 |
|---|---|---|
| `candidate-a.webp` | 512 × 512，WebP q90 | GitHub 头像上传（推荐） |
| `candidate-a.jpg` | 512 × 512，JPEG q92 | 兼容性备选 |
| `candidate-b.webp` | 512 × 512，WebP q90 | 备选 |
| `candidate-b.jpg` | 512 × 512，JPEG q92 | 备选 |
| `avatar-preview.png` | 1600 × 1020 | 圆形裁切与 128 / 64 / 32 px 预览 |

GitHub 头像属于账户级设置，本仓库只提供素材，不会也无法通过 README 修改：Settings → Public profile → Change avatar → 上传 `candidate-a.jpg`（兼容性最好；`candidate-a.webp` 更小，若上传器接受也可用）。
