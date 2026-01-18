<script lang="ts">
  import NeumorphButton from './NeumorphButton.svelte';

  export let label: string;
  export let value: number; // 0 sampai 255
  export let labelActive: string = "MAJU"; // Label saat bergerak

  // Fungsi Helper (+/-)
  const decrease = () => {
    if (value > 0) value -= 1;
  };

  const increase = () => {
    if (value < 255) value += 1;
  };
</script>

<div class="neu-flat p-6 w-full flex flex-col gap-4">
  <div class="flex justify-between items-end mb-2">
    <div class="flex flex-col">
      <span class="text-xs text-gray-500 font-bold tracking-widest uppercase">{label}</span>
      <span class="text-cyan-400 font-semibold text-sm">
        {value === 0 ? 'DIAM' : `${labelActive}`}
      </span>
    </div>
    <div class="neu-inset px-4 py-2 font-mono text-xl text-cyan-300 w-20 text-center font-bold">
      {value}
    </div>
  </div>

  <div class="flex items-center gap-4">
    <div class="shrink-0">
      <NeumorphButton onClick={decrease} variant="circle">
        <span class="text-2xl font-light">-</span>
      </NeumorphButton>
    </div>

    <div class="grow relative">
      <input
        type="range"
        min="0"
        max="255"
        bind:value
        class="w-full"
      />
    </div>

    <div class="shrink-0">
      <NeumorphButton onClick={increase} variant="circle">
        <span class="text-2xl font-light">+</span>
      </NeumorphButton>
    </div>
  </div>
</div>