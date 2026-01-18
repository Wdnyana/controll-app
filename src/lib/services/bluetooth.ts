// src/lib/services/bluetooth.ts

// Catatan: Tidak perlu import 'BluetoothDevice' karena sudah global di app.d.ts

export const BluetoothService = {
	checkAvailability: (): boolean => {
		return typeof window !== 'undefined' && typeof window.bluetoothSerial !== 'undefined';
	},

	listDevices: (): Promise<BluetoothDevice[]> => {
		return new Promise((resolve, reject) => {
			if (!BluetoothService.checkAvailability()) return reject('Bluetooth plugin not found');
			window.bluetoothSerial.list(resolve, reject);
		});
	},

	connect: (address: string): Promise<void> => {
		return new Promise((resolve, reject) => {
			window.bluetoothSerial.connect(address, resolve, reject);
		});
	},

	disconnect: (): Promise<void> => {
		return new Promise((resolve, reject) => {
			window.bluetoothSerial.disconnect(resolve, reject);
		});
	},

	write: (data: string): void => {
		if (BluetoothService.checkAvailability()) {
			window.bluetoothSerial.write(
				data,
				() => {},
				(err) => console.error('BT Write Error:', err)
			);
		}
	}
};
