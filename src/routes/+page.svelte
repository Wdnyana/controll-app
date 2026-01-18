<script lang="ts">
  import { onMount } from 'svelte';
  import { BluetoothService, Header, ControllerSlider,NeumorphButton } from '$lib'

  // --- STATE ---
  let devices: BluetoothDevice[] = [];
  let isConnected: boolean = false;
  let status: string = 'MENUNGGU...';
  let loading: boolean = false;

  // Nilai Slider (Hanya Positif 0 - 255)
  let valA: number = 0; // Grup A
  let valB: number = 0; // Grup B

  // Throttling Logic (Agar Bluetooth tidak banjir data)
  let lastSentTime: number = 0;
  const delay: number = 50; // ms

  onMount(() => {
    if (!BluetoothService.checkAvailability()) {
      status = 'MODE BROWSER (TANPA BT)';
    }
  });

  // --- BLUETOOTH FUNCTIONS ---
  async function scan() {
    loading = true;
    status = 'MENCARI PERANGKAT...';
    devices = [];
    try {
      devices = await BluetoothService.listDevices();
      status = `${devices.length} KONEKSI DITEMUKAN`;
    } catch (err: any) {
      status = 'ERROR: ' + err;
    } finally {
      loading = false;
    }
  }

  async function connect(address: string) {
    status = 'MENGHUBUNGKAN...';
    loading = true;
    try {
      await BluetoothService.connect(address);
      isConnected = true;
      status = 'TERHUBUNG - SILAHKAN MASUK KE APLIKASI';
    } catch (err: any) {
      isConnected = false;
      status = 'GAGAL: ' + err;
    } finally {
      loading = false;
    }
  }

  async function disconnect() {
    try { await BluetoothService.disconnect(); } catch (e) {}
    isConnected = false;
    status = 'TERPUTUS';
    resetValues();
  }

  function resetValues() {
    valA = 0;
    valB = 0;
    // Kirim sinyal stop manual S0 (jika ada logic stop khusus) atau A0/B0
    sendData('A', 0, true);
    sendData('B', 0, true);
  }

  // --- SEND DATA LOGIC ---
  function sendData(type: 'A' | 'B', value: number, force: boolean = false) {
    if (!isConnected) return;

    const now = Date.now();
    // Kirim jika waktu delay lewat ATAU jika nilai 0 (penting buat stop mendadak) ATAU dipaksa
    if (force || value === 0 || (now - lastSentTime > delay)) {
      lastSentTime = now;
      // Format Protokol: Huruf + Angka Bulat + Enter (\n)
      // Contoh: "A255\n"
      const command = `${type}${Math.round(value)}\n`;
      BluetoothService.write(command);
    }
  }

  // Reactivity: Setiap valA/valB berubah (karena slider atau tombol +/-), fungsi ini jalan otomatis
  $: sendData('A', valA);
  $: sendData('B', valB);

</script>

<div class="min-h-screen flex flex-col items-center p-6 bg-[#2e323b] text-gray-200 font-sans selection:bg-cyan-500 selection:text-white">
  
  <Header {status} {isConnected} />

  {#if !isConnected}
    <div class="neu-flat p-8 w-full max-w-md flex flex-col gap-6 animate-fade-in-up">
      <div class="text-center">
        <h2 class="text-xl font-bold text-gray-300">KONEKSI BLUETOOTH</h2>
        <p class="text-sm text-gray-500 mt-2">Pastikan Bluetooth HP & Alat Nyala</p>
      </div>

      <NeumorphButton onClick={scan} disabled={loading}>
        {loading ? 'SEDANG MENCARI PERANGKAT...' : 'SCAN PERANGKAT'}
      </NeumorphButton>

      {#if devices.length > 0}
        <div class="flex flex-col gap-3 max-h-60 overflow-y-auto mt-2 p-4">
          {#each devices as device}
            <button
              on:click={() => connect(device.address)}
              class="neu-flat py-4 px-5 text-left flex justify-between items-center hover:text-cyan-400 transition-colors active:scale-95"
            >
              <span class="font-bold text-sm">{device.name}</span>
              <span class="text-[10px] font-mono text-gray-500">{device.address}</span>
            </button>
          {/each}
        </div>
      {/if}
    </div>
  {/if}

  {#if isConnected}
    <div class="w-full max-w-md flex flex-col gap-8 animate-fade-in-up">
      
      <ControllerSlider 
        label="GRUP A (LEHER)" 
        bind:value={valA} 
        labelActive="BERGERAK"
      />

      <ControllerSlider 
        label="GRUP B (KEPALA)" 
        bind:value={valB}
        labelActive="BERGERAK"
      />

      <div class="grid grid-cols-2 gap-6 mt-4">
        <NeumorphButton onClick={resetValues} variant="danger">
          STOP SEMUA
        </NeumorphButton>

        <NeumorphButton onClick={disconnect}>
          PUTUSKAN KONEKSI
        </NeumorphButton>
      </div>

    </div>
  {/if}

</div>

<style>
  /* Animasi Masuk */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in-up {
    animation: fadeInUp 0.5s ease-out forwards;
  }
</style>