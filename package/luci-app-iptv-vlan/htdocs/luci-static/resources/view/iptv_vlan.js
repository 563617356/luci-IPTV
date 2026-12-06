'use strict';
'require ui';
'require uci';
'require form';
'require fs';

return L.view.extend({
	load: function () {
		return uci.load('iptv_vlan');
	},

	render: function () {
		var m, s, o;

		m = new form.Map('iptv_vlan', _('IPTV VLAN'),
			_('Configure the ISP IPTV VLAN ID (VID). DSA-aware, works on OpenWrt 24.10 and 25.12.'));

		s = m.section(form.NamedSection, 'general', 'iptv', _('General settings'));

		o = s.option(form.Flag, 'enabled', _('Enable'),
			_('Apply the IPTV VLAN/interface on boot and when you click Apply.'));

		o = s.option(form.Value, 'vid', _('VLAN ID (VID)'),
			_('1-4094. Ask your ISP or check the modem. Guangdong Unicom often uses 45.'));
		o.datatype = 'range(1,4094)';
		o.default = '45';

		o = s.option(form.ListValue, 'mode', _('Mode'));
		o.value('vlan', _('802.1Q on WAN (single-line reuse)'));
		o.value('bridge', _('Bridge VLAN to a LAN port (set-top box)'));
		o.default = 'vlan';

		o = s.option(form.Value, 'wan_iface', _('Upstream device'),
			_('DSA port name, e.g. wan or lan4. Check with "ip link".'));
		o.default = 'wan';

		o = s.option(form.Value, 'lan_iface', _('Bridge LAN port'),
			_('Only used in bridge mode, e.g. lan4.'));
		o.default = 'lan4';
		o.depends('mode', 'bridge');

		o = s.option(form.ListValue, 'proto', _('Protocol'));
		o.value('dhcp', 'DHCP');
		o.value('pppoe', 'PPPoE');
		o.default = 'dhcp';

		o = s.option(form.Value, 'username', _('PPPoE username'));
		o.depends('proto', 'pppoe');

		o = s.option(form.Value, 'password', _('PPPoE password'));
		o.password = true;
		o.depends('proto', 'pppoe');

		o = s.option(form.Flag, 'defaultroute', _('Use as default route'),
			_('Leave unchecked: IPTV must never hijack your internet default route.'));
		o.default = '0';

		o = s.option(form.Value, 'metric', _('Gateway metric'));
		o.datatype = 'uinteger';
		o.default = '20';

		o = s.option(form.Button, '_apply', _('Apply / restart now'));
		o.inputstyle = 'apply';
		o.onclick = function () {
			return uci.save()
				.then(function () { return fs.exec_direct('/usr/sbin/iptv-vlan-setup', ['apply']); })
				.then(function (res) {
					ui.addNotification(null, E('p', _('Applied. Check with: ifstatus iptv')), 'info');
				})
				.catch(function (err) {
					ui.addNotification(null, E('p', String(err)), 'danger');
				});
		};

		return m.render();
	}
});
