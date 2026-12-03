// Genera el QR real que apunta a la ubicación del evento.
// Uso: node scripts/generate-qr.mjs
import QRCode from 'qrcode';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Restaurante+Kawsay+Irpavi+La+Paz';

await QRCode.toFile('public/images/qr-kawsay.png', MAPS_URL, {
  width: 900,
  margin: 1,
  errorCorrectionLevel: 'H',
  color: { dark: '#22313a', light: '#fbf7ee' },
});

console.log('✓ QR generado en public/images/qr-kawsay.png');
