# luci-IPTV

IPTV VLAN (VID) 设置插件，**只编译 IPK / APK 插件包，不编译固件**。

参考京东云原厂固件里的 `iptv_vlan_set.sh` 重写，适配 OpenWrt 24.10 / 25.12 的 DSA 网口与 firewall4，
纯 shell + LuCI JS，架构无关（`all`），任何设备都能安装。

## 功能

- LuCI 页面填写 VID（1-4094）、模式、上游设备、协议
- 802.1Q 单线复用：在 WAN 上建 `wan.<VID>` 子接口 + `iptv` 接口
- 桥接模式：VLAN 子接口 + 指定 LAN 口桥成 `br-iptv`，供机顶盒插线
- 自动生成防火墙规则，把 `iptv` 加入 wan zone
- `defaultroute=0` + 可调网关跃点，防止 IPTV 抢默认路由导致断网
- 支持 DHCP / PPPoE

## 安装

从 [Releases](https://github.com/563617356/luci-IPTV/releases) 下载：

- 25.12（apk）：`apk add --allow-untrusted luci-app-iptv-vlan-*.apk`
- 24.10（opkg）：`opkg install luci-app-iptv-vlan_*_all.ipk`

装好后 LuCI → 网络 → **IPTV VLAN**。

## 使用

1. 上游设备填接光猫的那个口（DSA 下通常是 `wan` 或 `lan4`，用 `ip link` 确认）
2. VID 从运营商/光猫后台获取，广东联通 IPTV 常见 45
3. 勾选 Enable，点 **Apply / restart now**
4. `ifstatus iptv` 确认拿到 10.x 内网 IP

命令行等价操作：

```sh
uci set iptv_vlan.general.enabled=1
uci set iptv_vlan.general.vid=45
uci set iptv_vlan.general.wan_iface=wan
uci commit iptv_vlan
/etc/init.d/iptv_vlan restart
/usr/sbin/iptv-vlan-setup status
```

配合 `rtp2httpd` / `udpxy` 转单播后，播放地址可直接导入 APTV。

## 云编译

GitHub Actions 自动跑两个 job：

| 分支 | SDK | 产物 |
|---|---|---|
| 24.10.8 | x86/64 gcc-13.3.0 | `.ipk` |
| 25.12.6 | x86/64 gcc-14.3.0 | `.apk` |

改 `luci-app-iptv-vlan/**` 里任何文件或手动点 **Run workflow** 即触发。产物发布到 Releases，并作为 Actions artifact 保留 90 天。

本地编译（需 OpenWrt SDK）：

```sh
cp -a luci-app-iptv-vlan <sdk>/package/
cd <sdk>
./scripts/feeds update -i -a && ./scripts/feeds install -a
echo 'CONFIG_PACKAGE_luci-app-iptv-vlan=y' >> .config
make defconfig
make package/luci-app-iptv-vlan/compile
```

## 注意

- VID 因地区/运营商而异，不要照抄原厂默认的 99
- 桥接模式别把同一个口同时用于上网和 IPTV 桥，会环路
- 本插件不内置 rtp2httpd / udpxy，需要转单播请另行安装
