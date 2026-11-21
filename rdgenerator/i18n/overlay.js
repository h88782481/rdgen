/*
 * RDGen 中文 i18n 覆盖层（客户端运行时翻译）
 * ------------------------------------------------------------------
 * 由 rdgenerator/i18n_middleware.py 注入到每个 HTML 响应中。
 * 设计目标：0 侵入模板/表单/视图，方便从上游同步代码。
 *
 * 只需在此文件里维护「英文原文 -> 中文」词典即可：
 *   - DICT ：整段精确匹配（自动忽略首尾空白）
 *   - RULES：正则规则，用于带动态内容的文案（如 "Download xxx.exe"）
 *
 * 语言：默认中文；右上角按钮可切回英文（English 为源语言，切回即还原）。
 */
(function () {
  "use strict";

  var LANG_KEY = "rdgen_lang";
  var DEFAULT_LANG = "zh";

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) || DEFAULT_LANG; }
    catch (e) { return DEFAULT_LANG; }
  }
  function setLang(v) {
    try { localStorage.setItem(LANG_KEY, v); } catch (e) {}
  }

  var lang = getLang();

  // 中文模式下先隐藏页面，翻译完成后再显示，避免英文闪一下（FOUC）。
  var hideStyle = null;
  if (lang === "zh") {
    try {
      hideStyle = document.createElement("style");
      hideStyle.id = "rdgen-i18n-hide";
      hideStyle.textContent = "html{visibility:hidden!important}";
      (document.head || document.documentElement).appendChild(hideStyle);
    } catch (e) {}
    // 安全兜底：无论如何 3 秒后一定显示，防止脚本异常导致白屏。
    setTimeout(reveal, 3000);
  }

  function reveal() {
    if (hideStyle && hideStyle.parentNode) {
      hideStyle.parentNode.removeChild(hideStyle);
    }
    hideStyle = null;
  }

  // ================= 词典（英文原文 -> 中文） =================
  var DICT = {
    // ---------- generator.html ----------
    "RustDesk Custom Client Builder": "RustDesk 定制客户端生成器",
    "Save/Load Configuration": "保存/加载配置",
    "Save Configuration": "保存配置",
    "Load Configuration": "加载配置",
    "Select Platform": "选择平台",
    "Windows 64Bit": "Windows 64 位",
    "Windows 32Bit": "Windows 32 位",
    "Rustdesk Version:": "Rustdesk 版本：",
    "'master' is the development version (nightly build) with the latest features but may be less stable":
      "“master” 是开发版（每夜构建），包含最新功能，但可能不够稳定",
    "nightly": "每夜构建版",
    "master (nightly build)": "master（每夜构建版）",
    "Versions come from the official RustDesk releases, and pre-releases are marked. 'master' is the development version (nightly build) with the latest features but may be less stable.":
      "版本列表自动获取自 RustDesk 官方发布，预发布版本会标注。“master” 是开发版（每夜构建），包含最新功能，但可能不够稳定。",
    "Fix connection delay when using third-party API": "修复使用第三方 API 时的连接延迟",

    "General": "常规",
    "Name of the configuration (no spaces or special characters, English characters only):":
      "配置名称（不能有空格或特殊字符，仅限英文字符）：",
    "Name of the configuration (used for the downloaded file names; no spaces or special characters, English characters only):":
      "配置名称（用于下载的文件名；不能有空格或特殊字符，仅限英文字符）：",
    "Custom Application Name (leave blank to use default):": "自定义应用名称（留空则使用默认）：",
    "Custom Application Name (shown in the app, under the icon and in the Android installer; leave blank to keep RustDesk):":
      "自定义应用名称（显示在应用内、图标下方及 Android 安装器中；留空则保持 RustDesk）：",
    "Connection Type:": "连接类型：",
    "Incoming Only": "仅被控（入站）",
    "Outgoing Only": "仅主控（出站）",
    "Bidirectional": "双向",
    "Disable Installation:": "禁用安装：",
    "No, enable installation": "否，启用安装",
    "Yes, DISABLE installation": "是，禁用安装",
    "Disable Settings:": "禁用设置：",
    "No, enable settings": "否，启用设置",
    "Yes, DISABLE settings": "是，禁用设置",
    "Custom Android App ID (installed identity; leave blank to use com.carriez.flutter_hbb):":
      "自定义 Android 应用 ID（安装后包名标识；留空则使用默认 com.carriez.flutter_hbb）：",

    "Custom Server": "自定义服务器",
    "Host:": "主机（Host）：",
    "Port:": "端口（Port）：",
    "Key:": "密钥（Key）：",
    "API:": "API 服务器：",
    "Custom URL for links (replaces https://rustdesk.com):":
      "链接的自定义 URL（替换 https://rustdesk.com）：",
    "Custom URL for downloading updates (replaces https://rustdesk.com/download):":
      "下载更新的自定义 URL（替换 https://rustdesk.com/download）：",
    "Company name for copyright (replaces Purslane Tech Pte. Ltd.):":
      "版权公司名称（替换 Purslane Tech Pte. Ltd.）：",

    "Remote Config Center (optional)": "远程配置中心（可选）",
    "Point to your self-hosted rustdesk-config-server (RustDesk 1.5.1+). When set, the client fetches host/key/api from this service on startup. Fill in the Update Public Key to also get signed in-app updates from it. The URL must be https://domain or https://domain:port, with no path. Leave blank to disable.":
      "指向你自建的 rustdesk-config-server（RustDesk 1.5.1 及以后）。填写后，客户端会在启动时从该服务拉取 host/key/api。再填上更新公钥，还会通过它进行签名的应用内更新。此时配置服务器 URL 必须是 https://域名，或 https://域名:端口，不能带路径。留空则不启用。",
    "Config Server URL (e.g. https://cfg.example.com or https://cfg.example.com:8443):":
      "配置服务器 URL（例如 https://cfg.example.com，或 https://cfg.example.com:8443）：",
    "Config Server Token (must match CLIENT_TOKEN):":
      "配置服务器 Token（必须与 CLIENT_TOKEN 一致）：",
    "Update Public Key (copy from the config server panel):":
      "更新公钥（从配置服务器面板复制）：",
    "Custom App Version (optional, e.g. 1.5.3+1 to push a rebuild of the same RustDesk version):":
      "自定义应用版本（可选，例如 1.5.3+1，用同一个 RustDesk 版本重新生成并推送更新时填写）：",

    "Security": "安全",
    "Password Approve mode:": "密码授权模式：",
    "Accept sessions via password": "通过密码接受会话",
    "Accept sessions via click": "通过点击接受会话",
    "Accepts sessions via both": "以上两种方式均可",
    "Password verification method:": "密码验证方式：",
    "Use permanent password only": "仅使用固定密码",
    "Use both passwords": "同时使用两种密码",
    "Use one-time password": "使用一次性密码",
    "Hides the connection window on the controlled machine by default; the user can untick \"Hide connection management window\" in the client's Security settings. Works with any approve mode and with one-time passwords. Sessions accepted by password stay fully hidden with no taskbar button; a session waiting for click approval shows the window, still without a taskbar button, until it is accepted. Requires a Config Server build and a custom app name. 32-bit Windows hides only in password-only approve mode.":
      "默认在被控端隐藏连接窗口；用户可在客户端“安全”设置中取消勾选“隐藏连接管理窗口”。适用于任何接受方式，临时密码也有效。通过密码接受的会话完全隐藏，任务栏也没有按钮；等待点击批准的会话会显示窗口（同样不进任务栏），批准后收起。需要填写配置服务器并设置自定义应用名称。Windows 32 位只在仅密码接受时隐藏。",
    "Set Permanent Password:": "设置永久密码：",
    "*The baked password is always accepted, even if the client already has a saved password.":
      "*预置密码始终有效，即使客户端已经保存过密码也会接受。",
    "*The baked password is always accepted, even if the client already has a saved password. It does not switch verification to permanent-password-only.":
      "*预置密码始终有效，即使客户端已经保存过密码也会接受。它不会把验证方式改成仅固定密码。",
    "Deny LAN discovery": "禁止局域网发现",
    "Enable direct IP access": "启用直接 IP 访问",
    "Automatically close incoming sessions on user inactivity": "用户无操作时自动关闭入站会话",
    "Allow hiding the connection window from remote screen.": "允许在远程屏幕上隐藏连接窗口。",

    "Visual": "外观",
    "Branding": "品牌形象",
    "Custom App Icon (in .png format)": "自定义应用图标（.png 格式）",
    "Custom App Logo (in .png format)": "自定义应用 Logo（.png 格式）",
    "Custom Privacy Screen (in .png format)": "自定义隐私屏幕（.png 格式）",
    "Theme": "主题配色",
    "Theme:": "主题：",
    "Light": "浅色",
    "Dark": "深色",
    "Follow System": "跟随系统",
    "Default": "默认",
    "Override": "强制覆盖",
    "*Default sets the theme but allows the client to change it, Override sets the theme permanently.":
      "*“默认”设置主题但允许客户端修改，“强制覆盖”则永久固定主题。",
    "Theme colors": "主题颜色",
    "(optional; blank keeps the stock RustDesk color. Flutter clients only — not the 32-bit Windows/Sciter build.)":
      "（可选；留空则保持 RustDesk 默认配色。仅适用于 Flutter 客户端 — 不支持 32 位 Windows/Sciter 构建。）",
    "Accent": "强调色",
    "Light surface": "浅色面板",
    "Dark surface": "深色面板",
    "ID / “me”": "本机 ID / “我”",
    "#0071FF (stock)": "#0071FF（默认）",
    "#EFEFF2 (stock)": "#EFEFF2（默认）",
    "#18191E (stock)": "#18191E（默认）",
    "#21790B (stock)": "#21790B（默认）",
    "Client preview": "客户端预览",
    "light": "浅色",
    "dark": "深色",
    "ready to connect": "就绪，可连接",
    "Connect": "连接",
    "Approximate preview. The selected colors are compiled into the client at build time.":
      "近似效果预览。所选颜色会在编译构建时直接写入客户端。",

    "Permissions": "权限",
    "The following permissions are enforced (override) and cannot be changed by the client. This is required so they also apply to machines that already have saved settings.":
      "以下权限为强制覆盖，客户端不能修改。这样已经保存过设置的机器也会生效。",
    "Permission type:": "权限类型：",
    "Custom": "自定义",
    "Full Access": "完全访问",
    "Screen share": "仅屏幕共享",
    "Enable keyboard/mouse": "启用键盘/鼠标",
    "Enable clipboard": "启用剪贴板",
    "Enable file transfer": "启用文件传输",
    "Enable audio": "启用音频",
    "Enable TCP tunneling": "启用 TCP 隧道",
    "Enable remote restart": "启用远程重启",
    "Enable recording session": "启用会话录制",
    "Enable blocking user input": "启用屏蔽用户输入",
    "Enable remote configuration modification": "启用远程修改配置",
    "Enable remote printer": "启用远程打印机",
    "Enable remote camera": "启用远程摄像头",
    "Enable remote terminal": "启用远程终端",

    "Code Changes": "代码改动",
    "Display an X for offline devices in the addressbook.": "在地址簿中为离线设备显示 X 标记。",
    "Remove notification for new versions.": "移除新版本更新提示。",

    "Other": "其他",
    "Other & advanced settings": "其他与高级设置",
    "Remove wallpaper during incoming sessions": "入站会话期间移除壁纸",
    "Allow DRM screen capture (Linux/Wayland)": "允许 DRM 屏幕捕获（Linux/Wayland）",
    "RustDesk 1.5.4+ only. Forces allow-drm-capture=Y in the client, so Wayland sessions skip the screen-sharing prompt and can capture the login screen. Has no effect on builds without the DRM backend.":
      "仅适用于 RustDesk 1.5.4 及以上版本。强制设置 allow-drm-capture=Y，使 Wayland 会话跳过屏幕共享提示并可捕获登录界面。不含 DRM 后端的构建不受此设置影响。",
    "Linux/Wayland: DRM/KMS capture without the screen-sharing prompt. Needs a 1.5.4+ build with the DRM backend.":
      "Linux/Wayland：通过 DRM/KMS 捕获屏幕，无需屏幕共享提示。需要包含 DRM 后端的 1.5.4 及以上版本构建。",
    "Click here for a list of Default/Override settings": "点击此处查看 默认/覆盖 设置列表",
    "Official RustDesk": "官方 RustDesk",
    "lines.": "配置项。",
    "= first-run value, the user can still change it if Settings stay allowed.":
      "= 首次运行默认值，若未禁用设置，用户仍可自行修改。",
    "= locked. Search or click a key to insert a ready line, then edit its value in the box. Keys already set by the form above are tagged.":
      "= 强制锁定。搜索或点击下方配置项即可插入预设行，随后可在文本框中修改对应值。上方表单已包含的配置项会带有标记。",
    "Full docs": "完整文档",
    "Search keys - tray, password, whitelist...": "搜索配置项 - 如 tray、password、whitelist...",
    "All": "全部",
    "Suggested": "推荐常用",
    "On this form": "表单已有",
    "(locked, highest priority)": "（锁定，最高优先级）",
    "Already on this form": "当前表单已包含",
    "Display": "显示",
    "Lock-down": "锁定与隐藏",
    "Network": "网络",
    "suggested": "推荐",
    "in default": "已在默认中",
    "in override": "已在覆盖中",
    "No keys match that search.": "没有匹配该搜索词的配置项。",
    "Editing Default settings. Pick a key above to insert it here.":
      "正在编辑默认设置（Default）。点击左侧配置项即可插入到此处。",
    "Editing Override settings. Pick a key above to insert it here.":
      "正在编辑覆盖设置（Override）。点击左侧配置项即可插入到此处。",
    "Default settings": "默认设置（default-settings）",
    "Override settings": "覆盖设置（override-settings）",
    "Generate Custom Client": "生成定制客户端",
    "Source Code on Github": "GitHub 源代码",
    "Donate": "赞助",

    // 高级设置目录（advanced_keys.py）说明文案
    "Incoming permission preset.": "入站连接权限预设。",
    "Keyboard and mouse for incoming sessions.": "入站会话允许键盘和鼠标控制。",
    "Clipboard for incoming sessions.": "入站会话允许剪贴板同步。",
    "File transfer for incoming sessions.": "入站会话允许文件传输。",
    "Camera for incoming sessions.": "入站会话允许摄像头访问。",
    "Terminal for incoming sessions.": "入站会话允许终端访问。",
    "Remote printer (Windows).": "远程打印（Windows）。",
    "Audio capture for incoming sessions.": "入站会话允许音频采集。",
    "TCP tunneling.": "TCP 隧道转发。",
    "Controller can restart this PC.": "允许控制端重启本机。",
    "Allow sessions to be recorded.": "允许录制会话。",
    "Controller can block local input (Windows).": "允许控制端屏蔽本机键鼠输入（Windows）。",
    "Controller can change Settings on this PC.": "允许控制端修改本机设置。",
    "Allow the controller to blank the local screen. Different from privacy-mode (peer default).":
      "允许控制端开启隐私屏（黑屏）；不同于 privacy-mode（连接对端时的默认项）。",
    "Let LAN peers find this device.": "允许局域网设备发现本机。",
    "Enable direct IP access.": "启用 IP 直接访问。",
    "Port for direct IP access.": "IP 直接访问端口。",
    "Only these IPs can connect in. Comma means no filter.": "仅允许这些 IP 连入；单个逗号表示不过滤。",
    "Only these IDs can connect in. Not a replacement for a password.":
      "仅允许这些 ID 连入（支持 * ? 通配，不能替代密码）。",
    "Close incoming sessions after idle.": "空闲超时后自动断开入站会话。",
    "Idle minutes before auto-disconnect.": "自动断开前的空闲分钟数。",
    "Only accept connections if the RustDesk window is open.": "仅在主窗口打开时接受连接。",
    "How incoming connections are accepted.": "入站连接的接受方式。",
    "Which password types are allowed. Hide-CM requires permanent-only.":
      "允许使用的密码验证方式（原版隐藏连接窗口需仅固定密码）。",
    "Length of the one-time password.": "一次性密码长度。",
    "Allow hiding the connection-accept window.": "允许隐藏连接管理窗口。",
    "HTTP or SOCKS5 proxy URL.": "HTTP 或 SOCKS5 代理地址。",
    "Proxy username.": "代理用户名。",
    "Proxy password.": "代理密码。",
    "Block clipboard from the host back to you.": "单向剪贴板：禁止从被控端复制到主控端。",
    "Block file transfer from the host back to you.": "单向文件传输：禁止从被控端传文件到主控端。",
    "Sync clipboard when the session starts (controller to host).": "会话开始时同步剪贴板（主控端到被控端）。",
    "Allow the password at the login / lock screen.": "允许在登录/锁屏界面输入系统密码。",
    "Trusted devices skip 2FA.": "受信任设备免二次验证（2FA）。",
    "Numeric-only one-time passwords.": "一次性密码仅使用纯数字。",
    "Controller can click the accept window (permissions, accept).":
      "允许控制端点击连接管理窗口（修改权限、点击接受）。",
    "User can change permissions in the accept window before connecting.":
      "允许用户在连接管理窗口中连接前修改权限。",
    "Preset permanent password for incoming access.": "预设入站永久密码。",
    "incoming = host only, outgoing = controller only. Omit for both.":
      "incoming = 仅被控，outgoing = 仅主控；留空为双向。",
    "Lock the Settings page entirely.": "完全锁定设置页面。",
    "Hide the in-app installer.": "隐藏应用内安装入口。",
    "Shown name inside the client.": "客户端内部显示的应用名称。",
    "UI theme. Set it in Visual, or insert it here.": "界面主题；可在上方“外观”中设置，或在此插入。",
    "Client language.": "客户端界面语言。",
    "Automatically record incoming sessions.": "自动录制入站会话。",
    "Automatically record outgoing sessions.": "自动录制出站会话。",
    "Hide the in-session Record button (recording can still run).":
      "隐藏会话工具栏中的录制按钮（自动录制仍可运行）。",
    "Where recorded videos are saved.": "录屏视频保存目录。",
    "Recording folder when running as a Windows service.": "以 Windows 服务运行时录屏视频的保存目录。",
    "Auto-update from GitHub (Windows, not outgoing-only).": "从 GitHub 自动更新（Windows，非仅主控端）。",
    "Confirm before closing multiple remote tabs.": "关闭多个远程标签页前弹出确认。",
    "Adaptive bitrate.": "自适应码率（ABR）。",
    "Remove wallpaper during incoming sessions.": "入站会话期间移除桌面壁纸。",
    "Open new connections in a tab instead of a window.": "在标签页而非新窗口中打开新连接。",
    "Always use software rendering.": "始终使用软件渲染。",
    "Hardware video encoding.": "硬件视频编解码。",
    "Peer list layout.": "设备列表卡片布局（0 大卡片，1 小卡片，2 列表）。",
    "Peer list sort order.": "设备列表排序方式。",
    "Sync address book with recent sessions.": "将最近会话同步到地址簿。",
    "Sort address-book tags.": "自动排序地址簿标签。",
    "Filter address book by tag intersection.": "地址簿标签按交集筛选。",
    "Texture render (desktop). Disable if the picture glitches.": "纹理渲染（桌面端）；画面花屏时可关闭。",
    "TCP hole punching. Enabled by default on self-hosted servers.": "TCP 打洞直连（自建服务器默认开启）。",
    "UDP hole punching.": "UDP 打洞直连。",
    "IPv6 P2P.": "IPv6 点对点直连。",
    "WebRTC P2P connections. Off by default on self-hosted servers.": "WebRTC 点对点连接（自建服务器默认关闭）。",
    "Seconds to wait for a direct WebRTC connection before using the relay.":
      "回退到中继前等待 WebRTC 直连的秒数。",
    "Default view-only for new peers.": "连接新设备时默认仅观看。",
    "Show monitors in the toolbar.": "在工具栏中显示显示器切换按钮。",
    "Collapse the remote toolbar after connect.": "连接建立后自动收起远程工具栏。",
    "Show the remote cursor.": "显示远程光标。",
    "Follow the remote cursor.": "跟随远程光标移动。",
    "Follow remote window focus.": "跟随远程窗口焦点。",
    "Scale the cursor with the image.": "光标随画面缩放。",
    "Show the quality monitor overlay.": "显示画质与网络监控悬浮层。",
    "Mute on the controller side (not the same as enable-audio).":
      "主控端默认静音（不同于被控端的 enable-audio）。",
    "File copy-paste in the session (Windows).": "会话内支持文件复制粘贴（Windows）。",
    "Disable text clipboard on the controller side.": "在主控端禁用文本剪贴板同步。",
    "Lock the remote PC when you disconnect.": "断开连接时自动锁定远程电脑。",
    "Start new peers in privacy mode. Different from enable-privacy-mode.":
      "连接新设备时默认开启隐私模式（不同于 enable-privacy-mode）。",
    "True color (4:4:4).": "真彩色模式（YUV 4:4:4）。",
    "Reverse mouse wheel.": "反转鼠标滚轮方向。",
    "Swap left/right mouse buttons.": "交换鼠标左右键。",
    "Each remote display in its own window.": "每个远程显示器在独立窗口中打开。",
    "Use all local displays for the remote session.": "使用本地所有显示器全屏显示远程会话。",
    "Default view style.": "默认画面显示比例（原始/自适应）。",
    "Default scroll style. scrolledge needs 1.4.4+.": "默认滚动方式（scrolledge 边缘滚动需 1.4.4+）。",
    "Edge thickness when scroll-style=scrolledge.": "边缘滚动（scrolledge）触发区域宽度。",
    "Default image quality.": "默认画质档位。",
    "Quality when image-quality=custom.": "自定义画质下的质量参数。",
    "FPS when image-quality=custom.": "自定义画质下的帧率（FPS）。",
    "Default codec. Other than vp8/vp9 may fail on some machines.":
      "默认视频编码器（vp8/vp9 以外在部分机器上可能不兼容）。",
    "Keep terminal sessions after disconnect.": "断开后保持远程终端会话存活。",
    "Default trackpad speed.": "默认触控板移动速度。",
    "Touch mode vs mouse mode. On 1.4.3+ this overrides per-peer.":
      "触控模式/鼠标模式（1.4.3+ 起会覆盖单设备设置）。",
    "User cannot change the permanent password.": "禁止用户修改永久密码。",
    "User cannot change the device ID.": "禁止用户修改设备 ID。",
    "Unlocking Settings requires admin, even if a PIN is set.":
      "解锁设置始终需要管理员权限（即使设置了解锁 PIN）。",
    "Hide Stop service while the service is running.": "服务运行时隐藏“停止服务”入口。",
    "Hide the systray icon.": "隐藏系统托盘图标。",
    "Hide the Security tab. Settings page must stay allowed.":
      "隐藏设置中的“安全”选项卡（需保留启用设置页）。",
    "Hide the Network tab. Settings page must stay allowed.":
      "隐藏设置中的“网络”选项卡（需保留启用设置页）。",
    "Hide server settings. Settings page must stay allowed.":
      "隐藏 ID/中继服务器设置（需保留启用设置页）。",
    "Hide proxy settings.": "隐藏代理设置。",
    "Hide websocket settings.": "隐藏 WebSocket 设置。",
    "Hide remote printer settings.": "隐藏远程打印机设置。",
    "Hide the General tab (works even when Settings are disabled).":
      "隐藏设置中的“常规”选项卡（禁用设置时亦生效）。",
    "Hide username on peer cards.": "在设备卡片上隐藏用户名。",
    "Hide UAC / permission warning cards.": "隐藏 UAC / 权限提示横幅卡片。",
    "Hide the Accessible devices panel.": "隐藏“可访问的设备”面板。",
    "Hide the Discovered panel.": "隐藏“已发现”面板。",
    "Hide the GUI warning when a preset password is baked in.": "隐藏内置预设密码时的界面警告提示。",
    "CLI can still change settings when the Settings UI is locked.":
      "锁定设置界面时仍允许通过命令行修改配置。",
    "Auto-elevate Windows portable on run.": "Windows 便携版启动时自动请求提权。",
    "Explicit hbbr relay. Usually leave blank.": "显式指定 hbbr 中继服务器（通常留空自动推导）。",
    "TCP only - do not use UDP 21116.": "仅使用 TCP（禁用 UDP 21116）。",
    "WebSocket to the server (relay only).": "使用 WebSocket 连接服务器（仅中继）。",
    "Allow HTTPS API on port 21114.": "允许在 21114 端口使用 HTTPS API。",
    "Skip TLS cert check if verification fails.": "TLS 证书校验失败时允许回退跳过校验。",
    "Use hostname as ID on first run.": "首次运行时使用主机名作为设备 ID。",
    "Password this client uses when connecting OUT. Not the incoming password.":
      "本客户端主控外连时默认填入的密码（非本机被控密码）。",
    "Name shown on the remote accept popup.": "连出时在对方接受弹窗上显示的名称。",
    "Ask for a note when a session ends.": "会话结束时提示填写备注。",
    "Auto-assign this device to an address book.": "自动将此设备归入指定地址簿。",
    "Address-book tag.": "预设地址簿标签。",
    "Device alias in the address book.": "设备在地址簿中的预设别名。",
    "Device password in the address book.": "设备在地址簿中的预设密码。",
    "Device note in the address book.": "设备在地址簿中的预设备注。",
    "Assign this device to a Pro user.": "将此设备分配给指定的 Pro 用户。",
    "Assign a Pro strategy.": "分配指定的 Pro 策略名称。",
    "Assign a device group.": "分配指定的设备组名称。",
    "Preset OS username shown in console.": "控制台中显示的预设系统用户名。",
    "Preset hostname shown in console.": "控制台中显示的预设主机名。",
    "Preset device note in console.": "控制台中显示的预设设备备注。",
    "N = do not show this device in the Pro console (custom2 license).":
      "设为 N 时不在 Pro 控制台中注册显示此设备（需 custom2 授权）。",
    "Leave N. The bubble keeps Android from killing the service.":
      "建议保持 N；悬浮球用于防止 Android 系统后台杀服务。",
    "Floating window size. Below 120 is hard to tap.": "悬浮窗大小（小于 120 较难点击）。",
    "Touches pass through the floating window.": "悬浮窗允许触摸穿透。",
    "0 = invisible bubble that still keeps the service alive.":
      "悬浮窗透明度（0 = 完全隐形但仍保持后台服务保活）。",
    "Custom SVG for the floating window, as one line.": "自定义悬浮窗单行 SVG 代码。",
    "When the Android screen stays awake.": "Android 保持屏幕常亮的时机。",
    "Keep the screen awake during incoming sessions.": "被控会话期间保持屏幕常亮。",
    "Keep the screen awake during outgoing sessions.": "主控外连期间保持屏幕常亮。",
    "Half-res software encoding above 1200px.": "分辨率超过 1200px 时软件编码降为半分辨率。",
    "Virtual mouse when controlling desktop from a phone. Use Default, not Override.":
      "手机控制桌面时显示虚拟鼠标（请放入默认设置而非覆盖设置）。",
    "Virtual joystick (needs show-virtual-mouse). Use Default, not Override.":
      "虚拟摇杆（需开启 show-virtual-mouse，请放入默认设置而非覆盖设置）。",
    "Prefer DirectX capture over GDI.": "优先使用 DirectX 抓屏而非 GDI。",
    "D3D render (higher FPS; can go black on some GPUs).": "启用 D3D 渲染（帧率更高，部分显卡可能黑屏）。",
    "Keep the main window on top.": "主窗口始终置顶。",

    // generator.html 里的 JS 提示与表单校验报错
    "Filename is required.": "文件名不能为空。",
    "Error loading data. Invalid JSON file.": "加载数据出错：无效的 JSON 文件。",
    "Enter a 6-digit hex color such as #0071FF, or leave it blank for the stock RustDesk color.":
      "请输入 6 位十六进制颜色值（例如 #0071FF），或留空以使用 RustDesk 默认颜色。",
    "Must be a 32-byte ed25519 public key in base64 or hex.":
      "必须是 32 字节的 ed25519 公钥（Base64 或十六进制格式）。",
    "Must look like 1.5.3 or 1.5.3+1.": "格式必须类似 1.5.3 或 1.5.3+1。",

    // ---------- waiting.html ----------
    "Generating Build": "正在生成构建",
    "Generating MacOS Build": "正在生成 macOS 构建",
    "Generating Windows Build": "正在生成 Windows 构建",
    "Generating Linux Build": "正在生成 Linux 构建",
    "Generating Android Build": "正在生成 Android 构建",
    "Build in Progress": "构建进行中",
    "This can take 30-45 minutes. You can leave this page open or come back later.":
      "这可能需要 30-45 分钟。你可以保持此页面打开，或稍后再回来查看。",
    "Status:": "状态：",
    "Technical View": "技术视图",
    "View GitHub Action Logs": "查看 GitHub Action 日志",
    "Note for macOS users: Generating an executable may require additional steps or permissions.":
      "macOS 用户请注意：生成可执行文件可能需要额外的步骤或权限。",
    "Initializing build process": "正在初始化构建流程",
    "Compiling source code": "正在编译源代码",
    "Generating platform-specific binaries": "正在生成平台专属二进制文件",
    "Packaging application": "正在打包应用",
    "Finalizing build": "正在完成构建",
    // 常见的 GitHub 构建状态（{{status}}）
    "queued": "排队中",
    "in_progress": "进行中",
    "completed": "已完成",
    "waiting": "等待中",
    "pending": "等待中",
    "success": "成功",
    "failure": "失败",

    // ---------- generated.html ----------
    "Build Generated Successfully": "构建生成成功",
    "MacOS Build Generated": "macOS 构建已生成",
    "Windows Build Generated": "Windows 构建已生成",
    "Linux Build Generated": "Linux 构建已生成",
    "Android Build Generated": "Android 构建已生成",
    "Error: No file generated": "错误：未生成任何文件",
    "Note: For macOS, you may need to adjust security settings to run the application.":
      "注意：在 macOS 上，你可能需要调整安全设置才能运行该应用。",
    "Note: You might need to disable SmartScreen or adjust Windows security settings.":
      "注意：你可能需要关闭 SmartScreen 或调整 Windows 安全设置。",
    "Note: Ensure you have the necessary dependencies installed.":
      "注意：请确保已安装所需的依赖项。",
    "Note: You may need to enable \"Unknown Sources\" in device settings.":
      "注意：你可能需要在设备设置中启用“未知来源”。",
    "No files available for download.": "没有可下载的文件。",
    "Failed Builds": "构建失败的文件",
    "The following files were not generated (the build for these may have failed):":
      "以下文件未生成（对应构建可能失败了）：",
    "View full build log:": "查看完整构建日志：",
    "GitHub Actions Run": "GitHub Actions 运行记录",

    // ---------- failure.html ----------
    "Build Failure": "构建失败",
    "Windows Build Failed": "Windows 构建失败",
    "Workflow Interrupted": "工作流已中断",
    "Warning:": "警告：",
    "The build process did not complete successfully. Some files may be missing. You can attempt to download the available files below.":
      "构建过程未成功完成，部分文件可能缺失。你可以尝试下载下方可用的文件。",
    "Check GitHub Logs for error details ↗": "查看 GitHub 日志了解错误详情 ↗",
    "← Return to Form": "← 返回表单",

    // ---------- maintenance.html ----------
    "Rustdesk Client Generator": "Rustdesk 客户端生成器",
    "The Rustdesk Client Generator is currently under construction, please come back at a later time.":
      "Rustdesk 客户端生成器正在建设中，请稍后再来。"
  };

  // ================= 正则规则（用于带动态内容的文案） =================
  var RULES = [
    // 下载链接："Download myapp.exe" -> "下载 myapp.exe"
    [/^Download (?=\S)/, "下载 "],
    // 自动获取的版本列表：保留版本号，只翻译预发布标记
    [/^(\S+) \(pre-release\)$/, "$1（预发布版）"],
    // 高级设置徽章与动态提示
    [/^since (\d[\d.]*)$/, "始于 $1"],
    [/^(\s*·\s*)default (?=\S)/, "$1默认 "],
    [/^(\S+) inserted into Default settings\.$/, "已将 $1 插入默认设置（Default）。"],
    [/^(\S+) inserted into Override settings\.$/, "已将 $1 插入覆盖设置（Override）。"],
    [
      /^(\S+) is already set by the (.+) section above\. Inserting it here overwrites that value in Default settings\.$/,
      "$1 已由上方表单区域设置，在此插入将会覆盖其在默认设置（Default）中的值。"
    ],
    [
      /^(\S+) is already set by the (.+) section above\. Inserting it here overwrites that value in Override settings\.$/,
      "$1 已由上方表单区域设置，在此插入将会覆盖其在覆盖设置（Override）中的值。"
    ],
    [
      /^(\S+) needs RustDesk ([\d.]+)\. This build is (\S+) - the client will ignore it\.$/,
      "$1 需要 RustDesk $2 及以上版本，当前所选版本为 $3，客户端将忽略此项。"
    ]
  ];

  // 不翻译这些标签内部的文本（脚本/样式/用户输入等）
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };

  // 标记：在我们自己写入 DOM 时，让 MutationObserver 跳过，避免自触发。
  var applying = false;

  function translateString(s) {
    if (!s) return s;
    var key = s.replace(/\s+/g, " ").trim();
    if (!key) return s;
    var hit = DICT[key];
    if (hit != null) {
      var lead = (s.match(/^\s*/) || [""])[0];
      var trail = (s.match(/\s*$/) || [""])[0];
      return lead + hit + trail;
    }
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(s)) return s.replace(RULES[i][0], RULES[i][1]);
    }
    return s;
  }

  function translateTextNode(node) {
    var p = node.parentNode;
    if (p && SKIP_TAGS[p.nodeName]) return;
    var v = node.nodeValue;
    if (!v) return;
    var nv = translateString(v);
    if (nv !== v) node.nodeValue = nv;
  }

  function walk(root) {
    if (!root || !root.nodeType) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) translateTextNode(nodes[i]);
  }

  function translateAttrs(scope) {
    try {
      var root = (scope && scope.querySelectorAll) ? scope : document;
      var els = root.querySelectorAll("[placeholder],[title]");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var ph = el.getAttribute("placeholder");
        if (ph) { var t1 = translateString(ph); if (t1 !== ph) el.setAttribute("placeholder", t1); }
        var ti = el.getAttribute("title");
        if (ti) { var t2 = translateString(ti); if (t2 !== ti) el.setAttribute("title", t2); }
      }
    } catch (e) {}
  }

  function translateAll() {
    applying = true;
    try {
      walk(document.documentElement); // 含 <title>
      translateAttrs(document);
      var dt = translateString(document.title);
      if (dt !== document.title) document.title = dt;
    } finally {
      applying = false;
    }
  }

  function observe() {
    if (typeof MutationObserver === "undefined") return;
    var obs = new MutationObserver(function (muts) {
      if (applying) return;
      applying = true;
      try {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === "characterData") {
            translateTextNode(m.target);
          } else if (m.type === "childList") {
            for (var j = 0; j < m.addedNodes.length; j++) {
              var an = m.addedNodes[j];
              if (an.nodeType === 3) translateTextNode(an);
              else if (an.nodeType === 1) { walk(an); translateAttrs(an); }
            }
          }
        }
      } finally {
        applying = false;
      }
    });
    obs.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true
    });
  }

  // 翻译 alert() 里的已知文案（不改模板，仅包一层）
  function hookAlert() {
    try {
      var raw = window.alert;
      window.alert = function (msg) {
        try { msg = translateString(String(msg)); } catch (e) {}
        return raw.call(window, msg);
      };
    } catch (e) {}
  }

  function addToggle() {
    if (!document.body) return;
    if (document.getElementById("rdgen-lang-toggle")) return;
    var btn = document.createElement("button");
    btn.id = "rdgen-lang-toggle";
    btn.type = "button";
    btn.setAttribute("data-i18n-skip", "1");
    btn.textContent = (lang === "zh") ? "EN" : "中文";
    btn.title = (lang === "zh") ? "Switch to English" : "切换为中文";
    btn.style.cssText =
      "position:fixed;top:12px;right:12px;z-index:2147483647;padding:6px 12px;" +
      "font-size:13px;line-height:1;border:1px solid rgba(127,127,127,.4);" +
      "border-radius:6px;background:rgba(0,0,0,.55);color:#fff;cursor:pointer;" +
      "font-family:system-ui,-apple-system,'Segoe UI',sans-serif;" +
      "box-shadow:0 2px 6px rgba(0,0,0,.25);";
    btn.addEventListener("click", function () {
      setLang(lang === "zh" ? "en" : "zh");
      location.reload();
    });
    document.body.appendChild(btn);
  }

  function run() {
    try {
      if (lang === "zh") {
        hookAlert();
        translateAll();
        observe();
      }
      addToggle();
    } catch (e) {
      // 忽略：出错也要保证下面 reveal 执行
    } finally {
      reveal();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
