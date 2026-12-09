# Foto del capitolo 4 trovate con Google Immagini (chiave 'web:<url immagine>|<pagina di origine>'), condivise da pagina e slide.
W = lambda u, p: 'web:' + u + '|' + p
MAC_ETICHETTA = W('https://www.3cx.it/wp-content/uploads/sites/17/mac-address-sticker.png', 'https://www.3cx.it/voip-sip/mac-address/')
FIREWALL = W('https://www.officinadigitale.com/46550/fortigate-30g-firewall-hardware-piu-1-anno-di-servizi-forticare-premium-e-fortiguard-utp.jpg', 'https://www.officinadigitale.com/firewall/44391-fortigate-30g-firewall-hardware-piu-1-anno-di-servizi-forticare-premium-e-fortiguard-utp.html')
# atmosfera, solo per copertina e aperture di sezione delle slide (mai nel sito)
ATM = {k: W(u, p) for k, (u, p) in {
 'copertina': ('https://wallpaperaccess.com/full/13939519.jpg', 'https://wallpaperaccess.com/network-switch'),
 '4.1': ('https://wallpapercave.com/wp/wp14232925.jpg', 'https://wallpapercave.com/network-cable-wallpapers'),
 '4.2': ('https://wallpaperaccess.com/full/13939511.jpg', 'https://wallpaperaccess.com/network-switch'),
 '4.3': ('https://wallpaperaccess.com/full/13939593.jpg', 'https://wallpaperaccess.com/network-switch'),
 '4.4': ('https://wallpapers.com/images/hd/network-switchand-ethernet-cables-cb1tb764gblhc5xu.jpg', 'https://wallpapers.com/wallpapers/network-switchand-ethernet-cables-cb1tb764gblhc5xu.html'),
 '4.5': ('https://wallpaperaccess.com/full/13939930.jpg', 'https://wallpaperaccess.com/network-switch'),
 '4.6': ('https://wallpaperaccess.com/full/13939580.jpg', 'https://wallpaperaccess.com/network-switch'),
 '4.7': ('https://cdn.prod.website-files.com/6a2bcef9182908a4d671167b/6a6089b54f4cd4dd937902a8_FFG-Blog-Network-Switch-Hero.webp', 'https://www.fusionfibregroup.co.uk/blog/what-is-a-network-switch'),
}.items()}
