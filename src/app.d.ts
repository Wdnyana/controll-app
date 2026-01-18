/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app.d.ts

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	// 1. Definisikan Interface BluetoothDevice secara GLOBAL
	// Agar tidak perlu di-import di file lain
	interface BluetoothDevice {
		name: string;
		address: string;
		id: string;
		class?: number;
	}

	interface Window {
		bluetoothSerial: {
			isEnabled: (success: () => void, failure: (err: string) => void) => void;
			list: (success: (results: BluetoothDevice[]) => void, failure: (err: string) => void) => void;
			connect: (macAddress: string, success: () => void, failure: (err: string) => void) => void;
			disconnect: (success: () => void, failure: (err: string) => void) => void;
			write: (
				data: string,
				success: ((res: any) => void) | null,
				failure: (err: string) => void
			) => void;
		};
	}
}

export {};
