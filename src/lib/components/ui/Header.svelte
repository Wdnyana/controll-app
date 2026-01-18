<script lang="ts">
  export let status: string;
  export let isConnected: boolean;
</script>

<div class="neu-flat mb-8 px-6 py-4 flex w-full max-w-md items-center justify-between">
  <div>
    <h1 class="text-cyan-400 text-lg font-black tracking-widest">STBS Controller</h1>
    <p class="text-[10px] text-gray-500 font-mono mt-1 uppercase tracking-wide">{status}</p>
  </div>

  <div class="relative flex items-center justify-center w-6 h-6">
    <div class={`absolute w-3 h-3 rounded-full ${isConnected ? 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'}`}></div>
    {#if isConnected}
       <div class="absolute w-full h-full rounded-full border border-cyan-500/30 animate-ping"></div>
    {/if}
  </div>
</div>