include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-iptv-vlan
PKG_VERSION:=1.0.0
PKG_RELEASE:=1
PKG_LICENSE:=GPL-2.0-only
PKG_MAINTAINER:=563617356

include $(INCLUDE_DIR)/package.mk

# 纯文件包：没有 src/ 需要编译，覆盖默认的 Build/Compile（否则会去空 build_dir 里跑 make）
define Build/Compile
endef

define Package/luci-app-iptv-vlan
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=9. Utilities
  TITLE:=IPTV VLAN (VID) setup for OpenWrt
  DEPENDS:=+luci-base
  PKGARCH:=all
endef

define Package/luci-app-iptv-vlan/description
  Configure IPTV VLAN ID (VID), 802.1Q / bridge mode and an IPTV interface
  on OpenWrt 24.10 and 25.12 (DSA aware). Pure shell + LuCI, no binary blobs.
endef

define Package/luci-app-iptv-vlan/conffiles
/etc/config/iptv_vlan
endef

define Package/luci-app-iptv-vlan/install
	$(INSTALL_DIR) $(1)/etc/config
	$(INSTALL_DATA) ./files/etc/config/iptv_vlan $(1)/etc/config/iptv_vlan
	$(INSTALL_DIR) $(1)/etc/init.d
	$(INSTALL_BIN) ./files/etc/init.d/iptv_vlan $(1)/etc/init.d/iptv_vlan
	$(INSTALL_DIR) $(1)/usr/sbin
	$(INSTALL_BIN) ./files/usr/sbin/iptv-vlan-setup $(1)/usr/sbin/iptv-vlan-setup
	$(INSTALL_DIR) $(1)/usr/share/luci/menu.d
	$(INSTALL_DATA) ./files/usr/share/luci/menu.d/luci-app-iptv-vlan.json $(1)/usr/share/luci/menu.d/luci-app-iptv-vlan.json
	$(INSTALL_DIR) $(1)/usr/share/rpcd/acl.d
	$(INSTALL_DATA) ./files/usr/share/rpcd/acl.d/luci-app-iptv-vlan.json $(1)/usr/share/rpcd/acl.d/luci-app-iptv-vlan.json
	$(INSTALL_DIR) $(1)/htdocs/luci-static/resources/view
	$(INSTALL_DATA) ./htdocs/luci-static/resources/view/iptv_vlan.js $(1)/htdocs/luci-static/resources/view/iptv_vlan.js
endef

$(eval $(call BuildPackage,luci-app-iptv-vlan))
